"""Tek yönlü kesit etkileri. EViews 12 Users Guide II, s. 1168–1170."""
from __future__ import annotations

import re
from datetime import datetime

import numpy as np
import pandas as pd
from scipy import stats

import ifade
from bicim import f_ev, p_ev
from hesap import VeriHatasi, _etiket_yaz


def _hazirla(v, g):
    df = v["df"]
    i, t = (ifade._sutun_bul(df, str(g.get(k) or "")) for k in ("kimlik", "donem"))
    if i is None or t is None or i == t:
        raise VeriHatasi("Kesit kimliği ve dönem için farklı iki sütun seç.")
    if "resid" in (i, t) and "resid" in v.get("turetilen", {}):
        raise VeriHatasi("Tahminle değişen resid serisi panel kimliği veya dönem olamaz.")
    for c in (i, t):
        if df[c].isna().any() or df[c].astype(str).str.strip().eq("").any():
            raise VeriHatasi(f"{c} sütununda boş kimlik veya dönem var.")
    if df.duplicated([i, t]).any():
        raise VeriHatasi("Aynı kesit ve dönem birden fazla satırda yer alıyor.")
    if min(df[i].nunique(), df[t].nunique()) < 2:
        raise VeriHatasi("Panel için en az iki kesit ve iki dönem gerekir.")

    sirali = df.sort_values([i, t])
    donemler = sirali[t].drop_duplicates().sort_values()
    etiketler = [_etiket_yaz(d) for d in donemler]
    if not isinstance(g.get("spec"), str) or not isinstance(g.get("orneklem") or "", str):
        raise VeriHatasi("Denklem ve örneklem metin olmalı.")
    spec = ifade.spec_ayristir(df, g.get("spec"))
    # Gecikme ve farkları, örneklem kısıtından önce her kesitte ayrı hesapla.
    # Atlanan dönemler için boş satır kullan. Çalışma dosyasını değiştirme.
    metin = (g.get("orneklem") or "").strip()
    aralik, *kosul = re.split(r"\bif\b", metin, maxsplit=1, flags=re.I)
    if metin:
        m, _ = ifade.orneklem_ayristir(donemler.to_frame(), etiketler, aralik)
        maske = None if m is None else df[t].isin(donemler[m]).to_numpy()
    else:
        maske = v.get("maske")
    if len(metin) > 300:
        raise VeriHatasi("Panel örneklemi en çok 300 karakter olabilir.")
    zamanli = re.search(r"(?i)@trend|\b(?:d|dlog)\s*\(|\w+\s*\(\s*[+-]?\s*\d+\s*\)",
                        " ".join([*spec["ekler"], *kosul]))
    if zamanli:
        if df[i].nunique() * len(donemler) > 2_000_000:
            raise VeriHatasi("Gecikmeli panel hesabı için kesit ve dönem sayısı çok büyük.")
        diziler = []
        for _, grup in sirali.groupby(i, sort=False, observed=True):
            parca = grup.set_index(t, drop=False).reindex(donemler)
            ek = {ad: ifade.ifade_hesapla(parca, ad) for ad in spec["ekler"]}
            parca = ifade.ek_sutunlu(parca, {"ekler": ek})
            if kosul:
                parca = parca[ifade._kosul_maske(parca, kosul[0])]
            alt = parca.reindex(grup[t])
            alt.index = grup.index
            diziler.append(alt)
        d = pd.concat(diziler).reindex(df.index)
    else:
        d = ifade.ek_sutunlu(df, spec)
        if kosul:
            secim = ifade._kosul_maske(df, kosul[0])
            maske = secim if maske is None else maske & secim
    if maske is not None:
        d = d[maske]
    adlar = [spec["y"], *spec["x"]]
    a = d[adlar].apply(pd.to_numeric, errors="coerce")
    if (a.isna() & d[adlar].notna()).any().any():
        raise VeriHatasi("Panel denklemindeki seriler sayısal olmalı.")
    d = d.loc[np.isfinite(a).all(axis=1)].sort_values([i, t])
    if min(d[i].nunique(), d[t].nunique()) < 2:
        raise VeriHatasi("Örneklemde en az iki kesit ve iki dönem kalmalı.")
    return d, i, t, spec, a.loc[d.index].to_numpy(float)


def _coz(x, y):
    # Sütunları ölçekleyerek ve SVD kullanarak normal denklemleri terslemekten kaçın.
    olcek = np.linalg.norm(x, axis=0)
    if np.any(olcek == 0):
        raise VeriHatasi("Modelde sıfır değerli bir sütun var.")
    u, s, vt = np.linalg.svd(x / olcek, full_matrices=False)
    if len(s) < x.shape[1] or s[-1] < s[0] * max(x.shape) * np.finfo(float).eps:
        raise VeriHatasi("Panel denkleminde tam doğrusal bağlantı var.")
    a = (vt.T / s) / olcek[:, None]
    b = a @ (u.T @ y)
    return b, a @ a.T, y - x @ b


def _rassal(y, x, ort, sayi, kod, hata):
    # Swamy–Arora. Kesit ortalamalarına sqrt(T_i) ağırlığı uygula.
    # Dengesiz panelde ikinci momentin paydası tr[(I-H) diag(T_i)].
    ya = ort[:, 0]
    xa = np.column_stack([np.ones(len(sayi)), ort[:, 1:]])
    agirlik = np.sqrt(sayi)
    a = xa * agirlik[:, None]
    u, s, _ = np.linalg.svd(a / np.maximum(np.linalg.norm(a, axis=0), 1e-300), full_matrices=False)
    r = int(np.sum(s > s[0] * max(a.shape) * np.finfo(float).eps))
    if len(sayi) <= r:
        raise VeriHatasi("Rassal etkiler için daha çok kesit veya daha az açıklayıcı değişken gerekir.")
    q = u[:, :r]
    z = ya * agirlik
    e = z - q @ (q.T @ z)
    payda = sayi @ (1 - np.sum(q ** 2, axis=1))
    kesit = max(0., (e @ e - (len(sayi) - r) * hata) / payda)
    theta = 1 - np.sqrt(hata / (hata + sayi * kesit))
    yr = y - (theta * ya)[kod]
    xr = x - (theta[:, None] * xa)[kod]
    b, v, er = _coz(xr, yr)
    return b, hata * v, er, yr, kesit, xr[:, 0]


def _ozet(y, e, k, sabit=None):
    n = len(y)
    ssr = e @ e
    # EViews Guide II s. 51. Dengesiz panelde dönüştürülmüş sabit her satırda aynı değildir.
    kisitli = y.mean() if sabit is None else sabit * ((sabit @ y) / (sabit @ sabit))
    toplam = np.sum((y - kisitli) ** 2)
    if toplam <= 0 or ssr <= 0:
        raise VeriHatasi("Değişim veya artık varyansı sıfır olduğu için panel tahmini yapılamadı.")
    ll = -0.5 * n * (np.log(2 * np.pi * ssr / n) + 1)
    f = (toplam - ssr) / (k - 1) / (ssr / (n - k))
    return dict(r2=1 - ssr / toplam, r2_duz=1 - ssr / toplam * (n - 1) / (n - k),
                ort_y=y.mean(), sd_y=y.std(ddof=1), ser=np.sqrt(ssr / (n - k)), ssr=ssr,
                dw=np.sum(np.diff(e) ** 2) / ssr, ll=ll, f=f, f_p=stats.f.sf(f, k - 1, n - k),
                aic=(-2 * ll + 2 * k) / n, sc=(-2 * ll + k * np.log(n)) / n,
                hq=(-2 * ll + 2 * k * np.log(np.log(n))) / n)


def _alt(o, rassal):
    f = lambda k: f_ev(o[k])
    satir = [["R-squared", f("r2"), "Mean dependent var", f("ort_y")],
             ["Adjusted R-squared", f("r2_duz"), "S.D. dependent var", f("sd_y")]]
    if rassal:
        satir += [["S.E. of regression", f("ser"), "Sum squared resid", f("ssr")],
                  ["F-statistic", f("f"), "Durbin-Watson stat", f("dw")]]
    else:
        satir += [["S.E. of regression", f("ser"), "Akaike info criterion", f("aic")],
                  ["Sum squared resid", f("ssr"), "Schwarz criterion", f("sc")],
                  ["Log likelihood", f("ll"), "Hannan-Quinn criter.", f("hq")],
                  ["F-statistic", f("f"), "Durbin-Watson stat", f("dw")]]
    return {"iki": satir + [["Prob(F-statistic)", f_ev(o["f_p"], 6), "", ""]]}


def _hausman(adlar, fark, bf, br):
    # Sabit teste girmez. Tekil veya belirsiz kovaryans için yanıltıcı p değeri üretme.
    delta = bf - br
    sd = np.sqrt(np.maximum(np.diag(fark), 0))
    if np.any(sd == 0):
        raise VeriHatasi("Hausman testi için katsayı farklarının varyansları pozitif olmalı.")
    a = fark / np.outer(sd, sd)
    if np.linalg.eigvalsh(a).min() <= 1e-10:
        raise VeriHatasi("Kovaryans farkı pozitif tanımlı değil. Hausman testi hesaplanamıyor.")
    ki2 = (delta / sd) @ np.linalg.solve(a, delta / sd)
    p = stats.chi2.sf(ki2, len(adlar))
    satir = [[ad.upper(), f_ev(f), f_ev(r), f_ev(v, 6), p_ev(stats.chi2.sf((f-r)**2 / v, 1))]
             for ad, f, r, v in zip(adlar, bf, br, np.diag(fark))]
    baslik = "Correlated Random Effects - Hausman Test"
    bloklar = [{"ust": [baslik, "Equation: Untitled", "Test cross-section random effects"]},
               {"tablo": {"bas": ["Test Summary", "Chi-Sq. Statistic", "Chi-Sq. d.f.", "Prob."],
                          "satir": [["Cross-section random", f_ev(ki2), str(len(adlar)), p_ev(p)]]}},
               {"ust": ["Cross-section random effects test comparisons:"]},
               {"tablo": {"bas": ["Variable", "Fixed", "Random", "Var(Diff.)", "Prob."], "satir": satir}},
               {"ust": ["Cross-section random effects test equation:"]}]
    return {"baslik": baslik, "bloklar": bloklar, "ki2": ki2, "sd": len(adlar), "p": p}


def calistir(v, g):
    import cekirdek
    islem = g.get("islem")
    if islem not in ("fe", "re", "hausman"):
        raise VeriHatasi("Panel yöntemini seç.")
    d, i, t, spec, a = _hazirla(v, g)
    kod, kimlik = pd.factorize(d[i], sort=False)
    n, m, sure = len(a), len(kimlik), d[t].nunique()
    sayi = np.bincount(kod)
    ort = np.zeros((m, a.shape[1]))
    np.add.at(ort, kod, a)
    ort /= sayi[:, None]
    y, x = a[:, 0], np.column_stack([np.ones(n), a[:, 1:]])
    ic = a - ort[kod]
    degisen = np.linalg.norm(ic[:, 1:], axis=0) > 1e-13 * np.linalg.norm(a[:, 1:], axis=0)
    adlar = [ad for ad, kullan in zip(spec["x"], degisen) if kullan]
    atilan = [ad for ad, kullan in zip(spec["x"], degisen) if not kullan]
    if atilan and islem == "fe":
        raise VeriHatasi("Kesit içinde değişmeyen serileri çıkar: " + ", ".join(atilan))
    if not adlar and islem == "hausman":
        raise VeriHatasi("Hausman testi için kesit içinde değişen bir seri gerekir.")
    k = m + len(adlar)
    if n <= k:
        raise VeriHatasi("Panel tahmini için artık serbestlik derecesi yetersiz.")
    merkez = ic + a.mean(axis=0)
    xf = np.column_stack([np.ones(n), merkez[:, 1:][:, degisen]])
    b, V, e = _coz(xf, merkez[:, 0])
    if np.linalg.norm(e) <= np.linalg.norm(y) * 1e-13:
        raise VeriHatasi("Kesit içi artık varyansı sıfır.")
    hata = (e @ e) / (n - k)
    V *= hata
    rassal = islem == "re"
    sonuc = {"baslik": "Estimation Output", "bloklar": []}
    if islem != "fe":
        br, vr, er, yr, kesit, sabit = _rassal(y, x, ort, sayi, kod, hata)
        if islem == "hausman":
            fark = V[1:, 1:] - vr[1:, 1:][degisen][:, degisen]
            sonuc = _hausman(adlar, fark, b[1:], br[1:][degisen])
        else:
            b, V, e, k = br, vr, er, len(br)
            adlar = spec["x"]
            sonuc.update(kesit_sd=np.sqrt(kesit), hata_sd=np.sqrt(hata))
    artik = y - x @ b if rassal else e
    o = _ozet(yr, e, k, sabit) if rassal else _ozet(y, e, k)
    kats = []
    for ad, deger, se in zip(["C", *adlar], b, np.sqrt(np.diag(V))):
        oran = deger / se
        kats.append(dict(ad=ad.upper(), katsayi=deger, se=se, t=oran, p=2 * stats.t.sf(abs(oran), n-k)))
    sira = sum(degisen[:spec["sabit_sira"]]) if not rassal else spec["sabit_sira"]
    kats.insert(int(sira), kats.pop(0))
    yontem = "Panel EGLS (Cross-section random effects)" if rassal else "Panel Least Squares"
    denge = "balanced" if n == m * sure else "unbalanced"
    ust = ["Dependent Variable: " + spec["y"].upper(), "Method: " + yontem,
           datetime.now().strftime("Date: %m/%d/%y   Time: %H:%M"),
           f"Sample: {_etiket_yaz(d[t].min())} {_etiket_yaz(d[t].max())}",
           f"Periods included: {sure}", f"Cross-sections included: {m}",
           f"Total panel ({denge}) observations: {n}"]
    if rassal:
        ust.append("Swamy and Arora estimator of component variances")
    elif atilan:
        ust.append("Dropped variables: " + ", ".join(atilan).upper())
    blok = sonuc["bloklar"]
    blok += [{"ust": ust}, {"kat": [[r["ad"], f_ev(r["katsayi"]), f_ev(r["se"]), f_ev(r["t"]), p_ev(r["p"])]
                                   for r in kats]}]
    if rassal:
        rho = kesit / (kesit + hata)
        h = _ozet(y, artik, k)
        blok += [{"ust": ["Effects Specification"]},
                 {"tablo": {"bas": ["", "S.D.", "Rho"],
                            "satir": [["Cross-section random", f_ev(np.sqrt(kesit)), p_ev(rho)],
                                      ["Idiosyncratic random", f_ev(np.sqrt(hata)), p_ev(1-rho)]]}},
                 {"ust": ["Weighted Statistics"]}, _alt(o, True), {"ust": ["Unweighted Statistics"]},
                 {"iki": [["R-squared", f_ev(h["r2"]), "Mean dependent var", f_ev(h["ort_y"])],
                          ["Sum squared resid", f_ev(h["ssr"]), "Durbin-Watson stat", f_ev(h["dw"])]]}]
    else:
        blok += [{"ust": ["Effects Specification", "Cross-section fixed (dummy variables)"]}, _alt(o, False)]
    # Guide II s. 1148. Grunfeld örneğindeki DW birebir üretilemedi, yöntemi açıkça göster.
    blok.append({"ust": [f"Durbin-Watson: residuals stacked by {i.upper()}, then {t.upper()} (ascending)."]})
    sonuc.update(islem=islem, gozlem=n, kesit=m, donem=sure, dengeli=n == m * sure, katsayilar=kats, ozet=o)
    v["panel"] = {"kimlik": i, "donem": t}
    if islem != "hausman" and g.get("veri_id"):
        cekirdek.resid_yaz(v, d, spec, artik.tolist())
    return sonuc
