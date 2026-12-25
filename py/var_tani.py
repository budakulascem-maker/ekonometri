"""VAR denkleminin Lag Structure ve Residual Tests görünümleri. EViews 12 Users Guide II, s. 848–852.

grup.calistir örneklemi hazırlar ve buradaki işlevleri (a, adlar, p, tarih, aralik, g) ile çağırır.
"""
from __future__ import annotations

import numpy as np
from scipy import stats

import etki
import grup
from bicim import f_ev, p_ev
from hesap import VeriHatasi


def _model(a, p):
    """Sabitli VAR(p) tahmini: bütün görünümler Vector Autoregression tablosundaki denklemi kullanır."""
    m = a.shape[1]
    n, k = len(a)-p, p*m + 1
    grup._yeter(n, k + m - 1)
    x = grup._gecikmeler(a, p)
    b, _, u, _ = grup._reg(x, a[p:])
    grup._qr(u)   # artık kovaryansı tekilse testler tanımsız
    ters = np.linalg.inv(grup._qr(x)[1])
    return m, n, k, x, b, u, ters @ ters.T


def _ust(baslik, tarih, aralik, p, n, *ek):
    return [baslik, *ek, tarih, "Sample (adjusted): " + aralik(p), f"Included observations: {n} after adjustments"]


def _test_gecikmesi(g, varsayilan, ust):
    from cekirdek import tam_sayi

    h = tam_sayi(g, "h", varsayilan)
    if not 1 <= h <= 24:
        raise VeriHatasi("Test gecikmesi 1 ile 24 arasında olmalı.")
    if ust < 1:
        raise VeriHatasi("Bu test için yeterli gözlem yok. Gecikmeyi veya seri sayısını azalt.")
    return min(h, ust)


def _kok_yaz(z):
    if z.imag == 0:
        return f_ev(z.real)
    return f"{f_ev(z.real)} {'-' if z.imag < 0 else '+'} {f_ev(abs(z.imag))}i"


def kokler(a, adlar, p, tarih, aralik, g):
    m, n, _, _, b, _, _ = _model(a, p)
    kok = etki.kokler(b[:-1].reshape(m, p, m).transpose(1, 2, 0))
    # Eşlenik köklerin modülü aynı: yuvarlama farkı çiftleri ayırmasın, eksili olan önce yazılsın.
    kok = sorted((complex(z) for z in kok), key=lambda z: (-round(abs(z), 9), -round(z.real, 9), z.imag))
    kararli = max(map(abs, kok)) < 1
    baslik = "Roots of Characteristic Polynomial"
    son = ["No root lies outside the unit circle.", "VAR satisfies the stability condition."] if kararli else [
        "Warning: At least one root outside the unit circle.", "VAR does not satisfy the stability condition."]
    return dict(baslik=baslik, gozlem=n, kararli=kararli, kokler=[[z.real, z.imag, abs(z)] for z in kok], bloklar=[
        {"ust": [baslik, "Endogenous variables: " + " ".join(adlar), "Exogenous variables: C", f"Lag specification: 1 {p}", tarih]},
        grup._tablo(["Root", "Modulus"], [[_kok_yaz(z), f_ev(abs(z))] for z in kok]), {"ust": son}])


def _wald(b, xx, s2, ix):
    c = b[ix]
    return max(0.0, float(c @ np.linalg.solve(xx[np.ix_(ix, ix)]*s2, c)))


def blok(a, adlar, p, tarih, aralik, g):
    m, n, k, _, b, u, xx = _model(a, p)
    s2 = np.sum(u**2, axis=0)/(n-k)
    baslik = "VAR Granger Causality/Block Exogeneity Wald Tests"
    bloklar, sonuclar = [{"ust": _ust(baslik, tarih, aralik, p, n)}], []
    for i, hedef in enumerate(adlar):
        satir, hepsi = [], []
        for j, kaynak in enumerate(adlar):
            if j == i:
                continue
            ix = list(range(j*p, (j+1)*p))
            hepsi += ix
            w = _wald(b[:, i], xx, s2[i], ix)
            prob = float(stats.chi2.sf(w, p))
            satir.append([kaynak, f_ev(w), p, p_ev(prob)])
            sonuclar.append(dict(hedef=hedef, kaynak=kaynak, ki2=w, df=p, p=prob))
        w = _wald(b[:, i], xx, s2[i], hepsi)
        prob = float(stats.chi2.sf(w, len(hepsi)))
        satir.append(["All", f_ev(w), len(hepsi), p_ev(prob)])
        sonuclar.append(dict(hedef=hedef, kaynak="All", ki2=w, df=len(hepsi), p=prob))
        ust = [f"Dependent variable: {hedef}"]
        if i:
            bloklar.append({"ust": ust})
        else:
            bloklar[0]["ust"] += ["", *ust]
        bloklar.append(grup._tablo(["Excluded", "Chi-sq", "df", "Prob."], satir))
    return dict(baslik=baslik, gozlem=n, sonuclar=sonuclar, bloklar=bloklar)


def dislama(a, adlar, p, tarih, aralik, g):
    m, n, k, _, b, u, xx = _model(a, p)
    kov = u.T @ u/(n-k)
    satir, sonuclar = [], []
    for j in range(p):
        ix = [i*p + j for i in range(m)]
        c = b[ix]
        w = [_wald(b[:, i], xx, kov[i, i], ix) for i in range(m)]
        w.append(max(0.0, float(np.trace(np.linalg.solve(kov, c.T @ np.linalg.solve(xx[np.ix_(ix, ix)], c))))))
        prob = [float(stats.chi2.sf(x, m if i < m else m*m)) for i, x in enumerate(w)]
        satir += [[f"Lag {j+1}", *map(f_ev, w)], ["", *[f"[{p_ev(x)}]" for x in prob]]]
        sonuclar.append(dict(lag=j+1, ki2=w, p=prob))
    satir.append(["df", *[m]*m, m*m])
    baslik = "VAR Lag Exclusion Wald Tests"
    return dict(baslik=baslik, gozlem=n, sonuclar=sonuclar, bloklar=[
        {"ust": _ust(baslik, tarih, aralik, p, n) + ["", "Chi-squared test statistics for lag exclusion:", "Numbers in [ ] are p-values"]},
        grup._tablo(["", *adlar, "Joint"], satir)])


def _log_det(e):
    r = grup._qr(e)[1]
    return 2*float(np.sum(np.log(np.abs(np.diag(r)))))


def seri_korelasyon(a, adlar, p, tarih, aralik, g):
    """Edgeworth düzeltmeli LR ve Rao F (Johansen 1995, s. 22; Edgerton ve Shukur 1999)."""
    m, n, k, x, _, u, _ = _model(a, p)
    h = _test_gecikmesi(g, p+1, (n - k - m - 1)//m)
    taban = _log_det(u)

    def dene(gecikmeler):
        # Eksik ilk gecikmeli artıklar sıfır alınır.
        ek = np.column_stack([np.vstack((np.zeros((j, m)), u[:-j])) for j in gecikmeler])
        q = ek.shape[1]
        oran = min(0.0, _log_det(grup._reg(np.column_stack((x, ek)), u)[2]) - taban)   # log(|kısıtsız| / |kısıtlı|)
        delta = n - k - (m + q + 1)/2
        s = np.sqrt((m*m*q*q - 4)/(m*m + q*q - 5))
        sd = delta*s - (m*q/2 - 1)
        lre, rao = -delta*oran, float(np.expm1(-oran/s)*sd/(m*q))
        return dict(lag=gecikmeler[-1], lre=lre, df=m*q, p=float(stats.chi2.sf(lre, m*q)),
                    rao=rao, sd=sd, rao_p=float(stats.f.sf(rao, m*q, sd)))

    baslik = "VAR Residual Serial Correlation LM Tests"
    bas = ["Lag", "LRE* stat", "df", "Prob.", "Rao F-stat", "df", "Prob."]
    tek, birikimli = [dene([j]) for j in range(1, h+1)], [dene(range(1, j+1)) for j in range(1, h+1)]

    def tablo(sonuc):
        return grup._tablo(bas, [[r["lag"], f_ev(r["lre"]), r["df"], p_ev(r["p"]), f_ev(r["rao"]),
                                  f"({r['df']}, {r['sd']:.1f})", p_ev(r["rao_p"])] for r in sonuc])
    return dict(baslik=baslik, gozlem=n, tek=tek, birikimli=birikimli, bloklar=[
        {"ust": _ust(baslik, tarih, aralik, p, n) + ["", "Null hypothesis: No serial correlation at lag h"]}, tablo(tek),
        {"ust": ["Null hypothesis: No serial correlation at lags 1 to h"]}, tablo(birikimli),
        {"ust": ["*Edgeworth expansion corrected likelihood ratio statistic."]}])


def portmanteau(a, adlar, p, tarih, aralik, g):
    m, n, k, _, _, u, _ = _model(a, p)
    h = _test_gecikmesi(g, 12, n//2 - 1)
    ters = np.linalg.inv(u.T @ u/n)
    q = duz = 0.0
    satir, sonuclar = [], []
    for j in range(1, h+1):
        c = u[j:].T @ u[:-j]/n
        iz = float(np.trace(c.T @ ters @ c @ ters))
        q, duz = q + n*iz, duz + n*n/(n-j)*iz
        sd = m*m*(j-p)
        prob = [float(stats.chi2.sf(z, sd)) for z in (q, duz)] if sd > 0 else [None, None]
        satir.append([j, f_ev(q), p_ev(prob[0]) if sd > 0 else "---", f_ev(duz), p_ev(prob[1]) if sd > 0 else "---", sd if sd > 0 else "---"])
        sonuclar.append(dict(lag=j, q=q, p=prob[0], duz=duz, duz_p=prob[1], df=max(0, sd)))
    baslik = "VAR Residual Portmanteau Tests for Autocorrelations"
    return dict(baslik=baslik, gozlem=n, sonuclar=sonuclar, bloklar=[
        {"ust": _ust(baslik, tarih, aralik, p, n, "Null Hypothesis: No residual autocorrelations up to lag h")},
        grup._tablo(["Lags", "Q-Stat", "Prob.*", "Adj Q-Stat", "Prob.*", "df"], satir),
        {"ust": ["*Test is valid only for lags larger than the VAR lag order.",
                 "df is degrees of freedom for (approximate) chi-square distribution"]}])


def normallik(a, adlar, p, tarih, aralik, g):
    m, n, _, _, _, u, _ = _model(a, p)
    u = u - u.mean(axis=0)
    try:
        v = np.linalg.solve(np.linalg.cholesky(u.T @ u/n), u.T).T
    except np.linalg.LinAlgError:
        raise VeriHatasi("Cholesky ayrıştırması yapılamıyor. Farklı seriler veya gecikme seç.") from None
    carpiklik, basiklik = np.mean(v**3, axis=0), np.mean(v**4, axis=0)
    ks, kb = n*carpiklik**2/6, n*(basiklik-3)**2/24
    jb = ks + kb

    def bolum(ad, olcu, ki, sd, yildiz):
        satir = [[i+1, *([f_ev(olcu[i])] if olcu is not None else []), f_ev(ki[i]), sd, p_ev(stats.chi2.sf(ki[i], sd))] for i in range(m)]
        satir.append(["Joint", *([""] if olcu is not None else []), f_ev(ki.sum()), sd*m, p_ev(stats.chi2.sf(ki.sum(), sd*m))])
        bas = ["Component", ad, *(["Chi-sq"] if olcu is not None else []), "df", "Prob." + yildiz]
        return grup._tablo(bas, satir)
    baslik = "VAR Residual Normality Tests"
    return dict(baslik=baslik, gozlem=n, carpiklik=carpiklik.tolist(), basiklik=basiklik.tolist(), jb=jb.tolist(),
                ortak=dict(carpiklik=float(ks.sum()), basiklik=float(kb.sum()), jb=float(jb.sum()), df=2*m,
                           p=float(stats.chi2.sf(jb.sum(), 2*m))), bloklar=[
        {"ust": _ust(baslik, tarih, aralik, p, n, "Orthogonalization: Cholesky (Lutkepohl)",
                     "Null Hypothesis: Residuals are multivariate normal")},
        bolum("Skewness", carpiklik, ks, 1, "*"), bolum("Kurtosis", basiklik, kb, 1, ""), bolum("Jarque-Bera", None, jb, 2, ""),
        {"ust": ["*Approximate p-values do not account for coefficient estimation"]}])


def degisen_varyans(a, adlar, p, tarih, aralik, g):
    """White testi, çapraz terimsiz: artık çarpımları düzeyler ve karelere bağlanır (Kelejian 1982, Doornik 1995)."""
    m, n, _, x, _, u, _ = _model(a, p)
    z = x[:, :-1]
    z = (z - z.mean(axis=0))/z.std(axis=0)   # aynı uzay, sayısal olarak daha kararlı
    aday = [np.ones(n)]
    for s in [*z.T, *(z**2).T]:   # kukla değişkenin karesi gibi tekrar eden sütunlar düşer
        d = np.column_stack([*aday, s])
        if np.linalg.matrix_rank(d) == d.shape[1]:
            aday.append(s)
    w = np.column_stack(aday)
    q = w.shape[1] - 1
    ciftler = [(i, i) for i in range(m)] + [(i, j) for j in range(m) for i in range(j+1, m)]
    if n <= q + len(ciftler):
        raise VeriHatasi("White testi için yeterli gözlem yok. Gecikmeyi veya seri sayısını azalt.")
    y = np.column_stack([u[:, i]*u[:, j] for i, j in ciftler])
    e = y - w @ np.linalg.lstsq(w, y, rcond=None)[0]
    y = y - y.mean(axis=0)
    r2 = 1 - np.sum(e**2, axis=0)/np.sum(y**2, axis=0)
    ortak = float(n*(len(ciftler) - np.trace(np.linalg.solve(y.T @ y, e.T @ e))))
    sd = q*len(ciftler)
    ortak_p = float(stats.chi2.sf(ortak, sd))
    satir = []
    for (i, j), r in zip(ciftler, r2):
        f = r/q/((1-r)/(n-q-1))
        satir.append([f"res{i+1}*res{j+1}", f_ev(r), f_ev(f), p_ev(stats.f.sf(f, q, n-q-1)), f_ev(n*r), p_ev(stats.chi2.sf(n*r, q))])
    baslik = "VAR Residual Heteroskedasticity Tests (Levels and Squares)"
    return dict(baslik=baslik, gozlem=n, ki2=ortak, df=sd, p=ortak_p, r2=r2.tolist(), bloklar=[
        {"ust": _ust(baslik, tarih, aralik, p, n) + ["", "Joint test:"]},
        grup._tablo(["Chi-sq", "df", "Prob."], [[f_ev(ortak), sd, p_ev(ortak_p)]]),
        {"ust": ["Individual components:"]},
        grup._tablo(["Dependent", "R-squared", f"F({q},{n-q-1})", "Prob.", f"Chi-sq({q})", "Prob."], satir)])


ISLEVLER = {"roots": kokler, "blok": blok, "dislama": dislama, "varlm": seri_korelasyon, "port": portmanteau,
            "varnorm": normallik, "varwhite": degisen_varyans}
