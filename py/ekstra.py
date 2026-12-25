# -*- coding: utf-8 -*-
"""
Ekonometri demosu: ikinci aşama hesapları. Seri dönüştürme, Wald testi, birim kök testleri,
artık korelogramı ve histogramı. hesap.py üzerine kurulur; ağ ve dosya yok.

EViews karşılaştırması bu dosyadaki hiçbir kalem için yapılmadı (EKSIKLER.md, A1).
"""
from __future__ import annotations

import math
import re
import warnings

import numpy as np
import pandas as pd

import birimkok_tablo as tablo
import hesap
from hesap import VeriHatasi
from tembel import stats

# ---------------------------------------------------------------- seri dönüştürme

ISLEVLER = {
    "log": "Logaritma",
    "fark": "Birinci fark",
    "logfark": "Log farkı",
    "gecikme": "Gecikme",
    "kare": "Kare",
    "trend": "Trend (1, 2, 3, …)",
    "kukla": "Kukla (0/1)",
}
KUKLA_OP = {">=": np.greater_equal, ">": np.greater, "<=": np.less_equal, "<": np.less,
            "=": np.equal, "!=": np.not_equal}
_AD_DESENI = re.compile(r"^[A-Za-z_][A-Za-z0-9_]{0,23}$")


def donustur(df: pd.DataFrame, islev: str, kaynak: str | None, ad: str,
             n: int = 1, op: str | None = None, esik=None) -> tuple[pd.Series, dict]:
    """Yeni bir seri üretir. (Seri, meta) döner; df'yi değiştirmez. eval/exec yok, işlevler sabit liste."""
    if islev not in ISLEVLER:
        raise VeriHatasi("Dönüşüm işlevi tanınmadı.")
    ad = (ad or "").strip()
    if not _AD_DESENI.match(ad):
        raise VeriHatasi("Seri adı harf ya da alt çizgiyle başlamalı, yalnız harf, rakam ve alt çizgi içermeli (en çok 24 karakter).")
    if ad in df.columns:
        raise VeriHatasi(f"{ad} adlı bir sütun zaten var. Başka bir ad seç.")
    T = len(df)
    meta = {"islev": islev, "kaynak": kaynak}

    if islev == "trend":
        s = pd.Series(np.arange(1, T + 1, dtype=float), index=df.index)
        meta["kaynak"] = None
        return s, {**meta, "kayip": 0}

    if kaynak not in df.columns:
        raise VeriHatasi("Kaynak sütun seç.")
    ham = pd.to_numeric(df[kaynak], errors="coerce")
    if ham.notna().sum() != df[kaynak].notna().sum() or not ham.notna().any():
        raise VeriHatasi(f"{kaynak} sayısal bir sütun değil.")

    if islev in ("log", "logfark"):
        kotu = int((ham.dropna() <= 0).sum())
        if kotu:
            raise VeriHatasi(f"Logaritma için {kaynak} değerleri sıfırdan büyük olmalı ({kotu} değer sıfır ya da negatif).")
        lg = np.log(ham)
        s = lg if islev == "log" else lg.diff()
    elif islev == "fark":
        s = ham.diff()
    elif islev == "gecikme":
        if not isinstance(n, int) or isinstance(n, bool) or not 1 <= n <= 12:
            raise VeriHatasi("Gecikme sayısı 1 ile 12 arasında bir tam sayı olmalı.")
        s = ham.shift(n)
        meta["n"] = n
    elif islev == "kare":
        s = ham ** 2
    else:  # kukla
        if op not in KUKLA_OP:
            raise VeriHatasi("Kukla için bir karşılaştırma seç.")
        try:
            e = float(str(esik).replace(",", "."))
        except (TypeError, ValueError):
            raise VeriHatasi("Kukla için eşik değeri bir sayı olmalı.")
        s = pd.Series(np.where(ham.isna(), np.nan, KUKLA_OP[op](ham, e).astype(float)), index=df.index)
        meta.update({"op": op, "esik": e})
    kayip = int(s.isna().sum() - ham.isna().sum())
    return s.astype(float), {**meta, "kayip": max(0, kayip)}


# ---------------------------------------------------------------- Wald testi (doğrusal kısıtlar)

class _Dog:
    """Doğrusal biçim a·b + c."""
    __slots__ = ("a", "c")

    def __init__(self, a, c=0.0):
        self.a, self.c = a, c

    def sabit_mi(self) -> bool:
        return not np.any(self.a)


_TOKEN = re.compile(r"\s*(?:(C\s*\(\s*(\d+)\s*\))|(\d+(?:[.,]\d+)?|[.,]\d+)|([-+*/()=]))", re.IGNORECASE)


def _tokenle(metin: str):
    pos, out = 0, []
    while pos < len(metin):
        if metin[pos:].strip() == "":
            break
        m = _TOKEN.match(metin, pos)
        if not m:
            raise VeriHatasi(f"Kısıt okunamadı: \"{metin.strip()}\". Örnek: C(2)+C(3)=1")
        if m.group(1):
            out.append(("C", int(m.group(2))))
        elif m.group(3):
            out.append(("N", float(m.group(3).replace(",", "."))))
        else:
            out.append(("O", m.group(4)))
        pos = m.end()
    return out


class _Ayristirici:
    def __init__(self, tokenler, k):
        self.t, self.i, self.k = tokenler, 0, k

    def bak(self):
        return self.t[self.i] if self.i < len(self.t) else None

    def al(self):
        x = self.bak()
        self.i += 1
        return x

    def ifade(self):
        sol = self.terim()
        while self.bak() in (("O", "+"), ("O", "-")):
            op = self.al()[1]
            sag = self.terim()
            sol = _Dog(sol.a + sag.a, sol.c + sag.c) if op == "+" else _Dog(sol.a - sag.a, sol.c - sag.c)
        return sol

    def terim(self):
        sol = self.tekli()
        while self.bak() in (("O", "*"), ("O", "/")):
            op = self.al()[1]
            sag = self.tekli()
            if op == "*":
                if sol.sabit_mi():
                    sol = _Dog(sag.a * sol.c, sag.c * sol.c)
                elif sag.sabit_mi():
                    sol = _Dog(sol.a * sag.c, sol.c * sag.c)
                else:
                    raise VeriHatasi("Kısıtlar doğrusal olmalı: iki katsayı birbiriyle çarpılamaz.")
            else:
                if not sag.sabit_mi() or sag.c == 0:
                    raise VeriHatasi("Bölen sıfırdan farklı bir sayı olmalı.")
                sol = _Dog(sol.a / sag.c, sol.c / sag.c)
        return sol

    def tekli(self):
        if self.bak() == ("O", "-"):
            self.al()
            x = self.tekli()
            return _Dog(-x.a, -x.c)
        if self.bak() == ("O", "+"):
            self.al()
            return self.tekli()
        return self.birincil()

    def birincil(self):
        x = self.al()
        if x is None:
            raise VeriHatasi("Kısıt yarım kalmış.")
        if x[0] == "N":
            return _Dog(np.zeros(self.k), x[1])
        if x[0] == "C":
            if not 1 <= x[1] <= self.k:
                raise VeriHatasi(f"C({x[1]}) yok. Modelde {self.k} katsayı var: C(1)'den C({self.k})'ya.")
            a = np.zeros(self.k)
            a[x[1] - 1] = 1.0
            return _Dog(a, 0.0)
        if x == ("O", "("):
            ic = self.ifade()
            if self.al() != ("O", ")"):
                raise VeriHatasi("Parantez kapatılmamış.")
            return ic
        raise VeriHatasi("Kısıt okunamadı. Örnek: C(2)+C(3)=1")


def kisit_ayristir(metin: str, k: int) -> list[tuple[str, _Dog]]:
    # EViews: kısıtlar virgülle ayrılır (C(2)=0, C(3)=0). Eşittirsiz parça ondalık virgüldür (C(2)=0,5) ve
    # öncekine geri eklenir; ; ve satır sonu da ayırıcıdır.
    parcalar = []
    for blok in re.split(r"[;\n]", metin or ""):
        for p in blok.split(","):
            if parcalar and "=" not in p and parcalar[-1][1]:
                parcalar[-1] = (parcalar[-1][0] + "," + p, True)
            else:
                parcalar.append((p, True))
        parcalar = [(a, False) for a, _ in parcalar]
    parcalar = [a.strip() for a, _ in parcalar if a.strip()]
    if not parcalar:
        raise VeriHatasi("En az bir kısıt yaz. Örnek: C(2)+C(3)=1")
    if len(parcalar) > k:
        raise VeriHatasi(f"En çok {k} kısıt verilebilir (katsayı sayısı kadar).")
    sonuc = []
    for p in parcalar:
        tok = _tokenle(p)
        esit = [i for i, t in enumerate(tok) if t == ("O", "=")]
        if len(esit) != 1:
            raise VeriHatasi(f"\"{p}\" kısıtında tam bir eşittir işareti olmalı. Örnek: C(2)+C(3)=1")
        sol = _Ayristirici(tok[:esit[0]], k)
        sag = _Ayristirici(tok[esit[0] + 1:], k)
        if not sol.t or not sag.t:
            raise VeriHatasi(f"\"{p}\" kısıtının iki tarafı da dolu olmalı.")
        ls = sol.ifade()
        rs = sag.ifade()
        if sol.i != len(sol.t) or sag.i != len(sag.t):
            raise VeriHatasi(f"\"{p}\" kısıtı okunamadı.")
        fark = _Dog(ls.a - rs.a, ls.c - rs.c)
        if fark.sabit_mi():
            raise VeriHatasi(f"\"{p}\" kısıtında hiç katsayı yok ya da katsayılar birbirini götürüyor.")
        sonuc.append((p, fark))
    return sonuc


def wald(df: pd.DataFrame, y: str, x: list[str], kovaryans: str, kisit_metni: str, sabit: bool = True,
         sabit_sira: int = 0) -> dict:
    m = hesap.kur(df, y, x, kovaryans, sabit)
    k, b, V, df_res = m["k"], m["b"], m["V"], m["df_res"]
    if sabit and 0 < sabit_sira:  # C(i) numaraları spesifikasyon sırasına göre (EViews)
        s = min(sabit_sira, k - 1)
        sira = list(range(1, s + 1)) + [0] + list(range(s + 1, k))
        b, V = b[sira], V[np.ix_(sira, sira)]
    return wald_bv(b, V, df_res, kisit_metni, kovaryans)


def wald_bv(b: np.ndarray, V: np.ndarray, df_res: int, kisit_metni: str, kovaryans: str) -> dict:
    """Wald testi hazır katsayı ve kovaryanstan (OLS, TSLS, …). C(i) numaraları b'nin sırasıdır."""
    k = len(b)
    if not np.isfinite(V).all():
        raise VeriHatasi("Katsayı kovaryansı tekil, kısıt sınanamaz. Daha basit bir model dene.")
    kisitlar = kisit_ayristir(kisit_metni, k)
    R = np.array([d.a for _, d in kisitlar])
    r = np.array([-d.c for _, d in kisitlar])
    q = R.shape[0]
    RVR = R @ V @ R.T
    if np.linalg.matrix_rank(RVR) < q:
        raise VeriHatasi("Kısıtlar birbirine bağlı (biri ötekilerden çıkıyor). Gereksiz olanı kaldır.")
    fark = R @ b - r
    W = float(fark @ np.linalg.solve(RVR, fark))
    F = W / q
    degerler = []
    for (metin, d) in kisitlar:
        deger = float(d.a @ b + d.c)
        se = float(math.sqrt(d.a @ V @ d.a))
        degerler.append({"kisit": metin, "deger": deger, "se": se, "normal": _normal_yaz(d)})
    p_f = float(stats.f.sf(F, q, df_res))
    p_c = float(stats.chi2.sf(W, q))
    karar = "reddedildi" if p_f < 0.05 else "reddedilemedi"
    return {
        "kisitlar": degerler, "kisit_sayisi": q, "kovaryans": kovaryans,
        "f": float(F), "f_df": [q, df_res], "f_p": p_f,
        "ki2": W, "ki2_df": q, "ki2_p": p_c,
        "karar": karar,
        "yorum": (f"Kısıt %5'te {karar} (F, p = {hesap._tr(p_f, 3)}). " +
                  ("Veri, kısıtın doğru olmadığını gösteriyor." if p_f < 0.05
                   else "Veri, kısıta aykırı değil.")),
        "hipotez": "H0: " + "; ".join(k_ for k_, _ in kisitlar),
    }


def _normal_yaz(d: "_Dog") -> str:
    """EViews 'Normalized Restriction (= 0)' yazımı: C(2)+C(3)=1 -> -1 + C(2) + C(3)."""
    def sayi(x):
        return f"{x:.10g}"
    parca = []
    if d.c != 0:
        parca.append(sayi(d.c))
    for j, a in enumerate(d.a):
        if a == 0:
            continue
        ad = f"C({j + 1})"
        if a == 1:
            parca.append(ad)
        elif a == -1:
            parca.append("-" + ad)
        else:
            parca.append(f"{sayi(a)}*{ad}")
    metin = " + ".join(parca)
    return metin.replace("+ -", "- ")


def tanimlayici(x) -> dict:
    """EViews Descriptive Statistics (Stats Table): çarpıklık ve basıklık yanlı σ ile, Std. Dev. N-1 ile."""
    x = np.asarray(x, float)
    x = x[~np.isnan(x)]
    n = len(x)
    if n == 0:
        return {"gozlem": 0}
    m = float(x.mean())
    m2 = float(np.mean((x - m) ** 2))
    S = float(np.mean((x - m) ** 3) / m2 ** 1.5) if m2 > 0 else None
    K = float(np.mean((x - m) ** 4) / m2 ** 2) if m2 > 0 else None
    jb = float(n / 6 * (S ** 2 + (K - 3) ** 2 / 4)) if S is not None else None
    return {"ortalama": m, "ortanca": float(np.median(x)), "en_buyuk": float(x.max()), "en_kucuk": float(x.min()),
            "std": float(x.std(ddof=1)) if n > 1 else None, "carpiklik": S, "basiklik": K, "jb": jb,
            "jb_p": math.exp(-jb / 2) if jb is not None else None, "toplam": float(x.sum()),
            "kare_sapma": float(((x - m) ** 2).sum()), "gozlem": n}


# ---------------------------------------------------------------- birim kök testleri

def _fark_al(x: np.ndarray, derece: int) -> np.ndarray:
    for _ in range(derece):
        x = np.diff(x)
    return x


def _seri(df: pd.DataFrame, kolon: str) -> np.ndarray:
    if kolon not in df.columns:
        raise VeriHatasi("Seri seç.")
    s = pd.to_numeric(df[kolon], errors="coerce")
    if s.notna().sum() != df[kolon].notna().sum() or not s.notna().any():
        raise VeriHatasi(f"{kolon} sayısal bir sütun değil.")
    return s.dropna().to_numpy(float)


def _adf_test_denklemi(z: np.ndarray, gecikme: int, regresyon: str, ad: str, derece: int,
                       etiket: list | None, *, artik_dahil=False) -> dict:
    """
    EViews "Augmented Dickey-Fuller Test Equation": D(z) bağımlı; z(-1), gecikmeli farklar, C, @TREND("ilk gözlem").
    Örneklem seçilen gecikme kadar kısalır. Satır sırası EViews'teki gibi: z(-1), D(z(-j)), C, @TREND.
    z: derece kez farklanmış seri; etiket: farklanmamış seriye ait gözlem etiketleri.
    """
    T = len(z)
    dz = np.diff(z)
    n = len(dz) - gecikme
    A = ad.upper()
    if derece == 0:
        ilk, lag_ad = f"{A}(-1)", lambda j: f"D({A}(-{j}))"
        bagimli = f"D({A})"
    else:
        ilk = f"D({A}(-1)" + (f",{derece})" if derece > 1 else ")")
        lag_ad = lambda j: f"D({A}(-{j}),{derece + 1})"
        bagimli = f"D({A},{derece + 1})"
    y = dz[gecikme:]
    sut = [z[gecikme:T - 1]] + [dz[gecikme - j:len(dz) - j] for j in range(1, gecikme + 1)]
    adlar = [ilk] + [lag_ad(j) for j in range(1, gecikme + 1)]
    ek, ek_ad = [], []
    if regresyon in ("c", "ct"):
        ek.append(np.ones(n)); ek_ad.append("C")
    ilk_gozlem = derece + 1 + gecikme            # ilk kullanılan gözlemin özgün seride 0 tabanlı sırası
    if regresyon == "ct":
        ek.append(np.arange(ilk_gozlem, ilk_gozlem + n, dtype=float)); ek_ad.append(f'@TREND("{etiket[0] if etiket else 1}")')
    # hesap._regresyon_ozeti sabit sütunu başta arar: C önde hesaplanır, tabloda EViews sırasına konur
    X = np.column_stack(ek + sut)
    o = hesap._regresyon_ozeti(y, X, ek_ad + adlar)
    sira = adlar + ek_ad
    kats = sorted(o["katsayilar"], key=lambda k: sira.index(k["ad"]))
    bas = etiket[ilk_gozlem] if etiket and len(etiket) > ilk_gozlem else str(ilk_gozlem + 1)
    son = etiket[-1] if etiket else str(len(z) + derece)
    sonuc = {"bagimli": bagimli, "katsayilar": kats, "ozet": o["ozet"], "gozlem": o["gozlem"],
             "ornek_bas": bas, "ornek_son": son}
    if artik_dahil:
        sonuc["_artik"] = y - X @ np.array([k["katsayi"] for k in o["katsayilar"]])
    return sonuc


def _en_cok_gecikme(T: int) -> int:
    """EViews'in otomatik gecikme aramasındaki üst sınır, Guide II (42.26)."""
    return int(min(T/3, 12)*(T/100)**.25)


def _nw_bant(u: np.ndarray) -> int:
    """Newey-West (1994) otomatik bandı, Bartlett. PP ve KPSS'te EViews'in varsayılanı."""
    T = len(u)
    g = [float(u[j:] @ u[:T-j])/T for j in range(int(4*(T/100)**(2/9))+1)]
    s0, s1 = g[0] + 2*sum(g[1:]), 2*sum(j*v for j, v in enumerate(g))
    if s0 == 0:
        return T-1
    return min(int(1.1447*((s1/s0)**2)**(1/3)*T**(1/3)), T-1)


def _uzun_varyans(u: np.ndarray, bant: int) -> float:
    """Sıfır frekansındaki spektrum, Guide II (42.21). Bartlett ağırlıkları 1-j/(bant+1)."""
    T = len(u)
    return float(u @ u)/T + 2*sum((1-j/(bant+1))*float(u[j:] @ u[:T-j])/T for j in range(1, min(bant, T-1)+1))


def _phillips_perron(x, kolon, derece, regresyon, etiketler, duzey_ad, reg_ad, gecikme=None):
    """PP Z-tau, Guide II (42.13). DF denkleminde gecikmeli fark yoktur."""
    try:
        with np.errstate(invalid="raise", over="raise", divide="raise"):
            d = _adf_test_denklemi(x, 0, regresyon, kolon, derece, etiketler, artik_dahil=True)
            n, u = d["gozlem"], d.pop("_artik")
            lag = _nw_bant(u) if gecikme is None else gecikme
            # Varyanslar n ile, DF regresyonunun standart hatası n-k ile hesaplanır.
            ham = float(u @ u)/n
            if ham <= np.finfo(float).eps*np.mean(np.diff(x)**2):
                raise VeriHatasi("PP test denkleminde artık varyansı sıfıra çok yakın.")
            uzun = _uzun_varyans(u, lag)
            if uzun <= 0 or not math.isfinite(uzun):
                raise VeriHatasi("PP için geçerli bir uzun dönem varyansı hesaplanamadı.")
            ilk = d["katsayilar"][0]
            duzeltme = (uzun-ham)*n*ilk["se"]/(2*d["ozet"]["ser"])
            st = (math.sqrt(ham)*ilk["t"] - duzeltme)/math.sqrt(uzun)
            if not math.isfinite(st):
                raise VeriHatasi("PP test istatistiği hesaplanamadı.")
    except VeriHatasi:
        raise
    except (ValueError, np.linalg.LinAlgError, ArithmeticError) as exc:
        raise VeriHatasi("PP test denklemi tahmin edilemedi. Seriyi ve deterministik terimleri kontrol et.") from exc
    prob, kritik = tablo.olasilik(st, regresyon, n), tablo.kritik(regresyon, n)
    karar = "Birim kök reddedildi." if prob < .05 else "Birim kök reddedilemedi."
    return {
        "test": "pp", "ad": "Phillips-Perron (PP)", "seri": kolon, "duzey": duzey_ad,
        "regresyon": reg_ad, "denklem": d, "h0": "H0: serinin birim kökü var (durağan değil)",
        "istatistik": float(st), "p": prob, "gecikme": lag, "en_cok_gecikme": None,
        "gozlem": n, "kritik": dict(zip(("1%", "5%", "10%"), kritik)),
        "ham_varyans": ham, "uzun_varyans": uzun, "karar": "durağan" if prob < .05 else "durağan değil",
        "yorum": f"{kolon} ({duzey_ad}): p = {hesap._tr(prob, 3)}. {karar}",
        "otomatik": gecikme is None,
        "not": "İstatistik kritik değerden küçükse birim kök reddedilir. " + ("Bant Newey–West ile otomatik seçildi." if gecikme is None else "Bandı sen belirledin."),
    }


# DF-GLS, sabit ve trendli denklem: Elliott, Rothenberg ve Stock (1996), Tablo 1. Gözlem → %1, %5, %10.
ERS_TREND = {50: (-3.77, -3.19, -2.89), 100: (-3.58, -3.03, -2.74), 200: (-3.46, -2.93, -2.64), math.inf: (-3.48, -2.89, -2.57)}
# Nokta-optimal test, aynı tablo.
ERS_NOKTA = {"c": {50: (1.87, 2.97, 3.91), 100: (1.95, 3.11, 4.17), 200: (1.91, 3.17, 4.33), math.inf: (1.99, 3.26, 4.48)},
             "ct": {50: (4.22, 5.72, 6.77), 100: (4.26, 5.64, 6.79), 200: (4.05, 5.66, 6.86), math.inf: (3.96, 5.62, 6.89)}}
# Ng ve Perron (2001), Tablo 1. Sıra MZa, MZt, MSB, MPT.
NP_KRITIK = {"c": {"1%": (-13.8, -2.58, .174, 1.78), "5%": (-8.1, -1.98, .233, 3.17), "10%": (-5.7, -1.62, .275, 4.45)},
             "ct": {"1%": (-23.8, -3.42, .143, 4.03), "5%": (-17.3, -2.91, .168, 5.48), "10%": (-14.2, -2.62, .185, 6.67)}}


def _yari_fark(x: np.ndarray, regresyon: str, a: float):
    """x ile deterministik terimlerin yarı farkları, Guide II (42.8)-(42.9). Döner: Z, dZ, dx."""
    T = len(x)
    Z = np.ones((T, 1)) if regresyon == "c" else np.column_stack([np.ones(T), np.arange(1., T+1)])
    return Z, np.vstack([Z[:1], Z[1:]-a*Z[:-1]]), np.r_[x[0], x[1:]-a*x[:-1]]


def _ers_a(T: int, regresyon: str) -> float:
    return 1 - (7 if regresyon == "c" else 13.5)/T


def _gls_ayikla(x: np.ndarray, regresyon: str) -> np.ndarray:
    """GLS ile sabitten (ve trendden) arındırılmış seri, Guide II (42.10)-(42.11)."""
    Z, dZ, dx = _yari_fark(x, regresyon, _ers_a(len(x), regresyon))
    return x - Z @ np.linalg.lstsq(dZ, dx, rcond=None)[0]


def _df_regresyonu(z: np.ndarray, p: int, bas: int, regresyon: str = "n"):
    """D(z) = a z(-1) + b1 D(z(-1)) + ... + bp D(z(-p)) [+ sabit, trend]. İlk `bas` fark dışarıda kalır. Döner: katsayılar, artıklar."""
    dz = np.diff(z)
    n = len(dz) - bas
    ek = {"n": [], "c": [np.ones(n)], "ct": [np.ones(n), np.arange(1., n+1)]}[regresyon]
    X = np.column_stack([z[bas:-1]] + [dz[bas-j:len(dz)-j] for j in range(1, p+1)] + ek)
    b = np.linalg.lstsq(X, dz[bas:], rcond=None)[0]
    return b, dz[bas:] - X @ b


def _sic_gecikme(z: np.ndarray, en_cok: int, regresyon: str = "n") -> int:
    """Schwarz ölçütü. Bütün gecikmeler aynı örneklemde karşılaştırılır."""
    n = len(z) - 1 - en_cok
    def sic(p):
        b, e = _df_regresyonu(z, p, en_cok, regresyon)
        return n*math.log(float(e @ e)/n) + len(b)*math.log(n)
    return min(range(en_cok+1), key=sic)


def _ar_spektrum(z: np.ndarray, p: int, regresyon: str = "n") -> float:
    """Sıfır frekansındaki spektrumun AR tahmini, Guide II (42.24). Artık varyansında serbestlik derecesi düzeltmesi yok."""
    b, e = _df_regresyonu(z, p, p, regresyon)
    f0 = float(e @ e)/len(e)/(1-float(b[1:p+1].sum()))**2
    if not (math.isfinite(f0) and f0 > 0):
        raise VeriHatasi("Bu seri için geçerli bir uzun dönem varyansı hesaplanamadı.")
    return f0


def _ers_kritik(tablo: dict, n: int) -> tuple:
    """Tablo değerleri arasında doğrusal geçiş; 200'den sonra 1/n üzerinden sınır değere yaklaşır."""
    if n <= 50:
        return tablo[50]
    if n >= 200:
        w = 200/n
        return tuple(w*a + (1-w)*b for a, b in zip(tablo[200], tablo[math.inf]))
    alt, ust = (50, 100) if n < 100 else (100, 200)
    w = (n-alt)/(ust-alt)
    return tuple((1-w)*a + w*b for a, b in zip(tablo[alt], tablo[ust]))


def _dfgls(x, kolon, derece, regresyon, etiketler, duzey_ad, reg_ad, gecikme, en_cok):
    """Elliott-Rothenberg-Stock DF-GLS, Guide II (42.12)."""
    z = _gls_ayikla(x, regresyon)
    lag = _sic_gecikme(z, en_cok) if gecikme is None else gecikme
    d = _adf_test_denklemi(z, lag, "n", "GLSRESID", 0, etiketler[derece:] if etiketler else None)
    st, n = d["katsayilar"][0]["t"], d["gozlem"]
    if not math.isfinite(st):
        raise VeriHatasi("DF-GLS test istatistiği hesaplanamadı.")
    # Yalnız sabit varsa dağılım, deterministik terimsiz Dickey-Fuller dağılımıdır.
    kritik = _ers_kritik(ERS_TREND, n) if regresyon == "ct" else tablo.kritik("n", n)
    red = st < kritik[1]
    return {
        "test": "dfgls", "ad": "Dickey-Fuller GLS (ERS)", "seri": kolon, "duzey": duzey_ad, "regresyon": reg_ad,
        "h0": "H0: serinin birim kökü var (durağan değil)", "denklem": d,
        "istatistik": float(st), "p": None, "gecikme": int(lag), "otomatik": gecikme is None, "en_cok_gecikme": en_cok,
        "gozlem": n, "kritik": dict(zip(("1%", "5%", "10%"), kritik)), "karar": "durağan" if red else "durağan değil",
        "yorum": f"{kolon} ({duzey_ad}): istatistik %5 kritik değerin {'altında' if red else 'üstünde'}. "
                 + ("Birim kök reddedildi." if red else "Birim kök reddedilemedi."),
        "not": "İstatistik kritik değerden küçükse birim kök reddedilir.",
    }


def _ers_nokta(x, kolon, derece, regresyon, etiketler, duzey_ad, reg_ad, gecikme, en_cok):
    """Elliott-Rothenberg-Stock nokta-optimal testi, Guide II (42.17). Spektrum, düzeydeki AR denkleminden (AR spectral OLS)."""
    T = len(x)
    lag = _sic_gecikme(x, en_cok, regresyon) if gecikme is None else gecikme
    f0, a = _ar_spektrum(x, lag, regresyon), _ers_a(T, regresyon)
    def ssr(a_):
        _, dZ, dx = _yari_fark(x, regresyon, a_)
        e = dx - dZ @ np.linalg.lstsq(dZ, dx, rcond=None)[0]
        return float(e @ e)
    st = (ssr(a) - a*ssr(1.))/f0
    kritik = _ers_kritik(ERS_NOKTA[regresyon], T)
    red = st < kritik[1]
    return {
        "test": "ers", "ad": "Elliott-Rothenberg-Stock Point-Optimal", "seri": kolon, "duzey": duzey_ad, "regresyon": reg_ad, "denklem": None,
        "h0": "H0: serinin birim kökü var (durağan değil)", "istatistik": st, "p": None,
        "gecikme": int(lag), "otomatik": gecikme is None, "en_cok_gecikme": en_cok, "gozlem": T,
        "kritik": dict(zip(("1%", "5%", "10%"), kritik)), "uzun_varyans": f0,
        "ornek_bas": etiketler[derece] if etiketler else str(derece+1), "ornek_son": etiketler[-1] if etiketler else str(T+derece),
        "karar": "durağan" if red else "durağan değil",
        "yorum": f"{kolon} ({duzey_ad}): istatistik %5 kritik değerin {'altında' if red else 'üstünde'}. "
                 + ("Birim kök reddedildi." if red else "Birim kök reddedilemedi."),
        "not": "İstatistik kritik değerden küçükse birim kök reddedilir.",
    }


def _ng_perron(x, kolon, derece, regresyon, etiketler, duzey_ad, reg_ad, gecikme, en_cok):
    """Ng-Perron (2001) M testleri, Guide II (42.18)-(42.20). Spektrum, GLS ile arındırılmış serinin AR denkleminden (42.24)."""
    z, T = _gls_ayikla(x, regresyon), len(x)
    lag = _sic_gecikme(z, en_cok) if gecikme is None else gecikme
    f0 = _ar_spektrum(z, lag)
    c, k, son = (-7. if regresyon == "c" else -13.5), float(z[:-1] @ z[:-1])/T**2, float(z[-1])**2/T
    if k <= 0:
        raise VeriHatasi("Ng-Perron istatistikleri hesaplanamadı.")
    mza, msb = (son-f0)/(2*k), math.sqrt(k/f0)
    mpt = (c*c*k + (-c if regresyon == "c" else 1-c)*son)/f0
    st = {"MZa": mza, "MZt": mza*msb, "MSB": msb, "MPT": mpt}
    kritik = {o: dict(zip(st, v)) for o, v in NP_KRITIK[regresyon].items()}
    red = sum(st[a] < kritik["5%"][a] for a in st)
    return {
        "test": "np", "ad": "Ng-Perron", "seri": kolon, "duzey": duzey_ad, "regresyon": reg_ad, "denklem": None,
        "h0": "H0: serinin birim kökü var (durağan değil)", "istatistik": mza, "istatistikler": st, "p": None,
        "gecikme": int(lag), "otomatik": gecikme is None, "en_cok_gecikme": en_cok, "gozlem": T, "kritik": kritik,
        "uzun_varyans": f0, "ornek_bas": etiketler[derece] if etiketler else str(derece+1),
        "ornek_son": etiketler[-1] if etiketler else str(T+derece),
        "karar": "durağan" if red == 4 else "durağan değil" if red == 0 else "karışık",
        "yorum": f"{kolon} ({duzey_ad}): dört istatistikten {red} tanesi %5 kritik değerin altında.",
        "not": "Dört istatistikte de değer kritik değerden küçükse birim kök reddedilir.",
    }


def birim_kok(df: pd.DataFrame, kolon: str, test: str = "adf", derece: int = 0, regresyon: str = "c",
              etiketler: list | None = None, gecikme: int | None = None) -> dict:
    """gecikme: ADF, DF-GLS, ERS ve Ng-Perron'da gecikme sayısı, PP ve KPSS'te bant. Boşsa EViews'in otomatik seçimi."""
    from statsmodels.tsa.stattools import adfuller
    if test not in ("df", "adf", "dfgls", "pp", "kpss", "ers", "np"):
        raise VeriHatasi("Test tanınmadı.")
    if test == "df":
        gecikme = 0
    if derece not in (0, 1, 2):
        raise VeriHatasi("Fark derecesi 0, 1 ya da 2 olmalı.")
    if regresyon not in ("c", "ct", "n") or (test in ("kpss", "dfgls", "ers", "np") and regresyon == "n"):
        raise VeriHatasi("Bu test için geçerli bir deterministik terim seç.")
    x = _fark_al(_seri(df, kolon), derece)
    kesintisiz, test_ad = test in ("pp", "dfgls", "ers", "np"), {"pp": "PP", "dfgls": "DF-GLS", "ers": "ERS Point-Optimal", "np": "Ng-Perron"}.get(test)
    if etiketler is not None or kesintisiz:
        dolu = pd.to_numeric(df[kolon], errors="coerce").notna().to_numpy()
        if etiketler is not None:
            etiketler = [e for e, d in zip(etiketler, dolu) if d] if len(etiketler) == len(dolu) else None
        if kesintisiz:
            # İç boşluklardan iki ayrı dönemi bitişik sayarak fark üretme.
            if np.any(np.diff(np.flatnonzero(dolu)) != 1) or (
                    pd.api.types.is_integer_dtype(df.index) and np.any(np.diff(df.index[dolu]) != 1)):
                raise VeriHatasi(f"{test_ad} testi için arada eksik gözlem olmayan kesintisiz bir dönem seç.")
            if not np.isfinite(x).all():
                raise VeriHatasi(f"{test_ad} testi sonlu sayısal gözlemler gerektirir.")
            if etiketler:
                from cekirdek import donem_kontrol
                donem_kontrol(etiketler)
    T = len(x)
    if T < 15:
        raise VeriHatasi(f"Gözlem sayısı ({T}) birim kök testi için çok az. En az 15 gözlem gerekir.")
    if np.ptp(x) == 0:
        raise VeriHatasi("Seri sabit, test yapılamaz.")
    duzey_ad = ["düzey", "birinci fark", "ikinci fark"][derece]
    reg_ad = {"c": "sabit", "ct": "sabit ve trend", "n": "hiçbiri"}[regresyon]
    with warnings.catch_warnings():
        warnings.simplefilter("ignore")
        ust = T-2 if test in ("pp", "kpss") else (T-{"c": 1, "ct": 2, "n": 0}[regresyon]-4)//2
        if gecikme is not None and not 0 <= gecikme <= ust:
            raise VeriHatasi(f"Bu seri için en fazla {ust} seçebilirsin.")
        if test == "pp":
            return _phillips_perron(x, kolon, derece, regresyon, etiketler, duzey_ad, reg_ad, gecikme)
        if test in ("dfgls", "ers", "np"):
            try:
                return {"dfgls": _dfgls, "ers": _ers_nokta, "np": _ng_perron}[test](x, kolon, derece, regresyon, etiketler, duzey_ad, reg_ad,
                                                                   gecikme, _en_cok_gecikme(T))
            except VeriHatasi:
                raise
            except (ValueError, ArithmeticError, np.linalg.LinAlgError) as exc:
                raise VeriHatasi(f"{kolon} serisiyle {test_ad} testi yapılamadı. Seriyi ve seçimleri kontrol et.") from exc
        if test in ("df", "adf"):
            maxlag = _en_cok_gecikme(T)
            try:
                if gecikme is None:
                    st, _, lag, nobs, *_ = adfuller(x, maxlag=maxlag, regression=regresyon, autolag="BIC")
                else:
                    st, _, lag, nobs, *_ = adfuller(x, maxlag=gecikme, regression=regresyon, autolag=None)
            except (ValueError, np.linalg.LinAlgError):
                raise VeriHatasi(f"{kolon} serisiyle bu ayarlarda ADF testi yapılamadı. Gözlem sayısı az olabilir; "
                                 "daha yalın bir denklem seç.")
            p, crit = tablo.olasilik(st, regresyon, nobs), dict(zip(("1%", "5%", "10%"), tablo.kritik(regresyon, nobs)))
            durag = p < 0.05
            denklem = None
            try:
                denklem = _adf_test_denklemi(x, int(lag), regresyon, kolon, derece, etiketler)
            except (hesap.TekilHata, ValueError, IndexError):
                pass
            return {
                "denklem": denklem,
                "test": test, "ad": "Dickey-Fuller (DF)" if test == "df" else "Genişletilmiş Dickey-Fuller (ADF)", "otomatik": gecikme is None, "seri": kolon, "duzey": duzey_ad, "regresyon": reg_ad,
                "h0": "H0: serinin birim kökü var (durağan değil)",
                "istatistik": float(st), "p": float(p), "gecikme": int(lag), "en_cok_gecikme": maxlag,
                "gozlem": int(nobs), "kritik": crit,
                "karar": "durağan" if durag else "durağan değil",
                "yorum": (f"{kolon} ({duzey_ad}): p = {hesap._tr(p, 3)}. " +
                          ("Birim kök reddedildi, seri durağan." if durag
                           else "Birim kök reddedilemedi, seri durağan değil.")),
                "not": ("Gecikmesiz ADF denklemidir, EViews'te Lag length → User specified: 0 ile aynı tablo çıkar. " if test == "df" else "")
                       + "p değeri 0,05'ten küçükse birim kök reddedilir. p değeri EViews'ten dördüncü basamakta ayrılabilir.",
            }
        # KPSS, Guide II (42.15): artıkların birikimli toplamı bölü uzun dönem varyansı.
        Z = np.ones((T, 1)) if regresyon == "c" else np.column_stack([np.ones(T), np.arange(T)])
        u = x - Z @ np.linalg.lstsq(Z, x, rcond=None)[0]
        lag = _nw_bant(u) if gecikme is None else gecikme
        ham, uzun, S = float(u @ u)/T, _uzun_varyans(u, lag), np.cumsum(u)
        if ham <= np.finfo(float).eps*np.mean(x**2) or uzun <= 0:
            raise VeriHatasi("KPSS için geçerli bir uzun dönem varyansı hesaplanamadı.")
        st = float(S @ S)/T**2/uzun
        crit = dict(zip(("1%", "5%", "10%"), (.739, .463, .347) if regresyon == "c" else (.216, .146, .119)))
        reddet = st > crit["5%"]
        return {
            "test": "kpss", "ad": "Kwiatkowski-Phillips-Schmidt-Shin (KPSS)", "seri": kolon, "duzey": duzey_ad, "regresyon": reg_ad,
            "h0": "H0: seri durağan",
            "istatistik": float(st), "p": None, "gecikme": int(lag), "otomatik": gecikme is None, "en_cok_gecikme": None,
            "gozlem": T, "kritik": crit, "ham_varyans": ham, "uzun_varyans": uzun,
            "karar": "durağan değil" if reddet else "durağan",
            "yorum": (f"{kolon} ({duzey_ad}): istatistik %5 kritik değerin {'üstünde' if reddet else 'altında'}. " +
                      ("Durağanlık reddedildi, seri durağan değil." if reddet else "Durağanlık reddedilemedi.")),
            "not": "KPSS'te sıfır hipotezi durağanlıktır. İstatistik kritik değerden büyükse seri durağan değildir.",
        }


def duraganlik_ozeti(df: pd.DataFrame, kolonlar: list[str]) -> list[dict]:
    """Her seri için düzey ve birinci fark ADF (sabitli) p-değeri; I(0)/I(1) sınıflaması."""
    sonuc = []
    for c in kolonlar:
        satir = {"seri": c, "duzey_p": None, "fark_p": None, "sinif": "belirsiz", "hata": None}
        try:
            satir["duzey_p"] = birim_kok(df, c, "adf", 0, "c")["p"]
            satir["fark_p"] = birim_kok(df, c, "adf", 1, "c")["p"]
            if satir["duzey_p"] < 0.05:
                satir["sinif"] = "I(0)"
            elif satir["fark_p"] < 0.05:
                satir["sinif"] = "I(1)"
            else:
                satir["sinif"] = "I(2) ya da belirsiz"
        except VeriHatasi as e:
            satir["hata"] = str(e)
        sonuc.append(satir)
    return sonuc


# ---------------------------------------------------------------- artık korelogramı ve histogramı

def korelogram(artik, en_cok: int = 36, duzeltme: int = 0) -> dict:
    from statsmodels.tsa.stattools import acf, pacf
    e = np.asarray(artik, float)
    T = len(e)
    n = max(1, min(en_cok, T // 2 - 1))
    ac = acf(e, nlags=n, adjusted=False, fft=False)[1:]
    pac = pacf(e, nlags=n, method="ywm")[1:]
    ks = np.arange(1, n + 1)
    q = T * (T + 2) * np.cumsum(ac ** 2 / (T - ks))
    p = stats.chi2.sf(q, ks - duzeltme)
    return {"gecikme": ks.tolist(), "ac": ac.tolist(), "pac": pac.tolist(), "q": q.tolist(), "p": p.tolist(),
            "sinir": float(1.96 / math.sqrt(T))}


def seri_korelogram(df: pd.DataFrame, kolon: str, etiketler: list, maske=None, derece: int = 0, gecikme: int = 36) -> dict:
    """Bir serinin düzeyinin, birinci ya da ikinci farkının korelogramı. Guide I, s. 462."""
    if derece not in (0, 1, 2):
        raise VeriHatasi("Fark derecesi 0, 1 ya da 2 olmalı.")
    if not 1 <= gecikme <= 100:
        raise VeriHatasi("Gecikme 1 ile 100 arasında olmalı.")
    _seri(df, kolon)   # sayısal olmayan sütunu burada reddet
    x = pd.to_numeric(df[kolon], errors="coerce").to_numpy(float)
    x[~np.isfinite(x)] = np.nan
    for _ in range(derece):   # örneklemin ilk farkı, varsa örneklemden önceki gözlemi kullanır
        x = np.concatenate([[np.nan], np.diff(x)])
    secili = np.ones(len(x), dtype=bool) if maske is None else np.asarray(maske, dtype=bool)
    sira = np.flatnonzero(secili & np.isfinite(x))
    if len(sira) < 4:
        raise VeriHatasi(f"Korelogram için en az 4 gözlem gerekir. {kolon} serisinde {len(sira)} gözlem var.")
    if np.any(np.diff(sira) != 1):
        raise VeriHatasi("Örneklemin içinde eksik gözlem var. Kesintisiz bir dönem seç.")
    z = x[sira]
    if np.ptp(z) == 0:
        raise VeriHatasi("Seri sabit, korelogram hesaplanamaz.")
    alan = np.flatnonzero(secili)
    return {**korelogram(z, gecikme), "seri": kolon, "derece": derece, "gozlem": len(z),
            "ornek_bas": etiketler[sira[0]], "ornek_son": etiketler[sira[-1]],
            "duzeltilmis": bool(sira[0] != alan[0] or sira[-1] != alan[-1])}


def histogram(artik, jb: float, jb_p: float) -> dict:
    e = np.asarray(artik, float)
    T = len(e)
    kutu = int(math.ceil(math.log2(T) + 1))
    sayi, kenar = np.histogram(e, bins=kutu)
    m2 = float(np.mean((e - e.mean()) ** 2))
    return {
        "kenar": kenar.tolist(), "sayi": sayi.tolist(),
        "ozet": {
            "ortalama": float(e.mean()), "ortanca": float(np.median(e)), "en_buyuk": float(e.max()), "en_kucuk": float(e.min()),
            "std": float(e.std(ddof=1)),
            "carpiklik": float(np.mean((e - e.mean()) ** 3) / m2 ** 1.5),
            "basiklik": float(np.mean((e - e.mean()) ** 4) / m2 ** 2),
            "jb": jb, "jb_p": jb_p,
        },
    }
