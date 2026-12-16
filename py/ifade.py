# -*- coding: utf-8 -*-
"""
EViews yazımıyla ifade ve denklem spesifikasyonu (ISTEM-8 §5).

    ifade_hesapla(df, "log(wage)")             -> pd.Series
    spec_ayristir(df, "log(wage) c educ exper^2") -> {"y", "x", "sabit", "ekler", "terimler"}
    orneklem_ayristir(df, etiketler, "1990 2005 if gdp>0") -> (maske, metin)

Ayrıştırma Python ast ile yapılır, beyaz liste dışındaki her düğüm reddedilir; eval kullanılmaz.
İfadeler bütün veri üzerinde hesaplanır (gecikmeler örneklemden etkilenmez); örneklem sonra uygulanır.
"""
from __future__ import annotations

import ast
import re
import warnings

import numpy as np
import pandas as pd

from hesap import VeriHatasi, sutun_rolu

EN_UZUN = 200
ISLEVLER = {"log", "exp", "sqrt", "abs", "d", "dlog"}
_AD = re.compile(r"^[A-Za-z_ÇĞİÖŞÜçğıöşü][A-Za-z0-9_ÇĞİÖŞÜçğıöşü]{0,23}$")


def _sutun_bul(df: pd.DataFrame, ad: str) -> str | None:
    if ad in df.columns:
        return ad
    kucuk = ad.lower()
    for c in df.columns:
        if str(c).lower() == kucuk:
            return c
    return None


def _on_isle(metin: str) -> str:
    m = (metin or "").strip()
    if not m:
        raise VeriHatasi("İfade boş.")
    if len(m) > EN_UZUN:
        raise VeriHatasi(f"İfade çok uzun (en çok {EN_UZUN} karakter).")
    if re.search(r"[\[\]{};:'\"`\\]|\.\s*[A-Za-z_]|__", m):
        raise VeriHatasi(f"Bu yazım desteklenmiyor: {m}.")
    m = re.sub(r"@trend\b", "_trend_()", m, flags=re.IGNORECASE)
    if "@" in m:
        raise VeriHatasi(f"Bu yazım desteklenmiyor: {metin.strip()}. Desteklenen: @trend.")
    # EViews mantıksal yazımı: = eşitlik, <> eşit değil, and/or -> Python karşılıkları
    m = m.replace("<>", "!=")
    m = re.sub(r"(?<![<>!=])=(?!=)", "==", m)
    return m.replace("^", "**")


class _Hesap:
    def __init__(self, df: pd.DataFrame):
        self.df, self.n, self.adlar = df, len(df), set()

    def sayisal(self, ad: str) -> np.ndarray:
        c = _sutun_bul(self.df, ad)
        if c is None:
            raise VeriHatasi(f"{ad.upper()} adında seri yok.")
        s = pd.to_numeric(self.df[c], errors="coerce")
        if s.notna().sum() != self.df[c].notna().sum():
            raise VeriHatasi(f"{c} sayı olmayan değerler içeriyor.")
        self.adlar.add(c)
        return s.to_numpy(float)

    def kaydir(self, v: np.ndarray, k: int) -> np.ndarray:
        """k > 0 geri (gecikme): x(-1) -> kaydir(x, 1)."""
        out = np.full(self.n, np.nan)
        if k == 0:
            return v.copy()
        if abs(k) >= self.n:
            return out
        if k > 0:
            out[k:] = v[:-k]
        else:
            out[:k] = v[-k:]
        return out

    def fark(self, v: np.ndarray, n: int) -> np.ndarray:
        for _ in range(n):
            v = v - self.kaydir(v, 1)
        return v

    def dugum(self, d) -> np.ndarray | float:
        if isinstance(d, ast.Expression):
            return self.dugum(d.body)
        if isinstance(d, ast.Constant) and isinstance(d.value, (int, float)) and not isinstance(d.value, bool):
            return float(d.value)
        if isinstance(d, ast.Name):
            return self.sayisal(d.id)
        if isinstance(d, ast.UnaryOp) and isinstance(d.op, (ast.USub, ast.UAdd)):
            v = self.dugum(d.operand)
            return -v if isinstance(d.op, ast.USub) else v
        if isinstance(d, ast.BinOp) and isinstance(d.op, (ast.Add, ast.Sub, ast.Mult, ast.Div, ast.Pow)):
            a, b = self.dugum(d.left), self.dugum(d.right)
            with np.errstate(all="ignore"):
                if isinstance(d.op, ast.Add):
                    return a + b
                if isinstance(d.op, ast.Sub):
                    return a - b
                if isinstance(d.op, ast.Mult):
                    return a * b
                if isinstance(d.op, ast.Div):
                    return a / b
                return np.power(a, b)
        if isinstance(d, ast.Call) and isinstance(d.func, ast.Name) and not d.keywords:
            ad = d.func.id
            if ad == "_trend_" and not d.args:
                return np.arange(self.n, dtype=float)
            kucuk = ad.lower()
            # x(-1): seri adı + tek tam sayı -> gecikme / öncül
            if kucuk not in ISLEVLER or _sutun_bul(self.df, ad) is not None:
                if len(d.args) == 1:
                    k = self._tam_sayi(d.args[0])
                    if k is not None:
                        return self.kaydir(self.sayisal(ad), -k)
                raise VeriHatasi(f"Bu yazım desteklenmiyor: {ad}(…).")
            arg = [self.dugum(a) for a in d.args]
            if kucuk in ("d",) and len(arg) in (1, 2):
                n = 1 if len(arg) == 1 else self._tam_sayi(d.args[1])
                if n is None or not 1 <= n <= 4:
                    raise VeriHatasi("d(x,n) içinde n 1 ile 4 arasında bir tam sayı olmalı.")
                return self.fark(self._dizi(arg[0]), n)
            if len(arg) != 1:
                raise VeriHatasi(f"{kucuk}() tek değer alır.")
            x = self._dizi(arg[0])
            with np.errstate(all="ignore"):
                if kucuk == "log":
                    return np.where(x > 0, np.log(np.where(x > 0, x, 1.0)), np.nan)
                if kucuk == "dlog":
                    return self.fark(np.where(x > 0, np.log(np.where(x > 0, x, 1.0)), np.nan), 1)
                if kucuk == "exp":
                    return np.exp(x)
                if kucuk == "sqrt":
                    return np.where(x >= 0, np.sqrt(np.where(x >= 0, x, 0.0)), np.nan)
                return np.abs(x)
        if isinstance(d, ast.Compare) and len(d.ops) == 1:   # EViews: doğruysa 1, yanlışsa 0, NA ise NA
            a, b = self._dizi(self.dugum(d.left)), self._dizi(self.dugum(d.comparators[0]))
            islem = {ast.Gt: np.greater, ast.Lt: np.less, ast.GtE: np.greater_equal, ast.LtE: np.less_equal,
                     ast.Eq: np.equal, ast.NotEq: np.not_equal}.get(type(d.ops[0]))
            if islem is None:
                raise VeriHatasi("İfade okunamadı.")
            with np.errstate(invalid="ignore"):
                return np.where(np.isnan(a) | np.isnan(b), np.nan, islem(a, b).astype(float))
        if isinstance(d, ast.BoolOp) and isinstance(d.op, (ast.And, ast.Or)):
            degerler = [self._dizi(self.dugum(v)) for v in d.values]
            na = np.any([np.isnan(v) for v in degerler], axis=0)
            mantik = [np.nan_to_num(v) != 0 for v in degerler]
            sonuc = np.logical_and.reduce(mantik) if isinstance(d.op, ast.And) else np.logical_or.reduce(mantik)
            return np.where(na, np.nan, sonuc.astype(float))
        raise VeriHatasi("İfade okunamadı.")

    def _tam_sayi(self, d) -> int | None:
        if isinstance(d, ast.Constant) and isinstance(d.value, int) and not isinstance(d.value, bool):
            return d.value
        if isinstance(d, ast.UnaryOp) and isinstance(d.op, ast.USub) and isinstance(d.operand, ast.Constant) \
                and isinstance(d.operand.value, int) and not isinstance(d.operand.value, bool):
            return -d.operand.value
        return None

    def _dizi(self, v) -> np.ndarray:
        return np.full(self.n, float(v)) if np.isscalar(v) else v


def _parantez_denetle(metin: str) -> None:
    derinlik = 0
    for ch in metin:
        derinlik += (ch == "(") - (ch == ")")
        if derinlik < 0:
            raise VeriHatasi(f"{metin}: fazladan ')' var.")
    if derinlik:
        raise VeriHatasi(f"{metin}: parantez kapanmamış.")


def ifade_hesapla(df: pd.DataFrame, metin: str, adlar_out: set | None = None) -> pd.Series:
    _parantez_denetle((metin or "").strip())
    kaynak = _on_isle(metin)
    try:
        agac = ast.parse(kaynak, mode="eval")
    except SyntaxError:
        raise VeriHatasi(f"İfade okunamadı: {metin.strip()}.")
    h = _Hesap(df)
    v = h.dugum(agac)
    if np.isscalar(v):
        v = np.full(len(df), float(v))
    v = np.where(np.isfinite(v), v, np.nan)
    if adlar_out is not None:
        adlar_out |= h.adlar
    return pd.Series(v, index=df.index, dtype=float)


def terimlere_bol(metin: str) -> list[str]:
    """Boşlukla ayır; parantez içindeki boşluklar terimi bölmez."""
    terimler, ic, derinlik = [], "", 0
    for ch in (metin or "").strip():
        if ch.isspace() and derinlik == 0:
            if ic:
                terimler.append(ic)
                ic = ""
            continue
        derinlik += (ch == "(") - (ch == ")")
        ic += ch
    if ic:
        terimler.append(ic)
    return terimler


def spec_ayristir(df: pd.DataFrame, metin: str, *, arma=False) -> dict:
    metin = (metin or "").strip()
    if not metin:
        raise VeriHatasi("Denklem boş. Örnek: wage c educ exper")
    if len(metin) > 600:
        raise VeriHatasi("Denklem çok uzun.")
    if "=" in metin:
        raise VeriHatasi("Açık katsayılı yazım (y = c(1) + …) desteklenmiyor. Liste biçiminde yaz: y c x1 x2")
    _parantez_denetle(metin)
    terimler = terimlere_bol(metin)
    if len(terimler) < 2 and not arma:
        raise VeriHatasi("Bağımlı değişkenden sonra en az bir terim yaz. Örnek: wage c educ")
    if terimler[0].lower() == "c":
        raise VeriHatasi("İlk terim bağımlı değişken olmalı; c sabit terimdir.")
    sabit, sabit_sira, y, x, ekler, gorulen = False, 0, None, [], {}, {}
    for i, t in enumerate(terimler):
        if t.lower() == "c":
            if sabit:
                raise VeriHatasi("c iki kez yazılmış.")
            sabit = True
            sabit_sira = len(x)  # EViews: c spesifikasyondaki yerinde durur (C(i) numaraları buna göre)
            continue
        anahtar = t.replace(" ", "").lower()
        if anahtar in gorulen:
            raise VeriHatasi(f"{t} iki kez yazılmış.")
        gorulen[anahtar] = True
        if re.fullmatch(r"ar\(\d+\)|ma\(\d+\)|sar\(\d+\)|sma\(\d+\)", anahtar):
            raise VeriHatasi(f"Bu yazım desteklenmiyor: {t}.")
        ad = _terim_coz(df, t, ekler)
        if i == 0:
            y = ad
        else:
            x.append(ad)
    if not x and not arma:
        raise VeriHatasi("En az bir açıklayıcı değişken yaz." if sabit else "Sabit (c) ya da en az bir açıklayıcı yaz.")
    return {"y": y, "x": x, "sabit": sabit, "sabit_sira": sabit_sira, "ekler": ekler, "terimler": terimler}


def _terim_coz(df: pd.DataFrame, t: str, ekler: dict) -> str:
    """Bir terimi seri adına çevirir: var olan sütun ya da ifade (ifade ise ekler'e hesaplanmış seri girer)."""
    c = _sutun_bul(df, t)
    adlar = set()
    if c is not None:
        ad = c
        adlar.add(c)
    else:
        if _AD.fullmatch(t):
            raise VeriHatasi(f"{t.upper()} adında seri yok.")
        seri = ifade_hesapla(df, t, adlar)
        ad = t.replace(" ", "").upper()
        ekler[ad] = seri
    for a in adlar:
        if sutun_rolu(a, df[a], "sayı") == "kimlik":
            raise VeriHatasi(f"{a} gözlem numarası, modele girmez.")
    return ad


def arac_ayristir(df: pd.DataFrame, metin: str) -> dict:
    """TSLS araç listesi (EViews 'Instrument list'): boşlukla ayrılmış seri ya da ifade; c sabit demektir."""
    metin = (metin or "").strip()
    if not metin:
        raise VeriHatasi("Araç değişken listesi boş. Örnek: exper exper^2 motheduc fatheduc")
    if len(metin) > 600:
        raise VeriHatasi("Araç listesi çok uzun.")
    _parantez_denetle(metin)
    sabit, adlar, ekler, gorulen = False, [], {}, set()
    for t in terimlere_bol(metin):
        if t.lower() == "c":
            sabit = True
            continue
        anahtar = t.replace(" ", "").lower()
        if anahtar in gorulen:
            raise VeriHatasi(f"Araç listesinde {t} iki kez yazılmış.")
        gorulen.add(anahtar)
        adlar.append(_terim_coz(df, t, ekler))
    return {"adlar": adlar, "sabit": sabit, "ekler": ekler, "metin": " ".join(terimlere_bol(metin))}


def ek_sutunlu(df: pd.DataFrame, spec: dict) -> pd.DataFrame:
    if not spec["ekler"]:
        return df
    d = df.copy()
    for ad, s in spec["ekler"].items():
        d[ad] = s
    return d


# ---------------------------------------------------------------- örneklem (smpl)

_KARS = re.compile(r"(>=|<=|<>|!=|=|>|<)")


def _kosul_maske(df: pd.DataFrame, kosul: str) -> np.ndarray:
    parcalar = [p for p in re.split(r"\s+(?:and|ve)\s+", kosul.strip(), flags=re.IGNORECASE) if p.strip()]
    if not parcalar:
        raise VeriHatasi("if sonrası koşul boş. Örnek: smpl if wage>0")
    m = np.ones(len(df), dtype=bool)
    for p in parcalar:
        b = _KARS.split(p, maxsplit=1)
        if len(b) != 3 or not b[0].strip() or not b[2].strip():
            raise VeriHatasi(f"Koşul okunamadı: {p.strip()}. Örnek: wage>0")
        sol, op, sag = ifade_hesapla(df, b[0]).to_numpy(), b[1], ifade_hesapla(df, b[2]).to_numpy()
        with np.errstate(invalid="ignore"):
            k = {">": sol > sag, "<": sol < sag, ">=": sol >= sag, "<=": sol <= sag, "=": sol == sag,
                 "<>": sol != sag, "!=": sol != sag}[op]
        m &= k & ~np.isnan(sol) & ~np.isnan(sag)
    return m


def orneklem_ayristir(df: pd.DataFrame, etiketler: list[str], metin: str):
    """EViews smpl: '@all', '1990 2005', 'if wage>0', '@all if …', '@first 2000'.
    (maske, düzgün metin) döner; maske None ise bütün gözlemler."""
    ham = (metin or "").strip()
    if len(ham) > 300:
        raise VeriHatasi("Örneklem metni çok uzun.")
    m = re.split(r"\bif\b", ham, maxsplit=1, flags=re.IGNORECASE)
    aralik_m, kosul = m[0].strip(), (m[1].strip() if len(m) > 1 else None)
    n = len(df)
    maske = np.ones(n, dtype=bool)
    parca = aralik_m.split()
    if not parca or [p.lower() for p in parca] == ["@all"]:
        bas, son = 0, n - 1
    elif len(parca) == 2:
        def bul(p, ilk):
            pl = p.lower()
            if pl == "@first":
                return 0
            if pl == "@last":
                return n - 1
            for i, e in enumerate(etiketler):
                if str(e).lower() == pl:
                    return i
            raise VeriHatasi(f"{p} gözlemi yok. Aralık {etiketler[0]} ile {etiketler[-1]} arasında.")
        bas, son = bul(parca[0], True), bul(parca[1], False)
        if bas > son:
            raise VeriHatasi("Örneklemin başı sonundan sonra geliyor.")
    else:
        raise VeriHatasi("Örneklem okunamadı. Örnekler: @all · 1990 2005 · @all if wage>0")
    maske[:bas] = False
    maske[son + 1:] = False
    if kosul is not None:
        maske &= _kosul_maske(df, kosul)
    if maske.sum() == 0:
        raise VeriHatasi("Bu örneklemde hiç gözlem kalmıyor.")
    duz = f"{etiketler[bas]} {etiketler[son]}" + (" if " + " ".join(kosul.split()) if kosul else "")
    return (None if maske.all() else maske), duz
