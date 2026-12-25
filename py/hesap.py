# -*- coding: utf-8 -*-
"""
Ekonometri demosu: hesap katmanı. Saf işlevler, ağ ve dosya yok (veri_oku hariç).

Sayılar EViews'in "Equation" çıktısıyla aynı tanımları kullanır; statsmodels'in varsayılanları
EViews'ten farklı olabildiği için testler ve kovaryans burada elle yazıldı (PLAN.md, doğruluk kuralı).
"""
from __future__ import annotations

import io
import math
import re

import numpy as np
import pandas as pd

from tembel import stats


class VeriHatasi(ValueError):
    """Kullanıcıya olduğu gibi gösterilen Türkçe hata."""


# ---------------------------------------------------------------- veri

_SAYI_DESENI = re.compile(r"^%?\s*[+\-−]?\d[\d.,\s]*%?$")


def _sayiya_cevir(seri: pd.Series, mod: str | None = None, virgul_ondalik: bool = False):
    """
    Metin olarak duran sayıları ("1.234,5", "12,5", "1,234.5", "%3") sayıya çevirir.
    Tüm dolu hücreler çevrilebiliyorsa (Seri, ornek_cift, belirsiz) döner, değilse None.
    `mod` "tr" ya da "en" verilirse ayırıcı biçimi zorlanır. Verilmezse sütun düzeyinde kanıtla kararlaştırılır;
    kesin kanıt yoksa ("1,234" ya da "1.234" gibi) varsayılan seçilir ve `belirsiz` bilgisi döner
    ({"ornek", "tr", "en", "varsayilan"}), kullanıcı sonradan düzeltebilsin diye.
    `virgul_ondalik`: sütunları noktalı virgülle ayrılmış CSV, varsayılan Türkçe biçimdir.
    """
    dolu = seri.dropna()
    if dolu.empty or not dolu.map(lambda s: bool(_SAYI_DESENI.match(str(s).strip()))).all():
        return None
    tr_oy = en_oy = 0          # yalnızca hiçbir kesin kanıt yoksa kullanılır
    kesin = set()
    belirsiz_ornek = None
    for s in dolu:
        if not isinstance(s, str):  # Excel'in sayısal hücreleri biçim hakkında kanıt vermez.
            continue
        t = s.strip().strip("%").strip().replace("−", "-")
        govde = t.lstrip("+-")
        if "," in t and "." in t:
            kesin.add("tr" if t.rfind(",") > t.rfind(".") else "en")
        elif "," in t:
            binlik = re.fullmatch(r"\d{1,3}(,\d{3})+", govde) and not govde.startswith("0")
            if binlik and govde.count(",") == 1:
                en_oy += 1                      # "1,234": İngilizce binlik mi, Türkçe ondalık mı? belirsiz
                belirsiz_ornek = belirsiz_ornek or t
            elif binlik:
                kesin.add("en")                 # "1,234,567": kesin İngilizce binlik
            else:
                kesin.add("tr")                 # "1,5", "0,123", "1,2345": Türkçe ondalık
        elif "." in t:
            binlik = re.fullmatch(r"\d{1,3}(\.\d{3})+", govde) and not govde.startswith("0")
            if binlik and govde.count(".") == 1:
                tr_oy += 1                      # "1.234": Türkçe binlik mi, İngilizce ondalık mı? belirsiz
                belirsiz_ornek = belirsiz_ornek or t
            elif binlik:
                kesin.add("tr")                 # "1.234.567": kesin Türkçe binlik
            else:
                kesin.add("en")                 # "1.5", "0.123": İngilizce ondalık
    if len(kesin) > 1:
        return None  # Çelişen biçimleri tek bir kuralla dönüştürmek değerleri değiştirir.
    varsayilan = next(iter(kesin), "tr" if virgul_ondalik or tr_oy >= en_oy else "en")
    secilen = mod if mod in ("tr", "en") else varsayilan

    def donustur(s, m):
        if pd.isna(s):
            return np.nan
        if not isinstance(s, str):
            return float(s)
        t = s.strip().strip("%").strip().replace("−", "-").replace(" ", "")
        t = t.replace(".", "").replace(",", ".") if m == "tr" else t.replace(",", "")
        try:
            return float(t)
        except ValueError:
            return np.nan

    sonuc = seri.map(lambda s: donustur(s, secilen))
    if sonuc[seri.notna()].isna().any():
        return None
    ornek = (str(dolu.iloc[0]).strip(), f"{sonuc[seri.notna()].iloc[0]:g}")
    belirsiz = None
    if belirsiz_ornek is not None and not kesin:
        belirsiz = {"ornek": belirsiz_ornek, "varsayilan": varsayilan,
                    "tr": f"{donustur(belirsiz_ornek, 'tr'):g}", "en": f"{donustur(belirsiz_ornek, 'en'):g}"}
    return sonuc.astype(float), ornek, belirsiz


def _tarih_etiketi(seri: pd.Series) -> pd.Series:
    """Gerçek Excel tarihlerini dönem etiketine çevirir (çeyrek başları 2010Q1, ay başları 2010-01)."""
    d = pd.to_datetime(seri, errors="coerce")
    ceyrek = d.dropna().map(lambda x: x.day == 1 and x.month in (1, 4, 7, 10)).all()
    ay = d.dropna().map(lambda x: x.day == 1).all()
    gun_yok = d.dropna().map(lambda x: x.hour == 0 and x.minute == 0).all()
    if ceyrek and d.dropna().dt.to_period("Q").is_monotonic_increasing and d.dropna().dt.month.isin([1, 4, 7, 10]).all():
        # aralıklar çeyrek ise çeyrek etiketi
        fark = d.dropna().diff().dropna().dt.days
        if len(fark) and fark.between(88, 93).all():
            return d.dt.to_period("Q").astype(str)
    if ay:
        return d.dt.strftime("%Y-%m")
    return d.dt.strftime("%Y-%m-%d" if gun_yok else "%Y-%m-%d %H:%M")


def _seri_adlari(basliklar: list[str]) -> list[str]:
    """Başlıkları denklemde kullanılabilen seri adlarına çevirir. EViews'in içe aktarması gibi boşluk ve
    işaretler alt çizgi olur: "Dış Ticaret" → Dış_Ticaret, "GSYH (mn $)" → GSYH_mn. Geçerli adlara dokunmaz."""
    import ifade  # ifade de hesap'ı kullanır, bu yüzden burada
    ayrik = {"c", "resid", "and", "or", "if", *ifade.ISLEVLER}
    adlar: list[str] = []
    for i, h in enumerate(basliklar):
        ad = h
        if not ifade._AD.fullmatch(ad):
            ad = re.sub(r"[^A-Za-z0-9ÇĞİÖŞÜçğıöşü]+", "_", ad).strip("_") or f"Sutun{i + 1}"
            ad = ("S" + ad if ad[0].isdigit() else ad)[:24].rstrip("_")
        aday, n = ad, 0
        while aday.lower() in ayrik or aday in adlar or (aday != h and aday in basliklar):
            n += 1
            aday = f"{ad[:24 - len(str(n)) - 1]}_{n}"
        adlar.append(aday)
    return adlar


def _wf1_oku(baytlar: bytes, sayfa: str | None) -> tuple[pd.DataFrame, dict]:
    import wf1
    try:
        df, b = wf1.oku(baytlar, sayfa)
    except wf1.BicimHatasi:
        raise VeriHatasi("Bu .wf1 dosyası okunamadı. EViews’te açılıyorsa File → Save As ile .xlsx olarak kaydedip onu yükle.")
    if not any(pd.api.types.is_numeric_dtype(df[c]) for c in df.columns if c not in ("yil", "obs")):
        raise VeriHatasi(f"{b['sayfa']} sayfasında açılacak seri yok." if sayfa else "Bu EViews dosyasında açılacak seri yok.")
    notlar = []
    if b["baska"]:
        notlar.append("Yalnız seriler alındı. EViews’teki denklem, grafik ve tablolar bu listede yer almaz.")
    if b["alinamayan"]:
        ilk = ", ".join(b["alinamayan"][:4]) + (" …" if len(b["alinamayan"]) > 4 else "")
        notlar.append(f"Değerleri dosyada durmadığı için gelmeyen seriler: {ilk}.")
    return df, {"sayfalar": b["sayfalar"], "sayfa": b["sayfa"], "sayiya_cevrilen": {}, "belirsiz": {}, "ayirici": {},
                "panel": b["panel"], "not": " ".join(notlar) or None}


def veri_oku(baytlar: bytes, dosya_adi: str = "", sayfa: str | None = None,
             ayirici: dict | None = None) -> tuple[pd.DataFrame, dict]:
    """
    .xlsx/.xlsm, EViews .wf1 (ikisinde de sayfa seçilebilir) ya da .csv okur. (df, bilgi) döner;
    bilgi: sayfalar, sayfa, sayiya_cevrilen (sütun → örnek çift), belirsiz (ayırıcısı belirsiz sütunlar),
    ayirici (kullanıcının seçtiği sütun → "tr"/"en"). .wf1'de ayrıca panel ve not.
    """
    ad = (dosya_adi or "").lower()
    if ad.endswith(".wf1"):
        return _wf1_oku(baytlar, sayfa)
    sayfalar: list[str] = []
    virgul_ondalik = False
    try:
        if ad.endswith(".csv"):
            metin = None
            for kodlama in ("utf-8-sig", "cp1254"):
                try:
                    metin = baytlar.decode(kodlama)
                    break
                except UnicodeDecodeError:
                    continue
            if metin is None:
                raise VeriHatasi("CSV dosyasının karakter kodlaması anlaşılamadı. UTF-8 olarak kaydedip yeniden yükle.")
            # Tek sütunlu dosyada pandas başlıktaki bir harfi ayırıcı sanıyor (gelir → geli).
            ilk = [satir for satir in metin.splitlines() if satir.strip()][:2]
            tek_sutun = not any(all(a in satir for satir in ilk) for a in ",;\t|: ")
            virgul_ondalik = all(";" in satir for satir in ilk)   # Excel, virgül ondalıkken sütunları ; ile ayırır
            df = pd.read_csv(io.StringIO(metin), sep="\x1f" if tek_sutun else None, engine="python", dtype=str, header=None)
        else:
            kitap = pd.ExcelFile(io.BytesIO(baytlar))
            sayfalar = [str(s) for s in kitap.sheet_names]
            # İlk açılışta boş sayfalar atlanır, verinin durduğu ilk sayfa gelir.
            for secilen in [sayfa] if sayfa in sayfalar else sayfalar:
                df = kitap.parse(secilen, header=None)
                if len(df.dropna(how="all")) > 1:
                    break
            else:
                secilen = sayfa if sayfa in sayfalar else sayfalar[0]
            sayfa = secilen
    except VeriHatasi:
        raise
    except Exception:
        raise VeriHatasi("Dosya bir Excel çalışma kitabı ya da CSV gibi açılamadı. .xlsx veya .csv dosyası yükle.")
    df = df.dropna(how="all").dropna(axis=1, how="all")
    if df.shape[0] < 2 or df.shape[1] == 0:
        yer = f"“{sayfa}” sayfası" if sayfalar else "Dosya"
        raise VeriHatasi(f"{yer} boş ya da yalnız başlık satırı var. Veri ilk satırda sütun adlarıyla başlamalı, altında gözlemler olmalı.")
    # ilk satır başlıktır; yinelenen adları pandas gizlice yeniden adlandırmasın diye elle ayrılır
    basliklar = [f"Sutun{i + 1}" if pd.isna(h) else str(h).strip() for i, h in enumerate(df.iloc[0])]
    if len(set(basliklar)) != len(basliklar):
        raise VeriHatasi("Aynı adı taşıyan sütunlar var. Her sütuna ayrı bir ad ver.")
    basliklar = _seri_adlari(basliklar)
    df = df.iloc[1:].reset_index(drop=True)
    df.columns = basliklar
    df = df.infer_objects()

    cevrilen: dict[str, list[str]] = {}
    belirsizler: dict[str, dict] = {}
    ayirici = ayirici or {}
    for c in list(df.columns):
        if pd.api.types.is_datetime64_any_dtype(df[c]):
            df[c] = _tarih_etiketi(df[c])
        elif df[c].dtype == object:
            r = _sayiya_cevir(df[c], ayirici.get(c), virgul_ondalik)
            if r is not None:
                df[c], ornek, belirsiz = r
                cevrilen[c] = list(ornek)
                if belirsiz is not None:
                    belirsizler[c] = belirsiz
    return df, {"sayfalar": sayfalar, "sayfa": sayfa, "sayiya_cevrilen": cevrilen, "belirsiz": belirsizler,
                "ayirici": dict(ayirici)}


_KIMLIK_ADLARI = ("OBS", "ID", "NO", "SIRA", "SIRANO", "SIRA_NO", "GOZLEM", "GÖZLEM", "INDEX", "ROW", "SATIR")
_DONEM_ADLARI = ("YIL", "YEAR", "YR", "DONEM", "DÖNEM", "TARIH", "DATE", "PERIOD")
_DONEM_METIN = re.compile(r"^\d{4}(?:[QqMmSs]\d{1,2}|[-/.:]\d{1,2})?$")
_GUN_METIN = re.compile(r"^\d{4}-\d{2}-\d{2}$")


def _artan_tam_sayi(v: pd.Series) -> bool:
    v = pd.to_numeric(v, errors="coerce")
    return bool(len(v) > 1 and v.notna().all() and (v == v.round()).all() and v.is_unique and v.is_monotonic_increasing)


def sutun_rolu(ad: str, seri: pd.Series, tur: str) -> str:
    """Sütunun modeldeki yeri. kimlik: gözlem numarası; donem: tarih/yıl; degisken: modelde kullanılabilir seri;
    etiket: tekrarsız metin (ülke adı gibi); metin: öteki metin. Ad ve değer birlikte bakılır: değeri 1…n olan bir
    TREND serisi kimlik sayılmaz."""
    buyuk = str(ad).strip().upper()
    if tur == "sayı":
        if buyuk in _DONEM_ADLARI and _artan_tam_sayi(seri):
            v = pd.to_numeric(seri, errors="coerce")
            if v.min() >= 1000 and v.max() <= 3000:
                return "donem"
        if buyuk in _KIMLIK_ADLARI + _DONEM_ADLARI and _artan_tam_sayi(seri):
            return "kimlik"
        # başlıksız ya da başka adlı yıl sütunu (ör. boş başlık -> Sutun1): ardışık yıllar 1800–2100
        if _artan_tam_sayi(seri):
            v = pd.to_numeric(seri, errors="coerce")
            if len(v) >= 5 and v.min() >= 1800 and v.max() <= 2100 and (v.diff().dropna() == 1).all():
                return "donem"
        return "degisken"
    dolu = seri.dropna().astype(str).str.strip()
    if len(dolu) and dolu.is_unique:
        if len(dolu) == len(seri) > 1 and dolu.is_monotonic_increasing and dolu.map(lambda s: bool(_GUN_METIN.match(s))).all():
            return "donem"                       # günlük ve haftalık veri: eskiden yeniye sıralı tarihler
        return "donem" if dolu.map(lambda s: bool(_DONEM_METIN.match(s))).all() else "etiket"
    return "metin"


def veri_yapisi(sutunlar: list) -> tuple:
    """Veri türü önerisi: dönem sütunu varsa zaman serisi, yoksa öneri yok (öğrenci seçer)."""
    for s in sutunlar:
        if s.get("rol") == "donem":
            return "zaman", f"{s['ad']} sütunu dönem gibi görünüyor, zaman serisi seçildi."
    return None, None


def veri_ozeti(df: pd.DataFrame, turetilen: dict | None = None, maske=None) -> dict:
    """Sütun türleri ve rolleri; sayısal sütunlar için analiz örnekleminde (maske) gözlem, ortalama, en az, en çok."""
    turetilen = turetilen or {}
    sutunlar = []
    for c in df.columns:
        if pd.api.types.is_numeric_dtype(df[c]) and not pd.api.types.is_bool_dtype(df[c]):
            tur = "sayı"
        else:
            sayisal = pd.to_numeric(df[c], errors="coerce")
            tur = "sayı" if df[c].notna().any() and sayisal.notna().sum() == df[c].notna().sum() else "metin"
        s = {"ad": c, "tur": tur, "eksik": int(df[c].isna().sum()), "rol": sutun_rolu(c, df[c], tur)}
        if tur == "sayı":
            v = pd.to_numeric(df[c] if maske is None else df[c][maske], errors="coerce").dropna()
            s.update({"dolu": int(len(v)), "ort": float(v.mean()) if len(v) else None,
                      "enaz": float(v.min()) if len(v) else None, "encok": float(v.max()) if len(v) else None})
        if c in turetilen:
            s["turetilmis"] = turetilen[c]
            s["rol"] = "degisken"
        sutunlar.append(s)
    return {"sutunlar": sutunlar, "satir_sayisi": int(df.shape[0])}


def veri_onizleme(df: pd.DataFrame, adet: int = 12) -> list[list]:
    kesit = df.head(adet)
    return [[None if (isinstance(v, float) and math.isnan(v)) else v for v in satir]
            for satir in kesit.astype(object).where(kesit.notna(), None).values.tolist()]


# ---------------------------------------------------------------- yardımcılar

class TekilHata(np.linalg.LinAlgError):
    """Regresyon matrisi tam sıralı değil (bir sütun sabit ya da başkalarının birleşimi)."""


class TanimsizHata(ValueError):
    """Test istatistiği ya da p-değeri tanımsız (NaN/sonsuz)."""


def _sutun_olcegi(M: np.ndarray) -> np.ndarray:
    """Sütun normları; sıfır sütun için 1. Birimleri çok farklı sütunlarda sıra/çözüm kararlı olsun diye."""
    d = np.sqrt((M ** 2).sum(axis=0))
    d[d == 0] = 1.0
    return d


def _sira(M: np.ndarray) -> int:
    """Sütunlar kendi normuna bölünerek hesaplanan sıra: ölçekten bağımsız (1e-6 ile 1e12 aynı veride sorun çıkarmaz)."""
    return int(np.linalg.matrix_rank(M / _sutun_olcegi(M)))


def _xtx_ters(X: np.ndarray) -> np.ndarray:
    """(X'X)^-1, sütunlar normlandıktan sonra hesaplanıp geri ölçeklenir (X'X'in doğrudan tersi ölçekte bozulur)."""
    d = _sutun_olcegi(X)
    Xs = X / d
    # Normal denklemler kötü koşullu yardımcı modellerde basamak kaybettirir.
    # Xs = QR ise (Xs'Xs)^-1 = R^-1 (R^-1)'.
    ri = np.linalg.inv(np.linalg.qr(Xs, mode="r"))
    return (ri @ ri.T) / np.outer(d, d)


def _ols(y: np.ndarray, X: np.ndarray):
    d = _sutun_olcegi(X)
    bs, _, sira, _ = np.linalg.lstsq(X / d, y, rcond=None)
    if sira < X.shape[1]:
        raise TekilHata("Regresyon matrisi tekil.")
    b = bs / d
    e = y - X @ b
    return b, e, float(e @ e)


def _r2(y: np.ndarray, ssr: float, sabit_var: bool) -> float:
    if sabit_var:
        tss = float(((y - y.mean()) ** 2).sum())
    else:
        tss = float((y ** 2).sum())
    return 1.0 - ssr / tss if tss > 0 else float("nan")


def _p_yaz(p: float) -> str:
    """p-değeri yazımı: iki ondalık; 0,045–0,055 arasında (sınır civarı) üç ondalık."""
    return _tr(p, 3 if 0.045 <= p <= 0.055 else 2)


def _hesaplanamadi(kod: str, konu: str, ad: str, neden: str) -> dict:
    """Hesaplanamayan test: listeden sessizce düşmez, nedeniyle birlikte "yok" durumunda kalır."""
    return {"kod": kod, "konu": konu, "ad": ad, "istatistik": None, "deger": None, "p": None, "dagilim": None,
            "ikinci": None, "durum": "yok", "neden": neden, "ek": {}}


def _durum(p: float) -> str:
    if p >= 0.10:
        return "geçti"
    if p >= 0.05:
        return "sınırda"
    return "kaldı"


def newey_west_bant(T: int) -> int:
    """EViews: sabit bant genişliği int(4 (T/100)^(2/9))."""
    return int(4 * (T / 100.0) ** (2.0 / 9.0))


def _hac_kov(X: np.ndarray, e: np.ndarray, bant: int, df_duzeltme: bool = True) -> np.ndarray:
    """
    Bartlett çekirdekli Newey-West. EViews'te bant genişliği b için ağırlık 1 - j/b, j = 1..(b-1):
    (X'X)^-1 S (X'X)^-1, S = G0 + sum w_j (Gj + Gj'), isteğe bağlı T/(T-k) düzeltmesi.
    Not: EViews'in tam ağırlık tanımı referans çıktıyla sınanmadı (EKSIKLER.md, A1).
    """
    T, k = X.shape
    xe = X * e[:, None]
    S = xe.T @ xe
    for j in range(1, bant):
        w = 1.0 - j / bant
        G = xe[j:].T @ xe[:-j]
        S += w * (G + G.T)
    XtXi = _xtx_ters(X)
    V = XtXi @ S @ XtXi
    if df_duzeltme:
        V = V * T / (T - k)
    return V


def _white_kov(X: np.ndarray, e: np.ndarray, df_duzeltme: bool = True) -> np.ndarray:
    """
    White değişen varyansa dayanıklı kovaryans: (X'X)^-1 X' diag(e²) X (X'X)^-1, isteğe bağlı T/(T-k) (HC1).
    EViews'in "White" seçeneği varsayılan olarak d.f. düzeltmesiyle HC1 verir (EViews karşılaştırması yapılmadı).
    """
    T, k = X.shape
    XtXi = _xtx_ters(X)
    V = XtXi @ ((X * (e ** 2)[:, None]).T @ X) @ XtXi
    return V * T / (T - k) if df_duzeltme else V


_YIL_ADLARI = ("YIL", "YEAR", "DONEM", "DÖNEM", "TARIH", "DATE", "OBS")


def _etiket_yaz(v) -> str:
    try:
        if float(v).is_integer():
            return str(int(v))
    except (TypeError, ValueError):
        pass
    return str(v)


# ---------------------------------------------------------------- model kurulumu

def kur(df: pd.DataFrame, y: str, x: list[str], kovaryans: str = "ols", sabit: bool = True,
        etiket: str | None = None) -> dict:
    """Doğrulama + tahmin. Hem tahmin() hem de Wald gibi sonradan çalışan işlevler bunu kullanır."""
    if not y:
        raise VeriHatasi("Bağımlı değişkeni seç.")
    if y not in df.columns:
        raise VeriHatasi(f"Bağımlı değişken bulunamadı: {y}.")
    if not x:
        raise VeriHatasi("En az bir açıklayıcı değişken seç.")
    if y in x:
        raise VeriHatasi("Bağımlı değişken aynı zamanda açıklayıcı olamaz.")
    if len(set(x)) != len(x):
        raise VeriHatasi("Aynı değişken iki kez seçilmiş.")
    for c in [y] + x:
        if c not in df.columns:
            raise VeriHatasi(f"Sütun bulunamadı: {c}.")
        if pd.to_numeric(df[c], errors="coerce").notna().sum() != df[c].notna().sum():
            raise VeriHatasi(f"{c} sütunu sayı olmayan değerler içeriyor. Modelde yalnız sayısal sütunlar kullanılır.")
        if sutun_rolu(c, df[c], "sayı") == "kimlik":
            raise VeriHatasi(f"{c} gözlem numarası, modele girmez.")
    if kovaryans not in ("ols", "nw", "white"):
        raise VeriHatasi("Kovaryans seçeneği tanınmadı.")

    sayisal = df[[y] + x].apply(pd.to_numeric, errors="coerce")
    tam = sayisal.notna().all(axis=1).to_numpy()
    cikarilan = int((~tam).sum())
    d = sayisal[tam]
    T = int(d.shape[0])
    adlar = (["C"] if sabit else []) + list(x)
    k = len(adlar)
    if T <= k + 2:
        raise VeriHatasi(f"Gözlem sayısı ({T}) bu model için yetmiyor. En az {k + 3} gözlem gerekir.")

    yv = d[y].to_numpy(float)
    Xm = d[x].to_numpy(float)
    X = np.column_stack([np.ones(T), Xm]) if sabit else Xm
    if _sira(X) < k:
        raise VeriHatasi("Açıklayıcı değişkenler birbirinin doğrusal birleşimi (tam çoklu doğrusallık). Birini çıkar.")

    modelde = [y] + x
    etiket_not = None
    etiketler = None
    if etiket is not None:
        if etiket not in df.columns:
            raise VeriHatasi(f"Etiket sütunu bulunamadı: {etiket}.")
        if etiket in modelde:
            raise VeriHatasi("Etiket sütunu modelde kullanılan bir değişken olamaz.")
        kolon = df.loc[tam, etiket]
        if kolon.isna().any():
            raise VeriHatasi(f"{etiket} sütununda boş hücre var, etiket olarak kullanılamaz.")
        etiketler = [_etiket_yaz(v) for v in kolon.tolist()]
    else:
        gerekceler = []
        for c in df.columns:
            if c in modelde:
                continue
            kolon = df.loc[tam, c]
            if not pd.api.types.is_numeric_dtype(df[c]):
                if kolon.notna().all() and pd.to_numeric(kolon, errors="coerce").isna().any():
                    etiketler = [str(v) for v in kolon.tolist()]
                    break
                if df[c].notna().any() and kolon.isna().any():
                    gerekceler.append(f"{c} sütunu dönem etiketi olabilirdi ama {int(kolon.isna().sum())} hücresi boş; "
                                      "gözlem numarası kullanıldı.")
        if etiketler is None:
            for c in df.columns:
                if c in modelde or c.upper() not in _YIL_ADLARI:
                    continue
                v = pd.to_numeric(df.loc[tam, c], errors="coerce")
                if v.notna().all() and (v == v.round()).all() and v.is_monotonic_increasing and v.is_unique:
                    etiketler = [str(int(a)) for a in v.tolist()]
                    gerekceler = []
                    break
                gerekceler.append(f"{c} sütunu dönem etiketi olabilirdi ama artan tam sayılardan oluşmuyor; "
                                  "gözlem numarası kullanıldı.")
        if etiketler is None:
            etiketler = [str(i + 1) for i in range(T)]
            etiket_not = gerekceler[0] if gerekceler else None

    if np.ptp(yv) == 0:
        raise VeriHatasi("Bağımlı değişken sabit (bütün gözlemlerde aynı değer). Regresyon anlamsız.")
    b, e, ssr = _ols(yv, X)
    tss = float(((yv - yv.mean()) ** 2).sum()) if sabit else float((yv ** 2).sum())
    if tss > 0 and ssr / tss < 1e-12:
        raise VeriHatasi("Model veriyi birebir açıklıyor (R² = 1). Test istatistikleri tanımsız. Veriyi kontrol et.")
    df_res = T - k
    ser2 = ssr / df_res
    bant = newey_west_bant(T)
    if kovaryans == "nw":
        V = _hac_kov(X, e, bant + 1)
    elif kovaryans == "white":
        V = _white_kov(X, e)
    else:
        V = ser2 * _xtx_ters(X)
    return {"y": y, "x": list(x), "yv": yv, "X": X, "adlar": adlar, "etiketler": etiketler, "T": T, "k": k,
            "b": b, "e": e, "ssr": ssr, "yhat": X @ b, "V": V, "df_res": df_res, "ser2": ser2,
            "cikarilan": cikarilan, "bant": bant, "kovaryans": kovaryans, "sabit": sabit, "etiket_not": etiket_not}


def _vif(X: np.ndarray, sabit: bool) -> list:
    """
    Merkezli VIF (EViews "Centered VIF"): 1/(1-R²_j), R²_j = j. sütunun ötekiler (sabit dahil) üzerine regresyonu.
    Tek açıklayıcı + sabit: R² = 0, VIF = 1. Sabitsiz modelde merkezli VIF tanımsız (None).
    """
    k = X.shape[1]
    kol = list(range(1, k)) if sabit else list(range(k))
    if not sabit:
        return [None] * len(kol)
    if len(kol) < 2:
        return [1.0] * len(kol)
    sonuc = []
    for j in kol:
        diger = [i for i in range(k) if i != j]
        try:
            _, _, ssr_j = _ols(X[:, j], X[:, diger])
        except np.linalg.LinAlgError:
            sonuc.append(float("inf"))
            continue
        r2 = _r2(X[:, j], ssr_j, sabit)
        sonuc.append(float("inf") if r2 >= 1 - 1e-12 else 1.0 / (1.0 - r2))
    return sonuc


# ---------------------------------------------------------------- tahmin

def tahmin(df: pd.DataFrame, y: str, x: list[str], kovaryans: str = "ols",
           chow_nokta: int | None = None, sabit: bool = True,
           bg_gecikme: int = 2, arch_gecikme: int = 1, reset_terim: int = 1,
           donusum: dict | None = None, veri_turu: str = "zaman", etiket: str | None = None,
           sabit_sira: int = 0, sirali: bool = False) -> dict:
    """sirali: dönem sütunu olmayan dosyada sıraya dayanan testler de istenir. EViews gibi dosyadaki sıra kullanılır."""
    if veri_turu not in ("zaman", "kesit"):
        raise VeriHatasi("Veri türü zaman serisi ya da kesit olmalı.")
    if veri_turu == "kesit" and kovaryans == "nw" and not sirali:
        raise VeriHatasi("Newey-West zaman serisi içindir. Kesit veride White standart hatalarını seç.")
    for ad, v, lo, hi in (("Breusch-Godfrey gecikmesi", bg_gecikme, 1, 12),
                          ("ARCH gecikmesi", arch_gecikme, 1, 12),
                          ("RESET terim sayısı", reset_terim, 1, 3)):
        if not isinstance(v, int) or isinstance(v, bool) or not lo <= v <= hi:
            raise VeriHatasi(f"{ad} {lo} ile {hi} arasında bir tam sayı olmalı.")
    m = kur(df, y, x, kovaryans, sabit, etiket)
    T, k, b, e, ssr, V, df_res = m["T"], m["k"], m["b"], m["e"], m["ssr"], m["V"], m["df_res"]
    yv, X, yhat, adlar = m["yv"], m["X"], m["yhat"], m["adlar"]
    if T <= k + bg_gecikme + 1 or T <= 2 * arch_gecikme + 3:
        raise VeriHatasi("Gözlem sayısı seçilen test gecikmeleri için yetmiyor. Gecikmeleri küçült.")

    se = np.sqrt(np.diag(V))
    t = b / se
    p = 2 * stats.t.sf(np.abs(t), df_res)
    kritik = stats.t.ppf(0.975, df_res)

    r2 = _r2(yv, ssr, sabit)
    r2d = 1 - (1 - r2) * (T - 1) / df_res if sabit else 1 - (1 - r2) * T / df_res

    # EViews (Users Guide II s. 56): dayanıklı standart hatalarda hem olağan F-statistic hem de
    # dayanıklı kovaryansla Wald F-statistic raporlanır.
    wald_f = wald_f_p = None
    if sabit and k > 1:
        F = float((r2 / (k - 1)) / ((1 - r2) / df_res))
        F_p = float(stats.f.sf(F, k - 1, df_res))
        if kovaryans != "ols":
            R = np.zeros((k - 1, k))
            R[:, 1:] = np.eye(k - 1)
            rb = R @ b
            W = rb @ np.linalg.solve(R @ V @ R.T, rb)
            wald_f = float(W / (k - 1))
            wald_f_p = float(stats.f.sf(wald_f, k - 1, df_res))
        F_ad = "F-statistic"
    else:
        F, F_p, F_ad = float("nan"), float("nan"), "F-statistic"

    ll = -T / 2.0 * (1 + math.log(2 * math.pi) + math.log(ssr / T))
    aic = -2 * ll / T + 2 * k / T
    sc = -2 * ll / T + k * math.log(T) / T
    hq = -2 * ll / T + 2 * k * math.log(math.log(T)) / T
    dw = float(np.sum(np.diff(e) ** 2) / ssr)

    ozet = {
        "r2": r2, "r2_duz": r2d, "ser": math.sqrt(m["ser2"]), "ssr": ssr, "ll": ll,
        "f": F, "f_p": F_p, "f_ad": F_ad, "wald_f": wald_f, "wald_f_p": wald_f_p,
        "ort_y": float(yv.mean()), "sd_y": float(yv.std(ddof=1)),
        "aic": aic, "sc": sc, "hq": hq, "dw": dw,
    }

    vif = _vif(X, sabit)
    vif_harita = dict(zip(x, vif))
    # EViews "Uncentered VIF": [(X'X)^-1]_jj * (x_j'x_j), sabit terim dahil
    vif_merkezsiz = np.diag(_xtx_ters(X)) * (X ** 2).sum(axis=0)
    katsayilar = []
    for i, ad in enumerate(adlar):
        katsayilar.append({
            "ad": ad, "katsayi": float(b[i]), "se": float(se[i]), "t": float(t[i]), "p": float(p[i]),
            "alt": float(b[i] - kritik * se[i]), "ust": float(b[i] + kritik * se[i]),
            "kat_var": float(V[i, i]), "vif": vif_harita.get(ad), "vif_merkezsiz": float(vif_merkezsiz[i]),
        })
    if sabit and 0 < sabit_sira:  # EViews: "y x1 x2 c" -> C tabloda son satır, C(i) numaraları spesifikasyon sırası
        katsayilar.insert(min(sabit_sira, len(katsayilar) - 1), katsayilar.pop(0))

    testler = artik_testleri(yv, X, e, ssr, b, yhat, chow_nokta, m["etiketler"],
                             bg_gecikme, arch_gecikme, reset_terim, kesit=(veri_turu == "kesit"), adlar=adlar)

    sonuc = {
        "bagimli": y,
        "x": list(x),
        "yontem": "En küçük kareler (OLS)",
        "kovaryans": kovaryans,
        "kovaryans_ad": {"nw": "HAC standart hatalar ve kovaryans (Newey-West)",
                         "white": "White dayanıklı standart hatalar ve kovaryans (HC1)",
                         "ols": "Sıradan standart hatalar"}[kovaryans],
        "veri_turu": veri_turu,
        "nw_bant": m["bant"],
        "orneklem": [m["etiketler"][0], m["etiketler"][-1]],
        "gozlem": T,
        "cikarilan": m["cikarilan"],
        "denklem": f"{y} = " + " + ".join(adlar),
        "ozet": ozet,
        "katsayilar": katsayilar,
        "testler": testler,
        "test_ayar": {"bg": bg_gecikme, "arch": arch_gecikme, "reset": reset_terim},
        "seri": {"etiket": m["etiketler"], "gercek": yv.tolist(), "uydurulan": yhat.tolist(), "artik": e.tolist()},
        "sabit": sabit,
    }
    if sirali and veri_turu == "kesit":   # Model sağlığına ve yoruma girmez, yalnız istenen tabloda görünür
        sonuc["sira_testleri"] = [z for z in artik_testleri(yv, X, e, ssr, b, yhat, chow_nokta, m["etiketler"], bg_gecikme, arch_gecikme,
                                                            reset_terim, adlar=adlar) if z["kod"] in ("bg", "arch", "chow")]
    cow = next((z for z in testler if z["kod"] == "chow"), None)
    sonuc["chow_not"] = cow["ek"].get("not") if cow else None
    sonuc["etiket_not"] = m["etiket_not"]
    hesap_testler = [z for z in testler if z["durum"] != "yok"]
    sonuc["saglik"] = {
        "gecti": sum(1 for z in testler if z["durum"] == "geçti"),
        "sinirda": sum(1 for z in testler if z["durum"] == "sınırda"),
        "kaldi": sum(1 for z in testler if z["durum"] == "kaldı"),
        "hesaplanamadi": len(testler) - len(hesap_testler),
        "toplam": len(hesap_testler),
    }
    sonuc["yorum"] = yorum_uret(sonuc, donusum or {})
    return sonuc


# ---------------------------------------------------------------- artık testleri

def _yardimci_r2(zy: np.ndarray, Z: np.ndarray, sabit_var: bool = True):
    b, ee, ssr = _ols(zy, Z)
    return _r2(zy, ssr, sabit_var), ssr


def _regresyon_ozeti(yv: np.ndarray, X: np.ndarray, adlar: list) -> dict:
    """
    EViews "Test Equation" bloğu için olağan EKK özeti: katsayı tablosu + alt istatistikler
    (Users Guide II s. 237 örneğindeki satırlar). Yardımcı regresyonlar sıradan standart hatayla raporlanır.
    """
    T, k = X.shape
    b, e, ssr = _ols(yv, X)
    sabit_var = bool(np.allclose(X[:, 0], 1.0))
    V = (ssr / (T - k)) * _xtx_ters(X)
    se = np.sqrt(np.diag(V))
    t = b / se
    p = 2 * stats.t.sf(np.abs(t), T - k)
    r2 = _r2(yv, ssr, sabit_var)
    r2d = 1 - (1 - r2) * (T - 1) / (T - k) if sabit_var else 1 - (1 - r2) * T / (T - k)
    ll = -T / 2.0 * (1 + math.log(2 * math.pi) + math.log(ssr / T))
    f = f_p = None
    if sabit_var and k > 1 and r2 < 1:
        f = float((r2 / (k - 1)) / ((1 - r2) / (T - k)))
        f_p = float(stats.f.sf(f, k - 1, T - k))
    return {
        "gozlem": T,
        "katsayilar": [{"ad": a, "katsayi": float(b[i]), "se": float(se[i]), "t": float(t[i]), "p": float(p[i])}
                       for i, a in enumerate(adlar)],
        "ozet": {"r2": r2, "r2_duz": r2d, "ser": math.sqrt(ssr / (T - k)), "ssr": ssr, "ll": ll,
                 "f": f, "f_p": f_p, "ort_y": float(yv.mean()), "sd_y": float(yv.std(ddof=1)),
                 "aic": -2 * ll / T + 2 * k / T, "sc": -2 * ll / T + k * math.log(T) / T,
                 "hq": -2 * ll / T + 2 * k * math.log(math.log(T)) / T,
                 "dw": float(np.sum(np.diff(e) ** 2) / ssr)},
    }


def _olcekli_es(e2: np.ndarray, ssr_yardimci: float, sigma2: float, df: int) -> dict:
    """Scaled explained SS = açıklanan kareler toplamı / (2·σ̂⁴), σ̂² = SSR/T (özgün BP istatistiği), χ²(df)."""
    es = float(((e2 - e2.mean()) ** 2).sum()) - ssr_yardimci
    deger = es / (2.0 * sigma2 ** 2)
    return {"deger": deger, "p": float(stats.chi2.sf(deger, df)), "df": df}


def _guvenli(out: list, kod: str, konu: str, ad: str, fn,
             tekil_neden: str = "Yardımcı regresyonda matris tekil: bir değişken sabit kaldı ya da değişkenler birbirine bağlı.") -> None:
    """
    Bir alt testi hesaplar; tekillik ya da tanımsız istatistikte yalnız o test "hesaplanamadı" olur (nedeniyle),
    model sonucu, öteki testler ve yorum etkilenmez.
    """
    try:
        out.append(fn())
    except np.linalg.LinAlgError:
        out.append(_hesaplanamadi(kod, konu, ad, tekil_neden))
    except ZeroDivisionError:
        out.append(_hesaplanamadi(kod, konu, ad, "Yardımcı regresyon veriyi birebir açıkladı (R² = 1), istatistik tanımsız."))
    except TanimsizHata:
        out.append(_hesaplanamadi(kod, konu, ad, "İstatistik tanımsız çıktı (sonsuz ya da sayı değil)."))


def artik_testleri(y, X, e, ssr, b, yhat, chow_nokta, etiketler,
                   bg_gecikme: int = 2, arch_gecikme: int = 1, reset_terim: int = 1, kesit: bool = False,
                   adlar: list | None = None) -> list[dict]:
    T, k = X.shape
    adlar = list(adlar) if adlar else [f"X{i}" for i in range(k)]
    sabit_var = bool(np.allclose(X[:, 0], 1.0))
    out: list[dict] = []
    e2 = e ** 2

    # Breusch-Godfrey: e'yi X ve gecikmeli e'lere (öncül sıfır) bağla. Kesit veride gözlem sırası anlamsız: atlanır.
    if not kesit:
        def bg():
            L = np.column_stack([np.concatenate([np.zeros(j), e[:-j]]) for j in range(1, bg_gecikme + 1)])
            Z = np.column_stack([X, L])
            r2a, ssr_u = _yardimci_r2(e, Z, sabit_var)
            lm = T * r2a
            f = ((ssr - ssr_u) / bg_gecikme) / (ssr_u / (T - k - bg_gecikme))
            denklem = _regresyon_ozeti(e, Z, adlar + [f"RESID(-{j})" for j in range(1, bg_gecikme + 1)])
            denklem.update({"bagimli": "RESID", "not": "Presample missing value lagged residuals set to zero."})
            return _test("bg", "Seri korelasyon", f"Breusch-Godfrey LM, {bg_gecikme} gecikme",
                         "Obs*R-squared", lm, float(stats.chi2.sf(lm, bg_gecikme)), f"Ki-kare({bg_gecikme})",
                         "F-statistic", float(f), float(stats.f.sf(f, bg_gecikme, T - k - bg_gecikme)),
                         f"F({bg_gecikme}, {T - k - bg_gecikme})", ek={"denklem": denklem})
        _guvenli(out, "bg", "Seri korelasyon", f"Breusch-Godfrey LM, {bg_gecikme} gecikme", bg)

    if k > 1:
        def bpg():
            r2b, ssr_b = _yardimci_r2(e2, X, sabit_var)
            lm = T * r2b
            dfb = k - 1
            fb = (r2b / dfb) / ((1 - r2b) / (T - k))
            den = _regresyon_ozeti(e2, X, adlar)
            den["bagimli"] = "RESID^2"
            return _test("bpg", "Değişen varyans", "Breusch-Pagan-Godfrey",
                         "Obs*R-squared", lm, float(stats.chi2.sf(lm, dfb)), f"Ki-kare({dfb})",
                         "F-statistic", float(fb), float(stats.f.sf(fb, dfb, T - k)), f"F({dfb}, {T - k})",
                         ek={"denklem": den, "olcekli": _olcekli_es(e2, ssr_b, ssr / T, dfb)})
        _guvenli(out, "bpg", "Değişen varyans", "Breusch-Pagan-Godfrey", bpg)

        Xn = X[:, 1:] if sabit_var else X
        xad = adlar[1:] if sabit_var else adlar
        cols, wad = [np.ones(T)], ["C"]
        for i in range(Xn.shape[1]):
            cols.append(Xn[:, i]); wad.append(xad[i])
            cols.append(Xn[:, i] ** 2); wad.append(f"{xad[i]}^2")
            for j in range(i + 1, Xn.shape[1]):
                cols.append(Xn[:, i] * Xn[:, j]); wad.append(f"{xad[i]}*{xad[j]}")
        W = np.column_stack(cols)
        keep = []
        for i in range(W.shape[1]):
            if _sira(W[:, keep + [i]]) == len(keep) + 1:
                keep.append(i)
        W = W[:, keep]
        wad = [wad[i] for i in keep]
        dfw = W.shape[1] - 1
        if not (dfw >= 1 and T > W.shape[1] + 1):
            out.append(_hesaplanamadi("white", "Değişen varyans", "White (çapraz terimli)",
                                      f"Yardımcı regresyonda {W.shape[1]} sütun var, gözlem sayısı ({T}) yetmiyor."))
        else:
            def white():
                r2w, ssr_w = _yardimci_r2(e2, W, True)
                lm = T * r2w
                fw = (r2w / dfw) / ((1 - r2w) / (T - W.shape[1]))
                den = _regresyon_ozeti(e2, W, wad)
                den["bagimli"] = "RESID^2"
                return _test("white", "Değişen varyans", "White (çapraz terimli)",
                             "Obs*R-squared", lm, float(stats.chi2.sf(lm, dfw)), f"Ki-kare({dfw})",
                             "F-statistic", float(fw), float(stats.f.sf(fw, dfw, T - W.shape[1])),
                             f"F({dfw}, {T - W.shape[1]})",
                             ek={"denklem": den, "olcekli": _olcekli_es(e2, ssr_w, ssr / T, dfw)})
            _guvenli(out, "white", "Değişen varyans", "White (çapraz terimli)", white)

    if not kesit:
        q = arch_gecikme
        n_a = T - q

        def arch():
            Za = np.column_stack([np.ones(n_a)] + [e2[q - j:T - j] for j in range(1, q + 1)])
            r2c, _ = _yardimci_r2(e2[q:], Za, True)
            lm = n_a * r2c
            fc = (r2c / q) / ((1 - r2c) / (n_a - q - 1))
            den = _regresyon_ozeti(e2[q:], Za, ["C"] + [f"RESID^2(-{j})" for j in range(1, q + 1)])
            den.update({"bagimli": "RESID^2", "ornek_bas": etiketler[q], "ornek_son": etiketler[-1]})
            return _test("arch", "Koşullu varyans", f"ARCH LM, {q} gecikme",
                         "Obs*R-squared", lm, float(stats.chi2.sf(lm, q)), f"Ki-kare({q})",
                         "F-statistic", float(fc), float(stats.f.sf(fc, q, n_a - q - 1)), f"F({q}, {n_a - q - 1})",
                         ek={"denklem": den})
        _guvenli(out, "arch", "Koşullu varyans", f"ARCH LM, {q} gecikme", arch)

    # Jarque-Bera: EViews denklem artıklarında (N-k)/6 kullanır
    def jb_testi():
        m2 = float(np.mean((e - e.mean()) ** 2))
        skew = float(np.mean((e - e.mean()) ** 3) / m2 ** 1.5)
        kurt = float(np.mean((e - e.mean()) ** 4) / m2 ** 2)
        jb = (T - k) / 6.0 * (skew ** 2 + (kurt - 3) ** 2 / 4.0)
        return _test("jb", "Normallik", "Jarque-Bera", "Jarque-Bera", jb, float(stats.chi2.sf(jb, 2)),
                     "Ki-kare(2)", None, None, None, None, ek={"skewness": skew, "kurtosis": kurt})
    _guvenli(out, "jb", "Normallik", "Jarque-Bera", jb_testi)

    # Ramsey RESET(n): uydurulanın 2..n+1. kuvvetleri
    n = reset_terim

    def reset():
        Zr = np.column_stack([X] + [yhat ** (j + 1) for j in range(1, n + 1)])
        _, _, ssr_r = _ols(y, Zr)
        fr = ((ssr - ssr_r) / n) / (ssr_r / (T - k - n))
        lr = T * math.log(ssr / ssr_r)
        # EViews RESET görünümü: Value/df/Probability, F-test ve LR test özetleri, Unrestricted Test Equation.
        # Düzen: Users Guide II, "Omitted Variables Test" (s. 210) ve GLM bölümündeki RESET örneği (s. 438).
        den = _regresyon_ozeti(y, Zr, adlar + (["FITTED^2"] if n == 1 else [f"FITTED^{j + 1}" for j in range(1, n + 1)]))
        ll_k = -T / 2.0 * (1 + math.log(2 * math.pi) + math.log(ssr / T))
        ozet = {"t": (den["katsayilar"][-1]["t"] if n == 1 else None), "t_p": (den["katsayilar"][-1]["p"] if n == 1 else None),
                "df_t": T - k - n, "test_ssr": ssr - ssr_r, "kisitli_ssr": ssr, "serbest_ssr": ssr_r,
                "df_test": n, "df_kisitli": T - k, "df_serbest": T - k - n,
                "kisitli_ll": ll_k, "serbest_ll": den["ozet"]["ll"]}
        return _test("reset", "Model kurulumu", f"Ramsey RESET, {n} uydurulan terim",
                     "F-statistic", float(fr), float(stats.f.sf(fr, n, T - k - n)), f"F({n}, {T - k - n})",
                     "Likelihood ratio", float(lr), float(stats.chi2.sf(lr, n)), f"Ki-kare({n})",
                     ek={"denklem": den, "reset": ozet})
    _guvenli(out, "reset", "Model kurulumu", f"Ramsey RESET, {n} uydurulan terim", reset,
             "RESET yardımcı regresyonunda uydurulan değerlerin kuvvetleri öteki değişkenlere bağlı (matris tekil).")

    # Chow kırılma noktası (kesit veride gözlem sırası anlamsız: atlanır)
    if not kesit:
        gecerli = lambda n_: k + 1 <= n_ <= T - k - 1
        istenen, chow_not = chow_nokta, None
        if istenen is not None and not gecerli(istenen):
            chow_not = "Kırılma noktası geçerli aralığın dışında kaldı, ortaya alındı."
            istenen = None
        nokta = istenen if istenen is not None else T // 2
        if gecerli(nokta):
            def chow():
                _, _, s1 = _ols(y[:nokta], X[:nokta])
                _, _, s2 = _ols(y[nokta:], X[nokta:])
                fch = ((ssr - s1 - s2) / k) / ((s1 + s2) / (T - 2 * k))
                lrc = T * math.log(ssr / (s1 + s2))
                return _test("chow", "Yapısal kırılma", f"Chow kırılma noktası, {etiketler[nokta]}",
                             "F-statistic", float(fch), float(stats.f.sf(fch, k, T - 2 * k)), f"F({k}, {T - 2 * k})",
                             "Likelihood ratio", float(lrc), float(stats.chi2.sf(lrc, k)), f"Ki-kare({k})",
                             ek={"nokta": nokta, "not": chow_not,
                                 # Users Guide II s. 249: Wald Statistic = k·F (eşit katsayı kısıtı), χ²(k)
                                 "wald": {"deger": float(k * fch), "p": float(stats.chi2.sf(k * fch, k)), "df": k}})
            _guvenli(out, "chow", "Yapısal kırılma", f"Chow kırılma noktası, {etiketler[nokta]}", chow,
                     "İki alt örneklemden birinde bir değişken sabit kaldı ya da değişkenler birbirine bağlı; alt regresyon tekil.")
        else:
            out.append(_hesaplanamadi("chow", "Yapısal kırılma", "Chow kırılma noktası",
                                      f"Gözlem sayısı ({T}) iki alt örneklem için yetmiyor."))
    return out


def _test(kod, konu, ad, a_ad, a, a_p, a_dagilim, b_ad=None, b=None, b_p=None, b_dagilim=None, ek=None) -> dict:
    # durum ana istatistiğin p'sine göre (Breusch-Godfrey ve diğerlerinde Obs*R-squared,
    # RESET ve Chow'da F); EViews'te de ilk satır budur.
    for v in (a, a_p, b, b_p):
        if v is not None and not math.isfinite(float(v)):
            raise TanimsizHata("tanımsız")
    return {
        "kod": kod, "konu": konu, "ad": ad,
        "istatistik": a_ad, "deger": float(a), "p": float(a_p), "dagilim": a_dagilim,
        "ikinci": None if b_ad is None else
        {"istatistik": b_ad, "deger": float(b), "p": float(b_p), "dagilim": b_dagilim},
        "durum": _durum(float(a_p)), "ek": ek or {},
    }


# ---------------------------------------------------------------- okuma paragrafı

def _yon(b: float) -> str:
    return "artıyor" if b > 0 else "azalıyor"


def _yorum_cumlesi(ad: str, kt: dict, y: str, donusum: dict) -> str:
    """Anlamlı katsayı için kısa yorum: düzey-düzey, log-log, log-düzey, düzey-log."""
    b = kt["katsayi"]
    dy = donusum.get(y) or {}
    dx = donusum.get(ad) or {}
    y_log, x_log = dy.get("islev") == "log", dx.get("islev") == "log"
    y_duz = (not dy) or y_log
    x_duz = (not dx) or x_log
    temel = f"{ad} katsayısı {_kat(b)} ve %5'te anlamlı"
    if dy.get("islev") == "logfark" and dx.get("islev") == "logfark":
        return (f"{temel}: {dx.get('kaynak', ad)} büyümesi 1 puan artınca {dy.get('kaynak', y)} büyümesi "
                f"yaklaşık {_kat(abs(b))} puan {_yon(b)}.")
    if not (y_duz and x_duz):
        return temel + "."
    yad = dy.get("kaynak", y) if y_log else y
    xad = dx.get("kaynak", ad) if x_log else ad
    if y_log and x_log:
        return f"{temel}: {xad} %1 artınca {yad} ortalama %{_kat(abs(b))} {_yon(b)} (esneklik)."
    if y_log:
        yuzde = 100 * (math.exp(b) - 1)
        return f"{temel}: {xad} bir birim artınca {yad} yaklaşık %{_tr(abs(yuzde), 1)} {_yon(b)}."
    if x_log:
        return f"{temel}: {xad} %1 artınca {yad} yaklaşık {_kat(abs(b) / 100)} birim {_yon(b)}."
    return f"{temel}: {xad} bir birim artınca {yad} ortalama {_kat(abs(b))} birim {_yon(b)}."


def yorum_uret(s: dict, donusum: dict | None = None) -> dict:
    """Şablon tabanlı Türkçe okuma; model çağırmaz."""
    donusum = donusum or {}
    cumleler = []
    for kt in s["katsayilar"]:
        if kt["ad"] == "C":
            continue
        if kt["p"] < 0.05:
            cumleler.append(_yorum_cumlesi(kt["ad"], kt, s["bagimli"], donusum))
        else:
            cumleler.append(f"{kt['ad']} katsayısı %5'te anlamlı değil (p = {_p_yaz(kt['p'])}).")

    cumleler.append(f"Değişkenler {s['bagimli']} değişimindeki payın %{_tr(s['ozet']['r2'] * 100, 1)}'ini açıklıyor.")

    by = {z["kod"]: z for z in s["testler"]}
    seri_kaldi = "bg" in by and by["bg"]["durum"] == "kaldı"
    var_kaldi = any(k in by and by[k]["durum"] == "kaldı" for k in ("bpg", "white"))
    nw = s["kovaryans"] == "nw"
    wh = s["kovaryans"] == "white"
    kesit = s.get("veri_turu") == "kesit"
    duzeltme = "HAC (Newey-West)" if nw else "White (HC1)"
    if seri_kaldi:
        son = (f"standart hatalar {duzeltme} ile düzeltildi." if (nw or wh)
               else "standart hatalar olduğundan küçük çıkmış olabilir.")
        cumleler.append(f"Artıklar birbirine bağlı görünüyor (Breusch-Godfrey p = {_tr(by['bg']['p'], 3)}), {son}")
    if var_kaldi:
        adlar = [by[k]["ad"].split(" (")[0] for k in ("bpg", "white") if k in by and by[k]["durum"] == "kaldı"]
        son = (f"standart hatalar {duzeltme} ile düzeltildi." if (nw or wh)
               else "standart hatalar güvenilir olmayabilir.")
        cumleler.append(f"Hata varyansı sabit görünmüyor ({' ve '.join(adlar)}), {son}")
    if (nw or wh) and not (seri_kaldi or var_kaldi):
        cumleler.append(f"Standart hatalar {duzeltme} ile hesaplandı.")

    # Granger-Newbold ölçütü: R² > Durbin-Watson ise sahte regresyon şüphesi
    r2, dw = s["ozet"]["r2"], s["ozet"]["dw"]
    sahte = bool(r2 > dw) and not kesit
    if sahte:
        cumleler.append(f"R² ({_tr(r2, 3)}) Durbin-Watson'dan ({_tr(dw, 2)}) büyük. Seriler durağan değilse bu "
                        "sahte regresyon belirtisi olabilir; Durağanlık sayfasında serileri sına.")
    # bir değişkenle karesi birlikte modeldeyse (polinom) yüksek VIF beklenir, uyarı verilmez
    polinom = set()
    for ad, m_ in donusum.items():
        if m_.get("islev") == "kare" and ad in s.get("x", []) and m_.get("kaynak") in s.get("x", []):
            polinom |= {ad, m_["kaynak"]}
    cokluluk = [(kt["ad"], kt["vif"]) for kt in s["katsayilar"]
                if kt.get("vif") is not None and kt["vif"] > 10 and kt["ad"] not in polinom]
    if cokluluk:
        parca = ", ".join(f"{a} (VIF = {_tr(v, 1) if math.isfinite(v) else 'sonsuz'})" for a, v in cokluluk)
        cumleler.append(f"Açıklayıcı değişkenler birbirine çok yakın: {parca}. Katsayılar kararsız olabilir.")
    if s["gozlem"] and s["cikarilan"]:
        cumleler.append(f"{s['cikarilan']} gözlem eksik değer yüzünden çıkarıldı.")

    nw_oner = (not kesit) and s["kovaryans"] == "ols" and (seri_kaldi or var_kaldi)
    white_oner = kesit and s["kovaryans"] == "ols" and var_kaldi
    return {"cumleler": cumleler, "nw_oner": nw_oner, "nw_acik": nw, "white_oner": white_oner, "white_acik": wh,
            "dw_uyari": (not kesit) and not (1.5 <= dw <= 2.5), "sahte_regresyon": sahte, "cokluluk": bool(cokluluk)}


def _kat(b: float) -> str:
    """
    Katsayı yazımı: iki ondalık; yuvarlamada sıfıra düşecek kadar küçükse iki anlamlı basamak, bilimsel gösterim
    olmadan (−0,00081; −0,0000066).
    """
    if abs(b) >= 0.005 or b == 0:
        return _tr(b, 2) if b != 0 else "0"
    basamak = int(-math.floor(math.log10(abs(b)))) + 1
    return _tr(b, basamak)


def _tr(x: float, n: int) -> str:
    return f"{x:.{n}f}".replace(".", ",")
