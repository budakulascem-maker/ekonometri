"""web/app.js içindeki fEv ile aynı gösterim kuralları."""
import math


def f_ev(x, ondalik=None):
    if x is None or not math.isfinite(x):
        return "NA"
    x = float(x) if x else 0.0
    a = abs(x)
    if ondalik is None:
        if a and (a < 1e-4 or a >= 1e7):
            return f"{x:.2E}"
        ondalik = 6 if a < 10 else max(0, 6 - math.floor(math.log10(a)))
    return f"{x:.{ondalik}f}"


def p_ev(x):
    return f_ev(x, 4)
