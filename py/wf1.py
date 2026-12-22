# -*- coding: utf-8 -*-
"""
EViews çalışma dosyası (.wf1) okuyucu. Yalnız okur, dosyaya yazmaz.

Biçim küçük uçludur. Sayfalar art arda durur, her biri kendi başlığıyla başlar:
  +0    "New MicroTSP Workfile" ya da "EViews File V01" (sıkıştırılmış seri varsa)
  +80   başlığın bittiği yer (dosyanın başından), nesne dizini 26 bayt sonra başlar
  +114  nesne sayısı, +122 sıklık kodu, +128 ilk yıl, +132 ilk dönem (günlükte ay), +136 ilk gün,
  +140  gözlem sayısı, +158 (yalnız uzun başlıkta) kaç dönemde bir gözlem olduğu
Dizin satırı 70 bayttır: +4 kayıt türü, +6 kayıt boyu, +10 veri boyu, +14 kaydın yeri, +22 ad, +62 nesne kodu.
Kayıt 22 baytlık başlıkla açılır: +0 gözlem sayısı, +20 metin serisinde karakter sayısı. Değerler arkasından gelir.

Tarihler 1 Ocak 0001'den beri geçen gündür. Eksik değer (NA) 1e-37 olarak yazılır.
Okuyucu EViews 12SV'nin örnek dosyalarıyla sınandı (test_wf1.py).
"""
from __future__ import annotations

import datetime
import struct

import numpy as np
import pandas as pd

IMZALAR = (b"New MicroTSP Workfile\0", b"EViews File V01\0")
NA = 1e-37
SERI, METIN, BAGLANTI, KATSAYI = 44, 15, 45, 43             # nesne kodları
YIL, CEYREK, AY, HAFTA, GUN5, TARIHSIZ = 0, 1, 2, 3, 4, 6   # sıklık kodları
TARIH_ADLARI = ("DATE", "DATEID", "DATES", "DT", "OBSID", "TARIH")


class BicimHatasi(ValueError):
    """Dosya beklenen .wf1 düzeninde değil."""


def _coz(b: bytes) -> str:
    b = b.split(b"\0")[0]
    try:
        return b.decode("utf-8")
    except UnicodeDecodeError:
        return b.decode("cp1254", "replace")


# ---------------------------------------------------------------- değerler

def _kodlar(b: bytes, bit: int, kac_kod: int, n: int, eksik: bool):
    """
    Düşük bitten başlayan, `bit` genişliğinde kodlar. `kac_kod` sıfır değilse en büyük kod tekrar işaretidir:
    arkasındaki `kac_kod` kod, önceki değerin kaç kez daha geldiğini söyler. (kodlar, eksik maskesi) döner.
    """
    if bit == 0:
        return np.zeros(n, dtype=np.int64), np.full(n, eksik)
    dizi = np.unpackbits(np.frombuffer(b, dtype=np.uint8), bitorder="little")
    dizi = dizi[:len(dizi) // bit * bit].reshape(-1, bit).astype(np.int64)
    kod = dizi @ (np.int64(1) << np.arange(bit, dtype=np.int64))
    tepe = (1 << bit) - 1
    if kac_kod:
        cikti, i = [], 0
        while len(cikti) < n:
            if i >= len(kod):
                raise BicimHatasi("Sıkıştırılmış seri yarım kaldı.")
            if kod[i] != tepe:
                cikti.append(int(kod[i]))
                i += 1
                continue
            parca = kod[i + 1:i + 1 + kac_kod]
            kez = sum(int(k) << (bit * j) for j, k in enumerate(parca))
            if not cikti or len(parca) < kac_kod or kez > n - len(cikti):
                raise BicimHatasi("Sıkıştırılmış seride tekrar sayısı tutmuyor.")
            cikti += [cikti[-1]] * kez
            i += 1 + kac_kod
        kod, tepe = np.array(cikti, dtype=np.int64), tepe - 1
    if len(kod) < n:
        raise BicimHatasi("Sıkıştırılmış seri yarım kaldı.")
    kod = kod[:n]
    return kod, (kod == tepe) if eksik else np.zeros(n, dtype=bool)


def _sikisik(b: bytes):
    """Sıkıştırılmış kaydın başlığı: ölçek (10'un kuvveti), söz (bit, tekrar, sözlük, eksik), taban ya da uzunluk."""
    olcek, soz, taban = struct.unpack_from("<hHi", b, 0)
    return olcek, soz & 63, soz >> 6 & 31, bool(soz & 0x4000), bool(soz & 0x8000), taban


def _sayilar(b: bytes, tur: int, n: int) -> np.ndarray:
    if len(b) == 8 * n and tur == 11:
        d = np.frombuffer(b, dtype="<f8", count=n).astype(float)
    elif len(b) == 4 * n and tur != 60:                       # tek duyarlıklı kayıt
        d = np.frombuffer(b, dtype="<f4", count=n).astype(float)
        d[np.isclose(d, NA, rtol=1e-6, atol=0)] = NA
    elif tur == 60:
        olcek, bit, kac_kod, sozluk, eksik, taban = _sikisik(b)
        if sozluk:                                            # taban: kodların 32 bitlik kelime sayısı
            kod, yok = _kodlar(b[8:8 + 4 * taban], bit, kac_kod, n, eksik)
            liste = b[8 + 4 * taban:]
            degerler = np.frombuffer(liste[:len(liste) // 8 * 8], dtype="<f8")
            if not len(degerler) or kod[~yok].max(initial=0) >= len(degerler):
                raise BicimHatasi("Sıkıştırılmış serinin değer listesi eksik.")
            d = degerler[np.where(yok, 0, kod)].astype(float)
        else:
            kod, yok = _kodlar(b[8:], bit, kac_kod, n, eksik)
            tam = (taban + kod).astype(float)
            d = tam / 10.0 ** -olcek if olcek < 0 else tam * 10.0 ** olcek
        d[yok] = np.nan
    else:
        raise BicimHatasi("Seri kaydının türü tanınmıyor.")
    d[d == NA] = np.nan
    return d


def _metinler(b: bytes, tur: int, n: int, en: int) -> list:
    if tur == 66 and len(b) == en * n:
        ham = [b[i * en:(i + 1) * en] for i in range(n)]
    elif tur == 74:                                           # sözlük: kod dizisi, sonra farklı metinler
        _, bit, kac_kod, _, eksik, kelime = _sikisik(b)
        kod, yok = _kodlar(b[8:8 + 4 * kelime], bit, kac_kod, n, eksik)
        liste = b[8 + 4 * kelime:]
        ham = [b"" if y else liste[k * en:(k + 1) * en] for k, y in zip(kod.tolist(), yok)]
    else:
        raise BicimHatasi("Metin serisinin türü tanınmıyor.")
    return [_coz(x).strip() or None for x in ham]


# ---------------------------------------------------------------- sayfa düzeni

def _sayfalari_bul(b: bytes) -> list[dict]:
    cikti, s = [], 0
    while b[s:s + 32].startswith(IMZALAR):
        dizin = struct.unpack_from("<I", b, s + 80)[0] + 26
        adet, = struct.unpack_from("<i", b, s + 114)
        sik, = struct.unpack_from("<h", b, s + 122)
        yil, donem, gun, n = struct.unpack_from("<iiii", b, s + 128)
        if not (0 < adet < 100000 and n > 0 and dizin + 70 * adet <= len(b)):
            raise BicimHatasi("Sayfa başlığı okunamadı.")
        adim = struct.unpack_from("<h", b, s + 158)[0] if dizin - 26 - s >= 196 else 1
        p = {"sik": sik, "yil": yil, "donem": donem, "gun": gun, "n": n, "adim": max(adim, 1), "nesneler": [],
             "ad": f"Sayfa {len(cikti) + 1}", "bas": None, "son": None, "kimlikler": []}
        bitis = dizin + 70 * adet
        for i in range(adet):
            e = b[dizin + 70 * i:dizin + 70 * (i + 1)]
            tur, boy, veri, yer = struct.unpack_from("<hiiI", e, 4)
            kod, = struct.unpack_from("<h", e, 62)
            if boy > 0:
                bitis = max(bitis, yer + boy)
            if kod == 0:
                _sayfa_bilgisi(b, b[yer:yer + boy], p)
            else:
                p["nesneler"].append({"ad": _coz(e[22:54]), "kod": kod, "tur": tur, "veri": veri, "yer": yer})
        ad, k = p["ad"], 2
        while any(x["ad"] == p["ad"] for x in cikti):
            p["ad"], k = f"{ad} ({k})", k + 1
        cikti.append(p)
        if bitis <= s:
            break
        s = bitis
    if not cikti:
        raise BicimHatasi("Dosya EViews imzasıyla başlamıyor.")
    return cikti


def _sayfa_bilgisi(b: bytes, r: bytes, p: dict) -> None:
    """Sayfanın adı, ilk ve son tarihi, varsa tarih ve kesit kimliği serileri."""
    def parcalar(kayit, q):
        while q + 18 <= len(kayit):
            tur, boy, _, yer = struct.unpack_from("<hiiI", kayit, q)
            yield tur, b[yer:yer + boy] if yer and 0 < boy <= len(b) - yer else b""
            q += 18

    if len(r) < 4:
        return
    for sira, (tur, icerik) in enumerate(parcalar(r, 4 + 4 * struct.unpack_from("<i", r, 0)[0])):
        if sira == 3 and tur == 3 and _coz(icerik):   # 1: dosya adı, 2: açıklama, 3: sayfa adı
            p["ad"] = _coz(icerik)
        elif tur == 61 and p["bas"] is None and len(icerik) >= 22:
            p["bas"], p["son"], _, adet = struct.unpack_from("<ddih", icerik, 0)
            for q in (24, 46)[:max(adet, 0)]:
                ad = next((_coz(x) for t, x in parcalar(icerik[:q + 18], q) if t == 3), "")
                p["kimlikler"].append(ad.upper())
            break


# ---------------------------------------------------------------- dönemler

def _tarih(gun) -> datetime.date:
    return datetime.date(1, 1, 1) + datetime.timedelta(days=int(gun))


def _donem_yaz(t, sik: int):
    if sik == YIL:
        return t.year
    if sik == CEYREK:
        return f"{t.year}Q{(t.month + 2) // 3}"
    if sik == AY:
        return f"{t.year}M{t.month:02d}"
    return t.isoformat()


def _sayidan_donem(d: np.ndarray, sik: int):
    """EViews tarih sayıları → dönem etiketleri (eksikler None). Sayılar 1000 ile 3000 yılları arasında değilse None döner."""
    dolu = np.isfinite(d)
    if not dolu.any() or (d[dolu] < 364876).any() or (d[dolu] >= 1095362).any():
        return None
    return [_donem_yaz(_tarih(x), sik) if v else None for x, v in zip(d, dolu)]


def _duzenli(p: dict):
    """Kimlik serisi olmayan tarihli sayfada etiketler ilk dönemden sayılır. Son dönem dosyadakiyle tutmuyorsa None."""
    etiketler = _say(p)
    if etiketler and p["son"] is not None:
        if p["son"] < 0:
            return None
        son = _tarih(p["son"])
        if p["sik"] in (YIL, CEYREK, AY):
            tutuyor = etiketler[-1] == _donem_yaz(son, p["sik"])
        else:                                    # günlük ve haftalıkta son gözlem, bitiş gününü en çok bir hafta önceler
            tutuyor = 0 <= (son - datetime.date.fromisoformat(etiketler[-1])).days < 7 if len(str(etiketler[-1])) == 10 else True
        if not tutuyor:
            return None
    return etiketler


def _say(p: dict):
    i = np.arange(p["n"]) * p["adim"]
    yil, donem, sik = p["yil"], max(p["donem"], 1), p["sik"]
    if sik == YIL:
        return (yil + i).tolist()
    if sik == CEYREK:
        s = yil * 4 + donem - 1 + i
        return [f"{x // 4}Q{x % 4 + 1}" for x in s.tolist()]
    if sik == AY:
        s = yil * 12 + donem - 1 + i
        return [f"{x // 12}M{x % 12 + 1:02d}" for x in s.tolist()]
    if sik in (HAFTA, GUN5):
        ilk = np.datetime64(datetime.date(yil, donem, max(p["gun"], 1)))
        g = ilk + 7 * i if sik == HAFTA else np.busday_offset(ilk, i, roll="forward")
        return [str(x) for x in g]
    if p["bas"] is None or sik == TARIHSIZ:
        return None
    # Örneklerde olmayan sıklıklar: ilk ve son tarihe eşit aralıkla tam oturuyorsa etiketlenir.
    ilk, bitis = _tarih(p["bas"]), _tarih(p["son"] + 1)
    aylar, gunler = (bitis.year - ilk.year) * 12 + bitis.month - ilk.month, (bitis - ilk).days
    if ilk.day == bitis.day == 1 and aylar % p["n"] == 0:
        k = aylar // p["n"]
        s = [ilk.year * 12 + ilk.month - 1 + k * j for j in range(p["n"])]
        if k == 6 and ilk.month in (1, 7):
            return [f"{x // 12}S{x % 12 // 6 + 1}" for x in s]
        return [x // 12 for x in s] if k % 12 == 0 else [f"{x // 12}M{x % 12 + 1:02d}" for x in s]
    if gunler % p["n"] == 0:
        return [str(ilk + datetime.timedelta(days=gunler // p["n"] * j)) for j in range(p["n"])]
    return None


# ---------------------------------------------------------------- dışarıya açık işlev

def _seriler(b: bytes, p: dict) -> tuple[dict, list]:
    """Sayfadaki sayı ve metin serileri (ad → değerler) ile alınamayanların adları. C ve RESID EViews'in kendi nesneleridir."""
    cikti, alinamayan = {}, []
    for o in sorted((o for o in p["nesneler"] if o["kod"] in (SERI, METIN, BAGLANTI)), key=lambda o: o["ad"].lower()):
        if o["ad"].upper() == "RESID" or not o["ad"]:
            continue
        try:
            if o["kod"] == BAGLANTI:
                raise BicimHatasi("Bağlantı serisinin değerleri dosyada durmaz.")
            n, = struct.unpack_from("<i", b, o["yer"])
            en, = struct.unpack_from("<h", b, o["yer"] + 20)
            icerik = b[o["yer"] + 22:o["yer"] + 22 + o["veri"]]
            if n != p["n"] or len(icerik) != o["veri"]:
                raise BicimHatasi("Gözlem sayısı sayfayla uyuşmuyor.")
            v = _metinler(icerik, o["tur"], n, en) if o["kod"] == METIN else _sayilar(icerik, o["tur"], n)
            ad, k = o["ad"].lower(), 2
            while ad in cikti:                   # 32 karaktere sığmayan adlar aynı görünebilir
                ad, k = f"{o['ad'].lower()}_{k}", k + 1
            cikti[ad] = v
        except (BicimHatasi, struct.error, ValueError):
            alinamayan.append(o["ad"].lower())
    return cikti, alinamayan


def _dolu(v) -> bool:
    return any(x is not None for x in v) if isinstance(v, list) else bool(np.isfinite(v).any())


def oku(b: bytes, sayfa: str | None = None) -> tuple[pd.DataFrame, dict]:
    """
    (df, bilgi) döner. df'nin ilk sütunu dönemdir (yil, donem ya da tarih), sonra EViews'teki alfabetik sırayla seriler gelir.
    bilgi: sayfalar, sayfa, panel ({kimlik, donem} ya da None), alinamayan (değeri okunamayan serilerin adları),
    baska (sayfadaki denklem, grafik, tablo gibi seri olmayan nesnelerin sayısı).
    """
    try:
        sayfalar = _sayfalari_bul(b)
    except (struct.error, IndexError) as e:
        raise BicimHatasi("Dosya yarım kalmış.") from e
    p = next((s for s in sayfalar if s["ad"] == sayfa), None)
    if p is None:                                # verisi olan ilk sayfa
        p = next((s for s in sayfalar if any(_dolu(v) for v in _seriler(b, s)[0].values())), sayfalar[0])
    seriler, alinamayan = _seriler(b, p)
    n, sutunlar, panel = p["n"], {}, None

    tarihli = p["sik"] != TARIHSIZ
    kimlik = [k.lower() for k in p["kimlikler"]]
    etiketler = None
    if tarihli and kimlik and isinstance(seriler.get(kimlik[0]), np.ndarray):
        etiketler = _sayidan_donem(seriler[kimlik[0]], p["sik"])
        if etiketler and None in etiketler:
            etiketler = None
    if tarihli and len(kimlik) == 2:             # panel: gözlemler kesitler hâlinde alt alta durur
        if etiketler and kimlik[1] in seriler:
            seriler[kimlik[0]] = etiketler
            if not pd.DataFrame({"i": list(seriler[kimlik[1]]), "t": etiketler}).duplicated().any():
                panel = {"kimlik": kimlik[1], "donem": kimlik[0]}
    elif tarihli:
        if etiketler and all(x < y for x, y in zip(etiketler, etiketler[1:])):
            del seriler[kimlik[0]]               # dönem sütunuyla aynı bilgi
        else:
            etiketler = _duzenli(p)
        if etiketler:
            ad = "yil" if isinstance(etiketler[0], int) else "tarih" if len(etiketler[0]) == 10 else "donem"
            if ad == "yil":                      # dosyada zaten yıl serisi varsa ikincisini ekleme
                ad = next((a for a in ("yil", "year", "yr") if a in seriler and list(seriler[a]) == etiketler), ad)
                seriler.pop(ad, None)
            sutunlar[ad if ad not in seriler else ad + "_"] = etiketler
    elif p["yil"] > 1 and "obs" not in seriler:  # tarihsiz sayfa 1'den başlamıyorsa gözlem numarası
        sutunlar["obs"] = np.arange(p["yil"], p["yil"] + n)

    for ad, v in seriler.items():
        if not _dolu(v):
            continue
        if isinstance(v, np.ndarray):
            if etiketler and not panel:          # dönem sütununun gün sayısı hâli
                t = _sayidan_donem(v, p["sik"])
                if t and all(x is None or x == y for x, y in zip(t, etiketler)):
                    continue
            if ad.upper() in TARIH_ADLARI:
                v = _sayidan_donem(v, GUN5) or v
            if isinstance(v, np.ndarray) and np.isfinite(v).all() and (v == np.round(v)).all() and (np.abs(v) < 2 ** 53).all():
                v = v.astype(np.int64)
        sutunlar[ad] = v
    df = pd.DataFrame(sutunlar, index=range(n))
    baska = sum(o["kod"] not in (SERI, METIN, BAGLANTI, KATSAYI) for o in p["nesneler"])
    return df, {"sayfalar": [s["ad"] for s in sayfalar], "sayfa": p["ad"], "panel": panel, "alinamayan": alinamayan, "baska": baska}
