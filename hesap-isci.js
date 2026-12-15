/* Site modu (ISTEM-9): Python hesapları tarayıcıda, Pyodide ile. app.js buraya ileti atar, cekirdek.isle() yanıtlar. */
/* global loadPyodide */
'use strict';
const PYODIDE = 'https://cdn.jsdelivr.net/pyodide/v0.29.0/full/';
importScripts(PYODIDE + 'pyodide.js');

const durum = (metin) => postMessage({ durum: metin });

const hazir = (async () => {
  durum('Python indiriliyor… (ilk açılışta 10–20 sn, sonra önbellekten)');
  const py = await loadPyodide({ indexURL: PYODIDE });
  durum('Hesap kütüphaneleri yükleniyor (numpy, pandas, scipy, statsmodels)…');
  await py.loadPackage(['numpy', 'pandas', 'scipy', 'statsmodels', 'micropip']);
  await py.pyimport('micropip').install(['openpyxl==3.1.5', 'et_xmlfile==2.0.0']);
  durum('Ekonometri modülleri yükleniyor…');
  const lr = await fetch('py/liste.json', { cache: 'no-cache' });   // site_kur.py importlardan üretir
  if (!lr.ok) throw new Error('py/liste.json yüklenemedi');
  for (const ad of await lr.json()) {
    const r = await fetch('py/' + ad, { cache: 'no-cache' });
    if (!r.ok) throw new Error(ad + ' yüklenemedi');
    py.FS.writeFile('/home/pyodide/' + ad, await r.text());
  }
  py.runPython('import sys\nsys.path.insert(0, "/home/pyodide")\nimport cekirdek');
  py.FS.mkdirTree('/home/pyodide/veri');
  const dosyalar = py.runPython('[o["dosya"] for o in cekirdek.ORNEKLER.values()]').toJs();
  for (const ad of dosyalar) {
    const r = await fetch('veri/' + ad);
    if (r.ok) py.FS.writeFile('/home/pyodide/veri/' + ad, new Uint8Array(await r.arrayBuffer()));
  }
  py.runPython(`
import json as _json
def _cagir(yontem, yol, g_json, ham, ad):
    g = _json.loads(g_json) if g_json else None
    b = bytes(ham.to_py()) if ham is not None else None
    kod, veri = cekirdek.isle(yontem, yol, g, b, ad)
    return _json.dumps([kod, veri], ensure_ascii=False)
`);
  durum(null);
  return py.globals.get('_cagir');
})();
hazir.catch((e) => durum('Python yüklenemedi: ' + (e && e.message ? e.message : e) + '. İnternet bağlantını kontrol edip sayfayı yenile.'));

onmessage = async (e) => {
  const { id, yontem, yol, govde, ham, dosyaAdi } = e.data;
  try {
    const cagir = await hazir;
    // Pyodide: JS undefined -> Python None (null ise JsNull olur)
    const s = cagir(yontem, yol, govde == null ? undefined : JSON.stringify(govde), ham ? new Uint8Array(ham) : undefined, dosyaAdi || undefined);
    const [kod, veri] = JSON.parse(s);
    postMessage({ id, kod, veri });
  } catch (err) {
    postMessage({ id, kod: 500, veri: { hata: 'Tarayıcıdaki hesap motoru hata verdi: ' + String(err && err.message ? err.message : err).split('\n').slice(-2).join(' ') } });
  }
};
