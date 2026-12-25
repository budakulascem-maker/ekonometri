# -*- coding: utf-8 -*-
"""
OLS dışındaki tahmin yöntemleri (ISTEM-10). Çıktı sözlüğü hesap.tahmin() ile aynı anahtarları taşır,
böylece arayüz aynı EViews kartlarını kullanır.

    tsls(...)  İki aşamalı en küçük kareler (Users Guide II s. 90–93)
"""
from __future__ import annotations

import math

import numpy as np
import pandas as pd

import hesap
from hesap import VeriHatasi
from tembel import stats

KOV_AD = {"ols": "Sıradan standart hatalar", "white": "White (HC1) standart hatalar", "nw": "HAC (Newey-West) standart hatalar"}


def _saglik(testler: list) -> dict:
    hesaplanan = [z for z in testler if z["durum"] != "yok"]
    return {"gecti": sum(1 for z in testler if z["durum"] == "geçti"),
            "sinirda": sum(1 for z in testler if z["durum"] == "sınırda"),
            "kaldi": sum(1 for z in testler if z["durum"] == "kaldı"),
            "hesaplanamadi": len(testler) - len(hesaplanan), "toplam": len(hesaplanan)}


def _jb(e: np.ndarray, k: int) -> dict:
    T = len(e)
    m2 = float(np.mean((e - e.mean()) ** 2))
    skew = float(np.mean((e - e.mean()) ** 3) / m2 ** 1.5)
    kurt = float(np.mean((e - e.mean()) ** 4) / m2 ** 2)
    jb = (T - k) / 6.0 * (skew ** 2 + (kurt - 3) ** 2 / 4.0)
    return hesap._test("jb", "Normallik", "Jarque-Bera", "Jarque-Bera", jb, float(stats.chi2.sf(jb, 2)), "Ki-kare(2)",
                       ek={"skewness": skew, "kurtosis": kurt})


def _sutunlu(d: pd.DataFrame, adlar: list, sabit: bool) -> np.ndarray:
    M = d[adlar].to_numpy(float) if adlar else np.empty((len(d), 0))
    return np.column_stack([np.ones(len(d)), M]) if sabit else M


def tsls(df: pd.DataFrame, y: str, x: list, z: list, sabit: bool = True, sabit_sira: int = 0,
         z_sabit: bool = True, kovaryans: str = "ols", veri_turu: str = "zaman", etiketler=None) -> dict:
    """
    b = (X'PzX)^-1 X'Pz y; yapısal artık u = y - Xb; s² = u'u/(T-k).
    Ordinary: s²(X'PzX)^-1. White/HAC: X̂ = PzX ile sandviç (T/(T-k) düzeltmesiyle).
    J = u'Pz u / s² ~ χ²(L-k). Second-Stage SSR = Σ(ŷ - X̂b)².
    F-statistic: seçilen kovaryansla bütün eğimler = 0 için Wald F (kılavuz örneği s. 92; doğrulanmadı).
    """
    if kovaryans not in ("ols", "white", "nw"):
        raise VeriHatasi("Kovaryans seçeneği tanınmadı.")
    if kovaryans == "nw" and veri_turu == "kesit":
        raise VeriHatasi("Newey-West zaman serisi içindir. Kesit veride White standart hatalarını seç.")
    if y in x:
        raise VeriHatasi("Bağımlı değişken aynı zamanda açıklayıcı olamaz.")
    if y in z:
        raise VeriHatasi("Bağımlı değişken araç değişken olamaz.")
    sutunlar = list(dict.fromkeys([y] + x + z))
    sayisal = df[sutunlar].apply(pd.to_numeric, errors="coerce")
    tam = sayisal.notna().all(axis=1).to_numpy()
    d = sayisal[tam]
    T = int(len(d))
    adlar = (["C"] if sabit else []) + list(x)
    X = _sutunlu(d, x, sabit)
    Z = _sutunlu(d, z, z_sabit)
    k, L = X.shape[1], Z.shape[1]
    if T <= k + 2:
        raise VeriHatasi(f"Gözlem sayısı ({T}) bu model için yetmiyor. En az {k + 3} gözlem gerekir.")
    if L < k:
        raise VeriHatasi(f"Sıra koşulu sağlanmıyor: denklemde {k} katsayı var, araç sayısı {L}"
                         f"{' (sabit dahil)' if z_sabit else ''}. En az {k} araç gerekir.")
    if hesap._sira(Z) < L:
        raise VeriHatasi("Araç değişkenler birbirinin doğrusal birleşimi. Birini çıkar.")
    if hesap._sira(X) < k:
        raise VeriHatasi("Açıklayıcı değişkenler birbirinin doğrusal birleşimi (tam çoklu doğrusallık). Birini çıkar.")
    yv = d[y].to_numpy(float)
    if np.ptp(yv) == 0:
        raise VeriHatasi("Bağımlı değişken sabit (bütün gözlemlerde aynı değer). Regresyon anlamsız.")

    Zs = Z / hesap._sutun_olcegi(Z)
    Xh = Zs @ np.linalg.lstsq(Zs, X, rcond=None)[0]          # X̂ = Pz X
    if hesap._sira(Xh) < k:
        raise VeriHatasi("Araçlar açıklayıcıları tanımlamaya yetmiyor (sıra koşulu): araçlarla açıklanamayan bir açıklayıcı var.")
    b = np.linalg.lstsq(Xh / hesap._sutun_olcegi(Xh), yv, rcond=None)[0] / hesap._sutun_olcegi(Xh)
    yhat = X @ b
    u = yv - yhat
    ssr = float(u @ u)
    df_res = T - k
    s2 = ssr / df_res
    bant = hesap.newey_west_bant(T)
    if kovaryans == "ols":
        V = s2 * hesap._xtx_ters(Xh)
    elif kovaryans == "white":
        V = hesap._white_kov(Xh, u)
    else:
        V = hesap._hac_kov(Xh, u, bant)
    se = np.sqrt(np.diag(V))
    t = b / se
    p = 2 * stats.t.sf(np.abs(t), df_res)
    kritik = stats.t.ppf(0.975, df_res)

    ort_y = float(yv.mean())
    tss = float(((yv - ort_y) ** 2).sum()) if sabit else float((yv ** 2).sum())
    r2 = 1 - ssr / tss
    r2_duz = 1 - (1 - r2) * (T - (1 if sabit else 0)) / df_res
    f = f_p = None
    if sabit and k > 1:
        egim = [i for i in range(k) if i != 0]
        bs, Vs = b[egim], V[np.ix_(egim, egim)]
        f = float(bs @ np.linalg.solve(Vs, bs) / len(egim))
        f_p = float(stats.f.sf(f, len(egim), df_res))
    dw = float(np.sum(np.diff(u) ** 2) / ssr)
    ssr2 = float(np.sum((yv - Xh @ b) ** 2))  # ikinci aşama regresyonunun (y, X̂ üzerine) artıkları
    Zu = Zs.T @ u
    j = float(Zu @ np.linalg.solve(Zs.T @ Zs, Zu) / s2)
    j_df = L - k
    j_p = float(stats.chi2.sf(j, j_df)) if j_df > 0 else None
    if j_df == 0:
        j = 0.0

    katsayilar = [{"ad": ad, "katsayi": float(b[i]), "se": float(se[i]), "t": float(t[i]), "p": float(p[i]),
                   "alt": float(b[i] - kritik * se[i]), "ust": float(b[i] + kritik * se[i]),
                   "kat_var": float(V[i, i]), "vif": None, "vif_merkezsiz": None} for i, ad in enumerate(adlar)]
    if sabit and 0 < sabit_sira:
        katsayilar.insert(min(sabit_sira, len(katsayilar) - 1), katsayilar.pop(0))

    if etiketler is not None:
        et = [str(e) for e, m in zip(etiketler, tam) if m]
    else:
        et = [str(i + 1) for i in range(T)]
    testler = []
    hesap._guvenli(testler, "jb", "Normallik", "Jarque-Bera", lambda: _jb(u, k))
    sira = list(range(1, min(sabit_sira, k - 1) + 1)) + [0] + list(range(min(sabit_sira, k - 1) + 1, k)) \
        if sabit and 0 < sabit_sira else list(range(k))
    return {
        "bagimli": y, "x": list(x), "yontem": "tsls", "yontem_ad": "İki aşamalı en küçük kareler (TSLS)",
        "kovaryans": kovaryans, "kovaryans_ad": KOV_AD[kovaryans], "veri_turu": veri_turu, "nw_bant": bant,
        "orneklem": [et[0], et[-1]], "gozlem": T, "cikarilan": int((~tam).sum()),
        "katsayilar": katsayilar,
        "ozet": {"r2": r2, "r2_duz": r2_duz, "ser": math.sqrt(s2), "ssr": ssr, "ort_y": ort_y,
                 "sd_y": float(yv.std(ddof=1)), "f": f, "f_p": f_p, "dw": dw, "ssr2": ssr2,
                 "arac_rank": int(hesap._sira(Z)), "j": j, "j_p": j_p, "j_df": j_df,
                 "wald_f": None, "wald_f_p": None},
        "seri": {"etiket": et, "gercek": yv.tolist(), "uydurulan": yhat.tolist(), "artik": u.tolist()},
        "testler": testler, "saglik": _saglik(testler),
        "yorum": {"sahte_regresyon": False, "cumleler": []},
        "chow_not": None, "etiket_not": None,
        "_bv": {"b": b[sira].tolist(), "V": V[np.ix_(sira, sira)].tolist(), "df_res": df_res},
    }


def binary(df: pd.DataFrame, y: str, x: list, sabit: bool = True, sabit_sira: int = 0, tur: str = "probit",
           veri_turu: str = "kesit", etiketler=None) -> dict:
    """
    İkili seçim (Users Guide II s. 360–367): ML, Newton-Raphson, kovaryans gözlenen Hessian'dan.
    Alt tablo: McFadden R², bilgi kriterleri (-2l/T + ceza), Restr. log likelihood (yalnız sabitli),
    LR = -2(l_r - l) ~ χ²(k-1), Avg. log likelihood = l/T, Obs with Dep=0/1.
    """
    import warnings
    import statsmodels.api as sm
    if tur not in ("probit", "logit"):
        raise VeriHatasi("İkili seçim yöntemi Probit ya da Logit olmalı.")
    if y in x:
        raise VeriHatasi("Bağımlı değişken aynı zamanda açıklayıcı olamaz.")
    sutunlar = list(dict.fromkeys([y] + x))
    sayisal = df[sutunlar].apply(pd.to_numeric, errors="coerce")
    tam = sayisal.notna().all(axis=1).to_numpy()
    d = sayisal[tam]
    T = int(len(d))
    yv = d[y].to_numpy(float)
    if not np.isin(yv, (0.0, 1.0)).all():
        raise VeriHatasi(f"{y} 0/1 değil. İkili seçimde bağımlı değişken yalnız 0 ve 1 olabilir "
                         f"(örnek: Veri → Generate Series → Kukla · koşul ile hours > 0).")
    if yv.min() == yv.max():
        raise VeriHatasi(f"{y} bütün gözlemlerde {int(yv[0])}. İkili seçim için hem 0 hem 1 gerekir.")
    adlar = (["C"] if sabit else []) + list(x)
    X = _sutunlu(d, x, sabit)
    k = X.shape[1]
    if T <= k + 2:
        raise VeriHatasi(f"Gözlem sayısı ({T}) bu model için yetmiyor. En az {k + 3} gözlem gerekir.")
    if hesap._sira(X) < k:
        raise VeriHatasi("Açıklayıcı değişkenler birbirinin doğrusal birleşimi (tam çoklu doğrusallık). Birini çıkar.")
    Model = sm.Probit if tur == "probit" else sm.Logit
    with warnings.catch_warnings():
        warnings.simplefilter("ignore")
        try:
            r = Model(yv, X).fit(method="newton", maxiter=500, disp=0)
        except Exception as e:  # tam ayrışma, tekil Hessian
            raise VeriHatasi("Tahmin yakınsamadı: açıklayıcılardan biri 0/1'i tam ayırıyor olabilir (tam ayrışma). "
                             "O değişkeni çıkarıp yeniden dene.") from e
    b = np.asarray(r.params, float)
    V = np.asarray(r.cov_params(), float)
    if not np.all(np.isfinite(V)) or np.any(np.diag(V) <= 0):
        raise VeriHatasi("Katsayı kovaryansı hesaplanamadı (tam ayrışma olabilir). Bir açıklayıcıyı çıkar.")
    se = np.sqrt(np.diag(V))
    z = b / se
    p = 2 * stats.norm.sf(np.abs(z))
    kritik = stats.norm.ppf(0.975)
    ll = float(r.llf)
    olasilik = np.asarray(r.predict(X), float)
    e = yv - olasilik
    ssr = float(e @ e)
    ll_r = float(r.llnull) if sabit else None
    lr = lr_p = mcf = None
    if sabit and k > 1:
        lr = -2 * (ll_r - ll)
        lr_p = float(stats.chi2.sf(lr, k - 1))
        mcf = 1 - ll / ll_r
    yinelem = int((r.mle_retvals or {}).get("iterations", 0))

    katsayilar = [{"ad": ad, "katsayi": float(b[i]), "se": float(se[i]), "t": float(z[i]), "p": float(p[i]),
                   "alt": float(b[i] - kritik * se[i]), "ust": float(b[i] + kritik * se[i]),
                   "kat_var": float(V[i, i]), "vif": None, "vif_merkezsiz": None} for i, ad in enumerate(adlar)]
    sira = list(range(k))
    if sabit and 0 < sabit_sira:
        katsayilar.insert(min(sabit_sira, k - 1), katsayilar.pop(0))
        s_ = min(sabit_sira, k - 1)
        sira = list(range(1, s_ + 1)) + [0] + list(range(s_ + 1, k))
    et = [str(e_) for e_, m in zip(etiketler, tam) if m] if etiketler is not None else [str(i + 1) for i in range(T)]
    ad_ = "Probit" if tur == "probit" else "Logit"
    return {
        "bagimli": y, "x": list(x), "yontem": "binary", "binary_tur": tur, "yontem_ad": f"İkili seçim ({ad_})",
        "kovaryans": "ols", "kovaryans_ad": "Gözlenen Hessian", "veri_turu": veri_turu, "nw_bant": None,
        "orneklem": [et[0], et[-1]], "gozlem": T, "cikarilan": int((~tam).sum()),
        "katsayilar": katsayilar, "istatistik_ad": "z-Statistic", "yinelem": yinelem,
        "ozet": {"mcfadden": mcf, "ort_y": float(yv.mean()), "sd_y": float(yv.std(ddof=1)),
                 "ser": math.sqrt(ssr / (T - k)), "ssr": ssr, "ll": ll, "ll_r": ll_r, "lr": lr, "lr_p": lr_p,
                 "ll_ort": ll / T, "aic": -2 * ll / T + 2 * k / T, "sc": -2 * ll / T + k * math.log(T) / T,
                 "hq": -2 * ll / T + 2 * k * math.log(math.log(T)) / T,
                 "dep0": int((yv == 0).sum()), "dep1": int((yv == 1).sum()), "wald_f": None, "wald_f_p": None},
        "seri": {"etiket": et, "gercek": yv.tolist(), "uydurulan": olasilik.tolist(), "artik": e.tolist()},
        "testler": [], "saglik": _saglik([]), "yorum": {"sahte_regresyon": False, "cumleler": []},
        "chow_not": None, "etiket_not": None,
        "_bv": {"b": b[sira].tolist(), "V": V[np.ix_(sira, sira)].tolist(), "df_res": T - k},
    }


# ---------------------------------------------------------------- ARCH / GARCH (Users Guide II s. 262–273)

def _garch_varyans(e: np.ndarray, omega: float, alfa: np.ndarray, beta: np.ndarray, lam: float = 0.7) -> np.ndarray:
    """σ²_t = ω + Σ α_i e²_{t-i} + Σ β_j σ²_{t-j}. Önceki dönem değerleri EViews backcast'i (27.14):
    σ²_0 = e²_0 = λ^T σ̂² + (1-λ) Σ_{j=0}^{T-1} λ^{T-j-1} e²_{T-j},  σ̂² = Σe²/T."""
    T = len(e)
    e2 = e ** 2
    s2_kosulsuz = e2.mean()
    agirlik = lam ** np.arange(T)                 # e²_1 ağırlığı λ^0, e²_T ağırlığı λ^(T-1)
    bc = lam ** T * s2_kosulsuz + (1 - lam) * float(agirlik @ e2)
    arch = np.full(T, float(omega))
    for i, a in enumerate(alfa):
        arch += a * np.concatenate([np.full(min(i + 1, T), bc), e2[:max(T - 1 - i, 0)]])
    if not len(beta):
        return arch
    onceki, b, s2 = [float(bc)] * len(beta), [float(x) for x in beta], []
    for v in arch.tolist():      # düz listeyle döngü, dizi indekslemekten birkaç kat hızlı
        for bj, s in zip(b, onceki):
            v += bj * s
        s2.append(v)
        onceki = [v, *onceki[:-1]]
    return np.array(s2)


def _garch_ll_t(theta: np.ndarray, yv: np.ndarray, X: np.ndarray, q: int, p: int) -> np.ndarray:
    k = X.shape[1]
    b, omega, alfa, beta = theta[:k], theta[k], theta[k + 1:k + 1 + q], theta[k + 1 + q:k + 1 + q + p]
    e = yv - X @ b
    s2 = _garch_varyans(e, omega, alfa, beta)
    if np.any(~np.isfinite(s2)) or np.any(s2 <= 0):
        return np.full(len(yv), -1e10)
    return -0.5 * (np.log(2 * np.pi) + np.log(s2) + e ** 2 / s2)


def _garch_skor(theta, yv, X, q, p):
    """Gözlem başına sayısal gradyan (merkezî fark)."""
    G = np.zeros((len(yv), len(theta)))
    for i in range(len(theta)):
        h = 1e-5 * max(abs(theta[i]), 1e-4)
        a, b = theta.copy(), theta.copy()
        a[i] += h
        b[i] -= h
        G[:, i] = (_garch_ll_t(a, yv, X, q, p) - _garch_ll_t(b, yv, X, q, p)) / (2 * h)
    return G


def _garch_enbuyuk(theta, yv, X, q, p, azami=500):
    """
    BHHH yönü, Marquardt adımı (EViews'in ARCH seçeneği), sonda Newton. Olabilirlik her adımda artar.
    BFGS kısa seride yuvarlama hatasına göre her çalışmada başka bir noktaya gidiyordu; bu yol hep aynı noktada durur.
    """
    ll, mu, K = float(_garch_ll_t(theta, yv, X, q, p).sum()), 1e-3, len(theta)
    for n in range(1, azami + 1):
        G = _garch_skor(theta, yv, X, q, p)
        g, H = G.sum(axis=0), G.T @ G
        D = np.sqrt(np.maximum(np.diag(H), 1e-300))
        R = H / np.outer(D, D)
        for _ in range(40):
            adim = np.linalg.solve(R + mu * np.eye(K), g / D) / D
            yeni = float(_garch_ll_t(theta + adim, yv, X, q, p).sum())
            if np.isfinite(yeni) and yeni > ll:
                break
            mu = max(mu * 10, 1e-8)
        else:
            break
        oran, artis = np.max(np.abs(adim) / np.maximum(np.abs(theta), 1e-6)), yeni - ll
        theta, ll, mu = theta + adim, yeni, max(mu / 10, 1e-12)
        if oran < 1e-6 and artis < 1e-8:
            break
    # İkinci türevle son basamaklar. Tepe tanımsızsa (eksi tanımlı değilse) bulunan nokta tek bir çözüm değildir.
    for _ in range(12):
        g, H = _garch_skor(theta, yv, X, q, p).sum(axis=0), np.zeros((K, K))
        for i in range(K):
            h = 1e-4 * max(abs(theta[i]), 1e-3)
            a, b = theta.copy(), theta.copy()
            a[i] += h
            b[i] -= h
            H[:, i] = (_garch_skor(a, yv, X, q, p).sum(axis=0) - _garch_skor(b, yv, X, q, p).sum(axis=0)) / (2 * h)
        H = -(H + H.T) / 2
        D = np.sqrt(np.abs(np.diag(H)))
        if not np.all(np.isfinite(H)) or not np.all(np.diag(H) > 0) or np.linalg.eigvalsh(H / np.outer(D, D)).min() < 1e-9:
            return theta, ll, n, False
        adim = np.linalg.solve(H / np.outer(D, D), g / D) / D
        yeni = float(_garch_ll_t(theta + adim, yv, X, q, p).sum())
        if not np.isfinite(yeni) or yeni < ll - 1e-9 * max(abs(ll), 1):
            return theta, ll, n, False
        theta, ll = theta + adim, yeni
        if np.max(np.abs(adim) / np.maximum(np.abs(theta), 1e-6)) < 1e-8:
            break
    return theta, ll, n, True


def garch(df: pd.DataFrame, y: str, x: list, sabit: bool = True, sabit_sira: int = 0, arch_q: int = 1,
          garch_p: int = 1, veri_turu: str = "zaman", etiketler=None) -> dict:
    """
    Normal dağılımlı GARCH(p,q), ML. Kovaryans: gradyanların dış çarpımı (OPG / BHHH), sayısal gradyanla.
    Sayısal türev farkı yüzünden EViews'le son basamaklarda fark olabilir.
    """
    if veri_turu == "kesit":
        raise VeriHatasi("ARCH/GARCH zaman serisi içindir: gözlem sırası anlamlı olmalı (dönem sütunu olan veri aç).")
    if not (0 <= garch_p <= 3 and 1 <= arch_q <= 5):
        raise VeriHatasi("ARCH sırası 1–5, GARCH sırası 0–3 arasında olmalı.")
    if y in x:
        raise VeriHatasi("Bağımlı değişken aynı zamanda açıklayıcı olamaz.")
    sutunlar = list(dict.fromkeys([y] + x))
    sayisal = df[sutunlar].apply(pd.to_numeric, errors="coerce")
    tam = sayisal.notna().all(axis=1).to_numpy()
    if tam.any():  # yalnız baştaki/sondaki eksikler atılır; ortadaki boşluk zaman sırasını bozar
        ilk, son = np.argmax(tam), len(tam) - 1 - np.argmax(tam[::-1])
        if not tam[ilk:son + 1].all():
            raise VeriHatasi("Örneklemin ortasında eksik gözlem var; ARCH/GARCH kesintisiz bir zaman serisi ister. "
                             "Örneklemi (Veri → Sample) eksiksiz bir aralığa daralt.")
    d = sayisal[tam]
    T = int(len(d))
    adlar = (["C"] if sabit else []) + list(x)
    X = _sutunlu(d, x, sabit)
    k = X.shape[1]
    K = k + 1 + arch_q + garch_p
    if T < max(15, 2 * K + 1):
        raise VeriHatasi(f"Gözlem sayısı ({T}) ARCH/GARCH için az. En az {max(15, 2 * K + 1)} gözlem gerekir.")
    if k and hesap._sira(X) < k:
        raise VeriHatasi("Açıklayıcı değişkenler birbirinin doğrusal birleşimi (tam çoklu doğrusallık). Birini çıkar.")
    yv = d[y].to_numpy(float)

    b0 = np.linalg.lstsq(X, yv, rcond=None)[0] if k else np.empty(0)
    s2_0 = float(np.var(yv - X @ b0)) if k else float(np.var(yv))
    a0 = np.full(arch_q, 0.1 / arch_q)
    g0 = np.full(garch_p, 0.8 / garch_p) if garch_p else np.empty(0)
    theta0 = np.concatenate([b0, [s2_0 * (1 - a0.sum() - g0.sum())], a0, g0])
    if s2_0 <= 1e-24 * max(float(np.mean(yv ** 2)), 1e-300):
        raise VeriHatasi("Artıkların varyansı sıfır, ARCH/GARCH kurulamaz.")
    with np.errstate(all="ignore"):
        theta, ll, yinelem, yakinsadi = _garch_enbuyuk(theta0, yv, X, arch_q, garch_p)
        G = _garch_skor(theta, yv, X, arch_q, garch_p)
    if not np.isfinite(ll) or ll < -1e9:
        raise VeriHatasi("GARCH tahmini yakınsamadı (koşullu varyans pozitif kalmadı). Daha basit bir model dene: arch(1,0).")
    # Kısa ya da oynaklığı olmayan seride katsayılar ayırt edilemez. Yuvarlama hatasından standart hata üretme, EViews gibi NA yaz.
    GG = G.T @ G
    olcek = np.sqrt(np.diag(GG))
    tekil = not np.all(olcek > 0) or np.linalg.cond(GG / np.outer(olcek, olcek)) > 1e14
    V = np.full((K, K), np.nan) if tekil else np.linalg.inv(GG)
    se = np.sqrt(np.diag(V))
    zst = theta / se
    pdeg = 2 * stats.norm.sf(np.abs(zst))
    kritik = stats.norm.ppf(0.975)

    e = yv - X @ theta[:k] if k else yv.copy()
    ssr = float(e @ e)
    ort_y = float(yv.mean())
    tss = float(((yv - ort_y) ** 2).sum()) if sabit else float((yv ** 2).sum())
    r2 = 1 - ssr / tss
    r2_duz = 1 - (1 - r2) * (T - (1 if sabit else 0)) / (T - k) if T > k else None
    s2 = _garch_varyans(e, theta[k], theta[k + 1:k + 1 + arch_q], theta[k + 1 + arch_q:])
    var_adlar = ["C"] + [f"RESID(-{i})^2" for i in range(1, arch_q + 1)] + [f"GARCH(-{j})" for j in range(1, garch_p + 1)]

    def kat(i, ad):
        return {"ad": ad, "katsayi": float(theta[i]), "se": float(se[i]), "t": float(zst[i]), "p": float(pdeg[i]),
                "alt": float(theta[i] - kritik * se[i]), "ust": float(theta[i] + kritik * se[i]),
                "kat_var": float(V[i, i]), "vif": None, "vif_merkezsiz": None}
    ortalama = [kat(i, ad) for i, ad in enumerate(adlar)]
    sira = list(range(K))
    if sabit and 0 < sabit_sira:
        ortalama.insert(min(sabit_sira, k - 1), ortalama.pop(0))
        s_ = min(sabit_sira, k - 1)
        sira = list(range(1, s_ + 1)) + [0] + list(range(s_ + 1, k)) + list(range(k, K))
    varyans = [kat(k + i, ad) for i, ad in enumerate(var_adlar)]
    et = [str(e_) for e_, m in zip(etiketler, tam) if m] if etiketler is not None else [str(i + 1) for i in range(T)]
    terimler = [f"C({k + 1})"] + [f"C({k + 1 + i})*RESID(-{i})^2" for i in range(1, arch_q + 1)] \
        + [f"C({k + 1 + arch_q + j})*GARCH(-{j})" for j in range(1, garch_p + 1)]
    return {
        "bagimli": y, "x": list(x), "yontem": "arch", "yontem_ad": f"GARCH({garch_p},{arch_q})",
        "arch_q": arch_q, "garch_p": garch_p, "varyans_denklemi": "GARCH = " + " + ".join(terimler),
        "kovaryans": "ols", "kovaryans_ad": "Gradyanların dış çarpımı (OPG)", "veri_turu": veri_turu, "nw_bant": None,
        "orneklem": [et[0], et[-1]], "gozlem": T, "cikarilan": int((~tam).sum()),
        "katsayilar": ortalama, "varyans_katsayilar": varyans, "istatistik_ad": "z-Statistic",
        "yinelem": yinelem, "yakinsadi": yakinsadi, "tekil": tekil,
        "ozet": {"r2": r2, "r2_duz": r2_duz, "ser": math.sqrt(ssr / (T - k)) if T > k else None, "ssr": ssr,
                 "ort_y": ort_y, "sd_y": float(yv.std(ddof=1)), "ll": ll, "aic": -2 * ll / T + 2 * K / T,
                 "sc": -2 * ll / T + K * math.log(T) / T, "hq": -2 * ll / T + 2 * K * math.log(math.log(T)) / T,
                 "dw": float(np.sum(np.diff(e) ** 2) / ssr), "wald_f": None, "wald_f_p": None},
        "seri": {"etiket": et, "gercek": yv.tolist(), "uydurulan": (yv - e).tolist(), "artik": e.tolist(),
                 "kosullu_varyans": s2.tolist()},
        "testler": [], "saglik": _saglik([]), "yorum": {"sahte_regresyon": False, "cumleler": []},
        "chow_not": None, "etiket_not": None,
        "_bv": {"b": theta[sira].tolist(), "V": V[np.ix_(sira, sira)].tolist(), "df_res": T - K},
    }
