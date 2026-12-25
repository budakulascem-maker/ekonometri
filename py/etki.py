"""Sabit terimli VAR için Cholesky etki-tepki ve tahmin hatası varyans ayrıştırması.

EViews 12 Users Guide II, s. 853–858 ve 862–863. Eksenler sırasıyla dönem,
tepki veren seri ve şok kaynağıdır. İlk dönem eşzamanlı tepkiyi içerir.
"""
from __future__ import annotations

import numpy as np

import grup
from bicim import f_ev
from hesap import VeriHatasi


def _tepkiler(katsayi, etki, ufuk):
    """R(0) = P, R(h) = A(1)R(h-1) + ... + A(p)R(h-p)."""
    r = np.zeros((ufuk, *etki.shape))
    r[0] = etki
    for h in range(1, ufuk):
        for j in range(min(h, len(katsayi))):
            r[h] += katsayi[j] @ r[h-1-j]
    return r


def _standart_hata(ust, n, p, r):
    """Ortogonal etki-tepkinin asimptotik hatası. Lütkepohl, denklem 3.7.8.

    Tam Jacobian matrislerini kurmak yerine her tepkinin varyansını hesapla.
    dP = P L, L alt üçgensel. Beyazlatılmış Wishart kovaryansından L'nin
    köşegen varyansı 1/(2n), köşegen altı varyansı 1/n olur.
    """
    k = len(ust)
    ufuk, m, _ = r.shape
    kare = r**2
    varyans = (np.cumsum(kare[:, :, ::-1], axis=2)[:, :, ::-1] - 0.5*kare) / n
    if ufuk == 1:
        return np.sqrt(varyans)

    # Katsayı türevi için gecikmiş tepkileri X ile aynı sırada diz.
    # Sabitin türevi sıfır. QR ile (X'X)^(-1) ağırlığını uygula.
    z = np.zeros((k, ufuk, m))
    for j in range(min(p, ufuk)):
        z[j:-1:p, j:] = r[:ufuk-j].transpose(1, 0, 2)
    w = np.linalg.solve(ust.T, z.reshape(k, -1)).reshape(z.shape)
    # Kovaryansın iki çarpanı için dönemler arası iç çarpımlar.
    sol = np.ascontiguousarray(r.transpose(1, 0, 2))
    sag = np.ascontiguousarray(w.transpose(2, 1, 0))
    sol = sol @ sol.transpose(0, 2, 1)
    sag = sag @ sag.transpose(0, 2, 1)
    for h in range(1, ufuk):
        u = sol[:, :h, :h].reshape(m, -1)
        v = sag[:, h-1::-1, h-1::-1].reshape(m, -1)
        varyans[h] += u @ v.T
    return np.sqrt(varyans)


def kokler(katsayi):
    """Eşlik matrisinin özdeğerleri: AR polinomunun ters kökleri."""
    p, m, _ = katsayi.shape
    eslik = np.eye(p*m, k=-m)
    eslik[:m] = np.hstack(katsayi)
    return np.linalg.eigvals(eslik)


def _kok_modulu(katsayi):
    return float(np.max(np.abs(kokler(katsayi))))


def calistir(a, adlar, p, tarih, aralik, g):
    """Grup seçimi ve Cholesky sırası aynıdır. Örneklem grup.calistir'da hazırlanır."""
    tur = g.get("islem")
    if tur not in ("irf", "fevd"):
        raise VeriHatasi("Etki-tepki veya varyans ayrıştırmasını seç.")
    ufuk = g.get("ufuk", 10)
    if type(ufuk) is not int or not 1 <= ufuk <= 100:
        raise VeriHatasi("Dönem sayısı 1 ile 100 arasında bir tam sayı olmalı.")
    hata_iste = tur == "irf" and g.get("sh", True)
    if not isinstance(hata_iste, bool):
        raise VeriHatasi("Standart hata seçimi geçersiz.")
    m = len(adlar)
    n, k = len(a)-p, m*p + 1
    grup._yeter(n, k + m - 1)
    x = grup._gecikmeler(a, p)
    # Aynı QR ayrıştırmasını hem tahminde hem hata hesabında kullan.
    q, ucgen = grup._qr(x)
    y = a[p:]
    b = np.linalg.solve(ucgen, q.T @ y)
    u = y - x @ b
    del q, x
    if np.any(np.sum(u**2, axis=0) <= np.finfo(float).eps * np.sum(y**2, axis=0)):
        raise VeriHatasi("Tam uyum veya sabit seri nedeniyle şoklar hesaplanamıyor.")
    grup._qr(u)
    try:
        etki = np.linalg.cholesky((u.T @ u) / (n-k))
    except np.linalg.LinAlgError:
        raise VeriHatasi("Cholesky ayrıştırması yapılamıyor. Farklı seriler veya gecikme seç.") from None

    # grup._gecikmeler önce her değişkenin p gecikmesini, en son sabiti koyar.
    katsayi = b[:-1].reshape(m, p, m).transpose(1, 2, 0)
    modul = _kok_modulu(katsayi)
    kararli = modul < 1
    r = _tepkiler(katsayi, etki, ufuk)
    sonuc = dict(adlar=adlar, gozlem=n, gecikme=p, ufuk=ufuk, kararli=kararli, en_buyuk_kok=modul)
    ust = [tarih, "Sample (adjusted): " + aralik(p), f"Included observations: {n} after adjustments",
           f"Lags: 1 to {p}", "Cholesky Ordering: " + " ".join(adlar)]
    if not kararli:
        ust.append("Warning: VAR does not satisfy the stability condition.")
    bloklar = [{"ust": ust}]
    if tur == "irf":
        baslik = "Impulse Response to Cholesky One S.D. (d.f. adjusted) Innovations"
        sh = None
        if hata_iste and kararli:
            sh = _standart_hata(ucgen, n, p, r)
            ust.append("Analytic asymptotic standard errors in ( )")
        elif hata_iste:
            ust.append("Response standard errors are not valid for an unstable VAR.")
        for i, ad in enumerate(adlar):
            satir = []
            for h in range(ufuk):
                satir.append([h+1, *map(f_ev, r[h, i])])
                if sh is not None:
                    satir.append(["", *[f"({f_ev(s, 5)})" for s in sh[h, i]]])
            bloklar.extend([{"ust": [f"Response of {ad}:"]}, grup._tablo(["Period", *adlar], satir)])
        sonuc.update(irf=r.tolist(), sh=None if sh is None else sh.tolist())
    else:
        baslik = "Variance Decomposition"
        # Paydada her şokun ilk dönemden ilgili ufka kadar kare katkıları yer alır.
        katki = np.cumsum(r**2, axis=0)
        varyans = katki.sum(axis=2)
        se = np.sqrt(varyans)
        yuzde = katki / varyans[:, :, None] * 100
        for i, ad in enumerate(adlar):
            satir = [[h+1, f_ev(se[h, i]), *map(f_ev, yuzde[h, i])] for h in range(ufuk)]
            bloklar.extend([{"ust": [f"Variance Decomposition of {ad}:"]},
                            grup._tablo(["Period", "S.E.", *adlar], satir)])
        sonuc.update(fevd=yuzde.tolist(), se=se.tolist())
    return dict(sonuc, baslik=baslik, bloklar=bloklar)
