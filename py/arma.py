"""LS ile girilen ARMA hatalı regresyonlar. Guide II, ARMA Estimation Output."""
import re
import warnings

import numpy as np
import pandas as pd

import hesap
import ifade
import yontemler
from hesap import VeriHatasi
from tembel import stats


def ayir(metin):
    """AR ve MA gecikmelerini regresörlerden ayır. Atlanan gecikmeler sıfırdır."""
    if not isinstance(metin, str) or len(metin) > 600:
        raise VeriHatasi("Denklem metni en fazla 600 karakter olabilir.")
    terimler = ifade.terimlere_bol(metin)
    gec = {"ar": [], "ma": []}
    diger = []
    for i, terim in enumerate(terimler):
        m = re.fullmatch(r"(ar|ma)\(\s*(\d+)\s*\)", terim.lower())
        if not m:
            diger.append(terim)
            continue
        tur, s = m.groups()
        if i == 0 or not 1 <= int(s) <= 12:
            raise VeriHatasi("Bağımlı değişkenden sonra 1–12 arasında AR veya MA gecikmesi yaz.")
        if int(s) in gec[tur]:
            raise VeriHatasi(f"{terim} iki kez yazılmış.")
        gec[tur].append(int(s))
    return " ".join(diger), gec["ar"], gec["ma"]


def _kokler(polinom):
    # (1 - φ₁ L - …) ve (1 + θ₁ L + …) polinomlarının ters kökleri
    def yaz(x):
        return f"{0 if abs(x) < .005 else x:.2f}".replace("0.", ".", 1) if abs(x) < .995 else f"{x:.2f}"

    kokler = sorted(np.roots(polinom), key=lambda z: (-z.real, -z.imag))
    return [yaz(z.real) + (("+" if z.imag > 0 else "") + yaz(z.imag) + "i"
                           if abs(z.imag) >= .005 else "") for z in kokler]


def tahmin(v, g):
    import cekirdek as ck
    metin, ar, ma = ayir(g.get("spec"))
    if not (ar or ma):
        raise VeriHatasi("En az bir AR veya MA terimi yaz.")
    if v.get("panel") or v.get("yapi") == "kesit":   # dönem sütunu olmayan dosyada gözlemler dosyadaki sırayla alınır
        raise VeriHatasi("ARMA zaman serisi içindir. Kesit ya da panel verisinde hesaplanmaz.")
    if (g.get("kovaryans") or "ols") != "ols":
        raise VeriHatasi("ARMA için Ordinary seç. Kovaryans OPG ile hesaplanır.")
    spec, dm, duz = ck.denklem_hazirla(v, {**g, "spec": metin}, arma=True)
    d = dm[[spec["y"], *spec["x"]]].apply(pd.to_numeric, errors="coerce").dropna()
    n = len(d)
    sabit = spec["sabit"]
    j = spec["sabit_sira"]
    adlar = list(spec["x"])
    X = d.iloc[:, 1:].to_numpy(float)
    if sabit:
        adlar.insert(j, "C")
        X = np.insert(X, j, 1., axis=1)
    m = len(adlar)
    adlar += [f"AR({i})" for i in ar] + [f"MA({i})" for i in ma] + ["SIGMASQ"]
    k = len(adlar)
    if n < max(12, 2 * k + max(ar + ma) + 1) or k > 35:
        raise VeriHatasi("ARMA için gözlem sayısı yetersiz veya parametre sayısı çok yüksek.")
    idx = v["df"].index.get_indexer(d.index)
    if np.any(np.diff(idx) != 1):
        raise VeriHatasi("ARMA örnekleminde arada boşluk var. Kesintisiz bir dönem seç.")
    et = np.array(ck.wf_etiketler(v))[idx].tolist()
    ck.donem_kontrol(et)
    y = d.iloc[:, 0].to_numpy(float)
    if not np.isfinite(d.to_numpy(float)).all() or np.std(y) == 0:
        raise VeriHatasi("Bağımlı değişken sabit veya veride sonsuz değer var.")
    # Birimler farklı olduğunda eniyileyiciyi ölçeklenmiş serilerle çalıştır.
    sy = np.std(y) if sabit else np.sqrt(np.mean(y**2))
    my = np.mean(y) if sabit else 0.
    mx = X.mean(axis=0) if sabit else np.zeros(m)
    if sabit:
        mx[j] = 0.
    sx = np.sqrt(np.mean((X - mx)**2, axis=0))
    if np.any(sx == 0) or (m and np.linalg.matrix_rank((X - mx) / sx) < m):
        raise VeriHatasi("ARMA açıklayıcıları doğrusal bağımlı.")
    Z = (X - mx) / sx if m else None
    yy = (y - my) / sy
    if m and np.linalg.norm(yy - Z @ np.linalg.lstsq(Z, yy, rcond=None)[0]) < 1e-10:
        raise VeriHatasi("Kusursuz uyum nedeniyle hata modeli tahmin edilemiyor.")
    from statsmodels.tools.sm_exceptions import ConvergenceWarning
    from statsmodels.tsa.statespace.sarimax import SARIMAX
    try:
        model = SARIMAX(yy, exog=Z, order=(sorted(ar) or 0, 0, sorted(ma) or 0))
        with warnings.catch_warnings():
            warnings.simplefilter("ignore", ConvergenceWarning)
            warnings.filterwarnings("ignore", message="Non-.*starting .*")
            fit = model.fit(disp=False, maxiter=300, cov_type="opg")
        if not fit.mle_retvals["converged"]:
            raise VeriHatasi("ARMA yakınsamadı. Gecikme sayısını azaltmayı dene.")
        A = np.eye(k)
        A[:m, :m] = np.diag(sy / sx)
        if sabit:
            A[j, :m] -= mx * sy / sx
        A[-1, -1] = sy**2
        # Guide II s. 140: önce AR sonra MA, her grup içinde giriş sırası.
        sira = (list(range(m)) + [m + sorted(ar).index(i) for i in ar]
                + [m + len(ar) + sorted(ma).index(i) for i in ma] + [k-1])
        A = A[sira]
        b = A @ fit.params
        if sabit:
            b[j] += my
        V = A @ fit.cov_params() @ A.T
        e = np.asarray(fit.resid) * sy
        if not np.isfinite(V).all() or np.any(np.diag(V) <= 0) or not np.isfinite(e).all() or b[-1] <= 0:
            raise VeriHatasi("ARMA kovaryans matrisi hesaplanamadı.")
    except (ValueError, np.linalg.LinAlgError, FloatingPointError, ZeroDivisionError) as exc:
        if isinstance(exc, VeriHatasi):
            raise
        raise VeriHatasi("ARMA tahmini yapılamadı. Veriyi ve gecikmeleri kontrol et.") from exc

    df = n - k
    se = np.sqrt(V.diagonal())
    t = b / se
    fark = stats.t.ppf(.975, df) * se
    kats = [dict(ad=ad, katsayi=b[i], se=se[i], t=t[i], p=2 * stats.t.sf(abs(t[i]), df),
                 alt=b[i]-fark[i], ust=b[i]+fark[i]) for i, ad in enumerate(adlar)]
    ssr = e @ e
    r2 = hesap._r2(y, ssr, sabit)
    ll = fit.llf - n * np.log(sy)
    f = r2 / (1-r2) * df / (k-1) if sabit and r2 < 1 else None
    oz = dict(r2=r2, r2_duz=1-(1-r2)*(n-int(sabit))/df, ser=np.sqrt(ssr/df), ssr=ssr,
              ll=ll, aic=(2*k-2*ll)/n, sc=(np.log(n)*k-2*ll)/n, hq=(2*np.log(np.log(n))*k-2*ll)/n,
              f=f, f_p=stats.f.sf(f, k-1, df) if f is not None else None,
              dw=np.sum(np.diff(e)**2)/ssr, ort_y=y.mean(), sd_y=y.std(ddof=1))
    testler = [yontemler._jb(e, k)]
    s = dict(yontem="arma", spec=g["spec"].strip(), komut="ls " + g["spec"].strip(),
             bagimli=spec["y"], sabit=sabit, katsayilar=kats, ozet=oz, veri_turu="zaman",
             orneklem=[et[0], et[-1]], orneklem_metin=duz, gozlem=n, cikarilan=len(dm)-n,
             seri=dict(etiket=et, gercek=y.tolist(), uydurulan=(y-e).tolist(), artik=e.tolist()),
             testler=testler, saglik=yontemler._saglik(testler), yorum=dict(sahte_regresyon=False),
             ar_kok=_kokler(fit.polynomial_ar), ma_kok=_kokler(fit.polynomial_ma),
             arma_sayisi=len(ar)+len(ma), iterasyon=fit.mle_retvals["iterations"], _bv=dict(b=b, V=V, df_res=df))
    return s, spec, dm
