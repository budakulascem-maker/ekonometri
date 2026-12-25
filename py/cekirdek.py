# -*- coding: utf-8 -*-
"""
Çekirdek: bütün /api uçlarının mantığı, HTTP'den bağımsız (ISTEM-9).
Hem yerel sunucu (server.py) hem tarayıcıdaki Pyodide (web/hesap-isci.js) aynı isle() işlevini çağırır.
Yüklenen dosya diske yazılmaz, bellekte tutulur.
"""
from __future__ import annotations

import base64
import io
import logging
import re
import math
import os
import secrets
import traceback
import uuid

import numpy as np
import pandas as pd

import arma
import ekstra
import ifade
import yontemler
import hesap

KLASOR = os.path.dirname(os.path.abspath(__file__))
ENCOK_YUKLEME = 10 * 1024 * 1024
ENCOK_VERI = 20

ORNEKLER = {
    "tuketim": {"ad": "Tüketim fonksiyonu", "dosya": "ornek.xlsx",
                "not": "Sentetik örnek veri, 60 çeyrek. Tüketim, gelir ve faizle LS veya ARDL tahmin et."},
    "talep": {"ad": "Talep fonksiyonu", "dosya": "ornek2.xlsx",
              "not": "Sentetik örnek veri, 60 çeyrek. Hata terimleri birbirine bağlı."},
    "pwt": {"ad": "Türkiye, Cobb-Douglas (Penn World Table 11.0)", "dosya": "pwt-turkiye.xlsx",
            "not": "Gerçek veri, yıllık 1950–2023 (74 gözlem). GSYH ve sermaye: sabit 2021 ulusal fiyatlarla, milyon ABD doları; "
                   "işgücü: çalışan, milyon kişi. Kaynak: Feenstra, Inklaar ve Timmer (2015), Penn World Table 11.0, CC BY 4.0."},
    "mroz": {"ad": "Evli kadınların emek arzı (Mroz, 1987)", "dosya": "mroz-data.xlsx",
             "not": "Kesit veri, 753 evli kadın: çalışma saati, ücret, eğitim, çocuk sayısı ve eş bilgileri. "
                    "Wooldridge'in ders kitaplarındaki MROZ verisi.",
             "yapi": "kesit", "yapi_neden": "Kesit veri: her satır bir kadın, sıranın anlamı yok."},
    "grunfeld": {"ad": "Firma yatırımları (Grunfeld, panel)", "dosya": "grunfeld.csv",
                 "not": "10 firma, 1935–1954. Panel düğmesiyle invest c value capital tahmin et. Kaynak: statsmodels Grunfeld, American Steel hariç.",
                 "panel": {"kimlik": "firm", "donem": "year"}},
    "getiri": {"ad": "Aylık hisse getirisi (sentetik, ARCH/GARCH için)", "dosya": "getiri.xlsx",
               "not": "Sentetik örnek veri, aylık 1974M01–2023M12 (600 gözlem): GETIRI ve PIYASA (%), oynaklık kümelenmesi "
                      "GARCH(1,1) ile üretildi. Örnek: arch(1,1) getiri c piyasa"},
}
VERILER: dict[str, dict] = {}

# ---------------------------------------------------------------- hata günlüğü
# Beklenmeyen istisnalar günlüğe yazılır (yerel sunucuda sunucu.log): yalnız uç, istisna türü ve yığın çerçeveleri (dosya:satır işlev).
# İstisna iletisi ve veri içeriği ASLA yazılmaz (hücre değerleri taşıyabilir).
GUNLUK = logging.getLogger("ekonometri")
GUNLUK.propagate = False


ENCOK_FILTRE = 4
ENCOK_SATIR = 2000


def analiz(v: dict):
    """Analizde kullanılan gözlemler: filtre varsa yalnız koşulları sağlayanlar (özgün satır dizini korunur)."""
    return v["df"] if v["maske"] is None else v["df"][v["maske"]]


def maske_hesapla(v: dict) -> None:
    df = v["df"]
    om = (v.get("orneklem") or {}).get("maske")
    if not v["filtreler"] and om is None:
        v["maske"] = None
        return
    m = np.ones(len(df), dtype=bool) if om is None else om.copy()
    for f in v["filtreler"]:
        ham = pd.to_numeric(df[f["kolon"]], errors="coerce")
        m &= ekstra.KUKLA_OP[f["op"]](ham, f["esik"]).to_numpy() & ham.notna().to_numpy()
    v["maske"] = m


def temizle(x):
    """JSON için: NaN ve sonsuz değerler null olur, numpy türleri düz Python'a döner."""
    if isinstance(x, (float, np.floating)):
        return float(x) if math.isfinite(x) else None
    if isinstance(x, dict):
        return {k: temizle(v) for k, v in x.items()}
    if isinstance(x, (list, tuple)):
        return [temizle(v) for v in x]
    if hasattr(x, "item"):
        return temizle(x.item())
    return x


def wf_etiketler(v: dict, sutunlar: list | None = None) -> list[str]:
    """Workfile gözlem etiketleri (EViews Range): dönem sütunu, yoksa kimlik sütunu, yoksa 1…N."""
    df = v["df"]
    if v.get("panel"):
        return [str(i + 1) for i in range(len(df))]
    sutunlar = sutunlar or hesap.veri_ozeti(df, v["turetilen"])["sutunlar"]
    for rol in ("donem", "kimlik"):
        for c in sutunlar:
            if c["rol"] == rol and c["ad"] not in v["turetilen"]:
                return [hesap._etiket_yaz(x) for x in df[c["ad"]].tolist()]
    return [str(i + 1) for i in range(len(df))]


def etiket_sutunu(v: dict, spec: dict) -> str | None:
    """Denklem çıktısındaki gözlem etiketi: workfile'ın dönem sütunu (modelde değilse). Yoksa hesap kendisi seçer."""
    modelde = {spec["y"], *spec["x"]}
    for c in hesap.veri_ozeti(v["df"], v["turetilen"])["sutunlar"]:
        if c["rol"] == "donem" and c["ad"] not in v["turetilen"] and c["ad"] not in modelde:
            return c["ad"]
    return None


def veri_turu_bul(v: dict, sutunlar: list | None = None) -> str:
    """Dönem sütunu varsa zaman serisi; örnek verinin üst bilgisi; yoksa kesit (EViews 'undated')."""
    if v.get("panel"):
        return "kesit"  # doğrusal havuzlanmış denklemde kesitler arası gecikme kullanma
    if v.get("yapi"):
        return v["yapi"]
    yapi, _ = hesap.veri_yapisi(sutunlar or hesap.veri_ozeti(v["df"], v["turetilen"])["sutunlar"])
    return yapi or "kesit"


def veri_yaniti(vid: str) -> dict:
    v = VERILER[vid]
    df = v["df"]
    oz = hesap.veri_ozeti(df, v["turetilen"], v["maske"])
    yapi, neden = (v["yapi"], v.get("yapi_neden")) if v.get("yapi") else hesap.veri_yapisi(oz["sutunlar"])
    et = wf_etiketler(v, oz["sutunlar"])
    return {"veri_id": vid, "ad": v["ad"], **oz, "yapi": "panel" if v.get("panel") else yapi, "panel": v.get("panel"), "yapi_neden": neden,
            "aralik": [et[0], et[-1]] if et else ["", ""], "veri_turu": veri_turu_bul(v, oz["sutunlar"]),
            "orneklem_metin": (v.get("orneklem") or {}).get("metin") or (f"{et[0]} {et[-1]}" if et else ""),
            "filtreler": v["filtreler"], "toplam": int(len(df)), "secili": int(len(df) if v["maske"] is None else v["maske"].sum()),
            "onizleme": hesap.veri_onizleme(df), "sayfalar": v["bilgi"]["sayfalar"], "sayfa": v["bilgi"]["sayfa"],
            "sayiya_cevrilen": v["bilgi"]["sayiya_cevrilen"], "belirsiz": v["bilgi"].get("belirsiz", {}),
            "ayirici": v.get("ayirici", {}), "ornek": v.get("ornek", False), "not": v.get("not")}


def veri_kaydet(baytlar: bytes, dosya_adi: str, ad: str, sayfa: str | None = None, ek: dict | None = None) -> dict:
    df, bilgi = hesap.veri_oku(baytlar, dosya_adi, sayfa)
    while len(VERILER) >= ENCOK_VERI:
        VERILER.pop(next(iter(VERILER)))
    vid = secrets.token_urlsafe(8)
    VERILER[vid] = {"df": df, "ad": ad, "baytlar": baytlar, "dosya_adi": dosya_adi, "bilgi": bilgi,
                    "turetilen": {}, "filtreler": [], "maske": None, "panel": bilgi.get("panel"), "not": bilgi.get("not"),
                    **(ek or {})}
    return veri_yaniti(vid)


def sirali_mi(v: dict, g: dict) -> bool:
    return g.get("sirali") is True and not v.get("panel")


def tahmin_ek(s: dict, v: dict, sirali: bool = False) -> dict:
    jb = next((t for t in s["testler"] if t["kod"] == "jb" and t["durum"] != "yok"), None)
    s["korelogram"] = ekstra.korelogram(s["seri"]["artik"], duzeltme=s.get("arma_sayisi", 0)) if (sirali or s["veri_turu"] == "zaman") and s.get("yontem") != "binary" else None
    s["filtreler"], s["toplam"] = v["filtreler"], int(len(v["df"]))
    s["histogram"] = ekstra.histogram(s["seri"]["artik"], jb["deger"], jb["p"]) if jb else None
    s["veri_adi"] = v["ad"]
    simdi = __import__("datetime").datetime.now()
    s["zaman"] = {"tarih": simdi.strftime("%m/%d/%y"), "saat": simdi.strftime("%H:%M")}  # EViews: Date: 11/24/26  Time: 11:24
    return s


def panel_kontrol(v, *metinler):
    """Kesitler arası sahte gecikme üretme. Panel penceresi ayrı ayrı hesaplar."""
    if v.get("panel") and any(re.search(r"@trend|\b(?:d|dlog)\s*\(|\w+\s*\(\s*[+-]?\s*\d+\s*\)", str(m), re.I)
                              for m in metinler):
        raise hesap.VeriHatasi("Fark, trend ve gecikmeleri kesit bazında hesaplamak için Panel kategorisini kullan.")


def donem_kontrol(etiketler):
    """Tanınan yıl, çeyrek veya ay dizisinde atlanmış/sırasız dönemleri yakala."""
    once = None
    for et in etiketler:
        m = re.fullmatch(r"(\d{4})(?:([MQ])(\d{1,2}))?", str(et).upper())
        if not m:
            return
        yil, tur, donem = m.groups()
        adet = {"M": 12, "Q": 4, None: 1}[tur]
        no = int(donem or 1)
        deger = int(yil) * adet + no
        if not 1 <= no <= adet or (once and once != (tur, deger)):
            raise hesap.VeriHatasi(f"{et} döneminde sıra veya sıklık değişiyor. Kesintisiz, artan dönemler seç.")
        once = (tur, deger + 1)


def zaman_kontrol(v, etiketler, bolum):
    """Seri aralığındaki dönem sırasını, dönem rolü bozulmuşsa da kontrol et."""
    def incele(tarih):
        # Excel'den gelen ay başları YYYY-MM biçiminde olabilir.
        aylar = [re.fullmatch(r"(\d{4})[-/](\d{1,2})", z) for z in tarih]
        if aylar and all(aylar):
            ay = np.array([int(m[2]) for m in aylar])
            deger = np.array([int(m[1]) for m in aylar])*12 + ay
            fark = np.diff(deger)
            if np.any((ay < 1) | (ay > 12)) or (
                    len(fark) and (fark[0] not in (1, 3, 12) or np.any(fark != fark[0]))):
                raise hesap.VeriHatasi("Aylar tekrarlı veya aralıklı. Kesintisiz, artan dönemler seç.")
            return
        # Satır numaraları ve günlük tarihler için belirli bir dönem sıklığı varsayma.
        desen = r"\d{4}(?:[MQ]\d{1,2})?"
        if any(re.fullmatch(desen, z, re.I) for z in tarih):
            if not all(re.fullmatch(desen, z, re.I) for z in tarih):
                raise hesap.VeriHatasi("Eksik veya geçersiz dönem var. Dönem sütununu kontrol et.")
            donem_kontrol(tarih)

    if veri_turu_bul(v) == "zaman":
        incele(etiketler[bolum])
        return
    # Tekrarlı veya azalan dönem sütunları workfile'da dönem rolünü
    # kaybedebilir. Bunları sessizce 1, 2, ... olarak kabul etme.
    for c in v["df"]:
        if str(c).upper() in hesap._DONEM_ADLARI and c not in v["turetilen"]:
            incele([hesap._etiket_yaz(z) for z in v["df"][c].iloc[bolum]])


def excel_kopyasi(v):
    """Workfile içindeki tüm satırların değerlerini yeni, makrosuz bir çalışma kitabına yaz."""
    from openpyxl import Workbook
    from openpyxl.cell import WriteOnlyCell

    kitap = Workbook(write_only=True)
    sayfa = kitap.create_sheet("Veri")
    sayfa.freeze_panes = "A2"

    def hucre(x):
        if pd.isna(x):
            return None
        if isinstance(x, str):
            # Kullanıcı metnini formüle veya hata koduna dönüştürme.
            h = WriteOnlyCell(sayfa, value=x)
            h.data_type = "s"
            return h
        return x

    df = v["df"]
    if len(df) >= 1048576 or len(df.columns) > 16384:
        raise hesap.VeriHatasi("Çalışma dosyası tek bir Excel sayfasına sığmıyor.")
    sayfa.append([hucre(x) for x in df.columns])
    for satir in df.itertuples(index=False, name=None):
        sayfa.append([hucre(x) for x in satir])
    buf = io.BytesIO()
    kitap.save(buf)
    return {"xlsx": base64.b64encode(buf.getvalue()).decode("ascii")}


def denklem_hazirla(v: dict, g: dict, *, arma=False):
    """EViews spesifikasyonu -> (spec, örneklemdeki df, örneklem metni). İfadeler bütün veride hesaplanır."""
    panel_kontrol(v, g.get("spec"), g.get("araclar"), g.get("orneklem"))
    spec = ifade.spec_ayristir(v["df"], g.get("spec"), arma=arma or g.get("yontem") == "arch")   # "getiri c" GARCH'ta geçerli
    spec["arac"] = None
    if (g.get("yontem") or "ls") == "tsls":
        spec["arac"] = ifade.arac_ayristir(v["df"], g.get("araclar"))
        spec["ekler"] = {**spec["ekler"], **spec["arac"]["ekler"]}
    d = ifade.ek_sutunlu(v["df"], spec)
    metin = (g.get("orneklem") or "").strip()
    if metin:
        maske, duz = ifade.orneklem_ayristir(v["df"], wf_etiketler(v), metin)
    else:
        maske = v["maske"]
        duz = (v.get("orneklem") or {}).get("metin")
        if not duz:
            et = wf_etiketler(v)
            duz = f"{et[0]} {et[-1]}"
        if v["filtreler"]:
            duz += (" if " if " if " not in duz else " and ") + " and ".join(
                f"{f['kolon']}{f['op']}{f['esik']:g}" for f in v["filtreler"])
    return spec, (d if maske is None else d[maske]), duz


def tsls_calistir(v: dict, g: dict, spec: dict, dm):
    a = spec["arac"]
    z_sabit = a["sabit"] or bool(g.get("arac_sabit", True))
    et = pd.Series(wf_etiketler(v), index=v["df"].index).loc[dm.index].tolist()
    s = yontemler.tsls(dm, spec["y"], spec["x"], a["adlar"], spec["sabit"], spec["sabit_sira"], z_sabit,
                       g.get("kovaryans") or "ols", "zaman" if sirali_mi(v, g) else veri_turu_bul(v), et)
    s["arac_metin"], s["sabit_eklendi"] = a["metin"], z_sabit and not a["sabit"]
    return s


def binary_calistir(v: dict, g: dict, spec: dict, dm):
    tur = g.get("binary_tur") or "probit"
    et = pd.Series(wf_etiketler(v), index=v["df"].index).loc[dm.index].tolist()
    return yontemler.binary(dm, spec["y"], spec["x"], spec["sabit"], spec["sabit_sira"], tur, veri_turu_bul(v), et)


def arch_calistir(v: dict, g: dict, spec: dict, dm):
    et = pd.Series(wf_etiketler(v), index=v["df"].index).loc[dm.index].tolist()
    # Dönem sütunu olmayan dosyada gözlemler dosyadaki sırayla alınır (EViews'in tarihsiz workfile'ı).
    tur = "kesit" if v.get("panel") or v.get("yapi") == "kesit" else "zaman"
    return yontemler.garch(dm, spec["y"], spec["x"], spec["sabit"], spec["sabit_sira"], tam_sayi(g, "arch_q", 1),
                           tam_sayi(g, "garch_p", 1), tur, et)


def ls_disi(v: dict, g: dict):
    """LS dışındaki yöntemin sonucu (katsayı ve kovaryansı _bv'de). Sıradan LS denklemi için None."""
    yontem = g.get("yontem") or "ls"
    if yontem == "ls" and g.get("spec") and any(arma.ayir(g["spec"])[1:]):
        return arma.tahmin(v, g)[0]
    if g.get("spec") and yontem in ("tsls", "binary", "arch"):
        spec, dm, _ = denklem_hazirla(v, g)
        return {"tsls": tsls_calistir, "binary": binary_calistir, "arch": arch_calistir}[yontem](v, g, spec, dm)
    return None


def katsayi_kovaryansi(v: dict, g: dict):
    """Tahmin tablosundaki sırayla katsayı adları ve kovaryans matrisi (EViews: View/Covariance Matrix)."""
    s = ls_disi(v, g)
    if s:
        return [k["ad"] for k in s["katsayilar"] + s.get("varyans_katsayilar", [])], np.asarray(s["_bv"]["V"]).tolist()
    spec, dm, _ = denklem_hazirla(v, g)
    m = hesap.kur(dm, spec["y"], spec["x"], g.get("kovaryans") or "ols", spec["sabit"])
    sira = list(range(m["k"]))
    if spec["sabit"] and spec["sabit_sira"] > 0:
        sira.insert(min(spec["sabit_sira"], m["k"] - 1), sira.pop(0))
    return [m["adlar"][i] for i in sira], m["V"][np.ix_(sira, sira)].tolist()


def resid_yaz(v: dict, dm, spec: dict, artik: list) -> None:
    """EViews gibi: her tahmin workfile'daki resid serisini günceller (kullanılan gözlemler dışı NA)."""
    df = v["df"]
    onceki = ifade._sutun_bul(df, "resid")
    if onceki is not None and onceki not in v["turetilen"]:
        return
    ek = spec["arac"]["adlar"] if spec.get("arac") else []
    kul = dm[list(dict.fromkeys([spec["y"]] + spec["x"] + ek))].apply(pd.to_numeric, errors="coerce").notna().all(axis=1)
    idx = dm.index[kul.to_numpy()]
    if len(idx) != len(artik):
        return
    r = pd.Series(np.nan, index=df.index, dtype=float)
    r.loc[idx] = artik
    df["resid"] = r
    v["turetilen"]["resid"] = {"islev": "resid"}


def tam_sayi(g: dict, anahtar: str, varsayilan: int) -> int:
    v = g.get(anahtar, varsayilan)
    if v is None:
        return varsayilan
    if not isinstance(v, int) or isinstance(v, bool):
        raise hesap.VeriHatasi("Test ayarları tam sayı olmalı.")
    return v


def veri_al(g: dict) -> dict:
    v = VERILER.get(g.get("veri_id"))
    if v is None:
        raise hesap.VeriHatasi("Veri bulunamadı. Veriyi yeniden aç.")
    return v


def _get(yol: str):
    if yol == "/api/ornekler":
        return (200, [{"id": k, "ad": v["ad"], "not": v["not"]} for k, v in ORNEKLER.items()])
    if yol.startswith("/api/ornek/"):
        kimlik = yol.rsplit("/", 1)[1]
        if kimlik not in ORNEKLER:
            return (404, {"hata": "Örnek veri bulunamadı."})
        o = ORNEKLER[kimlik]
        with open(os.path.join(KLASOR, "veri", o["dosya"]), "rb") as f:
            b = f.read()
        return (200, veri_kaydet(b, o["dosya"], o["ad"], ek={"ornek": True, "not": o["not"], "yapi": o.get("yapi"),
                                                                     "panel": o.get("panel"), "yapi_neden": o.get("yapi_neden")}))
    if yol.startswith("/api/veri/"):
        vid = yol.rsplit("/", 1)[1]
        if vid not in VERILER:
            return (404, {"hata": "Veri bulunamadı. Veriyi yeniden aç."})
        return (200, veri_yaniti(vid))
    return (404, {"hata": "Bulunamadı."})


def _post(yol: str, g: dict, ham: bytes | None, dosya_adi: str | None):
    if yol == "/api/veri":
        if ham is None:
            raise hesap.VeriHatasi("Dosya gelmedi.")
        if len(ham) > ENCOK_YUKLEME:
            raise hesap.VeriHatasi("Dosya çok büyük. En fazla 10 MB yüklenebilir.")
        ad = dosya_adi or "yuklenen.xlsx"
        return (200, veri_kaydet(ham, ad, ad))
    if not isinstance(g, dict):
        raise hesap.VeriHatasi("İstek okunamadı.")
    if yol == "/api/excel":
        return 200, excel_kopyasi(veri_al(g))
    if yol == "/api/tani":
        import tani
        panel_kontrol(veri_al(g), g.get("terimler"), g.get("aralik"))
        return 200, tani.calistir(veri_al(g), g)
    if yol == "/api/grup":
        import grup
        return 200, grup.calistir(veri_al(g), g)
    if yol == "/api/ardl":
        import ardl
        return 200, ardl.calistir(veri_al(g), g)
    if yol == "/api/panel":
        import panel
        v = veri_al(g)
        s = panel.calistir(v, g)
        if "veri" not in s:
            s["veri"] = veri_yaniti(g["veri_id"])
        return 200, s
    if yol == "/api/sayfa":
        v = veri_al(g)
        df, bilgi = hesap.veri_oku(v["baytlar"], v["dosya_adi"], g.get("sayfa"))
        v.update({"df": df, "panel": bilgi.get("panel"), "bilgi": bilgi, "turetilen": {}, "filtreler": [], "maske": None, "ayirici": {}, "orneklem": None})
        if "not" in bilgi:   # .wf1: not sayfaya aittir
            v["not"] = bilgi["not"]
        return (200, veri_yaniti(g["veri_id"]))
    if yol == "/api/ayirici":
        v = veri_al(g)
        sutun, mod = g.get("sutun"), g.get("mod")
        if mod not in ("tr", "en"):
            raise hesap.VeriHatasi("Biçim Türkçe (1.234,5) ya da İngilizce (1,234.5) olmalı.")
        belirsiz = v["bilgi"].get("belirsiz", {})
        if not belirsiz or sutun != "*" and sutun not in belirsiz:   # "*": belirsiz sütunların hepsi
            raise hesap.VeriHatasi("Bu sütunun ayırıcısı belirsiz değil.")
        yeni = {**v.get("ayirici", {}), **dict.fromkeys(belirsiz if sutun == "*" else [sutun], mod)}
        df, bilgi = hesap.veri_oku(v["baytlar"], v["dosya_adi"], v["bilgi"]["sayfa"], yeni)
        # yeniden okuma özgün veriyi getirir: üretilen seriler ve filtreler sıfırlanır
        v.update({"df": df, "bilgi": bilgi, "turetilen": {}, "filtreler": [], "maske": None, "ayirici": yeni, "orneklem": None})
        return (200, veri_yaniti(g["veri_id"]))
    if yol == "/api/filtre":
        v = veri_al(g)
        yeni = list(v["filtreler"])
        if g.get("temizle"):
            yeni = []
        elif isinstance(g.get("sil"), int) and not isinstance(g.get("sil"), bool):
            if not 0 <= g["sil"] < len(yeni):
                raise hesap.VeriHatasi("Silinecek koşul bulunamadı.")
            del yeni[g["sil"]]
        else:
            if len(yeni) >= ENCOK_FILTRE:
                raise hesap.VeriHatasi(f"En çok {ENCOK_FILTRE} koşul eklenebilir.")
            kolon, op = g.get("kolon"), g.get("op")
            if kolon not in v["df"].columns:
                raise hesap.VeriHatasi("Koşul için bir sütun seç.")
            ham = pd.to_numeric(v["df"][kolon], errors="coerce")
            if ham.notna().sum() != v["df"][kolon].notna().sum() or not ham.notna().any():
                raise hesap.VeriHatasi(f"{kolon} sayısal bir sütun değil.")
            if op not in ekstra.KUKLA_OP:
                raise hesap.VeriHatasi("Bir karşılaştırma seç.")
            try:
                esik = float(str(g.get("esik")).replace(",", "."))
            except (TypeError, ValueError):
                raise hesap.VeriHatasi("Eşik değeri bir sayı olmalı.")
            yeni.append({"kolon": kolon, "op": op, "esik": esik})
        eski = v["filtreler"]
        v["filtreler"] = yeni
        maske_hesapla(v)
        kalan = len(v["df"]) if v["maske"] is None else int(v["maske"].sum())
        if kalan < 4:
            v["filtreler"] = eski
            maske_hesapla(v)
            raise hesap.VeriHatasi(f"Bu koşullarla yalnız {kalan} gözlem kalıyor. Model için en az 4 gözlem gerekir.")
        return (200, veri_yaniti(g["veri_id"]))
    if yol == "/api/seri":
        v = veri_al(g)
        if v.get("panel") and g.get("islev") in ("trend", "gecikme", "fark", "logfark"):
            raise hesap.VeriHatasi("Gecikme ve farklar için Panel kategorisini kullan.")
        s, meta = ekstra.donustur(analiz(v), g.get("islev"), g.get("kaynak"), g.get("ad"),
                                  tam_sayi(g, "n", 1), g.get("op"), g.get("esik"))
        v["df"][g["ad"].strip()] = s
        v["turetilen"][g["ad"].strip()] = meta
        return (200, veri_yaniti(g["veri_id"]))
    if yol == "/api/seri-sil":
        v = veri_al(g)
        ad = g.get("ad")
        if ad not in v["turetilen"]:
            raise hesap.VeriHatasi("Yalnız eklediğin seriler silinebilir.")
        bagli = [c for c, m in v["turetilen"].items() if m.get("kaynak") == ad or ad in (m.get("kaynaklar") or [])]
        if bagli:
            raise hesap.VeriHatasi(f"{ad} serisinden türetilen seriler var ({', '.join(bagli)}). Önce onları sil.")
        v["df"].drop(columns=[ad], inplace=True)
        del v["turetilen"][ad]
        return (200, veri_yaniti(g["veri_id"]))
    if yol == "/api/tahmin":
        v = veri_al(g)
        nokta = g.get("chow_nokta")
        if nokta is not None and (not isinstance(nokta, int) or isinstance(nokta, bool)):
            raise hesap.VeriHatasi("Kırılma noktası bir gözlem sırası olmalı.")
        s = hesap.tahmin(analiz(v), g.get("y"), g.get("x") or [], g.get("kovaryans") or "ols", nokta,
                         bg_gecikme=tam_sayi(g, "bg_gecikme", 2), arch_gecikme=tam_sayi(g, "arch_gecikme", 1),
                         reset_terim=tam_sayi(g, "reset_terim", 1), donusum=v["turetilen"],
                         veri_turu=g.get("veri_turu") or "zaman", etiket=g.get("etiket") or None)
        return (200, tahmin_ek(s, v))
    if yol == "/api/denklem":
        v = veri_al(g)
        nokta = g.get("chow_nokta")
        if nokta is not None and (not isinstance(nokta, int) or isinstance(nokta, bool)):
            raise hesap.VeriHatasi("Kırılma noktası bir gözlem sırası olmalı.")
        yontem = g.get("yontem") or "ls"
        if yontem == "ls" and any(arma.ayir(g.get("spec"))[1:]):
            s, spec, dm = arma.tahmin(v, g)
            s.pop("_bv")
            tahmin_ek(s, v)
            resid_yaz(v, dm, spec, s["seri"]["artik"])
            s["veri"] = veri_yaniti(g["veri_id"])
            return 200, s
        if yontem not in ("ls", "tsls", "binary", "arch"):
            raise hesap.VeriHatasi("Tahmin yöntemi tanınmadı.")
        spec, dm, duz = denklem_hazirla(v, g)
        if yontem == "arch":
            s = arch_calistir(v, g, spec, dm)
            s.pop("_bv")
            s = tahmin_ek(s, v)
            resid_yaz(v, dm, spec, s["seri"]["artik"])
            s.update({"spec": " ".join(spec["terimler"]), "sabit": spec["sabit"], "orneklem_metin": duz,
                      "komut": f"arch({s['arch_q']},{s['garch_p']}) " + " ".join(spec["terimler"]),
                      "veri": veri_yaniti(g["veri_id"])})
            return (200, s)
        if yontem == "binary":
            s = binary_calistir(v, g, spec, dm)
            s.pop("_bv")
            s = tahmin_ek(s, v)
            resid_yaz(v, dm, spec, s["seri"]["artik"])
            s.update({"spec": " ".join(spec["terimler"]), "sabit": spec["sabit"], "orneklem_metin": duz,
                      "komut": f"binary(d={'l' if s['binary_tur'] == 'logit' else 'n'}) " + " ".join(spec["terimler"]),
                      "veri": veri_yaniti(g["veri_id"])})
            return (200, s)
        if yontem == "tsls":
            s = tsls_calistir(v, g, spec, dm)
            s.pop("_bv")
            s = tahmin_ek(s, v, sirali_mi(v, g))
            resid_yaz(v, dm, spec, s["seri"]["artik"])
            s.update({"spec": " ".join(spec["terimler"]), "sabit": spec["sabit"], "orneklem_metin": duz,
                      "komut": "tsls " + " ".join(spec["terimler"]) + " @ " + spec["arac"]["metin"],
                      "veri": veri_yaniti(g["veri_id"])})
            return (200, s)
        s = hesap.tahmin(dm, spec["y"], spec["x"], g.get("kovaryans") or "ols", nokta, sabit=spec["sabit"],
                         bg_gecikme=tam_sayi(g, "bg_gecikme", 2), arch_gecikme=tam_sayi(g, "arch_gecikme", 1),
                         reset_terim=tam_sayi(g, "reset_terim", 1), donusum=v["turetilen"],
                         veri_turu=veri_turu_bul(v), etiket=etiket_sutunu(v, spec), sabit_sira=spec["sabit_sira"],
                         sirali=sirali_mi(v, g))
        s = tahmin_ek(s, v, sirali_mi(v, g))
        resid_yaz(v, dm, spec, s["seri"]["artik"])
        s.update({"spec": " ".join(spec["terimler"]), "komut": "ls " + " ".join(spec["terimler"]),
                  "sabit": spec["sabit"], "orneklem_metin": duz, "veri": veri_yaniti(g["veri_id"])})
        return (200, s)
    if yol == "/api/seriler":
        v = veri_al(g)
        adlar = g.get("adlar") or []
        if not isinstance(adlar, list) or not adlar or len(adlar) > 30:
            raise hesap.VeriHatasi("En az bir seri seç.")
        df, et = v["df"], wf_etiketler(v)
        kolon = []
        for a in adlar:
            c = ifade._sutun_bul(df, str(a))
            if c is None:
                raise hesap.VeriHatasi(f"{str(a).upper()} adında seri yok.")
            kolon.append(c)
        secili = np.ones(len(df), dtype=bool) if v["maske"] is None else v["maske"]
        sayisal = df[kolon].apply(pd.to_numeric, errors="coerce")[secili]
        ortak = sayisal.notna().all(axis=1)
        etiket = [e for e, s_ in zip(et, secili) if s_]
        yan = {"etiketler": etiket[:ENCOK_SATIR], "toplam_satir": len(etiket), "adlar": kolon,
               "degerler": {c: sayisal[c].tolist()[:ENCOK_SATIR] for c in kolon},
               "istat": {c: ekstra.tanimlayici(sayisal[c]) for c in kolon},
               "ortak_istat": {c: ekstra.tanimlayici(sayisal[c][ortak]) for c in kolon},
               "ortak_gozlem": int(ortak.sum()),
               "korelasyon": (sayisal[ortak].corr().to_numpy().tolist() if len(kolon) > 1 and ortak.sum() > 2 else None),
               "orneklem_metin": (v.get("orneklem") or {}).get("metin") or f"{et[0]} {et[-1]}"}
        return (200, yan)
    if yol == "/api/orneklem":
        v = veri_al(g)
        panel_kontrol(v, g.get("metin"))
        maske, duz = ifade.orneklem_ayristir(v["df"], wf_etiketler(v), g.get("metin") or "@all")
        eski = v.get("orneklem")
        v["orneklem"] = {"metin": duz, "maske": maske}
        maske_hesapla(v)
        kalan = len(v["df"]) if v["maske"] is None else int(v["maske"].sum())
        if kalan < 4:
            v["orneklem"] = eski
            maske_hesapla(v)
            raise hesap.VeriHatasi(f"Bu örneklemde yalnız {kalan} gözlem kalıyor. En az 4 gözlem gerekir.")
        return (200, veri_yaniti(g["veri_id"]))
    if yol == "/api/seri-ifade":
        v = veri_al(g)
        ad, metin = (g.get("ad") or "").strip(), (g.get("ifade") or "").strip()
        panel_kontrol(v, metin)
        if not ifade._AD.fullmatch(ad) or ad.lower() in ("c", "resid") or ad.lower() in ifade.ISLEVLER:
            raise hesap.VeriHatasi("Seri adı harfle başlamalı; harf, rakam ve _ içerebilir (en çok 24). c, resid ve işlev adları kullanılamaz.")
        var = ifade._sutun_bul(v["df"], ad)
        if var is not None and var not in v["turetilen"]:
            raise hesap.VeriHatasi(f"{var} verideki özgün seri; başka bir ad seç.")
        kaynak = set()
        s = ifade.ifade_hesapla(v["df"], metin, kaynak)
        if s.notna().sum() == 0:
            raise hesap.VeriHatasi("Bu ifade hiçbir gözlemde değer üretmiyor (hepsi NA).")
        if var is not None and var != ad:
            v["df"].drop(columns=[var], inplace=True)
            del v["turetilen"][var]
        v["df"][ad] = s
        v["turetilen"][ad] = {"islev": "ifade", "ifade": metin, "kaynaklar": sorted(kaynak - {ad}),
                              "kaynak": (sorted(kaynak)[0] if len(kaynak) == 1 else None)}
        return (200, veri_yaniti(g["veri_id"]))
    if yol == "/api/wald":
        v = veri_al(g)
        s = ls_disi(v, g)
        if s:
            bv, arma_mi = s["_bv"], s.get("yontem") == "arma"
            return 200, ekstra.wald_bv(np.array(bv["b"]), np.array(bv["V"]), bv["df_res"], g.get("kisit") or "",
                                       "opg" if arma_mi else g.get("kovaryans") or "ols")
        if g.get("spec"):
            spec, dm, _ = denklem_hazirla(v, g)
            return (200, ekstra.wald(dm, spec["y"], spec["x"], g.get("kovaryans") or "ols",
                                              g.get("kisit") or "", spec["sabit"], spec["sabit_sira"]))
        return (200, ekstra.wald(analiz(v), g.get("y"), g.get("x") or [], g.get("kovaryans") or "ols",
                                          g.get("kisit") or ""))
    if yol == "/api/kovaryans":
        v = veri_al(g)
        ad, V = katsayi_kovaryansi(v, g)
        return 200, {"adlar": ad, "V": V}
    if yol == "/api/korelogram":
        v = veri_al(g)
        if v.get("panel") or v.get("yapi") == "kesit":
            raise hesap.VeriHatasi("Korelogram için tek bir zaman serisi aç.")
        if g.get("spec"):   # denklemin artık kareleri (Guide II, s. 214)
            s = ls_disi(v, g)
            if s is None:
                spec, dm, _ = denklem_hazirla(v, g)
                s = {"seri": {"artik": hesap.kur(dm, spec["y"], spec["x"], sabit=spec["sabit"])["e"]}}
            return 200, ekstra.korelogram(np.asarray(s["seri"]["artik"])**2, duzeltme=s.get("arma_sayisi", 0))
        sonuc = ekstra.seri_korelogram(v["df"], g.get("seri"), wf_etiketler(v), v["maske"], tam_sayi(g, "derece", 0),
                                       tam_sayi(g, "gecikme", 36))
        simdi = __import__("datetime").datetime.now()
        sonuc["zaman"] = {"tarih": simdi.strftime("%m/%d/%y"), "saat": simdi.strftime("%H:%M")}
        return 200, sonuc
    if yol in ("/api/birimkok", "/api/duraganlik") and veri_al(g).get("panel"):
        raise hesap.VeriHatasi("Birim kök testi için tek bir kesitin zaman serisini aç.")
    if yol == "/api/birimkok":
        v = veri_al(g)
        if v.get("yapi") == "kesit":
            raise hesap.VeriHatasi("Birim kök testi için zaman serisi verisi aç.")
        et = wf_etiketler(v)
        if g.get("test") in ("pp", "dfgls", "ers", "np"):
            sira = np.flatnonzero(v["maske"]) if v["maske"] is not None else np.arange(len(et))
            if len(sira):
                zaman_kontrol(v, et, slice(sira[0], sira[-1]+1))
        if v["maske"] is not None:
            et = [e for e, m in zip(et, v["maske"]) if m]
        sonuc = ekstra.birim_kok(analiz(v), g.get("seri"), g.get("test") or "adf",
                                 tam_sayi(g, "derece", 0), g.get("regresyon") or "c", et,
                                 None if g.get("gecikme") in (None, "", "oto") else tam_sayi(g, "gecikme", 0))
        simdi = __import__("datetime").datetime.now()
        sonuc["zaman"] = {"tarih": simdi.strftime("%m/%d/%y"), "saat": simdi.strftime("%H:%M")}
        return (200, sonuc)
    if yol == "/api/duraganlik":
        v = veri_al(g)
        sayisal = [s["ad"] for s in hesap.veri_ozeti(v["df"], v["turetilen"])["sutunlar"] if s["tur"] == "sayı"]
        return (200, ekstra.duraganlik_ozeti(analiz(v), sayisal))

    return (404, {"hata": "Bulunamadı."})


def isle(yontem: str, yol: str, g: dict | None = None, ham: bytes | None = None, dosya_adi: str | None = None):
    """Tek giriş noktası: (HTTP kodu, JSON'a hazır yanıt). Beklenmeyen istisna günlüğe veri içermeden yazılır."""
    try:
        kod, veri = _get(yol) if yontem == "GET" else _post(yol, g, ham, dosya_adi)
    except hesap.VeriHatasi as e:
        kod, veri = 400, {"hata": str(e)}
    except Exception as e:  # noqa: BLE001
        olay = uuid.uuid4().hex[:8]
        cerceveler = [f"  {os.path.basename(c.filename)}:{c.lineno} {c.name}" for c in traceback.extract_tb(e.__traceback__)]
        GUNLUK.error("olay=%s uc=%s istisna=%s\n%s", olay, yol, type(e).__name__, "\n".join(cerceveler))
        kod, veri = 500, {"hata": f"Hesap sırasında beklenmeyen bir hata oldu. Seçimleri değiştirip yeniden dene. Olay no: {olay}",
                          "olay_no": olay}
    return kod, temizle(veri)
