/* Site modu (ISTEM-9): Python hesapları tarayıcıda, Pyodide ile. app.js buraya ileti atar, cekirdek.isle() yanıtlar.
   Yükleme iki aşamalıdır: önce dosyayı açıp tabloyu göstermeye yeten kısım, arkasından istatistik paketleri. */
/* global loadPyodide */
'use strict';
/* Motorun dosyaları iki adreste de aynıdır. Biri yavaş kalırsa aynı dosya ötekinden de istenir, önce biten kullanılır.
   İçerik, resmî Pyodide 0.29.0 dosyalarının özetiyle (sha256) karşılaştırılır. Sürüm değişirse listeler de yenilenir.
   pyc/: aynı paketlerin önceden derlenmiş hâli, Python iki kattan hızlı açılır. ORTAK dosyalar iki klasörde de aynıdır,
   çok istenen full/ klasöründen alınır (sunucunun önbelleğinde hazır durur). */
const ADRESLER = ['https://gcore.jsdelivr.net/pyodide/v0.29.0/', 'https://cdn.jsdelivr.net/pyodide/v0.29.0/'];
const PYODIDE = ADRESLER[0] + 'pyc/', ORTAK = /^(pyodide\.(js|asm\.js|asm\.wasm)|libopenblas-.*)$/;
const TEMEL_DOSYALAR = {
  'pyodide.js': 'SxibIAzWJwW97Vw5gujqnt+0dXquAzCPE/dDEAmZJVQ=',
  'pyodide.asm.js': '8ecAd71wF1eyeY/Ff1QP45zyPTbuXNfBqbOm81z1AKc=',
  'pyodide.asm.wasm': 'YVFyxrL17+U+QdAgGpjrN8HzqnZ10Rywa2B5s6ayvvU=',
  'python_stdlib.zip': 'bSL1AAfLmUM1MS9QwftODDSlcFVTU0S1u7KdFevPVhY=',
  'pyodide-lock.json': '//M0omE+ZAZM/DuxuEopmadZp8N/UTrTIg4z6NDIHVk=',
  'numpy-2.2.5-cp313-cp313-pyodide_2025_0_wasm32.whl': 'dpMO/4DkeTE1r/6hOMBFEJ3I2O+0dxrnVd7bEm2NDek=',
  'pandas-2.3.2-cp313-cp313-pyodide_2025_0_wasm32.whl': 'wWv3fuZbtpO5Skp/yskt6aVeS7PNfi6qKsNx7GgbYWU=',
  'python_dateutil-2.9.0.post0-cp313-none-any.whl': 'k1PrwUrf7HbRPIG7PcX15l/IJY4txGyspU+5EzEGHe0=',
  'pytz-2025.2-cp313-none-any.whl': 'N6tBs+9IQ0iRJ++coyRcJzZTIHdBf9izZOGuTbdsO6I=',
  'six-1.17.0-cp313-none-any.whl': 'Ij/GeTuoszrJzdZ9yn7y/wUkzcZnuMi0CKYMbIHCmBA=',
};
const PAKET_DOSYALARI = {
  'scipy-1.14.1-cp313-cp313-pyodide_2025_0_wasm32.whl': 'VUS99vaLOFz1Zl9Ab2Bl6PRDSo8SYx5Uqzg7rYCDt1A=',
  'statsmodels-0.14.4-cp313-cp313-pyodide_2025_0_wasm32.whl': '44zxFv91Aqco8G+3gfgYrcZitwh6OtkhqnvmxfzDh44=',
  'libopenblas-0.3.26.zip': 'HgTHPiXqzLq3RQZFpSvy1soTzkjy8VzLIjfksDeU1V8=',
  'patsy-1.0.1-cp313-none-any.whl': 'xKIN1En9+NTtb8T5JzxNXMAi49T1whvMF+bsE2njqe0=',
  'packaging-24.2-cp313-none-any.whl': 'MBKZpxUPcu8CfP1onH6hxzAUGHBZGdqzrI0QaHP4X9M=',
};
const agdan = self.fetch.bind(self), inenler = new Map();
function motorDosyasi(ad) {   // aynı dosya bir kez iner, başarısız olan yeniden denenebilir
  if (!inenler.has(ad)) {
    const s = yarisla(ad);
    s.catch(() => inenler.delete(ad));
    inenler.set(ad, s);
  }
  return inenler.get(ad);
}
let yedekSirasi = Promise.resolve(), otekiKazandi = 0;
const sure = (ms) => new Promise((coz) => setTimeout(coz, ms));
function yarisla(ad) {
  const ozet = TEMEL_DOSYALAR[ad] || PAKET_DOSYALARI[ad], kesici = new AbortController();
  const [ilk, oteki] = otekiKazandi > 1 ? [...ADRESLER].reverse() : ADRESLER;   // hızlı çıkan adres öne geçer
  return new Promise((coz, geri) => {
    let bitti = false, istenen = 0, dusen = 0;
    const al = async (adres) => {
      istenen++;
      try {
        const r = await agdan(adres + (ORTAK.test(ad) ? 'full/' : 'pyc/') + ad, { signal: kesici.signal, ...(ozet ? { integrity: 'sha256-' + ozet } : {}) });
        if (!r.ok) throw new Error(ad + ' yüklenemedi.');
        const veri = await r.arrayBuffer();
        if (bitti) return;
        bitti = true;
        if (adres !== ADRESLER[0]) otekiKazandi++;
        coz({ veri, tur: r.headers.get('content-type') || '' });
        kesici.abort();
      } catch (e) {
        if (bitti) return;
        if (++dusen === 2) geri(e); else if (istenen === 1) al(oteki);
      }
    };
    al(ilk);
    // Geciken dosyalar öteki adresten teker teker istenir: internet yavaşsa bağlantı ikiye bölünmez.
    setTimeout(() => {
      yedekSirasi = yedekSirasi.then(() => (bitti || istenen > 1 ? null : Promise.race([al(oteki), sure(8000)])));
    }, 3500);
  });
}
// Pyodide kendi dosyalarını fetch ile ister, o istekler buradan geçer.
self.fetch = (istek, ayar) => {
  const url = typeof istek === 'string' ? istek : istek.url || String(istek);
  if (!url.startsWith(PYODIDE)) return agdan(istek, ayar);
  return motorDosyasi(url.slice(PYODIDE.length)).then(({ veri, tur }) => new Response(veri.slice(0), { headers: { 'Content-Type': url.endsWith('.wasm') ? 'application/wasm' : tur } }));
};
async function betik(ad) {
  const { veri } = await motorDosyasi(ad), url = URL.createObjectURL(new Blob([veri], { type: 'text/javascript' }));
  importScripts(url);
  URL.revokeObjectURL(url);
}

// oran: açılış çubuğunun gideceği yer (0–1). Yalnız ilk aşamada gönderilir.
const durum = (metin, oran) => postMessage({ durum: metin, oran });

// Sürüm bilgisi, GitHub Pages önbelleğinde eski ve yeni kodun karışmasını önler.
const surum = self.location.search;
const excelPaketleri = ['openpyxl-3.1.5-py2.py3-none-any.whl', 'et_xmlfile-2.0.0-py3-none-any.whl'];
// İstatistik paketi istemeyen işler (test_site.py bunu denetler)
const HAFIF = /^\/api\/(veri|ornek|ornekler|seriler|sayfa|ayirici|excel)(\/|$)/;

async function indir(ad) {
  const r = await fetch(ad + surum, { cache: 'no-cache' });
  if (!r.ok) throw new Error(ad + ' yüklenemedi.');
  return r;
}

async function moduller() {
  const adlar = await (await indir('py/liste.json')).json();
  return Promise.all(adlar.map(async ad => [ad, await (await indir('py/' + ad)).text()]));
}
const kendiDosyalarimiz = () => Promise.all([moduller(),
  Promise.all(excelPaketleri.map(async ad => new Uint8Array(await (await indir('paket/' + ad)).arrayBuffer())))]);

// İşçi açılır açılmaz yalnız dosyalar iner: önce tabloya yetenler, sonra istatistik paketleri. Sayfadaki film bundan etkilenmez.
const indirme = Promise.allSettled(Object.keys(TEMEL_DOSYALAR).map(motorDosyasi));
indirme.then(() => { for (const ad in PAKET_DOSYALARI) motorDosyasi(ad).catch(() => {}); });
let bizimkiler = kendiDosyalarimiz();
bizimkiler.catch(() => { bizimkiler = null; });

// Python ilk istekte ya da kullanıcı dosya ararken kurulur ({ kur: true }).
let kurulum = null;
const kur = () => {
  if (!kurulum) {
    kurulum = motoruKur();
    // Önce tablo gelsin: paketler ilk tablo yanıtından sonra, tablo istenmediyse kısa süre sonra yüklenir.
    kurulum.then(() => { bekleme = setTimeout(arkada, 1500); }, () => postMessage({ baslatilamadi: true }));
  }
  return kurulum;
};
async function motoruKur() {
  durum('Hesap motoru yükleniyor…', .5);
  await betik('pyodide.js');
  await betik('pyodide.asm.js');
  const [py, [kod, paketler]] = await Promise.all([loadPyodide({ indexURL: PYODIDE, packages: ['numpy', 'pandas'] }), bizimkiler || kendiDosyalarimiz()]);
  durum('Hesap motoru yükleniyor…', .95);
  for (const [ad, metin] of kod) py.FS.writeFile('/home/pyodide/' + ad, metin);
  for (const veri of paketler) py.unpackArchive(veri, 'zip', { extractDir: '/home/pyodide' });
  py.runPython('import sys\nsys.path.insert(0, "/home/pyodide")\nimport cekirdek');
  py.FS.mkdirTree('/home/pyodide/veri');
  py.runPython(`
import json as _json
def _cagir(yontem, yol, g_json, ham, ad):
    g = _json.loads(g_json) if g_json else None
    b = bytes(ham.to_py()) if ham is not None else None
    kod, veri = cekirdek.isle(yontem, yol, g, b, ad)
    return _json.dumps([kod, veri], ensure_ascii=False)
`);
  const dosyalar = JSON.parse(py.runPython('_json.dumps({k: o["dosya"] for k, o in cekirdek.ORNEKLER.items()})'));
  postMessage({ acik: true });
  return { py, dosyalar, cagir: py.globals.get('_cagir') };
}

let paketler = null, bekleme = 0;
function tam() {   // ikinci aşama. Bağlantı koparsa açık dosya kalır, sonraki test yeniden dener.
  clearTimeout(bekleme);
  paketler ??= (async () => {
    const { py } = await kur();
    durum('İstatistik paketleri yükleniyor…');
    await py.loadPackage(['scipy', 'statsmodels']);
    py.runPython('import scipy.stats, scipy.optimize, statsmodels.tsa.stattools');
    inenler.clear();   // dosyalar kuruldu, bellekteki kopyaları bırak
  })().catch((e) => { paketler = null; throw e; }).finally(() => durum(null));
  return paketler;
}
const arkada = () => { tam().catch(() => {}); };

const ornekler = new Map();
async function ornekYaz({ py, dosyalar }, id) {   // örnek verisi ilk istendiğinde iner
  if (!dosyalar[id] || ornekler.has(id)) return;
  const veri = new Uint8Array(await (await indir('veri/' + dosyalar[id])).arrayBuffer());
  py.FS.writeFile('/home/pyodide/veri/' + dosyalar[id], veri);
  ornekler.set(id, true);
}

onmessage = async (e) => {
  if (e.data.kur) { kur().catch(() => {}); return; }
  const { id, yontem, yol, govde, ham, dosyaAdi } = e.data;
  const hata = (kod, metin) => postMessage({ id, kod, veri: { hata: metin } });
  try {
    const motor = await kur();
    if (!HAFIF.test(yol)) {
      try { await tam(); } catch (_) { return hata(503, 'İstatistik paketleri yüklenemedi. İnternet bağlantını kontrol edip testi yeniden seç.'); }
    }
    if (yol.startsWith('/api/ornek/')) {
      try { await ornekYaz(motor, yol.split('/').pop()); } catch (_) { return hata(503, 'Bu örnek yüklenemedi. Diğer örnekleri kullanabilir veya sayfayı yenileyebilirsin.'); }
    }
    // Pyodide: JS undefined -> Python None (null ise JsNull olur)
    const s = motor.cagir(yontem, yol, govde == null ? undefined : JSON.stringify(govde), ham ? new Uint8Array(ham) : undefined, dosyaAdi || undefined);
    const [kod, veri] = JSON.parse(s);
    postMessage({ id, kod, veri });
    if (yol === '/api/seriler' && !paketler) { clearTimeout(bekleme); bekleme = setTimeout(arkada, 60); }
  } catch (err) {
    hata(500, 'Tarayıcıdaki hesap motoru hata verdi: ' + String(err && err.message ? err.message : err).split('\n').slice(-2).join(' '));
  }
};
