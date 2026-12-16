"""VECM, kısıtsız sabit. EViews 12 User's Guide II s. 850–852, 881–883, 1248.

İlk r seri üzerine normalizasyon ve ortalaması sıfır gecikmeli hata düzeltme
terimleri. Tarayıcıda gözlem sayısının karesi boyutunda izdüşüm matrisi kurma.
"""
import numpy as np
from scipy.stats import chi2
from statsmodels.stats.stattools import jarque_bera

from bicim import f_ev, p_ev
from grup import _gecikmeler, _qr, _reg, _tablo, _yeter
from hesap import VeriHatasi


def _johansen(y, duzey, x, r):
    """Gecikmeli farklar ve sabitten arındır, kanonik korelasyonları SVD ile çöz."""
    q = _qr(x)[0]

    def arindir(a):
        u = a - q @ (q.T @ a)
        if np.any(np.linalg.norm(u, axis=0) <= 1e-12*np.linalg.norm(a, axis=0)):
            raise VeriHatasi("VECM için seri veya farkı sabit ya da gecikmeleriyle doğrusal bağımlı.")
        return u

    u1 = arindir(duzey)
    q0 = _qr(arindir(y))[0]
    q1, r1 = _qr(u1)
    _, s, vt = np.linalg.svd(q0.T @ q1, full_matrices=False)
    if s[0]**2 >= 1 - 1e-12 or s[r-1] <= 1e-12:
        raise VeriHatasi("VECM tekil. Gecikmeyi, eşbütünleşme sayısını veya serileri değiştir.")
    # R1 b = V. Önce birimleri dengele, ilk r satırı birim matrise dönüştür.
    olcek = np.linalg.norm(u1, axis=0)
    b = np.linalg.solve(r1 / olcek, vt[:r].T)
    if np.linalg.svd(b[:r], compute_uv=False)[-1] <= 1e-12*np.linalg.norm(b):
        raise VeriHatasi("Eşbütünleşme denklemleri normalize edilemedi. Seri sırasını değiştir.")
    beta = np.linalg.solve(b[:r].T, b.T).T * olcek[:r] / olcek[:, None]
    beta[:r] = np.eye(r)
    return beta, u1[:, r:]


def _beta_sh(serbest, alpha, kov):
    # Lütkepohl (2005) s. 297. Serbest beta katsayılarının kovaryansının
    # köşegeni, iki ters matrisin köşegenlerinin dış çarpımıdır.
    def kok_kosegen(a):
        return np.linalg.norm(np.linalg.inv(_qr(a)[1]), axis=1)
    w = np.linalg.solve(np.linalg.cholesky(kov), alpha)
    return np.outer(kok_kosegen(serbest), kok_kosegen(w))


def _bes(x):
    # Farklı ölçeklerde küçük ama sıfır olmayan standart hatayı kaybetme.
    return f_ev(x) if (0 < abs(x) < 1e-5 or abs(x) >= 1e7) else f_ev(x, 5)


def _satir(ad, b, sh=None):
    satir = [[ad, *map(f_ev, b)]]
    if sh is not None:
        satir.extend([["", *[f"({_bes(s)})" for s in sh]],
                      ["", *[f"[{_bes(t)}]" for t in b/sh]]])
    return satir


def _ozet(y, ss, k):
    n = len(y)
    tss = np.sum((y - y.mean(axis=0))**2, axis=0)
    r2 = 1 - ss/tss
    ll = -n/2*(1 + np.log(2*np.pi) + np.log(ss/n))
    ozet = [
        ("R-squared", r2),
        ("Adj. R-squared", 1-(ss/tss)*(n-1)/(n-k)),
        ("Sum sq. resids", ss),
        ("S.E. equation", np.sqrt(ss/(n-k))),
        ("F-statistic", np.maximum(tss/ss-1, 0)*(n-k)/(k-1)),
        ("Log likelihood", ll),
        ("Akaike AIC", (2*k-2*ll)/n),
        ("Schwarz SC", (np.log(n)*k-2*ll)/n),
        ("Mean dependent", y.mean(axis=0)),
        ("S.D. dependent", y.std(axis=0, ddof=1))]
    return [[ad, *map(f_ev, deger)] for ad, deger in ozet]


def _sistem(kov, n, k, r):
    m = len(kov)
    # k*m kısa dönem, r*(m-r) serbest uzun dönem katsayısı. CE sabiti
    # merkezlemeden gelir ve ikinci bir serbest sabit olarak sayılmaz.
    sayi = k*m + r*(m-r)
    isaret, logdet = np.linalg.slogdet(kov)
    if isaret <= 0:
        raise VeriHatasi("VECM artık kovaryansı tekil. Seri veya gecikme sayısını azalt.")
    duz = logdet + m*np.log(n/(n-k))
    gauss = m*(1 + np.log(2*np.pi))
    ll = -n/2*(gauss + logdet)
    ll_duz = -n/2*(gauss + duz)
    satir = [["Determinant resid covariance (dof adj.)", f_ev(np.exp(duz))],
             ["Determinant resid covariance", f_ev(np.exp(logdet))],
             ["Log Likelihood (d.f. adjusted)", f_ev(ll_duz)],
             ["Log Likelihood", f_ev(ll)],
             ["Akaike information criterion", f_ev((2*sayi-2*ll)/n)],
             ["Schwarz criterion", f_ev((np.log(n)*sayi-2*ll)/n)],
             ["Number of coefficients", sayi]]
    return {"iki": satir}, ll, ll_duz


def _tani(u, kov, p, r):
    """Ortak Q, küçük örneklem düzeltmeli Q ve Cholesky ile normalite."""
    n, m = u.shape
    z = np.linalg.solve(np.linalg.cholesky(kov), u.T).T
    q, qd = 0., 0.
    satir, port = [], []
    for h in range(1, min(n, max(12, p+4)+1)):
        katki = np.sum((z[h:].T @ z[:-h])**2)/n
        q += katki
        qd += katki*n/(n-h)
        sd = m*m*(h-p) - m*r
        prob = chi2.sf(q, sd) if sd > 0 else None
        prob_d = chi2.sf(qd, sd) if sd > 0 else None
        port.append(dict(h=h, q=q, q_duz=qd, sd=sd if sd > 0 else None, p=prob, p_duz=prob_d))
        satir.append([h, f_ev(q), p_ev(prob), f_ev(qd), p_ev(prob_d), sd if sd > 0 else "NA"])
    jb, prob_jb, skew, kurt = jarque_bera(z, axis=0)
    car = n*skew**2/6
    bas = n*(kurt-3)**2/24
    normal = []
    for i in range(m):
        normal.append([f"RESID{i+1}", f_ev(skew[i]), f_ev(kurt[i]), f_ev(jb[i])])
        normal.append(["", *[f"[{p_ev(v)}]" for v in
                             (chi2.sf(car[i], 1), chi2.sf(bas[i], 1), prob_jb[i])]])
    toplam = jb.sum()
    jp = chi2.sf(toplam, 2*m)
    normal.append(["Joint", f_ev(car.sum()), f_ev(bas.sum()), f_ev(toplam)])
    normal.append(["", *[f"[{p_ev(v)}]" for v in (chi2.sf(car.sum(), m), chi2.sf(bas.sum(), m), jp)]])
    blok = [{"ust": ["VEC Residual Portmanteau Tests for Autocorrelations",
                     "Null Hypothesis: No residual autocorrelations up to lag h"]},
            _tablo(["Lags", "Q-Stat", "Prob.", "Adj Q-Stat", "Prob.", "df"], satir),
            {"ust": ["VEC Residual Normality Tests", "Orthogonalization: Cholesky (Lutkepohl)",
                     "Null Hypothesis: Residuals are multivariate normal", "Probabilities in brackets"]},
            _tablo(["Component", "Skewness", "Kurtosis", "Jarque-Bera"], normal)]
    return blok, port, dict(jb=toplam, p=jp, sd=2*m)


def calistir(a, adlar, p, tarih, aralik, g):
    """p fark gecikmesi, r eşbütünleşme derecesi. Düzey VAR mertebesi p+1."""
    m = len(adlar)
    r = g.get("rank", 1)
    if not isinstance(r, int) or isinstance(r, bool) or not 1 <= r < m:
        raise VeriHatasi(f"Eşbütünleşme sayısı 1 ile {m-1} arasında bir tam sayı olmalı.")
    if not isinstance(p, int) or isinstance(p, bool) or not 0 <= p <= 12:
        raise VeriHatasi("Fark gecikme sayısı 0 ile 12 arasında bir tam sayı olmalı.")
    n = len(a)-p-1
    k = m*p + r + 1
    _yeter(n, m*p + 2*m)
    if not np.isfinite(a).all():
        raise VeriHatasi("VECM için eksiksiz ve kesintisiz örneklem seç.")
    da = np.diff(a, axis=0)
    y, duzey = da[p:], a[p:-1]
    x = _gecikmeler(da, p)
    beta, serbest = _johansen(y, duzey, x, r)
    # Guide II s.1248. Kısıtsız sabiti ayrıştırırken geçmiş düzeylerin
    # oluşturduğu hata düzeltme teriminin örneklem ortalaması sıfırlanır.
    ort = duzey.mean(axis=0)
    ce_sabit = -ort @ beta
    ce = (duzey - ort) @ beta
    b, sh, u, ss = _reg(np.column_stack((ce, x)), y)
    _qr(u)
    kov = u.T @ u/n
    alpha = b[:r].T
    beta_sh = _beta_sh(serbest, alpha, kov*n/(n-k))

    ce_ad = [f"CointEq{i+1}" for i in range(r)]
    terimler = ce_ad + [f"D({ad}(-{j}))" for ad in adlar for j in range(1, p+1)] + ["C"]
    uzun = []
    for i, ad in enumerate(adlar):
        uzun.extend(_satir(ad+"(-1)", beta[i], None if i < r else beta_sh[i-r]))
    uzun.extend(_satir("C", ce_sabit))
    kisa = []
    for i, ad in enumerate(terimler):
        kisa.extend(_satir(ad, b[i], sh[i]))
    kisa.extend(_ozet(y, ss, k))
    sistem, ll, ll_duz = _sistem(kov, n, k, r)
    tani, port, normal = _tani(u, kov, p, r)
    baslik = "Vector Error Correction Estimates"
    return dict(baslik=baslik, gozlem=n, rank=r, gecikme=p, beta=beta.tolist(), ce_sabit=ce_sabit.tolist(),
                beta_sh=beta_sh.tolist(), alpha=alpha.tolist(), terimler=terimler,
                katsayilar=b.tolist(), sh=sh.tolist(), kov=kov.tolist(), log_olabilirlik=ll,
                log_olabilirlik_duz=ll_duz, portmanteau=port, normallik=normal, bloklar=[
                    {"ust": [baslik, tarih, "Sample (adjusted): " + aralik(p+1),
                             f"Included observations: {n} after adjustments",
                             "Trend assumption: Linear deterministic trend (unrestricted constant)",
                             "Lags interval (in first differences): " + (f"1 to {p}" if p else "No lags"),
                             f"Number of cointegrating relations: {r}",
                             "Standard errors in ( ) & t-statistics in [ ]"]},
                    _tablo(["Cointegrating Eq:", *ce_ad], uzun),
                    _tablo(["Error Correction:", *[f"D({ad})" for ad in adlar]], kisa),
                    sistem, *tani])
