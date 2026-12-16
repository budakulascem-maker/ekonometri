"""OLS için testadd, testdrop ve forecast. EViews 12 Users Guide II, s. 174–182, 209–211."""
from __future__ import annotations

import ast
import math
import re
from datetime import datetime

import numpy as np
import pandas as pd
from scipy import stats

import hesap
import ifade
from bicim import f_ev, p_ev
from hesap import VeriHatasi


def _anahtar(terim):
    return "".join(terim.split()).lower()


def _degisken_testi(v, g, spec, dm, orneklem):
    import cekirdek

    ekle = g["islem"] == "testadd"
    metin = g.get("terimler") or ""
    if not isinstance(metin, str) or not metin.strip() or len(metin) > 600:
        raise VeriHatasi("Sınanacak terimleri aralarında boşluk bırakarak yaz.")
    ifade._parantez_denetle(metin)
    terimler = ifade.terimlere_bol(metin)
    secim = set(map(_anahtar, terimler))
    if len(secim) != len(terimler):
        raise VeriHatasi("Aynı terimi yalnız bir kez yaz.")
    if ekle:
        # Gecikmeleri örneklem dışında da hesapla. Test için daraltılmış bir örnekleme
        # sessizce geçmek kayıtlı denklemle farklı gözlemleri karşılaştırır.
        tam = ifade.spec_ayristir(v["df"], " ".join(spec["terimler"] + terimler))
        veri = ifade.ek_sutunlu(v["df"], tam).loc[dm.index]
        once = dm[[spec["y"], *spec["x"]]].notna().all(axis=1)
        sonra = veri[[tam["y"], *tam["x"]]].notna().all(axis=1)
        if not once.equals(sonra):
            raise VeriHatasi("Eklenen terimlerde eksik değer var. Önce ana denklemi ortak örneklemde tahmin et.")
    else:
        tam, veri = spec, dm

    terim_sirasi = tam["terimler"][1:]
    aciklayici = list(tam["x"])
    if tam["sabit"]:
        aciklayici.insert(tam["sabit_sira"], "C")
    esleme = dict(zip(map(_anahtar, terim_sirasi), aciklayici))
    if not secim <= esleme.keys():
        raise VeriHatasi("Yalnız denklemde yer alan açıklayıcı terimler çıkarılabilir.")
    cikar = {esleme[t] for t in secim}
    if len(cikar) == len(esleme):
        raise VeriHatasi("Kısıtlı denklemde en az bir terim (ör. c) kalmalı.")

    # Her iki denklemde aynı bağımlı değişken ve aynı satırlar. Kısıtlı denklem
    # yalnız sabit terimi içerdiğinde de matrisin bir sütunu kalır.
    m = hesap.kur(veri, tam["y"], tam["x"], sabit=tam["sabit"])
    y, X, n = m["yv"], m["X"], m["T"]
    kalan = [i for i, ad in enumerate(m["adlar"]) if ad not in cikar]
    Xr = X[:, kalan]
    _, _, ssr_r = hesap._ols(y, Xr)
    ssr_u, df_u = m["ssr"], m["df_res"]
    q = len(cikar)
    df_r = df_u + q
    fark = max(0.0, ssr_r - ssr_u)
    f = (fark / q) / (ssr_u / df_u)
    lr = n * math.log1p(fark / ssr_u)
    ll_u = -n / 2 * (1 + math.log(2 * math.pi) + math.log(ssr_u / n))
    ll_r = ll_u - lr / 2
    fp, lrp = stats.f.sf(f, q, df_u), stats.chi2.sf(lr, q)
    ad = "Omitted Variables" if ekle else "Redundant Variables"
    baslik = ad + " Test"
    ozet = [["Test SSR", f_ev(fark), str(q), f_ev(fark / q)],
            ["Restricted SSR", f_ev(ssr_r), str(df_r), f_ev(ssr_r / df_r)],
            ["Unrestricted SSR", f_ev(ssr_u), str(df_u), f_ev(ssr_u / df_u)]]
    bloklar = [
        {"ust": [baslik, "Equation: " + str(g.get("denklem_adi") or "UNTITLED").upper(),
                 "Specification: " + " ".join(spec["terimler"]).upper(), ad + ": " + " ".join(terimler).upper()]},
        {"tablo": {"bas": ["", "Value", "df", "Probability"],
                   "satir": [["F-statistic", f_ev(f), f"({q}, {df_u})", p_ev(fp)],
                             ["Likelihood ratio", f_ev(lr), str(q), p_ev(lrp)]]}},
        {"tablo": {"bas": ["F-test summary:", "Sum of Sq.", "df", "Mean Squares"],
                   "satir": ozet + [ozet[-1]]}},  # S. 210–211'de son satır iki kez gösteriliyor.
        {"tablo": {"bas": ["LR test summary:", "Value", "df"],
                   "satir": [["Restricted LogL", f_ev(ll_r), str(df_r)],
                             ["Unrestricted LogL", f_ev(ll_u), str(df_u)]]}},
    ]
    adlar = m["adlar"] if ekle else [m["adlar"][i] for i in kalan]
    denklem = hesap._regresyon_ozeti(y, X if ekle else Xr, adlar)
    denklem["katsayilar"].sort(key=lambda k: aciklayici.index(k["ad"]))
    simdi = datetime.now()
    etiket = pd.Series(cekirdek.wf_etiketler(v), index=v["df"].index)
    idx = veri.dropna(subset=[tam["y"], *tam["x"]]).index
    denklem.update(bagimli=tam["y"], sabit="C" in adlar, kovaryans="ols",
                   orneklem_metin=orneklem, orneklem=[etiket.at[idx[0]], etiket.at[idx[-1]]],
                   cikarilan=m["cikarilan"], zaman={"tarih": simdi.strftime("%m/%d/%y"),
                                                   "saat": simdi.strftime("%H:%M")})
    return {"baslik": baslik, "bloklar": bloklar, "denklem": denklem,
            "denklem_baslik": "Unrestricted Test Equation" if ekle else "Restricted Test Equation",
            "f": f, "f_p": fp, "f_df": [q, df_u], "lr": lr, "lr_p": lrp, "lr_df": q, "gozlem": n}


def olculer(y, tahmin):
    """Tam çiftler için Theil U1 ve hata kareleri ortalamasının bileşenleri (s. 178–179)."""
    m = np.isfinite(y) & np.isfinite(tahmin)
    a, f = y[m], tahmin[m]
    sonuc = dict.fromkeys(("rmse", "mae", "mape", "theil", "bias", "variance", "covariance"))
    if len(a):
        hata = f - a
        mse = np.mean(hata**2)
        payda = np.sqrt(np.mean(a**2)) + np.sqrt(np.mean(f**2))
        sonuc.update(rmse=np.sqrt(mse), mae=np.mean(abs(hata)),
                     mape=100 * np.mean(abs(hata / a)) if np.all(a != 0) else None,
                     theil=np.sqrt(mse) / payda if payda else None)
        if mse > 0:
            bias = hata.mean()**2 / mse
            var = (a.std() - f.std())**2 / mse
            sonuc.update(bias=bias, variance=var, covariance=max(0.0, 1 - bias - var))
    return sonuc, int(m.sum())


class _Pencere(ifade._Hesap):
    """Dinamik bir terimi yalnız güncel satır ve d() için gerekli geçmişte değerlendir.

    Örneğin d(y(-1)) için iki gecikmeli öngörü değeri gerekir. Her adımda tüm veri
    çerçevesini kopyalamadan ifade motorunun normal işlevlerini kullanırız.
    """
    def __init__(self, df, kaynak, agaclar):
        super().__init__(df)
        self.seriler = {kaynak: super().sayisal(kaynak).copy()}
        self.y = self.seriler[kaynak]
        self.n = 1
        for agac in agaclar:
            for d in ast.walk(agac):
                if isinstance(d, ast.Call) and isinstance(d.func, ast.Name):
                    if d.func.id.lower() in ("d", "dlog"):
                        self.n += 1 if len(d.args) == 1 else self._tam_sayi(d.args[1])

    def _kesit(self, ad, kayma):
        c = ifade._sutun_bul(self.df, ad)
        if c not in self.seriler:
            self.seriler[c] = super().sayisal(ad)
        x = self.seriler[c]
        if x is self.y and kayma >= 0:
            raise VeriHatasi("Dinamik öngörüde sağ tarafta bağımlı değişkenin yalnız gecikmeleri olabilir.")
        son = self.i + kayma + 1
        ilk = son - self.n
        if 0 <= ilk and son <= len(x):
            return x[ilk:son]
        v = np.full(self.n, np.nan)
        a, b = max(ilk, 0), min(son, len(x))
        if a < b:
            v[a - ilk:b - ilk] = x[a:b]
        return v

    def sayisal(self, ad):
        return self._kesit(ad, 0)

    def dugum(self, d):
        if isinstance(d, ast.Call) and isinstance(d.func, ast.Name):
            if d.func.id == "_trend_":
                return np.arange(self.i + 1 - self.n, self.i + 1, dtype=float)
            if len(d.args) == 1 and ifade._sutun_bul(self.df, d.func.id) is not None:
                return self._kesit(d.func.id, self._tam_sayi(d.args[0]))
        return super().dugum(d)


def _kaynaklar(df, terim):
    c = ifade._sutun_bul(df, terim)
    if c is not None:
        return {c}
    kaynaklar = set()
    ifade.ifade_hesapla(df, terim, kaynaklar)
    return kaynaklar


def _ongoru(df, d, m, spec, sec, bagimli, ortak):
    """Öngörü serisi denklemdeki sol tarafın ölçeğindedir."""
    x = d[spec["x"]].apply(pd.to_numeric, errors="coerce").to_numpy(dtype=float)
    b = m["b"][int(spec["sabit"]):]
    sabit = m["b"][0] if spec["sabit"] else 0
    sonuc = np.full(len(df), np.nan)
    sol = _anahtar(spec["terimler"][0])
    if not ortak:
        sonuc[sec] = sabit + x[sec] @ b
        return sonuc

    # Gelecekteki gerçekleşmeleri hiçbir adımda yeniden kullanma.
    idx = np.flatnonzero(sec)
    if np.any(np.diff(idx) != 1):
        raise VeriHatasi("Gecikmeli dinamik öngörü için kesintisiz bir aralık seç.")
    kaynak = next(iter(bagimli))
    tur = re.fullmatch(r"(log|d|dlog)\(" + re.escape(kaynak.lower()) + r"\)", sol)
    if len(bagimli) != 1 or (not tur and sol != kaynak.lower()):
        raise VeriHatasi("Gecikmeli dinamik öngörü için sol taraf y, log(y), d(y) veya dlog(y) olmalı.")
    donusum = tur.group(1) if tur else None
    # Düz gecikmeleri doğrudan diziden oku. Böylece uzun dönemlerde her gözlem
    # için ifade ağacı yorumlanmaz. Karışık terimler için aynı ifade motoru geçerli.
    gecikme, agac = [], {}
    for j, terim in ortak.items():
        es = re.fullmatch(re.escape(kaynak.lower()) + r"\(-([1-9]\d*)\)", _anahtar(terim))
        if es:
            gecikme.append((int(es.group(1)), b[j]))
        else:
            agac[j] = ast.parse(ifade._on_isle(terim), mode="eval")
    pencere = _Pencere(df, kaynak, agac.values())
    dissal = [j for j in range(len(b)) if j not in ortak]
    temel = sabit + x[:, dissal] @ b[dissal]
    basladi = False
    with np.errstate(all="ignore"):
        for i in idx:
            i = int(i)
            pencere.i = i
            f = temel[i]
            for k, katsayi in gecikme:
                f += katsayi * pencere.y[i - k] if i >= k else np.nan
            for j, a in agac.items():
                f += b[j] * pencere.dugum(a)[-1]
            geriye = f
            if donusum == "log":
                geriye = np.exp(f)
            elif donusum in ("d", "dlog"):
                onceki = pencere.y[i - 1] if i else np.nan
                if donusum == "d":
                    geriye = onceki + f
                else:
                    geriye = onceki * np.exp(f) if onceki > 0 else np.nan
            if np.isfinite(f) and np.isfinite(geriye):
                basladi = True
                sonuc[i] = f
                pencere.y[i] = geriye
            elif basladi:
                pencere.y[i] = np.nan
    return sonuc


def _forecast(v, g, spec, dm):
    import cekirdek

    df = v["df"]
    ad = (g.get("ad") or "yf").strip()
    if not ifade._AD.fullmatch(ad) or ad.lower() in {"c", "resid", *ifade.ISLEVLER}:
        raise VeriHatasi("Öngörü için geçerli bir seri adı yaz. Örnek: yf")
    eski = ifade._sutun_bul(df, ad)
    bagimli = _kaynaklar(df, spec["terimler"][0])
    sag = [t for t in spec["terimler"][1:] if t.lower() != "c"]
    sag_kaynak = [_kaynaklar(df, t) for t in sag]
    kaynaklar = bagimli.union(*sag_kaynak)
    if eski is not None:
        if eski in kaynaklar or v["turetilen"].get(eski, {}).get("islev") != "forecast":
            raise VeriHatasi(f"{eski} kullanılıyor. Öngörü için başka bir ad seç.")
        ad = eski
    dinamik = g.get("dinamik", False)
    if not isinstance(dinamik, bool):
        raise VeriHatasi("Öngörü yöntemini seç.")
    etiket = cekirdek.wf_etiketler(v)
    sec, aralik = ifade.orneklem_ayristir(df, etiket, g.get("aralik") or "@all")
    if sec is None:
        sec = np.ones(len(df), dtype=bool)
    m = hesap.kur(dm, spec["y"], spec["x"], sabit=spec["sabit"])
    d = ifade.ek_sutunlu(df, spec)
    y = pd.to_numeric(d[spec["y"]], errors="coerce").to_numpy(dtype=float)
    ortak = {j: sag[j] for j, kaynak in enumerate(sag_kaynak) if dinamik and bagimli & kaynak}
    if v.get("panel") and ortak:
        raise VeriHatasi("Gecikmeli dinamik öngörü için tek kesitin zaman serisini aç.")
    tahmin = _ongoru(df, d, m, spec, sec, bagimli, ortak)
    tahmin[~np.isfinite(tahmin)] = np.nan
    uretilen = int(np.isfinite(tahmin).sum())
    if not uretilen:
        raise VeriHatasi("Bu aralıkta öngörü üretilemedi. Açıklayıcı değişkenleri ve başlangıç değerlerini kontrol et.")
    o, n = olculer(y, tahmin)
    olcu_adlari = ["Root Mean Squared Error", "Mean Absolute Error", "Mean Absolute Percentage Error",
                   "Theil Inequality Coefficient", "Bias Proportion", "Variance Proportion", "Covariance Proportion"]
    satirlar = np.flatnonzero(sec)
    sinir = cekirdek.ENCOK_SATIR
    ust = [f"Forecast: {ad.upper()}", "Actual: " + spec["y"].upper(), "Sample: " + aralik.upper(),
           f"Included observations: {n}"]
    if len(satirlar) > sinir:
        ust.append(f"Tabloda ilk {sinir} satır var. Ölçüler tüm eşleşen gözlemlere aittir.")
    bloklar = [
        {"ust": ust},
        {"iki": [[k, f_ev(deger)] for k, deger in zip(olcu_adlari, o.values())]},
        {"tablo": {"bas": ["Obs", "Actual", ad.upper(), "Forecast Error"],
                   "satir": [[etiket[i], f_ev(y[i]), f_ev(tahmin[i]), f_ev(y[i] - tahmin[i])]
                             for i in satirlar[:sinir]]}},
    ]
    df[ad] = tahmin
    v["turetilen"][ad] = {"islev": "forecast", "kaynaklar": sorted(kaynaklar),
                          "dinamik": dinamik, "aralik": aralik}
    return {"baslik": "Forecast Evaluation", "bloklar": bloklar, "ad": ad, "olculer": o,
            "gozlem": n, "uretilen": uretilen, "veri": cekirdek.veri_yaniti(g["veri_id"])}


def calistir(v, g):
    import cekirdek

    if (g.get("yontem") or "ls") != "ls":
        raise VeriHatasi("Bu işlem yalnız en küçük kareler (LS) denklemi için kullanılabilir.")
    if any(g.get(k) is not None and not isinstance(g[k], str) for k in ("ad", "spec", "aralik", "orneklem")):
        raise VeriHatasi("Seri adı, denklem ve örneklem metin olmalı.")
    spec, dm, orneklem = cekirdek.denklem_hazirla(v, g)
    if g.get("islem") in ("testadd", "testdrop"):
        return _degisken_testi(v, g, spec, dm, orneklem)
    if g.get("islem") == "forecast":
        return _forecast(v, g, spec, dm)
    raise VeriHatasi("İşlem tanınmadı. testadd, testdrop veya forecast seç.")
