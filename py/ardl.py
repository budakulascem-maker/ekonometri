"""ARDL, koşullu hata düzeltme ve sınır testleri (EViews 12 Users Guide II, s. 321–339).

Asimptotik kritik değerler: Pesaran, Shin ve Smith (2001), s. 300–305,
Tablo CI ve CII, https://doi.org/10.1002/jae.616. Her durumda satır sırası
k=1,...,10 açıklayıcı seri. Sütunlar %10, %5, %2.5, %1 için I(0), I(1) çiftleri.
"""
from __future__ import annotations

from datetime import datetime
from itertools import product
import math
import re

import numpy as np
import pandas as pd
from scipy import stats

import ifade
from bicim import f_ev, p_ev
from hesap import VeriHatasi

_F = {
    1: (
        (2.44, 3.28, 3.15, 4.11, 3.88, 4.92, 4.81, 6.02),
        (2.17, 3.19, 2.72, 3.83, 3.22, 4.50, 3.88, 5.30),
        (2.01, 3.10, 2.45, 3.63, 2.87, 4.16, 3.42, 4.84),
        (1.90, 3.01, 2.26, 3.48, 2.62, 3.90, 3.07, 4.44),
        (1.81, 2.93, 2.14, 3.34, 2.44, 3.71, 2.82, 4.21),
        (1.75, 2.87, 2.04, 3.24, 2.32, 3.59, 2.66, 4.05),
        (1.70, 2.83, 1.97, 3.18, 2.22, 3.49, 2.54, 3.91),
        (1.66, 2.79, 1.91, 3.11, 2.15, 3.40, 2.45, 3.79),
        (1.63, 2.75, 1.86, 3.05, 2.08, 3.33, 2.34, 3.68),
        (1.60, 2.72, 1.82, 2.99, 2.02, 3.27, 2.26, 3.60),
    ),
    2: (
        (3.02, 3.51, 3.62, 4.16, 4.18, 4.79, 4.94, 5.58),
        (2.63, 3.35, 3.10, 3.87, 3.55, 4.38, 4.13, 5.00),
        (2.37, 3.20, 2.79, 3.67, 3.15, 4.08, 3.65, 4.66),
        (2.20, 3.09, 2.56, 3.49, 2.88, 3.87, 3.29, 4.37),
        (2.08, 3.00, 2.39, 3.38, 2.70, 3.73, 3.06, 4.15),
        (1.99, 2.94, 2.27, 3.28, 2.55, 3.61, 2.88, 3.99),
        (1.92, 2.89, 2.17, 3.21, 2.43, 3.51, 2.73, 3.90),
        (1.85, 2.85, 2.11, 3.15, 2.33, 3.42, 2.62, 3.77),
        (1.80, 2.80, 2.04, 3.08, 2.24, 3.35, 2.50, 3.68),
        (1.76, 2.77, 1.98, 3.04, 2.18, 3.28, 2.41, 3.61),
    ),
    3: (
        (4.04, 4.78, 4.94, 5.73, 5.77, 6.68, 6.84, 7.84),
        (3.17, 4.14, 3.79, 4.85, 4.41, 5.52, 5.15, 6.36),
        (2.72, 3.77, 3.23, 4.35, 3.69, 4.89, 4.29, 5.61),
        (2.45, 3.52, 2.86, 4.01, 3.25, 4.49, 3.74, 5.06),
        (2.26, 3.35, 2.62, 3.79, 2.96, 4.18, 3.41, 4.68),
        (2.12, 3.23, 2.45, 3.61, 2.75, 3.99, 3.15, 4.43),
        (2.03, 3.13, 2.32, 3.50, 2.60, 3.84, 2.96, 4.26),
        (1.95, 3.06, 2.22, 3.39, 2.48, 3.70, 2.79, 4.10),
        (1.88, 2.99, 2.14, 3.30, 2.37, 3.60, 2.65, 3.97),
        (1.83, 2.94, 2.06, 3.24, 2.28, 3.50, 2.54, 3.86),
    ),
    4: (
        (4.05, 4.49, 4.68, 5.15, 5.30, 5.83, 6.10, 6.73),
        (3.38, 4.02, 3.88, 4.61, 4.37, 5.16, 4.99, 5.85),
        (2.97, 3.74, 3.38, 4.23, 3.80, 4.68, 4.30, 5.23),
        (2.68, 3.53, 3.05, 3.97, 3.40, 4.36, 3.81, 4.92),
        (2.49, 3.38, 2.81, 3.76, 3.11, 4.13, 3.50, 4.63),
        (2.33, 3.25, 2.63, 3.62, 2.90, 3.94, 3.27, 4.39),
        (2.22, 3.17, 2.50, 3.50, 2.76, 3.81, 3.07, 4.23),
        (2.13, 3.09, 2.38, 3.41, 2.62, 3.70, 2.93, 4.06),
        (2.05, 3.02, 2.30, 3.33, 2.52, 3.60, 2.79, 3.93),
        (1.98, 2.97, 2.21, 3.25, 2.42, 3.52, 2.68, 3.84),
    ),
    5: (
        (5.59, 6.26, 6.56, 7.30, 7.46, 8.27, 8.74, 9.63),
        (4.19, 5.06, 4.87, 5.85, 5.49, 6.59, 6.34, 7.52),
        (3.47, 4.45, 4.01, 5.07, 4.52, 5.62, 5.17, 6.36),
        (3.03, 4.06, 3.47, 4.57, 3.89, 5.07, 4.40, 5.72),
        (2.75, 3.79, 3.12, 4.25, 3.47, 4.67, 3.93, 5.23),
        (2.53, 3.59, 2.87, 4.00, 3.19, 4.38, 3.60, 4.90),
        (2.38, 3.45, 2.69, 3.83, 2.98, 4.16, 3.34, 4.63),
        (2.26, 3.34, 2.55, 3.68, 2.82, 4.02, 3.15, 4.43),
        (2.16, 3.24, 2.43, 3.56, 2.67, 3.87, 2.97, 4.24),
        (2.07, 3.16, 2.33, 3.46, 2.56, 3.76, 2.84, 4.10),
    ),
}
_T = {
    1: (
        (-1.62, -2.28, -1.95, -2.60, -2.24, -2.90, -2.58, -3.22),
        (-1.62, -2.68, -1.95, -3.02, -2.24, -3.31, -2.58, -3.66),
        (-1.62, -3.00, -1.95, -3.33, -2.24, -3.64, -2.58, -3.97),
        (-1.62, -3.26, -1.95, -3.60, -2.24, -3.89, -2.58, -4.23),
        (-1.62, -3.49, -1.95, -3.83, -2.24, -4.12, -2.58, -4.44),
        (-1.62, -3.70, -1.95, -4.04, -2.24, -4.34, -2.58, -4.67),
        (-1.62, -3.90, -1.95, -4.23, -2.24, -4.54, -2.58, -4.88),
        (-1.62, -4.09, -1.95, -4.43, -2.24, -4.72, -2.58, -5.07),
        (-1.62, -4.26, -1.95, -4.61, -2.24, -4.89, -2.58, -5.25),
        (-1.62, -4.42, -1.95, -4.76, -2.24, -5.06, -2.58, -5.44),
    ),
    3: (
        (-2.57, -2.91, -2.86, -3.22, -3.13, -3.50, -3.43, -3.82),
        (-2.57, -3.21, -2.86, -3.53, -3.13, -3.80, -3.43, -4.10),
        (-2.57, -3.46, -2.86, -3.78, -3.13, -4.05, -3.43, -4.37),
        (-2.57, -3.66, -2.86, -3.99, -3.13, -4.26, -3.43, -4.60),
        (-2.57, -3.86, -2.86, -4.19, -3.13, -4.46, -3.43, -4.79),
        (-2.57, -4.04, -2.86, -4.38, -3.13, -4.66, -3.43, -4.99),
        (-2.57, -4.23, -2.86, -4.57, -3.13, -4.85, -3.43, -5.19),
        (-2.57, -4.40, -2.86, -4.72, -3.13, -5.02, -3.43, -5.37),
        (-2.57, -4.56, -2.86, -4.88, -3.13, -5.18, -3.42, -5.54),
        (-2.57, -4.69, -2.86, -5.03, -3.13, -5.34, -3.43, -5.68),
    ),
    5: (
        (-3.13, -3.40, -3.41, -3.69, -3.65, -3.96, -3.96, -4.26),
        (-3.13, -3.63, -3.41, -3.95, -3.65, -4.20, -3.96, -4.53),
        (-3.13, -3.84, -3.41, -4.16, -3.65, -4.42, -3.96, -4.73),
        (-3.13, -4.04, -3.41, -4.36, -3.65, -4.62, -3.96, -4.96),
        (-3.13, -4.21, -3.41, -4.52, -3.65, -4.79, -3.96, -5.13),
        (-3.13, -4.37, -3.41, -4.69, -3.65, -4.96, -3.96, -5.31),
        (-3.13, -4.53, -3.41, -4.85, -3.65, -5.14, -3.96, -5.49),
        (-3.13, -4.68, -3.41, -5.01, -3.65, -5.30, -3.96, -5.65),
        (-3.13, -4.82, -3.41, -5.15, -3.65, -5.44, -3.96, -5.79),
        (-3.13, -4.96, -3.41, -5.29, -3.65, -5.59, -3.96, -5.94),
    ),
}
_DURUM = {
    1: "No Constant and No Trend",
    2: "Restricted Constant and No Trend",
    3: "Unrestricted Constant and No Trend",
    4: "Unrestricted Constant and Restricted Trend",
    5: "Unrestricted Constant and Unrestricted Trend",
}
_KRITER = {"aic": "Akaike info criterion (AIC)", "sic": "Schwarz criterion (SIC)"}
_ADAY_SINIRI = 2500


def _ayar(g, k):
    p, q = g.get("p", 1), g.get("q", 1)
    secim, durum = g.get("secim", "sabit"), g.get("case", 3)
    if type(p) is not int or not 1 <= p <= 12:
        raise VeriHatasi("Bağımlı seri gecikmesi (p) 1–12 arasında bir tam sayı olmalı.")
    if type(q) is int:
        q = [q] * k
    if not isinstance(q, list) or len(q) != k or any(type(j) is not int or not 0 <= j <= 12 for j in q):
        raise VeriHatasi("q için 0–12 arasında tek bir tam sayı veya her açıklayıcı seri için bir değer yaz.")
    if type(durum) is not int or durum not in _DURUM:
        raise VeriHatasi("ARDL deterministik terim seçimi (Case) 1–5 arasında olmalı.")
    if secim not in ("sabit", "aic", "sic"):
        raise VeriHatasi("Gecikme seçimi Sabit, AIC veya SIC olmalı.")
    if secim != "sabit" and p * math.prod(j+1 for j in q) > _ADAY_SINIRI:
        raise VeriHatasi(f"En fazla {_ADAY_SINIRI} modeli karşılaştırabilirsin. Gecikme üst sınırlarını azalt.")
    return p, q, secim, durum


def _gec(ad, j):
    if not j:
        return ad
    if re.fullmatch(r"(?:LOG|D|DLOG|SQRT|EXP|ABS)\(\w+\)", ad):
        return f"{ad[:-1]}(-{j}))"
    if not re.fullmatch(r"\w+", ad):
        ad = f"({ad})"
    return f"{ad}(-{j})"


def _ornek(a, secili, p, q):
    """Örneklem yalnız hedef dönemleri kısıtlar. Önceki satırlar gecikme sağlayabilir."""
    bas = max(p, *q)
    t = secili[secili >= bas]
    for i, j in enumerate([p, *q]):
        for l in range(j + 1):
            t = t[np.isfinite(a[t-l, i])]
    if not len(t):
        raise VeriHatasi("Gecikmelerden sonra gözlem kalmadı.")
    if np.any(np.diff(t) != 1):
        raise VeriHatasi("Örneklemde boşluk var. Kesintisiz bir dönem seç.")
    if np.any(np.ptp(a[t], axis=0) == 0):
        raise VeriHatasi("ARDL için değişen seriler seç.")
    return t


def _veri(a, t, p, q, durum, adlar):
    # Her blok bir serinin bitişik gecikmelerini içerir. Sabit ve trend en sonda.
    satir, isim, bloklar = [], [], []
    for i, j in enumerate([p, *q]):
        ilk = len(satir)
        for l in range(int(i == 0), j+1):
            satir.append(a[t-l, i])
            isim.append(_gec(adlar[i], l))
        bloklar.append(list(range(ilk, len(satir))))
    if durum != 1:
        satir.append(np.ones(len(t)))
        isim.append("C")
    if durum >= 4:
        satir.append(t.astype(float))
        isim.append("@TREND")
    return np.column_stack(satir), isim, bloklar


def _sec(a, secili, p, q, durum, adlar, secim):
    t = _ornek(a, secili, p, q)
    if secim == "sabit":
        return p, q, len(t), []
    # Ortak örneklem, maksimum modelin satırları. QR sıkıştırması büyük veri
    # setlerinde adayların karşılaştırmasını hızlandırır, her alt modelin SSR'ı korunur.
    x, _, blok = _veri(a, t, p, q, durum, adlar)
    n = len(t)
    if n <= x.shape[1]:
        raise VeriHatasi("Ortak örneklem tüm adaylar için yetersiz. p veya q üst sınırını azalt.")
    z = np.column_stack([x, a[t, 0]])
    d = np.linalg.norm(z, axis=0)
    z = np.linalg.qr(z / np.where(d > 0, d, 1), mode="r")
    sabit = list(range(blok[-1][-1]+1, x.shape[1]))
    adaylar = []
    for aday in product(range(1, p+1), *(range(j+1) for j in q)):
        s = [c for i, j in enumerate(aday) for c in blok[i][:j+int(i > 0)]] + sabit
        b, _, rank, _ = np.linalg.lstsq(z[:, s], z[:, -1], rcond=None)
        if rank < len(s):
            continue
        e = z[:, -1] - z[:, s] @ b
        ssr = (e @ e) * d[-1]**2
        if ssr <= 0:
            continue
        ll = -n/2 * (1 + np.log(2*np.pi*ssr/n))
        adaylar.append({"sira": aday, "ll": ll, "aic": (2*len(s)-2*ll)/n,
                        "sic": (np.log(n)*len(s)-2*ll)/n})
    if not adaylar:
        raise VeriHatasi("Geçerli bir gecikme birleşimi bulunamadı. Serileri ve üst sınırları kontrol et.")
    adaylar.sort(key=lambda s: s[secim])
    sira = adaylar[0]["sira"]
    return sira[0], list(sira[1:]), n, adaylar


def _ols(y, x):
    n, k = x.shape
    if n <= k:
        raise VeriHatasi("ARDL için yeterli gözlem yok. Gecikmeleri azalt.")
    d = np.linalg.norm(x, axis=0)
    if np.any(d == 0):
        raise VeriHatasi("Sıfır değerli terim var. Serileri kontrol et.")
    q, r = np.linalg.qr(x/d, mode="reduced")
    if np.linalg.matrix_rank(r) < k:
        raise VeriHatasi("ARDL terimleri doğrusal bağımlı. Seri veya gecikme sayısını azalt.")
    ri = np.linalg.inv(r) / d[:, None]
    b = ri @ (q.T @ y)
    e = y - x @ b
    ssr = float(e @ e)
    if ssr <= np.finfo(float).eps * (y @ y):
        raise VeriHatasi("Tam uyum nedeniyle ARDL testi yapılamıyor.")
    return b, (ri @ ri.T) * ssr/(n-k), e, ssr


def _katsayi(adlar, b, V, sd):
    se = np.sqrt(V.diagonal())
    if np.any(se <= 0):
        raise VeriHatasi("Standart hatalar hesaplanamadı.")
    t = b/se
    olasilik = 2*stats.t.sf(abs(t), sd)
    return [dict(ad=ad, katsayi=b[i], se=se[i], t=t[i], p=olasilik[i]) for i, ad in enumerate(adlar)]


def _satirlar(katsayi):
    return {"kat": [[r["ad"], f_ev(r["katsayi"]), f_ev(r["se"]), f_ev(r["t"]), p_ev(r["p"])]
                    for r in katsayi]}


def _ozet(y, e, ssr, k, sabit):
    n = len(y)
    sd = n-k
    toplam = np.sum((y-y.mean())**2) if sabit else y @ y
    r2 = 1 - ssr/toplam
    ll = -n/2 * (1 + np.log(2*np.pi*ssr/n))
    f = max(0., (toplam - ssr) * sd / ((k-1)*ssr)) if sabit else None
    ozet = {"r2": r2, "r2_duz": 1-(1-r2)*(n-int(sabit))/sd, "ser": np.sqrt(ssr/sd),
            "ssr": ssr, "ll": ll, "aic": (2*k-2*ll)/n, "sic": (np.log(n)*k-2*ll)/n,
            "hq": (2*np.log(np.log(n))*k-2*ll)/n, "dw": np.sum(np.diff(e)**2)/ssr,
            "f": f, "f_p": stats.f.sf(f, k-1, sd) if sabit else None}
    tablo = [["R-squared", f_ev(r2), "Mean dependent var", f_ev(y.mean())],
             ["Adjusted R-squared", f_ev(ozet["r2_duz"]), "S.D. dependent var", f_ev(y.std(ddof=1))],
             ["S.E. of regression", f_ev(ozet["ser"]), "Akaike info criterion", f_ev(ozet["aic"])],
             ["Sum squared resid", f_ev(ssr), "Schwarz criterion", f_ev(ozet["sic"])],
             ["Log likelihood", f_ev(ll), "Hannan-Quinn criter.", f_ev(ozet["hq"])],
             ["F-statistic" if sabit else "", f_ev(f) if sabit else "", "Durbin-Watson stat", f_ev(ozet["dw"])]]
    if sabit:
        tablo.append(["Prob(F-statistic)", f_ev(ozet["f_p"], 6), "", ""])
    return ozet, {"iki": tablo}


def _sinir(tur, deger, k, durum):
    esikler = (_F if tur == "F" else _T)[durum][k-1]
    sonuc, satirlar = [], []
    for i, yuzde in enumerate([10, 5, 2.5, 1]):
        alt, ust = esikler[2*i:2*i+2]
        if tur == "F":
            karar = "reject" if deger > ust else "retain" if deger < alt else "inconclusive"
        else:
            karar = "reject" if deger < ust else "retain" if deger > alt else "inconclusive"
        sonuc.append({"yuzde": yuzde, "i0": alt, "i1": ust, "karar": karar})
        bas = [[tur + "-statistic", f_ev(deger)], ["k", str(k)], ["", ""], ["", ""]][i]
        satirlar.append(bas + [f"{yuzde}%", f_ev(alt, 2), f_ev(ust, 2)])
    return sonuc, [
        {"ust": [tur + "-Bounds Test", "Null Hypothesis: No levels relationship",
                 "Asymptotic critical values: Pesaran, Shin and Smith (2001)"]},
        {"tablo": {"bas": ["Test Statistic", "Value", "Signif.", "I(0)", "I(1)"], "satir": satirlar}},
    ]


def _cec(a, t, p, q, durum, adlar):
    """Aynı gözlemlerde koşullu ECM. q=0 durumunda x(t-1) ve Δx(t) eşit
    katsayılara sahiptir. EViews bunları tek bir x(t) sütununda gösterir.
    """
    # Sütun sırası: deterministik terimler, düzeyler, farklar.
    y = a[t, 0] - a[t-1, 0]
    kolon, isim = [], []
    if durum != 1:
        kolon.append(np.ones(len(t)))
        isim.append("C")
    if durum >= 4:
        kolon.append(t.astype(float))
        isim.append("@TREND")
    h = len(kolon)
    kolon.append(a[t-1, 0])
    isim.append(_gec(adlar[0], 1) + "*")
    for j, lag in enumerate(q, 1):
        kolon.append(a[t-int(lag > 0), j])
        isim.append(_gec(adlar[j], 1) if lag else adlar[j] + "**")
    for j, lag in enumerate([p, *q]):
        for i in range(int(j == 0), lag):
            kolon.append(a[t-i, j] - a[t-i-1, j])
            isim.append("D(" + _gec(adlar[j], i) + ")")
    x = np.column_stack(kolon)
    b, V, _, ssr = _ols(y, x)
    sd = len(t) - len(b)
    k = len(q)
    cec = _katsayi(isim, b, V, sd)

    # C ve trendden sadece kısıtlı olanı (Case II ve IV) düzey kısıtlarına kat.
    uzun = list(range(h+1, h+1+k))
    uzun_ad = adlar[1:].copy()
    if durum in (2, 4):
        uzun.append(h-1)
        uzun_ad.append(isim[h-1])
    test = [h, *uzun]
    se = np.sqrt(V.diagonal()[test])
    kor = V[np.ix_(test, test)] / np.outer(se, se)
    z = b[test]/se
    f = float(z @ np.linalg.solve(kor, z) / len(test))
    f_sinir, f_blok = _sinir("F", f, k, durum)
    bloklar = [{"ust": ["Conditional Error Correction Regression",
                        f"Dependent Variable: D({adlar[0]})", f"Case {durum}: {_DURUM[durum]}"]},
               _satirlar(cec)]
    uyarilar = ["* Ordinary p-value does not apply to the t-Bounds Test."]
    if 0 in q:
        uyarilar.append("** Z = Z(-1) + D(Z).")
    bloklar.append({"ust": uyarilar})

    # Uzun dönem katsayıları ve ortak delta yöntemi kovaryansı.
    alfa = b[h]
    t_istat = cec[h]["t"]
    t_sinir, t_blok = _sinir("t", t_istat, k, durum) if durum in _T else (None, [])
    sonuc = {"cec": cec, "alfa": alfa, "f": f, "t": t_istat, "f_sinir": f_sinir, "t_sinir": t_sinir,
             "k": k, "cec_ssr": ssr, "uzun_donem": [], "ecm": []}
    if abs(alfa) <= 1e-12:
        bloklar.append({"ust": ["Levels Equation and ECM unavailable: zero adjustment coefficient."]})
        return sonuc, bloklar + f_blok + t_blok
    theta = -b[uzun] / alfa
    J = np.zeros((len(uzun), len(b)))
    J[:, h] = -theta / alfa
    J[np.arange(len(uzun)), uzun] = -1 / alfa
    uzun_sonuc = _katsayi(uzun_ad, theta, J @ V @ J.T, sd)
    ifade_ec = " + ".join(f"{f_ev(beta)}*{ad}" if ad != "C" else f_ev(beta)
                         for ad, beta in zip(uzun_ad, theta)).replace(" + -", " - ")
    bloklar.extend([{"ust": ["Levels Equation", f"Case {durum}: {_DURUM[durum]}"]},
                    _satirlar(uzun_sonuc), {"ust": [f"EC = {adlar[0]} - ({ifade_ec})"]}])
    bloklar.extend(f_blok)
    bloklar.extend(t_blok)

    # EViews'in ikinci ECM tablosu: düzey terimlerini tahmin edilen tek
    # denge hatasında topla, kısıtsız deterministik terimleri ayrı tut.
    serbest = [j for j in range(len(b)) if j not in test]
    ec = x[:, h] - x[:, uzun] @ theta
    xe = np.column_stack((x[:, serbest], ec))
    be, Ve, ee, ssre = _ols(y, xe)
    ecm_ozet, alt = _ozet(y, ee, ssre, len(be), durum in (3, 4, 5))
    ec_adi = "CointEq(-1)*" if 0 not in q else "CointEq(-1)* + adjustment"
    ecm = _katsayi([isim[j] for j in serbest] + [ec_adi], be, Ve, len(t)-len(be))
    bloklar.extend([{"ust": ["ECM Regression", f"Dependent Variable: D({adlar[0]})"]}, _satirlar(ecm), alt])
    if 0 in q:
        bloklar.append({"ust": ["Adjustment: zero-lag regressors enter the EC term at time t."]})
    if durum in _T:
        bloklar.extend(_sinir("t", ecm[-1]["t"], k, durum)[1])
    sonuc.update(ecm=ecm, ecm_ozet=ecm_ozet, uzun_donem=uzun_sonuc)
    return sonuc, bloklar


def _model(sira):
    return "ARDL(" + ", ".join(map(str, sira)) + ")"


def _calistir(v, g):
    import cekirdek as ck
    if v.get("panel") or v.get("yapi") in ("panel", "kesit"):
        raise VeriHatasi("ARDL için tek bir zaman serisi veri seti gerekli.")
    if not isinstance(g.get("spec"), str) or not isinstance(g.get("orneklem") or "", str):
        raise VeriHatasi("ARDL denklemini ve örneklemi metin olarak yaz.")
    if re.search(r"@trend|\w+\s*\(\s*[+-]?\d+\s*\)", g["spec"], re.I):
        raise VeriHatasi("Gecikmeleri p ve q ile, trendi Case alanıyla belirle.")
    spec, dm, orneklem = ck.denklem_hazirla(v, g)
    adlar = [spec["y"], *spec["x"]]
    if len(adlar) > 11:
        raise VeriHatasi("ARDL sınır testi için en fazla 10 açıklayıcı seri kullan.")
    pm, qm, secim, durum = _ayar(g, len(adlar)-1)
    if durum == 1 and spec["sabit"]:
        raise VeriHatasi("Case 1 sabit içermez. Denklemden c terimini çıkar veya başka bir Case seç.")
    df = v["df"]
    tam = ifade.ek_sutunlu(df, spec)
    a = tam[adlar].apply(pd.to_numeric, errors="coerce").to_numpy(dtype=float, na_value=np.nan)
    adlar = [ad.upper() for ad in adlar]
    secili = df.index.get_indexer(dm.index)
    if not len(secili) or np.any(np.diff(secili) != 1):
        raise VeriHatasi("ARDL için kesintisiz bir örneklem seç.")
    et = ck.wf_etiketler(v)
    bolum = slice(max(0, secili[0]-max(pm, *qm)), secili[-1]+1)
    ck.zaman_kontrol(v, et, bolum)
    if len(secili) * (pm+sum(qm)+len(qm)+2) > 5_000_000:
        raise VeriHatasi("Bu model tarayıcı belleği için çok büyük. Örneklemi veya gecikmeleri azalt.")
    p, q, ortak, adaylar = _sec(a, secili, pm, qm, durum, adlar, secim)
    t = _ornek(a, secili, p, q)
    y = a[t, 0]
    x, isim, _ = _veri(a, t, p, q, durum, adlar)
    b, V, e, ssr = _ols(y, x)
    n, k = x.shape
    katsayi = _katsayi(isim, b, V, n-k)
    ozet, alt = _ozet(y, e, ssr, k, durum != 1)
    ek, ek_blok = _cec(a, t, p, q, durum, adlar)
    if not np.isclose(ssr, ek["cec_ssr"], rtol=1e-6, atol=1e-16):
        raise VeriHatasi("ARDL ve hata düzeltme sonuçları uyuşmadı. Ölçekleri ve gecikmeleri kontrol et.")
    model = _model([p, *q])
    ust = [f"Dependent Variable: {adlar[0]}", "Method: ARDL",
           datetime.now().strftime("Date: %m/%d/%y   Time: %H:%M"),
           f"Sample (adjusted): {et[t[0]]} {et[t[-1]]}", f"Included observations: {n} after adjustments"]
    if adaylar:
        ust.extend([f"Maximum dependent lags: {pm} (Automatic selection)",
                    "Model selection method: " + _KRITER[secim],
                    "Dynamic regressors (maximum lags): " + " ".join(f"{a} ({j})" for a, j in zip(adlar[1:], qm)),
                    f"Number of models evaluated: {len(adaylar)}"])
    ust.extend(["Fixed regressors: " + {1: "None", 2: "C", 3: "C", 4: "C @TREND", 5: "C @TREND"}[durum],
                "Selected Model: " + model])
    if n > ortak:
        ust.append("Note: final equation sample is larger than selection sample.")
    bloklar = [{"ust": ust}, _satirlar(katsayi), alt]
    if adaylar:
        bloklar.append({"ust": ["Note: p-values do not account for model selection."]})
    bloklar.extend(ek_blok)
    if adaylar:
        bloklar.extend([{"ust": ["Model Selection Summary", f"Common sample observations: {ortak}"]},
                        {"tablo": {"bas": ["Model", "LogL", "AIC", "SIC"],
                                   "satir": [[_model(r["sira"]), f_ev(r["ll"]), f_ev(r["aic"]), f_ev(r["sic"])]
                                             for r in adaylar[:20]]}}])
    ck.resid_yaz(v, tam.iloc[t], spec, e.tolist())
    return {"baslik": model, "bloklar": bloklar, "p": p, "q": q, "case": durum,
            "gozlem": n, "orneklem": [et[t[0]], et[t[-1]]], "orneklem_metin": orneklem,
            "secim": secim, "model_sayisi": len(adaylar) or 1, "ortak_gozlem": ortak,
            "katsayilar": katsayi, "ozet": ozet, "veri": ck.veri_yaniti(g["veri_id"]), **ek}


def calistir(v, g):
    try:
        with np.errstate(invalid="raise", divide="raise", over="raise"):
            return _calistir(v, g)
    except (np.linalg.LinAlgError, FloatingPointError, OverflowError, ZeroDivisionError) as exc:
        raise VeriHatasi("ARDL hesabı kararsız. Seri ölçeklerini ve gecikme sayılarını kontrol et.") from exc
