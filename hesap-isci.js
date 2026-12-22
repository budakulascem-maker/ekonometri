/* Site modu (ISTEM-9): Python hesapları tarayıcıda, Pyodide ile. app.js buraya ileti atar, cekirdek.isle() yanıtlar. */
/* global loadPyodide */
'use strict';
const PYODIDE = 'https://cdn.jsdelivr.net/pyodide/v0.29.0/full/';
importScripts(PYODIDE + 'pyodide.js');

const durum = (metin) => postMessage({ durum: metin });

// Sürüm bilgisi, GitHub Pages önbelleğinde eski ve yeni kodun karışmasını önler.
const surum = self.location.search;
const excelPaketleri = ['openpyxl-3.1.5-py2.py3-none-any.whl', 'et_xmlfile-2.0.0-py3-none-any.whl'];
const eksikOrnekler = new Set();

async function indir(ad) {
  const r = await fetch(ad + surum, { cache: 'no-cache' });
  if (!r.ok) throw new Error(ad + ' yüklenemedi.');
  return r;
}

async function moduller() {
  const adlar = await (await indir('py/liste.json')).json();
  return Promise.all(adlar.map(async ad => [ad, await (await indir('py/' + ad)).text()]));
}

const hazir = (async () => {
  durum('Hesap motoru hazırlanıyor. İlk açılış birkaç dakika sürebilir.');
  const [py, kod, paketler] = await Promise.all([
    loadPyodide({ indexURL: PYODIDE }), moduller(),
    Promise.all(excelPaketleri.map(async ad => new Uint8Array(await (await indir('paket/' + ad)).arrayBuffer())))
  ]);
  durum('İstatistik paketleri yükleniyor. Bu sırada Kılavuz’u açabilirsin.');
  await py.loadPackage(['numpy', 'pandas', 'scipy', 'statsmodels']);
  durum('Hesaplar için son hazırlık yapılıyor, yarım dakikayı bulabilir…');
  for (const [ad, metin] of kod) py.FS.writeFile('/home/pyodide/' + ad, metin);
  for (const veri of paketler) py.unpackArchive(veri, 'zip', { extractDir: '/home/pyodide' });
  py.runPython('import sys\nsys.path.insert(0, "/home/pyodide")\nimport cekirdek, openpyxl');
  py.FS.mkdirTree('/home/pyodide/veri');
  const dosyalar = JSON.parse(py.runPython('import json\njson.dumps({k: o["dosya"] for k, o in cekirdek.ORNEKLER.items()})'));
  await Promise.all(Object.entries(dosyalar).map(async ([id, ad]) => {
    try {
      const veri = new Uint8Array(await (await indir('veri/' + ad)).arrayBuffer());
      py.FS.writeFile('/home/pyodide/veri/' + ad, veri);
    } catch (e) { eksikOrnekler.add(id); }
  }));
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
    if (yol.startsWith('/api/ornek/') && eksikOrnekler.has(yol.split('/').pop())) {
      postMessage({ id, kod: 503, veri: { hata: 'Bu örnek yüklenemedi. Diğer örnekleri kullanabilir veya sayfayı yenileyebilirsin.' } });
      return;
    }
    // Pyodide: JS undefined -> Python None (null ise JsNull olur)
    const s = cagir(yontem, yol, govde == null ? undefined : JSON.stringify(govde), ham ? new Uint8Array(ham) : undefined, dosyaAdi || undefined);
    const [kod, veri] = JSON.parse(s);
    if (yol === '/api/ornekler' && kod === 200) {
      for (const o of veri) o.eksik = eksikOrnekler.has(o.id);
    }
    postMessage({ id, kod, veri });
  } catch (err) {
    postMessage({ id, kod: 500, veri: { hata: 'Tarayıcıdaki hesap motoru hata verdi: ' + String(err && err.message ? err.message : err).split('\n').slice(-2).join(' ') } });
  }
};
