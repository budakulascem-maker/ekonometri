"""Grup zaman serisi işlemleri. EViews 12 User's Guide I s.662, II s.308–312,
837–839, 1249–1250 ve 1256. Tahminler sabit terim ve sabit gecikme kullanır.
"""
from __future__ import annotations

from datetime import datetime
from itertools import combinations

import numpy as np
import pandas as pd
from scipy import stats

import ifade
from bicim import f_ev, p_ev
from hesap import VeriHatasi


def _tablo(bas, satir, bas0=None):
    return {"tablo": {"bas": bas, "satir": satir, "bas0": bas0}}


def _yeter(n, k):
    if n <= k:
        raise VeriHatasi("Yeterli gözlem yok. Gecikmeyi veya seri sayısını azalt ya da örneklemi genişlet.")


def _qr(x):
    # Sütun ölçekleri çok farklı olabilen düzey serilerinde sıralamayı koru.
    olcek = np.linalg.norm(x, axis=0)
    if np.any(olcek == 0):
        raise VeriHatasi("Sıfır değerli seri veya gecikme var.")
    q, r = np.linalg.qr(x / olcek, mode="reduced")
    if np.linalg.matrix_rank(r) != x.shape[1]:
        raise VeriHatasi("Seriler veya gecikmeleri doğrusal bağımlı. Farklı seri ya da gecikme seç.")
    return q, r * olcek


def _reg(x, y):
    """Aynı tasarıma sahip bir veya birden fazla denklem. y iki boyutludur."""
    n, k = x.shape
    _yeter(n, k)
    q, r = _qr(x)
    b = np.linalg.solve(r, q.T @ y)
    u = y - x @ b
    ss = np.sum(u**2, axis=0)
    if np.any(ss <= np.finfo(float).eps * np.sum(y**2, axis=0)):
        raise VeriHatasi("Tam uyum veya sabit seri nedeniyle test yapılamıyor.")
    se = np.linalg.norm(np.linalg.inv(r), axis=1)[:, None] * np.sqrt(ss / (n - k))
    return b, se, u, ss


def _gecikmeler(a, p):
    # Önce her değişkenin bütün gecikmeleri, en sonda sabit.
    return np.column_stack([a[p-j:len(a)-j, i] for i in range(a.shape[1])
                            for j in range(1, p+1)] + [np.ones(len(a)-p)])


def _granger(a, adlar, p, tarih, aralik):
    n = len(a) - p
    k = 2*p + 1
    _yeter(n, k)
    satir, sonuclar = [], []
    for i, j in combinations(range(len(adlar)), 2):
        ikili = a[:, [i, j]]
        x = _gecikmeler(ikili, p)
        y = ikili[p:]
        ss = _reg(x, y)[3]
        for h, (hedef, kaynak) in enumerate(((i, j), (j, i))):
            xr = np.column_stack((x[:, h*p:(h+1)*p], x[:, -1]))
            sr = _reg(xr, y[:, [h]])[3][0]
            f = max(0., (sr - ss[h]) / ss[h] * (n-k) / p)
            prob = stats.f.sf(f, p, n-k)
            etiket = f"{adlar[kaynak]} does not Granger Cause {adlar[hedef]}"
            satir.append([etiket, n if h == 0 else "", f_ev(f), p_ev(prob)])
            sonuclar.append(dict(kaynak=adlar[kaynak], hedef=adlar[hedef], f=f, p=prob))
    baslik = "Pairwise Granger Causality Tests"
    return dict(baslik=baslik, gozlem=n, sonuclar=sonuclar, bloklar=[
        {"ust": [baslik, tarih, "Sample: " + aralik(0), f"Lags: {p}"]},
        _tablo(["Null Hypothesis:", "Obs", "F-Statistic", "Prob."], satir)])


def _gecikme_sec(a, adlar, p, tarih, aralik):
    """EViews 12 Guide II s. 849. Tüm modellerde aynı gözlemler ve bir sabit kullanılır."""
    n, m = len(a)-p, len(adlar)
    _yeter(n, m*p + m)
    sonuc, onceki = [], None
    lr_secim = 0
    for j in range(p+1):
        k = 1 + m*j
        u = _reg(_gecikmeler(a, j)[p-j:], a[p:])[2]
        # QR üzerinden log determinant, düzeyleri çok farklı serilerde de kararlı.
        r = _qr(u)[1]
        logdet = float(2*np.sum(np.log(np.abs(np.diag(r)))) - m*np.log(n))
        ll = -n/2 * (m*(1+np.log(2*np.pi)) + logdet)
        lr = None if j == 0 else max(0., (n-k)*(onceki-logdet))
        if j and stats.chi2.sf(lr, m*m) < .05:
            lr_secim = j
        onceki = logdet
        sonuc.append(dict(lag=j, ll=ll, lr=lr,
                          fpe=np.exp(logdet+m*np.log((n+k)/(n-k))),
                          aic=(-2*ll+2*m*k)/n, sic=(-2*ll+np.log(n)*m*k)/n,
                          hq=(-2*ll+2*np.log(np.log(n))*m*k)/n))
    secim = {ad: int(np.argmin([row[ad] for row in sonuc])) for ad in ("fpe", "aic", "sic", "hq")}
    secim["lr"] = lr_secim
    satir = []
    for row in sonuc:
        j = row["lag"]
        satir.append([j, f_ev(row["ll"])] + [
            ("NA" if row[ad] is None else f_ev(row[ad])) + (" *" if j == secim[ad] else "")
            for ad in ("lr", "fpe", "aic", "sic", "hq")])
    baslik = "VAR Lag Order Selection Criteria"
    return dict(baslik=baslik, gozlem=n, secim=secim, sonuclar=sonuc, bloklar=[
        {"ust": [baslik, "Endogenous variables: " + " ".join(adlar), "Exogenous variables: C",
                 tarih, "Sample (adjusted): " + aralik(p), f"Included observations: {n}"]},
        _tablo(["Lag", "LogL", "LR", "FPE", "AIC", "SC", "HQ"], satir),
        {"ust": ["* indicates lag order selected by the criterion",
                 "LR: sequential modified LR test statistic (each test at 5% level)",
                 "FPE: Final prediction error", "AIC: Akaike information criterion",
                 "SC: Schwarz information criterion", "HQ: Hannan-Quinn information criterion"]}])


def _var(a, adlar, p, tarih, aralik):
    m = len(adlar)
    n, k = len(a)-p, p*m + 1
    # Sistemin hata kovaryansının tam sıralı olması için en az m artık s.d.
    _yeter(n, k + m - 1)
    y = a[p:]
    b, se, u, ss = _reg(_gecikmeler(a, p), y)
    terimler = [f"{ad}(-{j})" for ad in adlar for j in range(1, p+1)] + ["C"]
    satir = []
    for ad, beta, std in zip(terimler, b, se):
        satir.extend([[ad, *map(f_ev, beta)],
                      ["", *[f"({f_ev(s, 5)})" for s in std]],
                      ["", *[f"[{f_ev(t, 5)}]" for t in beta/std]]])
    r2 = 1 - ss / np.sum((y - y.mean(axis=0))**2, axis=0)
    log_normal = 1 + np.log(2*np.pi)
    ll = -n/2 * (log_normal + np.log(ss/n))
    ozet = [
        ("R-squared", r2),
        ("Adj. R-squared", 1 - (1-r2)*(n-1)/(n-k)),
        ("Sum sq. resids", ss),
        ("S.E. equation", np.sqrt(ss/(n-k))),
        ("F-statistic", r2/(1-r2) * (n-k)/(k-1)),
        ("Log likelihood", ll),
        ("Akaike AIC", (2*k - 2*ll)/n),
        ("Schwarz SC", (np.log(n)*k - 2*ll)/n),
        ("Mean dependent", y.mean(axis=0)),
        ("S.D. dependent", y.std(axis=0, ddof=1))]
    satir.extend([[ad, *map(f_ev, sayilar)] for ad, sayilar in ozet])
    _qr(u)
    isaret, logdet = np.linalg.slogdet(u.T @ u / n)
    if isaret <= 0:
        raise VeriHatasi("VAR artık kovaryansı tekil. Seri sayısını azalt.")
    lls = -n/2 * (m*log_normal + logdet)
    sistem = [["Determinant resid covariance (dof adj.)", f_ev(np.exp(logdet + m*np.log(n/(n-k))))],
              ["Determinant resid covariance", f_ev(np.exp(logdet))],
              ["Log likelihood", f_ev(lls)],
              ["Akaike information criterion", f_ev((2*k*m - 2*lls)/n)],
              ["Schwarz criterion", f_ev((np.log(n)*k*m - 2*lls)/n)],
              ["Number of coefficients", k*m]]
    baslik = "Vector Autoregression Estimates"
    return dict(baslik=baslik, gozlem=n, terimler=terimler, katsayilar=b.tolist(), sh=se.tolist(),
                log_olabilirlik=lls, bloklar=[
                    {"ust": [baslik, tarih, "Sample (adjusted): " + aralik(p),
                             f"Included observations: {n} after adjustments",
                             "Standard errors in ( ) & t-statistics in [ ]"]},
                    _tablo(["", *adlar], satir), {"iki": sistem}])


def _eg(a, adlar, p, tarih, aralik):
    from statsmodels.tsa.adfvalues import mackinnoncrit, mackinnonp

    n, m = a.shape
    _yeter(n, m)
    _yeter(n-p-1, p+1)
    sonuclar, satir = [], []
    for i, ad in enumerate(adlar):
        x = np.column_stack((np.delete(a, i, axis=1), np.ones(n)))
        u = _reg(x, a[:, [i]])[2][:, 0]
        du = np.diff(u)
        x_adf = np.column_stack([u[p:-1]] + [du[p-j:-j] for j in range(1, p+1)])
        b, se, _, ss = _reg(x_adf, du[p:, None])
        rho, sh = b[0, 0], se[0, 0]
        tau = rho/sh
        prob = mackinnonp(tau, regression="c", N=m)
        t = len(x_adf)
        varyans = ss[0] / (t-p-1)
        payda = 1 - b[1:].sum()
        # Guide II (28.18). z için tau dağılımının p-değerini kullanma.
        if abs(payda) < 1e-12:
            raise VeriHatasi("Uzun dönem varyansı tanımsız. Gecikmeyi değiştir.")
        z = t*rho/payda
        sonuclar.append(dict(ad=ad, tau=tau, p=prob, z=z, rho=rho, sh=sh, varyans=varyans,
                             uzun=varyans/payda**2))
        satir.append([ad, f_ev(tau), p_ev(prob), f_ev(z)])
    ara = [[ad, *[f_ev(r[anahtar]) for r in sonuclar]] for ad, anahtar in (
        ("Rho - 1", "rho"), ("Rho S.E.", "sh"), ("Residual variance", "varyans"),
        ("Long-run residual variance", "uzun"))]
    ara.extend([["Number of lags", *([p]*m)], ["Number of observations", *([t]*m)],
                ["Number of stochastic trends", *([m]*m)]])
    kritik = mackinnoncrit(N=m, regression="c", nobs=n-1)
    return dict(baslik="Engle-Granger Cointegration Test", gozlem=n, sonuclar=sonuclar,
                kritik=kritik.tolist(), bloklar=[
                    {"ust": [tarih, "Series: " + " ".join(adlar), "Sample: " + aralik(0),
                             f"Included observations: {n}", "Null hypothesis: Series are not cointegrated",
                             "Cointegrating equation deterministics: C", f"Fixed lag specification (lag={p})"]},
                    _tablo(["Dependent", "tau-statistic", "Prob.*", "z-statistic"], satir),
                    {"ust": ["*MacKinnon (1994) asymptotic p-values for tau only.",
                             "MacKinnon (2010) critical values for tau:"]},
                    _tablo(["1%", "5%", "10%"], [list(map(f_ev, kritik))]),
                    {"ust": ["Intermediate Results:"]}, _tablo(["", *adlar], ara)])


def _p_araligi(x, kritik):
    # statsmodels yalnız %10, %5 ve %1 tablolarını sağlar.
    return ["≥ 0.10", "0.05 ≤ p < 0.10", "0.01 ≤ p < 0.05", "< 0.01"][int((x > kritik).sum())]


def _johansen(a, adlar, p, tarih, aralik):
    from statsmodels.tsa.coint_tables import c_sja, c_sjt

    m = len(adlar)
    n = len(a)-1-p
    _yeter(n, p*m + 2*m)
    da = np.diff(a, axis=0)
    # Sabit ve gecikmeli birinci farkların izdüşümünü her iki taraftan çıkar.
    # p=0 durumunda da düzey olarak y[t-1] kullanılır.
    q = _qr(_gecikmeler(da, p))[0]

    def kalinti_uzayi(y):
        u = y - q @ (q.T @ y)
        if np.any(np.linalg.norm(u, axis=0) <= 1e-12*np.linalg.norm(y, axis=0)):
            raise VeriHatasi("Seri veya farkı sabit ya da gecikmeleriyle doğrusal bağımlı.")
        return _qr(u)[0]

    q0, q1 = kalinti_uzayi(da[p:]), kalinti_uzayi(a[p:-1])
    lam = np.linalg.svd(q0.T @ q1, compute_uv=False)**2
    if lam[0] >= 1 - 1e-12:
        raise VeriHatasi("Johansen testi için tekil sistem. Gecikmeyi veya seri sayısını azalt.")
    maks = -n*np.log1p(-lam)
    iz = np.cumsum(maks[::-1])[::-1]
    bloklar = [{"ust": [tarih, "Sample (adjusted): " + aralik(p+1),
                        f"Included observations: {n} after adjustments",
                        "Trend assumption: Linear deterministic trend (unrestricted constant)",
                        "Series: " + " ".join(adlar),
                        "Lags interval (in first differences): " + (f"1 to {p}" if p else "No lags")]}]
    rank = []
    for bas, tur, ad, deger, tablo in (
            ("Trace", "Trace", "Trace", iz, c_sjt),
            ("Maximum Eigenvalue", "Max-Eigen", "Max-eigenvalue", maks, c_sja)):
        satir = []
        r = 0
        for i, x in enumerate(deger):
            kritik = tablo(m-i, 0)
            ret = x > kritik[1]
            if ret and i == r:
                r += 1
            h0 = ("None" if i == 0 else f"At most {i}") + (" *" if ret else "")
            satir.append([h0, f_ev(lam[i]), f_ev(x), f_ev(kritik[1]), _p_araligi(x, kritik)])
        rank.append(r)
        sonuc = f"{r} cointegrating eqn(s)" if r else "no cointegration"
        bloklar.extend([{"ust": [f"Unrestricted Cointegration Rank Test ({bas})"]},
                        _tablo(["No. of CE(s)", "Eigenvalue", "Statistic", "Critical Value", "Prob. range"],
                               satir, ["Hypothesized", "", tur, "0.05", ""]),
                        {"ust": [f"{ad} test indicates {sonuc} at the 0.05 level",
                                 "* denotes rejection of the hypothesis at the 0.05 level"]}])
    bloklar.append({"ust": ["Probability ranges from statsmodels critical values (10%, 5%, 1%)."]})
    return dict(baslik="Johansen Cointegration Test", gozlem=n, ozdeger=lam.tolist(), iz=iz.tolist(),
                maks=maks.tolist(), iz_rank=rank[0], maks_rank=rank[1], bloklar=bloklar)


def calistir(v, g):
    from cekirdek import tam_sayi, wf_etiketler, zaman_kontrol

    if v.get("panel") or v.get("yapi") in ("panel", "kesit"):
        raise VeriHatasi("Bu grup işlemi için tek bir zaman serisi veri seti gerekli.")
    tur = g.get("islem")
    islevler = {"granger": _granger, "var": _var, "lags": _gecikme_sec, "eg": _eg, "johansen": _johansen}
    ek = ()
    if tur == "vecm":
        import vecm
        islevler[tur] = vecm.calistir
        ek = (g,)
    elif tur in ("irf", "fevd"):
        import etki
        islevler[tur] = etki.calistir
        ek = (g,)
    elif tur in ("roots", "blok", "dislama", "varlm", "port", "varnorm", "varwhite"):
        import var_tani
        islevler[tur] = var_tani.ISLEVLER[tur]
        ek = (g,)
    if not isinstance(tur, str) or tur not in islevler:
        raise VeriHatasi("Grup işlemi tanınmadı.")
    alt = 0 if tur in ("eg", "johansen", "vecm") else 1
    p = tam_sayi(g, "gecikme", alt+1)
    if not alt <= p <= 12:
        raise VeriHatasi(f"Gecikme {alt} ile 12 arasında olmalı.")
    adlar = g.get("adlar")
    ust = 6 if tur == "eg" else 12
    if not isinstance(adlar, list) or not 2 <= len(adlar) <= ust or not all(isinstance(c, str) for c in adlar):
        raise VeriHatasi(f"Bu işlem için 2 ile {ust} arasında seri seç.")
    df = v["df"]
    sutun = [ifade._sutun_bul(df, ad) for ad in adlar]
    if None in sutun or len(set(sutun)) != len(sutun):
        raise VeriHatasi("Var olan ve birbirinden farklı seriler seç.")
    a = df[sutun].apply(pd.to_numeric, errors="coerce").to_numpy(dtype=float, na_value=np.nan)
    maske = np.isfinite(a).all(axis=1)
    if v.get("maske") is not None:
        maske &= v["maske"]
    sira = np.flatnonzero(maske)
    if not len(sira):
        raise VeriHatasi("Seçilen seriler için ortak sayısal gözlem yok.")
    if np.any(np.diff(sira) != 1):
        raise VeriHatasi("Örneklem içinde eksik veya atlanmış gözlem var. Kesintisiz bir aralık seç.")
    a = a[sira]
    if np.any(np.ptp(a, axis=0) == 0):
        raise VeriHatasi("Sabit bir seri seçilmiş. Değişen serileri kullan.")
    et = wf_etiketler(v)
    zaman_kontrol(v, et, slice(sira[0], sira[-1]+1))
    boyut = 2 if tur == "granger" else len(sutun)
    if len(a) * (boyut*(p+1)+1) > 5_000_000:
        raise VeriHatasi("Bu model tarayıcı belleği için çok büyük. Örneklemi veya gecikmeleri azalt.")

    def aralik(k):
        return f"{et[sira[k]]} {et[sira[-1]]}"

    tarih = datetime.now().strftime("Date: %m/%d/%y   Time: %H:%M")
    try:
        with np.errstate(invalid="raise", divide="raise", over="raise"):
            return islevler[tur](a, [ad.upper() for ad in sutun], p, tarih, aralik, *ek)
    except (np.linalg.LinAlgError, FloatingPointError):
        raise VeriHatasi("Serilerle güvenilir hesap yapılamadı. Ölçekleri ve gecikme sayısını kontrol et.")
