/* Ekonometri: EViews'in web hâli (ISTEM-8). Workfile + komut satırı + pencereler. Sayılar sunucudan gelir. */
(function () {
  'use strict';

  const durum = {
    veri: null, ornekler: null, secim: [], pencereler: [], aktif: null, sayac: 0,
    diyalog: null, komut: { gecmis: [], konum: -1, ileti: null, hata: false }, veriHata: null,
  };
  const $ = (id) => document.getElementById(id);

  // ---------------------------------------------------------------- biçim
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const bicimler = {};
  function f(x, n) {
    if (n === undefined) n = 4;
    if (x === null || x === undefined || Number.isNaN(x)) return '—';
    bicimler[n] = bicimler[n] || new Intl.NumberFormat('tr-TR', { minimumFractionDigits: n, maximumFractionDigits: n });
    const s = bicimler[n].format(x);
    return (/^-0(,0*)?$/.test(s) ? s.slice(1) : s).replace('-', '−');
  }
  // EViews sayı biçimi (Users Guide II s. 32): |x|<10 -> 6 ondalık, >=10 -> 7 anlamlı basamak, çok küçük -> 2.21E-08
  function fEv(x, ondalik) {
    if (x === null || x === undefined || Number.isNaN(x)) return 'NA';
    if (ondalik !== undefined) return x.toFixed(ondalik);
    const a = Math.abs(x);
    if (a !== 0 && (a < 1e-4 || a >= 1e7)) {   // EViews: 1.15E+11 biçimi
      const [m, us] = x.toExponential(2).split('e'); const u = Number(us);
      return `${m}E${u < 0 ? '-' : '+'}${String(Math.abs(u)).padStart(2, '0')}`;
    }
    if (a < 10) return x.toFixed(6);
    return x.toFixed(Math.max(0, 7 - (Math.floor(Math.log10(a)) + 1)));
  }
  const fHucre = (x) => (x === null || x === undefined || Number.isNaN(x)) ? 'NA' : String(Number(x.toPrecision(7)));
  const evAd = (a) => String(a).toUpperCase();
  const durumSinif = { 'geçti': 'gecti', 'sınırda': 'sinirda', 'kaldı': 'kaldi' };

  // ---------------------------------------------------------------- sunucu
  // ---- site modu (ISTEM-9): <html data-hesap="tarayici"> ise hesaplar tarayıcıda, Pyodide işçisinde çalışır
  const TARAYICI = document.documentElement.dataset.hesap === 'tarayici';
  const bekleyen = new Map();
  function motorDurumu(metin) {
    const el = $('isci-durum'), alt = document.querySelector('.giris .alt');
    el.textContent = metin || '';
    el.hidden = !metin || !!alt;
    if (!alt) return;
    alt.textContent = metin || 'Bir veri seti seç veya hazır bir analizle derse başla.';
    alt.classList.toggle('motor-bekle', !!metin && !metin.includes('yüklenemedi'));
  }
  let isci = null, isciNo = 0, isciHatasi = '';
  if (TARAYICI) {
    const surum = new URL(document.currentScript.src || location.href).search;
    isci = new Worker('hesap-isci.js' + surum);
    isci.onerror = () => {
      isciHatasi = 'Tarayıcı hesap motorunu yükleyemedi. İnternet bağlantını kontrol edip sayfayı yenile.';
      motorDurumu(isciHatasi);
      for (const coz of bekleyen.values()) coz({ kod: 500, veri: { hata: isciHatasi } });
      bekleyen.clear();
    };
    isci.onmessage = (e) => {
      const m = e.data;
      if ('durum' in m) { motorDurumu(m.durum); return; }
      const coz = bekleyen.get(m.id);
      if (coz) { bekleyen.delete(m.id); coz(m); }
    };
  }
  async function isciIstek(yol, secenek) {
    if (isciHatasi) throw new Error(isciHatasi);
    const yontem = secenek && secenek.method === 'POST' ? 'POST' : 'GET';
    const ileti = { id: ++isciNo, yontem, yol, govde: null, ham: null, dosyaAdi: null };
    if (yontem === 'POST') {
      if (secenek.body instanceof Blob) {
        ileti.ham = await secenek.body.arrayBuffer();
        ileti.dosyaAdi = decodeURIComponent((secenek.headers || {})['X-Dosya-Adi'] || 'yuklenen.xlsx');
      } else ileti.govde = JSON.parse(secenek.body);
    }
    const m = await new Promise((coz) => { bekleyen.set(ileti.id, coz); isci.postMessage(ileti, ileti.ham ? [ileti.ham] : []); });
    if (m.kod >= 400) throw new Error((m.veri && m.veri.hata) || 'Beklenmeyen bir hata oldu.');
    return m.veri;
  }
  async function istek(yol, secenek) {
    if (TARAYICI) return isciIstek(yol, secenek);
    let r;
    try { r = await fetch(yol, secenek); } catch (e) { throw new Error('Sunucuya ulaşılamadı. Ekonometri uygulaması ya da server.py çalışıyor mu?'); }
    let g = null;
    try { g = await r.json(); } catch (e) { /* aşağıda */ }
    if (!r.ok) throw new Error((g && g.hata) || 'Beklenmeyen bir hata oldu.');
    return g;
  }
  const yolla = (yol, govde) => istek(yol, { method: 'POST', body: JSON.stringify(govde) });

  // ---------------------------------------------------------------- oturum (tarayıcıda; veri sunucuda bellekte)
  function kaydet() {
    if (TARAYICI) return;  // Ortak bilgisayarda komut ve değişken adlarını saklama.
    try {
      sessionStorage.setItem('ekonometri8', JSON.stringify({
        veri_id: durum.veri && durum.veri.veri_id, secim: durum.secim, aktif: durum.aktif, sayac: durum.sayac,
        pencereler: durum.pencereler.map((p) => ({ id: p.id, tur: p.tur, ad: p.ad, spec: p.spec, alanlar: p.alanlar, yontem: p.yontem, araclar: p.araclar, aracSabit: p.aracSabit, ikiliTur: p.ikiliTur, archQ: p.archQ, garchP: p.garchP, kov: p.kov, orneklem: p.orneklem, ayar: p.ayar, chow: p.chow, gorunum: p.gorunum, het: p.het, adlar: p.adlar, waldMetin: p.wald && p.wald.metin, kok: p.kok && { test: p.kok.test, derece: p.kok.derece, reg: p.kok.reg } })),
      }));
    } catch (e) { /* tarayıcı izin vermiyorsa oturum tutulmaz */ }
  }
  async function geriYukle() {
    if (TARAYICI) { try { sessionStorage.removeItem('ekonometri8'); } catch (e) { /* yok say */ } return; }  // işçinin belleği her açılışta boş
    let k = null;
    try { k = JSON.parse(sessionStorage.getItem('ekonometri8') || 'null'); } catch (e) { k = null; }
    if (!k || !k.veri_id) return;
    try { durum.veri = await istek('/api/veri/' + encodeURIComponent(k.veri_id)); } catch (e) {
      durum.komut.ileti = 'Önceki oturumun verisi sunucuda yok (uygulama yeniden başlamış olabilir). Veriyi yeniden aç.'; durum.komut.hata = true;
      try { sessionStorage.removeItem('ekonometri8'); } catch (e2) { /* yok say */ }
      return;
    }
    durum.secim = (k.secim || []).filter(seriVar);
    durum.sayac = k.sayac || 0;
    for (const q of k.pencereler || []) {
      const p = Object.assign(yeniPencere(q.tur, q), { id: q.id });
      if (q.waldMetin) p.wald.metin = q.waldMetin;
      if (q.kok) Object.assign(p.kok, q.kok);
      if (p.tur === 'denklem') { try { await denklemCalistir(p); } catch (e) { continue; } }
      durum.pencereler.push(p);
    }
    durum.aktif = durum.pencereler.some((p) => p.id === k.aktif) ? k.aktif : (durum.pencereler[0] || {}).id || null;
  }

  // ---------------------------------------------------------------- yardımcılar
  const sayisalSutunlar = () => (durum.veri ? durum.veri.sutunlar.filter((c) => c.tur === 'sayı') : []);
  function seriVar(ad) { return sayisalSutunlar().some((c) => c.ad === ad); }
  function seriBilgi(ad) { return sayisalSutunlar().find((c) => c.ad === ad); }
  const aktifPencere = () => durum.pencereler.find((p) => p.id === durum.aktif) || null;
  function yeniPencere(tur, o) {
    durum.sayac += 1;
    const p = { id: 'p' + durum.sayac, tur, alanlar: o.alanlar || {}, raporlar: {}, ad: (o && o.ad) || 'UNTITLED', gorunum: (o && o.gorunum) || null };
    if (tur === 'denklem') Object.assign(p, { spec: o.spec, yontem: o.yontem || 'ls', araclar: o.araclar || '', aracSabit: o.aracSabit !== false, ikiliTur: o.ikiliTur || 'probit', archQ: o.archQ || 1, garchP: o.garchP === undefined ? 1 : o.garchP, kov: o.kov || 'ols', orneklem: o.orneklem || '', ayar: Object.assign({ bg: 2, arch: 1, reset: 1 }, o.ayar || {}), chow: o.chow === undefined ? null : o.chow, het: o.het || 'bpg', gorunum: p.gorunum || 'cikti', sonuc: null, halka: null, wald: { metin: '', sonuc: null, hata: null } });
    if (tur === 'seri' || tur === 'grup') Object.assign(p, { adlar: o.adlar, veri: null, gorunum: p.gorunum || (tur === 'seri' ? 'tablo' : 'tablo'), kok: { test: 'adf', derece: 0, reg: 'c', sonuc: null, hata: null } });
    if (tur === 'panel' || tur === 'ardl') p.spec = o.spec || '';
    return p;
  }
  function pencereyeGit() {
    const alan = $('pencere');
    if (window.innerWidth < 900) alan.scrollIntoView({ block: 'start' });
    else window.scrollTo(0, 0);
  }
  function pencereEkle(p) {
    durum.pencereler.push(p);
    while (durum.pencereler.length > 8) durum.pencereler.shift();
    durum.aktif = p.id;
  }
  function ileti(metin, hata) { durum.komut.ileti = metin; durum.komut.hata = !!hata; }
  function veriyiTazele(v) {
    durum.veri = v;
    durum.secim = durum.secim.filter(seriVar);
    durum.pencereler.forEach((p) => { if (p.tur === 'seri' || p.tur === 'grup') { p.veri = null; p.raporlar = {}; p.kok.sonuc = null; } });
    durum.pencereler = durum.pencereler.filter((p) => !(p.tur === 'seri' || p.tur === 'grup') || p.adlar.every(seriVar));
    if (!durum.pencereler.some((p) => p.id === durum.aktif)) durum.aktif = (durum.pencereler[durum.pencereler.length - 1] || {}).id || null;
  }

  // ================================================================ çizim
  function ciz() {
    $('komut').placeholder = !durum.veri ? 'Önce veri aç, ardından komut yaz' : durum.veri.panel ? 'Panel tahmini için Panel düğmesini kullan' : 'Komut: ls ' + ornekSpec();
    $('dosya-adi').textContent = durum.veri ? durum.veri.ad : '';
    document.body.classList.toggle('baslangic', !durum.veri);
    const yukseklik = $('wf').scrollTop, liste = $('wf').querySelector('.wf-liste')?.scrollTop || 0;
    const ayniVeri = durum.veri && $('wf').dataset.veri === durum.veri.veri_id;
    $('wf').dataset.veri = durum.veri?.veri_id || '';
    $('wf').innerHTML = wfHtml();
    if (ayniVeri) {
      $('wf').scrollTop = yukseklik;
      $('wf').querySelector('.wf-liste').scrollTop = liste;
    }
    pencereCiz();
    diyalogCiz();
    const il = $('komut-ileti');
    il.textContent = durum.komut.ileti || '';
    il.classList.toggle('hata-ileti', durum.komut.hata);
    kaydet();
  }

  // ---------------------------------------------------------------- workfile paneli
  const SERI_IKON = '<svg class="ikon" viewBox="0 0 16 16" aria-hidden="true"><rect x="1.5" y="1.5" width="13" height="13" rx="1.5"/><polyline points="4,11 7,6 9.5,9 12,4.5"/></svg>';
  const KATSAYI_IKON = '<svg class="ikon" viewBox="0 0 16 16" aria-hidden="true"><rect x="1.5" y="1.5" width="13" height="13" rx="1.5"/><text x="8" y="11.6" text-anchor="middle">β</text></svg>';
  function secimMetni() {
    const [ilk, ...diger] = durum.secim;
    if (!ilk) return '<p class="mono wf-ipucu">Önce bağımlı seriyi, ardından açıklayıcıları seçip Denklem’e bas.</p>';
    const adlar = diger.map(ad => esc(evAd(ad))).join(' · ');
    return `<p class="wf-secim"><span>Bağımlı <b>${esc(evAd(ilk))}</b><br>${adlar ? 'Açıklayıcı ' + adlar : 'Şimdi açıklayıcıları seç.'}</span>
      <button type="button" class="baglanti" data-e="secim-temizle">Temizle</button></p>`;
  }
  function secimiGuncelle() {
    const wf = $('wf'), n = durum.secim.length;
    wf.querySelector('[data-e="ac-seri"]').disabled = n !== 1;
    wf.querySelector('[data-e="ac-grup"]').disabled = !n;
    wf.querySelector('.wf-durum').innerHTML = secimMetni();
    const sira = new Map(durum.secim.map((ad, i) => [ad, i + 1]));
    for (const el of wf.querySelectorAll('.wf-oge[data-ad]')) {
      const no = sira.get(el.dataset.ad);
      let rozet = el.querySelector('.sira');
      if (!no && !rozet) continue;
      el.classList.toggle('secili', !!no);
      el.setAttribute('aria-pressed', String(!!no));
      if (!no) { rozet.remove(); continue; }
      if (!rozet) {
        rozet = document.createElement('span');
        rozet.className = 'sira';
        el.append(rozet);
      }
      rozet.textContent = no;
      rozet.setAttribute('aria-label', `${no}. seçilen`);
    }
    kaydet();
  }
  function wfHtml() {
    const v = durum.veri;
    if (!v) {
      return `<div class="wf-bas"><h2 class="wf-ad">Workfile yok</h2><p class="mono">Örnek veri aç ya da Excel/CSV dosyanı yükle. Seriler burada listelenir.</p></div>`;
    }
    const sec = durum.secim, n = sec.length;
    const ogeler = sayisalSutunlar().map((c) => ({ ad: c.ad, c }));
    ogeler.push({ ad: 'c', katsayi: true });
    ogeler.sort((a, b) => a.ad.localeCompare(b.ad, 'tr', { sensitivity: 'base' }));
    const liste = ogeler.map((o) => {
      if (o.katsayi) return `<li><button type="button" class="wf-oge" data-e="ac-c" title="Katsayı vektörü (son denklem)">${KATSAYI_IKON}<span class="wf-isim">c</span><span class="wf-not">katsayılar</span></button></li>`;
      const i = sec.indexOf(o.ad), kim = o.c.rol === 'kimlik', donem = o.c.rol === 'donem';
      const not = kim ? 'gözlem no' : donem ? 'dönem' : o.c.turetilmis ? (o.c.turetilmis.islev === 'resid' ? 'son artık' : (o.c.turetilmis.ifade || '')) : '';
      return `<li><button type="button" class="wf-oge${kim || donem ? ' soluk' : ''}${i >= 0 ? ' secili' : ''}" data-e="sec" data-ad="${esc(o.ad)}" aria-pressed="${i >= 0}"
        title="${kim ? 'Gözlem numarası: modele girmez' : 'Seçmek için dokun, açmak için çift tıkla'}">${SERI_IKON}<span class="wf-isim">${esc(o.ad)}</span>${not ? `<span class="wf-not">${esc(not)}</span>` : ''}${i >= 0 ? `<span class="sira" aria-label="${i + 1}. seçilen">${i + 1}</span>` : ''}</button></li>`;
    }).join('');
    const ornk = `${v.orneklem_metin} — ${v.secili} obs`;
    const sayfa = v.sayfalar && v.sayfalar.length > 1 ? `<div class="alan wf-sayfa"><label for="sayfa-sec">Sayfa</label><select id="sayfa-sec" data-d="sayfa">${v.sayfalar.map((s) => `<option${s === v.sayfa ? ' selected' : ''}>${esc(s)}</option>`).join('')}</select></div>` : '';
    const belirsiz = Object.entries(v.belirsiz || {}).map(([c, b]) => { const mod = (v.ayirici || {})[c] || b.varsayilan; return `<div class="alan wf-sayfa"><label for="ay-${esc(c)}">${esc(c)}: “${esc(b.ornek)}”</label><select id="ay-${esc(c)}" data-d="ayirici" data-sutun="${esc(c)}"><option value="tr"${mod === 'tr' ? ' selected' : ''}>Türkçe: ${esc(b.tr)}</option><option value="en"${mod === 'en' ? ' selected' : ''}>İngilizce: ${esc(b.en)}</option></select></div>`; }).join('');
    return `<div class="wf-bas"><h2 class="wf-ad" title="${esc(v.ad)}">Workfile: ${esc(evAd(v.ad.replace(/\.(xlsx|xlsm|csv)$/i, '')))}</h2>
        <dl class="wf-bilgi">${v.panel ? `<div><dt>Panel</dt><dd>${esc(v.panel.kimlik)} × ${esc(v.panel.donem)}</dd></div>` : ''}<div><dt>Range</dt><dd>${esc(v.aralik[0])} ${esc(v.aralik[1])} — ${v.toplam} obs</dd></div><div><dt>Sample</dt><dd>${esc(ornk)}</dd></div></dl></div>
      <div class="wf-arac">
        <button type="button" class="dugme ana" data-e="dy-denklem" title="Seçili serilerle Equation Estimation penceresini aç">Denklem</button>
        <button type="button" class="dugme ince" data-e="ac-grup"${n ? '' : ' disabled'} title="Seçili serileri grup olarak aç">Grup</button>
        <button type="button" class="dugme ince" data-e="ac-seri"${n === 1 ? '' : ' disabled'} title="Tek seri seçiliyken açar">Seri</button>
        ${!v.panel && v.yapi !== 'kesit' ? '<button type="button" class="dugme ince" data-e="ardl-ac" title="Kısa ve uzun dönem ilişkilerini incele">ARDL</button>' : ''}
        <button type="button" class="dugme ince" data-e="panel-ac">Panel</button>
        <button type="button" class="dugme ince" data-e="dy-genr" title="Yeni seri üret (series)">Genr</button>
        <button type="button" class="dugme ince" data-e="dy-sample" title="Örneklemi ayarla (smpl)">Sample</button>
        <button type="button" class="dugme ince" data-e="dy-veri">Veri aç</button>
        <button type="button" class="dugme ince" data-e="excel" title="Bu sayfanın tüm satırlarını ve üretilmiş serileri yeni bir Excel dosyasına kaydet">Excel indir</button>
      </div>
      <div class="wf-durum" aria-live="polite">${secimMetni()}</div>
      <ul class="wf-liste" aria-label="Workfile nesneleri">${liste}</ul>
      ${sayfa}${belirsiz}
      ${v.not ? `<p class="mono wf-kaynak">${esc(v.not)}</p>` : ''}`;
  }

  // ---------------------------------------------------------------- pencereler
  let evMetinler = [];
  function yatayGoster(el) {
    if (!el) return;
    const alan = el.closest('.sekmeler, ul');
    if (alan.scrollWidth <= alan.clientWidth) return;
    const a = alan.getBoundingClientRect(), b = el.getBoundingClientRect();
    if (b.left < a.left || b.width > a.width) alan.scrollLeft += b.left - a.left;
    else if (b.right > a.right) alan.scrollLeft += b.right - a.right;
  }
  function okGuncelle(ul) {
    const oklar = ul.closest('nav').querySelectorAll('.gor-oklar button');
    oklar[0].disabled = ul.scrollLeft <= 1;
    oklar[1].disabled = ul.scrollLeft + ul.clientWidth >= ul.scrollWidth - 1;
  }
  function gezinmeDuzeni() {
    const kok = $('pencere');
    const nav = kok.querySelector('.gorunumler');
    if (nav) {
      const ul = nav.querySelector('ul');
      nav.classList.toggle('tasan', ul.scrollWidth > ul.clientWidth + 1);
    }
    yatayGoster(kok.querySelector('.gor.etkin'));
    yatayGoster(kok.querySelector('.sekme.etkin'));
    if (nav) okGuncelle(nav.querySelector('ul'));
    for (const kutu of kok.querySelectorAll('.ev-kart')) {
      let tasma = false;
      for (const alan of kutu.querySelectorAll('.kaydir')) {
        const genis = alan.scrollWidth > alan.clientWidth + 1;
        if (genis) tasma = true;
        if (genis) alan.tabIndex = 0;
        else alan.removeAttribute('tabindex');
      }
      kutu.classList.toggle('genis-tablo', tasma);
    }
  }
  let sonGenislik;
  const boyutIzle = new ResizeObserver(([girdi]) => {
    if (sonGenislik !== girdi.contentRect.width) gezinmeDuzeni();
    sonGenislik = girdi.contentRect.width;
  });
  boyutIzle.observe($('pencere'));
  document.fonts?.ready.then(gezinmeDuzeni);
  function pencereCiz() {
    evMetinler = [];
    const kok = $('pencere');
    if (!durum.veri) {
      delete kok.dataset.aktif;
      kok.innerHTML = veriAcHtml(true);
      if (TARAYICI) motorDurumu($('isci-durum').textContent);
      ornekleriDoldur();
      return;
    }
    const p = aktifPencere();
    const sekmeler = durum.pencereler.length ? `<div class="sekmeler" role="tablist" aria-label="Açık pencereler">${durum.pencereler.map((q) => `<div class="sekme${q.id === durum.aktif ? ' etkin' : ''}"><button type="button" role="tab" aria-selected="${q.id === durum.aktif}" data-e="pen-sec" data-id="${q.id}">${esc(pencereBasligi(q))}</button><button type="button" class="kapat" data-e="pen-kapat" data-id="${q.id}" aria-label="${esc(pencereBasligi(q))} penceresini kapat">×</button></div>`).join('')}</div>` : '';
    let govde;
    if (!p && durum.veri.panel) govde = '<div class="bos"><h2>Panel veri</h2><p>Kesit ve dönem sütunları tanımlı. Soldan <b>Panel</b> seçerek sabit etkiler, rassal etkiler ve Hausman testine ulaş.</p></div>';
    else if (!p) govde = `<div class="bos"><h2>Pencere yok</h2><p>Soldaki listeden serilere sırayla dokun (ilk seçtiğin bağımlı olur) ve <b>Denklem</b>'e bas. Ya da yukarıdaki komut satırına yaz: <code>ls ${esc(ornekSpec())}</code></p></div>`;
    else if (p.tur === 'denklem') govde = denklemPenceresi(p);
    else if (p.tur === 'seri' || p.tur === 'grup') govde = seriPenceresi(p);
    else if (p.tur === 'ardl') govde = ardlPenceresi(p);
    else if (p.tur === 'panel') govde = panelPenceresi(p);
    else govde = katsayiPenceresi();
    const onceki = kok.querySelector('.sekmeler')?.scrollLeft || 0;
    const menu = kok.querySelector('.gorunumler ul')?.scrollLeft || 0;
    const ayni = kok.dataset.aktif === p?.id;
    kok.dataset.aktif = p?.id || '';
    kok.innerHTML = sekmeler + `<div class="pen-govde">${govde}</div>`;
    kok.querySelectorAll('form[data-f="analiz"]:has(button:disabled) input, form[data-f="analiz"]:has(button:disabled) select').forEach(el => { el.disabled = true; });
    const serit = kok.querySelector('.sekmeler');
    if (serit) serit.scrollLeft = onceki;
    const liste = kok.querySelector('.gorunumler ul');
    if (liste) {
      if (ayni) liste.scrollLeft = menu;
      liste.addEventListener('scroll', () => okGuncelle(liste), { passive: true });
    }
    gezinmeDuzeni();
    if (p && (p.tur === 'seri' || p.tur === 'grup') && !p.veri && !p.yukleniyor) seriVerisiAl(p);
  }
  function pencereBasligi(p) {
    return { ardl: '', panel: '', denklem: 'Equation: ', seri: 'Series: ', grup: 'Group: ', katsayi: 'Coef: ' }[p.tur] + (p.tur === 'seri' ? evAd(p.adlar[0]) : p.tur === 'katsayi' ? 'C' : p.ad);
  }
  function ornekSpec() {
    if (durum.veri.ornek && seriVar('GETIRI')) return 'getiri c piyasa';
    if (durum.veri.ornek && seriVar('wage')) return 'log(wage) c educ exper exper^2';
    const s = sayisalSutunlar().filter((c) => c.rol === 'degisken' && !c.turetilmis).map((c) => c.ad);
    return s.length >= 2 ? `${s[0]} c ${s.slice(1, 3).join(' ')}` : 'y c x';
  }

  // ---- EViews kartı: bloklar {ust:[satır]}, {kat:[[5]]}, {iki:[[4]]}, {tablo:{bas:[], satir:[[]]}}
  function evKart(baslik, bloklar) {
    const tablo = (b) => b.kat ? { bas: ['Variable', 'Coefficient', 'Std. Error', 't-Statistic', 'Prob.'], satir: b.kat } : b.tablo;
    const no = evMetinler.push(bloklar.map((b) => b.ust ? b.ust.join('\n')
      : (b.kat || b.tablo) ? [...(tablo(b).bas0 ? [tablo(b).bas0.join('\t')] : []), tablo(b).bas.join('\t'), ...tablo(b).satir.map((r) => r.join('\t'))].join('\n')
      : b.iki.map((r) => r.filter((h, k) => k < 2 || h !== '').join('\t')).join('\n')).join('\n\n')) - 1;
    const govde = bloklar.map((b) => b.ust ? `<div class="ev-ust">${b.ust.map((l) => `<div>${l === '' ? '&nbsp;' : esc(l)}</div>`).join('')}</div>`
      : (b.kat || b.tablo) ? `<div class="kaydir"><table class="ev-tablo"><thead>${tablo(b).bas0 ? `<tr>${tablo(b).bas0.map((h) => `<th>${esc(h)}</th>`).join('')}</tr>` : ''}<tr>${tablo(b).bas.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${tablo(b).satir.map((r) => `<tr>${r.map((h) => `<td>${esc(h)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`
      : `<div class="kaydir"><table class="ev-tablo ev-alt"><tbody>${b.iki.map((r) => `<tr>${r.map((h) => `<td>${esc(h)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`).join('');
    return `<section class="ev-kart" aria-label="${esc(baslik)}"><div class="ev-bas"><span class="mono">${esc(baslik)}</span><span class="yatay-ipucu mono">↔ Yana kaydır</span><button type="button" class="baglanti" data-e="evkopya" data-no="${no}">Kopyala</button></div>${govde}</section>`;
  }

  // ================================================================ Equation
  const GORUNUMLER = [
    { k: 'temsil', ad: 'Representations' },
    { k: 'cikti', ad: 'Estimation Output' },
    { k: 'afr', ad: 'Actual, Fitted, Residual Table' },
    { k: 'forecast', ad: 'Forecast', ls: true },
    { k: 'kvar', ad: 'Conditional Variance', arch: true },
    { grup: 'Coefficient Diagnostics' },
    { k: 'testadd', ad: 'Omitted Variables Test', ls: true },
    { k: 'testdrop', ad: 'Redundant Variables Test', ls: true },
    { k: 'wald', ad: 'Wald Test' },
    { k: 'ga', ad: 'Confidence Intervals' },
    { k: 'vif', ad: 'Variance Inflation Factors', ls: true },
    { grup: 'Residual Diagnostics' },
    { k: 'korelo', ad: 'Correlogram – Q-statistics', zaman: true },
    { k: 'normal', ad: 'Histogram – Normality Test' },
    { k: 'bg', ad: 'Serial Correlation LM Test', zaman: true, ls: true },
    { k: 'het', ad: 'Heteroskedasticity Tests', ls: true },
    { grup: 'Stability Diagnostics' },
    { k: 'chow', ad: 'Chow Breakpoint Test', zaman: true, ls: true },
    { k: 'reset', ad: 'Ramsey RESET Test', ls: true },
  ];
  // yöntemde bulunan görünümler (TSLS'te OLS'ye özgü testler yok); boş kalan grup başlıkları düşer
  function gorunumListesi(s) {
    const IZIN = { arma: ['cikti', 'afr', 'wald', 'ga', 'korelo', 'normal'], binary: ['cikti', 'afr', 'wald', 'ga'], arch: ['temsil', 'cikti', 'afr', 'kvar', 'wald', 'ga'] };  // OLS artık testleri ve VIF yok
    const g = GORUNUMLER.filter((x) => x.grup || (IZIN[s.yontem] ? IZIN[s.yontem].includes(x.k) : !(x.ls || x.arch) || (x.arch ? false : s.yontem !== 'tsls')));  // LS'te s.yontem görünen ad
    return g.filter((x, i) => !x.grup || (g[i + 1] && !g[i + 1].grup));
  }
  function gorunumMenusu(liste) {
    return `<nav class="gorunumler" aria-label="View"><div class="gor-ust"><p class="et" lang="en">View</p>
      <div class="gor-oklar"><button type="button" data-e="gor-kaydir" data-yon="-1" aria-label="Önceki görünümler">‹</button>
      <button type="button" data-e="gor-kaydir" data-yon="1" aria-label="Sonraki görünümler">›</button></div></div><ul>${liste}</ul></nav>`;
  }
  function denklemPenceresi(p) {
    const s = p.sonuc;
    if (!s) return `<p class="mono">${p.bekle ? 'Tahmin ediliyor…' : esc(p.hata || '')}</p>`;
    const kesit = s.veri_turu === 'kesit';
    const liste = gorunumListesi(s).map((g) => g.grup ? `<li class="gor-grup">${esc(g.grup)}</li>`
      : `<li><button type="button" class="gor${p.gorunum === g.k ? ' etkin' : ''}${g.zaman && kesit ? ' soluk' : ''}" data-e="gor" data-k="${g.k}"${p.gorunum === g.k ? ' aria-current="true"' : ''}>${esc(g.ad)}</button></li>`).join('');
    return `<div class="pen-bas"><div><p class="ust-yazi">Equation: ${esc(p.ad)} · Workfile: ${esc(evAd(s.veri_adi.replace(/\.(xlsx|xlsm|csv)$/i, '')))}</p>
        <h1 class="pen-baslik">${esc(s.komut.toUpperCase())}</h1></div>
        <div class="arac"><button type="button" class="dugme ince" data-e="dy-estimate">Estimate</button><button type="button" class="baglanti" data-e="yazdir">Yazdır</button></div></div>
      ${p.hata ? `<p class="hata" role="alert">${esc(p.hata)}</p>` : ''}
      <div class="denk-izgara">
        ${gorunumMenusu(liste)}
        <div class="gor-icerik">${p.bekle ? '<p class="mono bekle">Yeniden hesaplanıyor…</p>' : ''}${gorunumHtml(p)}</div>
        <aside class="halka-kutu" aria-label="Model sağlığı"><h2 class="et">Model sağlığı</h2>${s.saglik.toplam ? saglik(s, p) : (s.yontem === 'arch' ? '<p class="mono">ARCH/GARCH’ta OLS artık testleri bu tabloda yok. Oynaklığın kalıcılığı için RESID(-1)^2 ve GARCH(-1) katsayılarının toplamına bak: 1’e yakınsa şoklar uzun sürer.</p>' : '<p class="mono">Logit/Probit’te EViews’teki OLS artık testleri (seri korelasyon, değişen varyans, normallik) yok. Modelin genel anlamlılığı için Estimation Output’taki LR statistic ve Prob(LR statistic) satırına bak.</p>')}</aside>
      </div>`;
  }

  function orneklemSatiri(s) {
    const m = s.orneklem_metin || '';
    const i = m.toLowerCase().indexOf(' if ');
    if (i >= 0) return `Sample: ${m.slice(0, i)} IF ${m.slice(i + 4).toUpperCase()}`;
    if (s.cikarilan > 0) return `Sample (adjusted): ${s.orneklem[0]} ${s.orneklem[1]}`;
    return `Sample: ${m || s.orneklem[0] + ' ' + s.orneklem[1]}`;
  }
  function evUstSatirlari(s, bagimli, gozlem, yontemsiz) {
    const z = s.zaman || {};
    const sat = [`Date: ${z.tarih || ''}   Time: ${z.saat || ''}`, orneklemSatiri(s), `Included observations: ${gozlem}${s.cikarilan > 0 ? ' after adjustments' : ''}`];
    return yontemsiz ? sat : [`Dependent Variable: ${bagimli}`, 'Method: Least Squares', ...sat];
  }
  const evKatSatirlari = (kats) => kats.map((k) => [evAd(k.ad), fEv(k.katsayi), fEv(k.se), fEv(k.t), fEv(k.p, 4)]);
  function evAltSatirlari(o) {
    const alt = [
      ['R-squared', fEv(o.r2), 'Mean dependent var', fEv(o.ort_y)],
      ['Adjusted R-squared', fEv(o.r2_duz), 'S.D. dependent var', fEv(o.sd_y)],
      ['S.E. of regression', fEv(o.ser), 'Akaike info criterion', fEv(o.aic)],
      ['Sum squared resid', fEv(o.ssr), 'Schwarz criterion', fEv(o.sc)],
      ['Log likelihood', fEv(o.ll), 'Hannan-Quinn criter.', fEv(o.hq)],
      ['F-statistic', fEv(o.f), 'Durbin-Watson stat', fEv(o.dw)],
    ];
    if (o.wald_f !== null && o.wald_f !== undefined) {
      alt.push(['Prob(F-statistic)', fEv(o.f_p, 6), 'Wald F-statistic', fEv(o.wald_f)]);
      alt.push(['Prob(Wald F-statistic)', fEv(o.wald_f_p, 6), '', '']);
    } else alt.push(['Prob(F-statistic)', fEv(o.f_p, 6), '', '']);
    return alt;
  }
  function tahminCiktisi(s, baslik = 'Estimation Output') {
    if (s.yontem === 'tsls') return tslsCiktisi(s);
    if (s.yontem === 'binary') return ikiliCiktisi(s);
    if (s.yontem === 'arch') return archCiktisi(s);
    const ust = evUstSatirlari(s, evAd(s.bagimli), s.gozlem);
    if (s.yontem === 'arma') {
      ust[1] = 'Method: ARMA Maximum Likelihood (L-BFGS)';
      ust.push(`Convergence achieved after ${s.iterasyon} iterations`, 'Coefficient covariance computed using outer product of gradients');
      const alt = evAltSatirlari(s.ozet);
      if (!s.sabit) { alt[5][0] = alt[5][1] = ''; alt.pop(); }
      const kok = [];
      if (s.ar_kok.length) kok.push('Inverted AR Roots       ' + s.ar_kok.join('    '));
      if (s.ma_kok.length) kok.push('Inverted MA Roots       ' + s.ma_kok.join('    '));
      return evKart(baslik, [{ ust }, { kat: evKatSatirlari(s.katsayilar) }, { iki: alt }, { ust: kok }]);
    }
    if (s.kovaryans === 'nw') ust.push(`HAC standard errors & covariance (Bartlett kernel, Newey-West fixed bandwidth = ${(s.nw_bant + 1).toFixed(4)})`);
    if (s.kovaryans === 'white') ust.push('White-Hinkley (HC1) heteroskedasticity consistent standard errors and covariance');
    const alt = evAltSatirlari(s.ozet);
    return evKart(baslik, [{ ust }, { kat: evKatSatirlari(s.katsayilar) }, { iki: s.sabit === false ? alt.filter((r) => !/^(F-statistic|Prob\(F)/.test(r[0])) : alt }]);
  }
  // Binary Probit/Logit (Users Guide II s. 365): z-Statistic, McFadden R², LR statistic, Obs with Dep=0/1
  function ikiliCiktisi(s) {
    const ust = evUstSatirlari(s, evAd(s.bagimli), s.gozlem);
    ust[1] = `Method: ML - Binary ${s.binary_tur === 'logit' ? 'Logit' : 'Probit'} (Newton-Raphson / Marquardt steps)`;
    ust.push(`Convergence achieved after ${s.yinelem} iterations`, 'Coefficient covariance computed using observed Hessian');
    const o = s.ozet, na = (x, n) => (x === null || x === undefined ? 'NA' : fEv(x, n));
    const alt = [
      ['McFadden R-squared', na(o.mcfadden), 'Mean dependent var', fEv(o.ort_y)],
      ['S.D. dependent var', fEv(o.sd_y), 'S.E. of regression', fEv(o.ser)],
      ['Akaike info criterion', fEv(o.aic), 'Sum squared resid', fEv(o.ssr)],
      ['Schwarz criterion', fEv(o.sc), 'Log likelihood', fEv(o.ll)],
      ['Hannan-Quinn criter.', fEv(o.hq), 'Restr. log likelihood', na(o.ll_r)],
      ['LR statistic', na(o.lr), 'Avg. log likelihood', fEv(o.ll_ort)],
      ['Prob(LR statistic)', na(o.lr_p, 6), '', ''],
    ];
    const dep = [['Obs with Dep=0', String(o.dep0), 'Total obs', String(s.gozlem)], ['Obs with Dep=1', String(o.dep1), '', '']];
    const kat = { tablo: { bas: ['Variable', 'Coefficient', 'Std. Error', 'z-Statistic', 'Prob.'], satir: evKatSatirlari(s.katsayilar) } };
    return evKart('Estimation Output', [{ ust }, kat, { iki: alt }, { iki: dep }]);
  }
  // ARCH/GARCH (Users Guide II s. 272): ortalama denklemi + Variance Equation bloğu, z-Statistic
  function archCiktisi(s) {
    const ust = evUstSatirlari(s, evAd(s.bagimli), s.gozlem);
    ust[1] = 'Method: ML ARCH - Normal distribution (BFGS / Marquardt steps)';
    ust.push(`Convergence achieved after ${s.yinelem} iterations`, 'Coefficient covariance computed using outer product of gradients',
      'Presample variance: backcast (parameter = 0.7)', s.varyans_denklemi);
    const satir = [...evKatSatirlari(s.katsayilar), ['', '', 'Variance Equation', '', ''], ...evKatSatirlari(s.varyans_katsayilar)];
    const o = s.ozet;
    const alt = [
      ['R-squared', fEv(o.r2), 'Mean dependent var', fEv(o.ort_y)],
      ['Adjusted R-squared', fEv(o.r2_duz), 'S.D. dependent var', fEv(o.sd_y)],
      ['S.E. of regression', fEv(o.ser), 'Akaike info criterion', fEv(o.aic)],
      ['Sum squared resid', fEv(o.ssr), 'Schwarz criterion', fEv(o.sc)],
      ['Log likelihood', fEv(o.ll), 'Hannan-Quinn criter.', fEv(o.hq)],
      ['Durbin-Watson stat', fEv(o.dw), '', ''],
    ];
    return evKart('Estimation Output', [{ ust }, { tablo: { bas: ['Variable', 'Coefficient', 'Std. Error', 'z-Statistic', 'Prob.'], satir } }, { iki: alt }])
      + '<p class="mono">GARCH sayısal en çoklamayla bulunur; EViews’le son basamaklarda küçük farklar olabilir.</p>';
  }
  // TSLS (Users Guide II s. 92): başlıkta araç listesi, altta Second-Stage SSR, Instrument rank, J-statistic
  function tslsCiktisi(s) {
    const ust = evUstSatirlari(s, evAd(s.bagimli), s.gozlem);
    ust[1] = 'Method: Two-Stage Least Squares';
    if (s.kovaryans === 'white') ust.push('White heteroskedasticity-consistent standard errors & covariance');
    if (s.kovaryans === 'nw') ust.push(`HAC standard errors & covariance (Bartlett kernel, Newey-West fixed bandwidth = ${(s.nw_bant + 1).toFixed(4)})`);
    ust.push(`Instrument specification: ${evAd(s.arac_metin)}`);
    if (s.sabit_eklendi) ust.push('Constant added to instrument list');
    const o = s.ozet;
    const alt = [
      ['R-squared', fEv(o.r2), 'Mean dependent var', fEv(o.ort_y)],
      ['Adjusted R-squared', fEv(o.r2_duz), 'S.D. dependent var', fEv(o.sd_y)],
      ['S.E. of regression', fEv(o.ser), 'Sum squared resid', fEv(o.ssr)],
    ];
    if (o.f !== null && o.f !== undefined) {
      alt.push(['F-statistic', fEv(o.f), 'Durbin-Watson stat', fEv(o.dw)]);
      alt.push(['Prob(F-statistic)', fEv(o.f_p, 6), 'Second-Stage SSR', fEv(o.ssr2)]);
    } else alt.push(['Durbin-Watson stat', fEv(o.dw), 'Second-Stage SSR', fEv(o.ssr2)]);
    alt.push(['Instrument rank', String(o.arac_rank), 'J-statistic', fEv(o.j)]);
    alt.push(['Prob(J-statistic)', o.j_p === null || o.j_p === undefined ? 'NA' : fEv(o.j_p, 6), '', '']);
    return evKart('Estimation Output', [{ ust }, { kat: evKatSatirlari(s.katsayilar) }, { iki: alt }]);
  }
  function temsilKarti(s) {
    const y = evAd(s.bagimli), adlar = s.katsayilar.map((k) => evAd(k.ad));
    const sayi = (x) => String(Number(x.toPrecision(12))).replace('e', 'E');
    const denk = y + ' = ' + adlar.map((a, i) => a === 'C' ? `C(${i + 1})` : `C(${i + 1})*${a}`).join(' + ');
    const yerine = y + ' = ' + s.katsayilar.map((k, i) => {
      const a = adlar[i], v = Math.abs(k.katsayi), isr = k.katsayi < 0 ? '- ' : (i ? '+ ' : '');
      return (i ? ' ' : (k.katsayi < 0 ? '-' : '')) + (i ? isr : '') + (a === 'C' ? sayi(v) : `${sayi(v)}*${a}`);
    }).join('');
    const cizgi = '=========================';
    return evKart('Representations', [{ ust: ['Estimation Command:', cizgi, s.komut.toUpperCase(), '', 'Estimation Equation:', cizgi, denk, '', 'Substituted Coefficients:', cizgi, yerine] }]);
  }
  function afrKarti(s) {
    const q = s.seri;
    return evKart('Actual, Fitted, Residual Table', [{ ust: [`Dependent Variable: ${evAd(s.bagimli)}`, orneklemSatiri(s), `Included observations: ${s.gozlem}`] },
      { tablo: { bas: ['obs', 'Actual', 'Fitted', 'Residual'], satir: q.etiket.map((e, i) => [e, fEv(q.gercek[i]), fEv(q.uydurulan[i]), fEv(q.artik[i])]) } }]);
  }
  function gaKarti(s) {
    return evKart('Coefficient Confidence Intervals', [{ ust: ['Coefficient Confidence Intervals', ...evUstSatirlari(s, '', s.gozlem, true)] },
      { tablo: { bas0: ['', '', '95% CI', ''], bas: ['Variable', 'Coefficient', 'Low', 'High'], satir: s.katsayilar.map((k) => [evAd(k.ad), fEv(k.katsayi), fEv(k.alt), fEv(k.ust)]) } }]);
  }
  function vifKarti(s) {
    return evKart('Variance Inflation Factors', [{ ust: ['Variance Inflation Factors', ...evUstSatirlari(s, '', s.gozlem, true)] },
      { tablo: { bas0: ['', 'Coefficient', 'Uncentered', 'Centered'], bas: ['Variable', 'Variance', 'VIF', 'VIF'], satir: s.katsayilar.map((k) => [evAd(k.ad), fEv(k.kat_var), fEv(k.vif_merkezsiz), k.vif === null || k.vif === undefined ? 'NA' : fEv(k.vif)]) } }]);
  }
  function koreloKarti(s) {
    const k = s.korelogram;
    return evKart('Correlogram of Residuals', [{ ust: ['Correlogram of Residuals', ...evUstSatirlari(s, '', s.gozlem, true)] },
      { tablo: { bas: ['Autocorrelation', 'Partial Correlation', '', 'AC', 'PAC', 'Q-Stat', 'Prob'],
        satir: k.gecikme.map((g, i) => [cubuk(k.ac[i]), cubuk(k.pac[i]), String(g), k.ac[i].toFixed(3), k.pac[i].toFixed(3), k.q[i].toFixed(3), k.p[i] === null ? '' : k.p[i].toFixed(3)]) } }]);
  }
  // EViews'teki AC/PAC çubukları: ortada |, sağda pozitif, solda negatif yıldızlar (her yıldız ≈ 0,125)
  function cubuk(v) {
    const n = Math.min(8, Math.round(Math.abs(v) * 8)), nb = ' ';
    const sol = (v < 0 ? '*'.repeat(n) : '').padStart(8, nb), sag = (v > 0 ? '*'.repeat(n) : '').padEnd(8, nb);
    return n === 0 ? `${nb.repeat(7)}.|.${nb.repeat(7)}` : `${sol}|${sag}`;
  }
  function testEsitlikUst(s, d) {
    const z = s.zaman || {}, ayar = d.ornek_bas !== undefined;
    const sat = ['Test Equation:', `Dependent Variable: ${d.bagimli}`, 'Method: Least Squares', `Date: ${z.tarih || ''}   Time: ${z.saat || ''}`,
      ayar ? `Sample (adjusted): ${d.ornek_bas} ${d.ornek_son}` : orneklemSatiri(s),
      `Included observations: ${d.gozlem}${ayar ? ' after adjustments' : ''}`];
    if (d.not) sat.push(d.not);
    return sat;
  }
  function testKarti(s, kod, baslik) {
    const t = s.testler.find((x) => x.kod === kod);
    if (!t) return '';
    if (t.durum === 'yok' || !t.ek || !t.ek.denklem || !t.ikinci) return `<p class="mono">${esc(t.neden || 'Bu test bu model için hesaplanamadı.')}</p>`;
    const d = t.ek.denklem, q = (t.dagilim.match(/\d+/) || [''])[0], fdf = t.ikinci.dagilim.replace(/^F|\s/g, '');
    const ust = [['F-statistic', fEv(t.ikinci.deger), `Prob. F${fdf}`, fEv(t.ikinci.p, 4)],
      ['Obs*R-squared', fEv(t.deger), `Prob. Chi-Square(${q})`, fEv(t.p, 4)]];
    if (t.ek.olcekli) ust.push(['Scaled explained SS', fEv(t.ek.olcekli.deger), `Prob. Chi-Square(${t.ek.olcekli.df})`, fEv(t.ek.olcekli.p, 4)]);
    return evKart(baslik, [{ ust: [baslik.startsWith('Heteroskedasticity') ? baslik : `${baslik}:`] }, { iki: ust }, { ust: testEsitlikUst(s, d) },
      { kat: evKatSatirlari(d.katsayilar) }, { iki: evAltSatirlari(d.ozet) }]);
  }
  function normallikKarti(s) {
    const h = s.histogram && s.histogram.ozet;
    if (!h) return '';
    const sat = [['Series: Residuals', ''], [orneklemSatiri(s).replace(/^Sample(?: \(adjusted\))?: /, 'Sample '), ''], ['Observations', String(s.gozlem)],
      ['Mean', fEv(h.ortalama)], ['Median', fEv(h.ortanca)], ['Maximum', fEv(h.en_buyuk)], ['Minimum', fEv(h.en_kucuk)],
      ['Std. Dev.', fEv(h.std)], ['Skewness', fEv(h.carpiklik)], ['Kurtosis', fEv(h.basiklik)], ['Jarque-Bera', fEv(h.jb)], ['Probability', fEv(h.jb_p, 6)]];
    return evKart('Histogram – Normality Test', [{ iki: sat }]);
  }
  function resetKarti(s, p) {
    const t = s.testler.find((x) => x.kod === 'reset');
    if (!t || t.durum === 'yok' || !t.ek || !t.ek.reset) return `<p class="mono">${esc((t && t.neden) || 'RESET bu model için hesaplanamadı.')}</p>`;
    const o = t.ek.reset, d = t.ek.denklem, n = o.df_test;
    const deger = [['', 'Value', 'df', 'Probability']];
    if (o.t !== null && o.t !== undefined) deger.push(['t-statistic', fEv(o.t), String(o.df_t), fEv(o.t_p, 4)]);
    deger.push(['F-statistic', fEv(t.deger), `(${n}, ${o.df_serbest})`, fEv(t.p, 4)]);
    deger.push(['Likelihood ratio', fEv(t.ikinci.deger), String(n), fEv(t.ikinci.p, 4)]);
    const fozet = [['F-test summary:', 'Sum of Sq.', 'df', 'Mean Squares'],
      ['Test SSR', fEv(o.test_ssr), String(o.df_test), fEv(o.test_ssr / o.df_test)],
      ['Restricted SSR', fEv(o.kisitli_ssr), String(o.df_kisitli), fEv(o.kisitli_ssr / o.df_kisitli)],
      ['Unrestricted SSR', fEv(o.serbest_ssr), String(o.df_serbest), fEv(o.serbest_ssr / o.df_serbest)],
      ['Unrestricted SSR', fEv(o.serbest_ssr), String(o.df_serbest), fEv(o.serbest_ssr / o.df_serbest)]];   // EViews bu satırı iki kez yazar (Users Guide II, Omitted Variables Test)
    const lozet = [['LR test summary:', 'Value', 'df', ''], ['Restricted LogL', fEv(o.kisitli_ll), String(o.df_kisitli), ''], ['Unrestricted LogL', fEv(o.serbest_ll), String(o.df_serbest), '']];
    return evKart('Ramsey RESET Test', [
      { ust: ['Ramsey RESET Test', `Equation: ${p.ad}`, `Specification: ${s.spec.toUpperCase()}`,
        `Omitted Variables: ${n === 1 ? 'Squares of fitted values' : 'Powers of fitted values from 2 to ' + (n + 1)}`] },
      { iki: deger }, { iki: fozet }, { iki: lozet }, { ust: ['Unrestricted Test Equation:', ...evUstSatirlari(s, evAd(s.bagimli), d.gozlem)] },
      { kat: evKatSatirlari(d.katsayilar) }, { iki: evAltSatirlari(d.ozet) }]);
  }
  function chowKarti(s) {
    const t = s.testler.find((x) => x.kod === 'chow');
    if (!t || t.durum === 'yok' || !t.ek || !t.ek.wald) return `<p class="mono">${esc((t && t.neden) || 'Chow testi bu model için hesaplanamadı.')}</p>`;
    const k = t.ek.wald.df, fdf = t.dagilim.replace(/^F|\s/g, '');
    return evKart('Chow Breakpoint Test', [
      { ust: [`Chow Breakpoint Test: ${s.seri.etiket[t.ek.nokta]}`, 'Null Hypothesis: No breaks at specified breakpoints',
        'Varying regressors: All equation variables', `Equation Sample: ${s.orneklem[0]} ${s.orneklem[1]}`] },
      { iki: [['F-statistic', fEv(t.deger), `Prob. F${fdf}`, fEv(t.p, 4)],
        ['Log likelihood ratio', fEv(t.ikinci.deger), `Prob. Chi-Square(${k})`, fEv(t.ikinci.p, 4)],
        ['Wald Statistic', fEv(t.ek.wald.deger), `Prob. Chi-Square(${k})`, fEv(t.ek.wald.p, 4)]] }]);
  }
  function waldKarti(p, w) {
    return evKart('Wald Test', [{ ust: ['Wald Test:', `Equation: ${p.ad}`] },
      { tablo: { bas: ['Test Statistic', 'Value', 'df', 'Probability'], satir: [['F-statistic', fEv(w.f), `(${w.f_df[0]}, ${w.f_df[1]})`, fEv(w.f_p, 4)], ['Chi-square', fEv(w.ki2), String(w.ki2_df), fEv(w.ki2_p, 4)]] } },
      { ust: [`Null Hypothesis: ${w.kisitlar.map((k) => k.kisit.replace(/\s+/g, '')).join(', ')}`, 'Null Hypothesis Summary:'] },
      { tablo: { bas: ['Normalized Restriction (= 0)', 'Value', 'Std. Err.'], satir: w.kisitlar.map((k) => [k.normal || k.kisit, fEv(k.deger), fEv(k.se)]) } },
      { ust: ['Restrictions are linear in coefficients.'] }]);
  }
  const sec = (ad, d, k, n, onc, en) => `<div class="alan gor-alan"><label for="g-${k}">${ad}</label><select id="g-${k}" data-d="${d}" data-k="${k}">${Array.from({ length: n - (en || 1) + 1 }, (_, i) => i + (en || 1)).map((v) => `<option${v === onc ? ' selected' : ''}>${v}</option>`).join('')}</select></div>`;
  function gorunumHtml(p) {
    const s = p.sonuc, kesit = s.veri_turu === 'kesit';
    const g = gorunumListesi(s).find((x) => x.k === p.gorunum) || GORUNUMLER[1];
    if (g.zaman && kesit) return `<div class="bos"><h2>${esc(g.ad)}</h2><p>Bu workfile kesit veri (sıra anlamsız): ${esc(g.ad)} gözlem sırasına dayandığı için hesaplanmaz.</p></div>`;
    switch (g.k) {
      case 'testadd': case 'testdrop': case 'forecast': return analizGorunumu(p);
      case 'temsil': return temsilKarti(s);
      case 'cikti': return tahminCiktisi(s);
      case 'afr': return afrKarti(s);
      case 'kvar': return evKart('Conditional Variance', [{ ust: ['GARCH: conditional variance (one-step ahead)', orneklemSatiri(s)] },
        { tablo: { bas: ['obs', 'GARCH', 'S.D.'], satir: s.seri.etiket.map((e, i) => [e, fEv(s.seri.kosullu_varyans[i]), fEv(Math.sqrt(s.seri.kosullu_varyans[i]))]) } }]);
      case 'ga': return gaKarti(s);
      case 'vif': return vifKarti(s);
      case 'korelo': return s.korelogram ? koreloKarti(s) : '<p class="mono">Korelogram hesaplanamadı.</p>';
      case 'normal': return normallikKarti(s);
      case 'bg': return `<div class="gor-ayar">${sec('Lags to include', 'ayar', 'bg', 12, p.ayar.bg)}</div>${testKarti(s, 'bg', 'Breusch-Godfrey Serial Correlation LM Test')}`;
      case 'het': {
        const turler = [['bpg', 'Breusch-Pagan-Godfrey'], ['white', 'White'], ['arch', 'ARCH']].filter(([k]) => !(kesit && k === 'arch'));
        const baslik = { bpg: 'Heteroskedasticity Test: Breusch-Pagan-Godfrey', white: 'Heteroskedasticity Test: White', arch: 'Heteroskedasticity Test: ARCH' }[p.het];
        return `<div class="gor-ayar"><div class="alan gor-alan"><label for="g-het">Test type</label><select id="g-het" data-d="het">${turler.map(([k, a]) => `<option value="${k}"${k === p.het ? ' selected' : ''}>${a}</option>`).join('')}</select></div>
          ${p.het === 'arch' ? sec('Number of lags', 'ayar', 'arch', 12, p.ayar.arch) : ''}</div>${testKarti(s, p.het, baslik)}`;
      }
      case 'chow': {
        const t = s.testler.find((x) => x.kod === 'chow'), T = s.gozlem, k = s.katsayilar.length, mevcut = t && t.ek ? t.ek.nokta : null;
        let secenek = '';
        for (let n = k + 1; n <= T - k - 1; n++) secenek += `<option value="${n}"${n === mevcut ? ' selected' : ''}>${esc(s.seri.etiket[n])}</option>`;
        return `<div class="gor-ayar"><div class="alan gor-alan"><label for="g-chow">Breakpoint</label><select id="g-chow" data-d="chow">${secenek}</select></div></div>
          ${s.chow_not ? `<p class="mono">${esc(s.chow_not)}</p>` : ''}${chowKarti(s)}`;
      }
      case 'reset': return `<div class="gor-ayar">${sec('Number of fitted terms', 'ayar', 'reset', 3, p.ayar.reset)}</div>${resetKarti(s, p)}`;
      case 'wald': {
        const adlar = s.katsayilar.map((k, i) => `C(${i + 1}) ${evAd(k.ad)}`).join(' · ');
        return `<form class="gor-ayar wald-form" data-f="wald" autocomplete="off"><div class="alan gor-alan genis"><label for="wald-kisit">Coefficient restrictions separated by commas</label>
            <input type="text" id="wald-kisit" value="${esc(p.wald.metin)}" placeholder="C(2)=0, C(3)=0" spellcheck="false"></div>
            <button type="submit" class="dugme ince">Testi çalıştır</button></form>
          <p class="mono">${esc(adlar)}</p>
          ${p.wald.hata ? `<p class="hata" role="alert">${esc(p.wald.hata)}</p>` : ''}${p.wald.sonuc ? waldKarti(p, p.wald.sonuc) : ''}`;
      }
      default: return '';
    }
  }

  // ---------------------------------------------------------------- model sağlığı (halka)
  const GRUP = {
    gecti: { ad: 'geçti', aciklama: 'Prob. 0,10 ve üstü. Test bu modelde sorun işareti bulmadı.' },
    sinirda: { ad: 'sınırda', aciklama: 'Prob. 0,05 ile 0,10 arasında. Sınırda: sonuca dikkatle bak.' },
    kaldi: { ad: 'kaldı', aciklama: 'Prob. 0,05’in altında. Test %5’te sorun işareti verdi.' },
    yok: { ad: 'hesaplanamadı', aciklama: 'Test bu veri ve model için hesaplanamadı. Nedeni satırda yazıyor.' },
  };
  const grupOf = (t) => ({ 'geçti': 'gecti', 'sınırda': 'sinirda', 'kaldı': 'kaldi', yok: 'yok' }[t.durum]);
  const TEST_GORUNUM = { bg: ['bg'], bpg: ['het', 'bpg'], white: ['het', 'white'], arch: ['het', 'arch'], jb: ['normal'], reset: ['reset'], chow: ['chow'] };
  function oneriBilgisi(s, t) {
    const kesit = s.veri_turu === 'kesit', kov = s.kovaryans;
    const saglam = kesit ? 'white' : 'nw', saglamAd = kesit ? 'White' : 'Newey-West';
    const duzeltildi = (kov === 'nw' || kov === 'white') ? `Standart hatalar zaten ${kov === 'nw' ? 'Newey-West' : 'White'} ile düzeltildi; katsayı yorumların bu hâliyle geçerli.` : null;
    const B = {
      bg: { anlam: 'Artıklar birbirine bağlı (otokorelasyon). Standart hatalar olduğundan küçük çıkabilir, bu da katsayıları yanlışlıkla anlamlı gösterebilir.',
            yap: duzeltildi || 'HAC (Newey-West) standart hatalarıyla yeniden tahmin et. Sorun sürüyorsa bağımlı değişkenin gecikmesini ekle: y(-1).', eylem: duzeltildi ? null : 'nw' },
      bpg: { anlam: 'Hata varyansı açıklayıcılara göre değişiyor (değişen varyans). Katsayılar sapmasız ama standart hatalar güvenilir değil.',
             yap: duzeltildi || `${saglamAd} standart hatalarıyla yeniden tahmin et.`, eylem: duzeltildi ? null : saglam },
      white: { anlam: 'Hata varyansı açıklayıcılara ya da onların karelerine göre değişiyor (değişen varyans). Standart hatalar güvenilir değil.',
               yap: duzeltildi || `${saglamAd} standart hatalarıyla yeniden tahmin et.`, eylem: duzeltildi ? null : saglam },
      arch: { anlam: 'Hata varyansı zaman içinde kümeleniyor: sakin ve oynak dönemler var (koşullu değişen varyans).',
              yap: duzeltildi || 'Standart hatalar için Newey-West kullan. Oynaklığı modellemek GARCH gerektirir, bu araçta yok.', eylem: duzeltildi ? null : 'nw' },
      jb: { anlam: 'Artıklar normal dağılmıyor. Küçük örneklemde t ve F testleri yanıltıcı olabilir; büyük örneklemde genelde sorun olmaz.',
            yap: 'Aykırı gözlemlere bak; bağımlı değişkenin logunu dene: log(y).', eylem: 'estimate' },
      reset: { anlam: 'Modelin biçimi eksik olabilir: doğrusal olmayan bir ilişki ya da modelde olmayan önemli bir değişken var.',
               yap: 'Değişkenlerin logunu ya da karesini ekle: log(x), x^2. Standart hata düzeltmesi bu sorunu çözmez.', eylem: 'estimate' },
      chow: { anlam: 'Kırılma noktasından önce ve sonra katsayılar farklı: ilişki dönem içinde değişmiş.',
              yap: 'Kırılma dönemi için kukla değişken üret (Genr: kukla = @trend>=n) ya da örneklemi böl. Standart hata düzeltmesi bu sorunu çözmez.', eylem: 'genr' },
    };
    if (t.durum === 'yok') return { anlam: t.neden, yap: 'Daha çok gözlemle ya da daha az açıklayıcıyla yeniden dene.', eylem: null };
    if (t.durum === 'geçti') return { anlam: 'Bu testte sorun işareti yok.', yap: null, eylem: null };
    const o = B[t.kod];
    if (!o) return null;
    return t.durum === 'sınırda' ? { anlam: o.anlam + ' (Sınırda: işaret zayıf.)', yap: o.yap, eylem: o.eylem } : o;
  }
  function oneriSatiri(s, t) {
    const o = oneriBilgisi(s, t);
    const eylemAd = { nw: 'HAC (Newey-West) ile yeniden tahmin et', white: 'White ile yeniden tahmin et', estimate: 'Denklemi düzenle', genr: 'Genr ile seri üret' };
    return `<li><div class="oz-ust"><span><b>${esc(t.konu)}</b><span class="mono">${esc(t.ad)}</span></span><span class="p">${t.p === null ? '—' : f(t.p, 4)}</span></div>
      ${o ? `<p class="oz-anlam">${esc(o.anlam)}</p>${o.yap ? `<p class="oz-yap"><b>Ne yapmalısın:</b> ${esc(o.yap)}</p>` : ''}${o.eylem ? `<button type="button" class="dugme ince" data-e="oneri" data-eylem="${o.eylem}">${eylemAd[o.eylem]}</button>` : ''}` : ''}</li>`;
  }
  function kararSatiri(s) {
    if (s.yontem === 'arma') return '<p class="mono">Halkada yalnızca normallik testi var. Artıkların seri korelasyonunu Correlogram görünümünden kontrol et.</p>';
    const kalan = s.testler.filter((x) => x.durum === 'kaldı').map((x) => x.kod);
    const saglam = s.kovaryans === 'nw' || s.kovaryans === 'white';
    const bicim = kalan.filter((k) => k === 'reset' || k === 'chow');
    const sh = kalan.filter((k) => ['bg', 'bpg', 'white', 'arch'].includes(k));
    let ton, metin;
    if (s.yorum.sahte_regresyon || bicim.length) {
      ton = 'kaldi';
      metin = s.yorum.sahte_regresyon ? 'Güvenme: sahte regresyon belirtisi var (R² > DW). Serileri aç, Unit Root Test ile durağanlığa bak.' : 'Güvenme: modelin biçiminde ya da kararlılığında sorun var. Standart hata düzeltmesi bunu çözmez.';
    } else if (sh.length && !saglam) {
      ton = 'sinirda'; metin = 'Dikkatli kullan: standart hatalar güvenilir değil. Aşağıdaki düzeltmeyi uygula.';
    } else if (kalan.length) {
      ton = 'sinirda'; metin = sh.length ? 'Kullanılabilir, dikkatle: sorunlar standart hata düzeltmesiyle karşılandı.' : 'Dikkatli kullan: bazı testler sorun işareti verdi.';
    } else { ton = 'gecti'; metin = 'Kullanılabilir: tanı testleri sorun işareti vermedi.'; }
    return `<p class="karar"><i class="isaret i-${ton}" aria-hidden="true"></i><span>${esc(metin)}</span></p>`;
  }
  function halkaBilgisi(s, secili) {
    const testler = s.testler.filter(t => grupOf(t) === secili);
    if (!testler.length) return {
      merkez: `<b>${s.saglik.toplam}</b><span>test</span>`,
      ozet: '<p class="mono halka-ipucu">Halkada bir dilimi veya altındaki etiketi seç. Test adına dokunarak sonuç tablosunu açabilirsin.</p>',
    };
    const grup = GRUP[secili];
    return {
      merkez: `<b>${testler.length}</b><span>${grup.ad}</span>`,
      ozet: `<div class="halka-ozet" role="region" aria-label="Seçilen grup">
        <div class="halka-baslik"><b><i class="isaret i-${secili}" aria-hidden="true"></i>${testler.length} test ${grup.ad}</b><button type="button" class="baglanti" data-e="halka" data-grup="${secili}">Seçimi kaldır</button></div>
        <p class="mono">${esc(grup.aciklama)}</p><ul>${testler.map(t => oneriSatiri(s, t)).join('')}</ul></div>`,
    };
  }
  function halkaSec(el) {
    const p = aktifPencere(), kutu = el.closest('.halka-kutu');
    p.halka = p.halka === el.dataset.grup ? null : el.dataset.grup;
    const { merkez, ozet } = halkaBilgisi(p.sonuc, p.halka);
    kutu.querySelector('.sekil').classList.toggle('secimli', !!p.halka);
    for (const oge of kutu.querySelectorAll('.dilim, .lej')) {
      const sec = oge.dataset.grup === p.halka;
      oge.classList.toggle('sec', sec);
      oge.setAttribute('aria-pressed', String(sec));
    }
    kutu.querySelectorAll('.test').forEach((oge, i) => {
      oge.classList.toggle('secili', grupOf(p.sonuc.testler[i]) === p.halka);
    });
    kutu.querySelector('.orta').innerHTML = merkez;
    if (el.closest('.halka-ozet')) kutu.querySelector(`.lej[data-grup="${el.dataset.grup}"]`)?.focus({ preventScroll: true });
    kutu.querySelector('.halka-detay').innerHTML = ozet;
  }
  function saglik(s, p) {
    const h = s.saglik, C = 2 * Math.PI * 76, ARALIK = 3, secili = p.halka;
    const sayi = { gecti: h.gecti, sinirda: h.sinirda, kaldi: h.kaldi, yok: h.hesaplanamadi || 0 };
    const dilimler = ['gecti', 'sinirda', 'kaldi'].filter((g) => sayi[g] > 0);
    let basla = 0;
    const yaylar = dilimler.map((g) => {
      const pay = sayi[g] / h.toplam, uzun = Math.max(0, pay * C - (dilimler.length > 1 ? ARALIK : 0));
      const yay = `<circle class="dilim d-${g}${secili === g ? ' sec' : ''}" cx="100" cy="100" r="76" stroke-dasharray="${uzun.toFixed(2)} ${C.toFixed(2)}" stroke-dashoffset="${(-basla * C).toFixed(2)}" transform="rotate(-90 100 100)" data-e="halka" data-grup="${g}" role="button" tabindex="0" aria-pressed="${secili === g}" aria-label="${sayi[g]} test ${GRUP[g].ad}. Hangi testler olduğunu görmek için seç"/>`;
      basla += pay; return yay;
    }).join('');
    const satirlar = s.testler.map((t) => {
      const sn = durumSinif[t.durum] || 'yok', g = grupOf(t);
      const gor = TEST_GORUNUM[t.kod], etkin = gor && p.gorunum === gor[0] && (gor[1] === undefined || p.het === gor[1]);
      return `<li class="test${secili === g ? ' secili' : ''}${etkin ? ' etkin' : ''}"><button type="button" data-e="test-git" data-kod="${esc(t.kod)}" title="${esc(t.durum === 'yok' ? t.neden : 'Tabloyu aç')}"><i class="isaret i-${sn}" aria-hidden="true"></i>
        <span class="ad"><b>${esc(t.konu)}</b><span class="mono">${esc(t.ad)}</span></span>
        <span class="p ${t.durum === 'kaldı' ? 'kal' : ''}">${t.p === null ? '—' : f(t.p, 4)}</span></button></li>`;
    }).join('');
    const lejant = ['gecti', 'sinirda', 'kaldi', 'yok'].filter((g) => sayi[g] > 0)
      .map((g) => `<button type="button" class="lej${secili === g ? ' sec' : ''}" data-e="halka" data-grup="${g}" aria-pressed="${secili === g}"><i class="isaret i-${g}" aria-hidden="true"></i>${sayi[g]} ${GRUP[g].ad}</button>`).join('');
    const { merkez, ozet } = halkaBilgisi(s, secili);
    return `${kararSatiri(s)}<div class="saglik"><div class="sekil${secili && sayi[secili] > 0 ? ' secimli' : ''}"><svg viewBox="0 0 200 200" role="group" aria-label="Test sonuçları halkası"><circle class="zemin" cx="100" cy="100" r="76"/>${yaylar}</svg>
      <div class="orta">${merkez}</div></div><ul class="testler">${satirlar}</ul></div>
      <div class="lejant">${lejant}</div>${s.yontem === 'tsls' ? '<p class="mono">TSLS: seri korelasyon, değişen varyans ve RESET testleri EViews’te de bu yöntem için yok; burada yalnız artıkların normalliği var.</p>' : ''}<div class="halka-detay" aria-live="polite">${ozet}</div>`;
  }

  // ================================================================ Series / Group / Coef
  async function seriVerisiAl(p, arkaPlanda = false) {
    p.yukleniyor = true;
    try { p.veri = await yolla('/api/seriler', { veri_id: durum.veri.veri_id, adlar: p.adlar }); p.hata = null; }
    catch (e) { p.hata = e.message; p.veri = { hata: true }; }
    p.yukleniyor = false;
    if (!arkaPlanda && aktifPencere() === p) pencereCiz();
  }
  // Tanı testleri, öngörü ve çok değişkenli modeller aynı form ve kart yapısını kullanır.
  const GRUP_ANALIZ = [
    { k: 'granger', ad: 'Granger Causality' }, { k: 'var', ad: 'Vector Autoregression' },
    { k: 'lags', ad: 'VAR Lag Order Selection' },
    { k: 'irf', ad: 'Impulse Response' }, { k: 'fevd', ad: 'Variance Decomposition' },
    { k: 'eg', ad: 'Engle-Granger' }, { k: 'johansen', ad: 'Johansen Cointegration' },
    { k: 'vecm', ad: 'Vector Error Correction (VECM)' },
  ];
  const PANEL_ANALIZ = [
    { k: 'fe', ad: 'Fixed Effects' }, { k: 're', ad: 'Random Effects' },
    { k: 'hausman', ad: 'Hausman Test' },
  ];
  function sayilar(alt, ust) {
    return Array.from({ length: Math.max(0, ust - alt + 1) }, (_, i) => [alt + i, alt + i]);
  }
  function analizGorunumu(p) {
    const k = p.gorunum, a = p.alanlar[k] || {}, s = p.raporlar[k] || {};
    const alan = (ad, baslik, deger, ipucu = '') => `<div class="alan gor-alan${ad === 'spec' || ad === 'terimler' ? ' genis' : ''}"><label for="a-${ad}">${baslik}</label>
      <input id="a-${ad}" name="${ad}" type="text" spellcheck="false" value="${esc(a[ad] ?? deger)}" placeholder="${esc(ipucu)}"${ad !== 'orneklem' ? ' required' : ''}></div>`;
    const secenek = (ad, baslik, liste, varsayilan) => `<div class="alan gor-alan"><label for="a-${ad}">${baslik}</label>
      <select id="a-${ad}" name="${ad}">${liste.map(([x, ad_]) => `<option value="${esc(x)}"${String(x) === String(a[ad] ?? varsayilan) ? ' selected' : ''}>${esc(ad_)}</option>`).join('')}</select></div>`;
    let giris, not = '';
    if (k === 'forecast') {
      giris = alan('ad', 'Öngörü serisi', 'yf') + alan('aralik', 'Öngörü örneklemi', p.orneklem)
        + secenek('dinamik', 'Yöntem', [['0', 'Static'], ['1', 'Dynamic']], '0');
      not = 'Dynamic, bağımlı değişkenin gecikmelerinde önceki öngörüleri kullanır. Aynı adlı eski öngörü yenilenir.';
    } else if (k === 'testadd' || k === 'testdrop') {
      giris = alan('terimler', k === 'testadd' ? 'Eklenecek değişkenler' : 'Çıkarılacak değişkenler', '', 'Terimleri boşlukla ayır');
      not = 'Aynı gözlemlerle klasik F ve olabilirlik oranı testi yapılır. Açık denklem değişmez.';
    } else if (p.tur === 'ardl') {
      giris = alan('spec', 'Denklem · önce bağımlı seri', p.spec, 'y c x1 x2')
        + secenek('secim', 'Gecikme seçimi', [['sabit', 'Elle belirle'], ['aic', 'Otomatik · AIC'], ['sic', 'Otomatik · SIC']], 'sabit')
        + secenek('p', 'p · bağımlı seri', sayilar(1, 12), 1)
        + alan('q', 'q · açıklayıcı seriler', '1', '1 veya 1,2')
        + secenek('case', 'Sabit ve trend', [[1, '1 · Sabit ve trend yok'], [2, '2 · Kısıtlı sabit'], [3, '3 · Serbest sabit'], [4, '4 · Serbest sabit, kısıtlı trend'], [5, '5 · Serbest sabit ve trend']], 3)
        + alan('orneklem', 'Örneklem', '', durum.veri.orneklem_metin);
      not = 'q için 0–12 arasında bir sayı veya her seri için virgülle ayrılmış değerler yaz. Otomatik seçimde p ve q üst sınırdır. 1. seçenekte denklemden c’yi çıkar. I(2) serilerle sınır testi kullanma.';
    } else if (p.tur === 'grup') {
      const fark = ['eg', 'johansen', 'vecm'].includes(k);
      const j = p.raporlar.johansen;
      const ilk = k === 'vecm' ? (p.alanlar.johansen?.gecikme ?? 1) : k === 'lags' ? 4 : fark ? 1 : 2;
      giris = secenek('gecikme', k === 'lags' ? 'En yüksek gecikme' : fark ? 'Farkların gecikme sayısı' : k === 'granger' ? 'Gecikme sayısı' : 'VAR gecikme sayısı', sayilar(fark ? 0 : 1, 12), ilk);
      not = 'Örneklem · ' + durum.veri.orneklem_metin + ' · Sabit terim dahil. ';
      if (k === 'vecm') {
        const r = j?.iz_rank === j?.maks_rank ? j?.iz_rank : null;
        giris += secenek('rank', 'Eşbütünleşme sayısı (rank)', sayilar(1, p.adlar.length - 1), r > 0 && r < p.adlar.length ? r : 1);
        not += j?.baslik ? `Johansen (%5, ${p.alanlar.johansen.gecikme} fark gecikmesi) · Trace ${j.iz_rank}, Max-Eigen ${j.maks_rank}. ` : 'Önce Johansen testiyle rank değerini kontrol et. ';
        not += 'Aynı fark gecikmesini kullan. Rank sıfır veya seri sayısına eşitse bu VECM uygun olmaz.';
      } else if (k === 'irf' || k === 'fevd') {
        giris += secenek('ufuk', 'Dönem sayısı', sayilar(1, 100), 10);
        if (k === 'irf') giris += secenek('sh', 'Standart hatalar', [['1', 'Analitik'], ['0', 'Gösterme']], '1');
        not += (k === 'irf' ? 'Bir standart sapmalık şokun her dönemdeki tepkisi gösterilir.' : 'Her şokun öngörü hatası varyansındaki payı yüzde olarak gösterilir.')
          + ' Cholesky sırası seçtiğin sıradır. Sırayı değiştirmek için grubu yeniden aç.';
      } else if (k === 'lags') not += 'Yıldız, her ölçütün aynı örneklemde seçtiği gecikmeyi gösterir. Düzey VAR(p) için VECM’de p − 1 fark gecikmesi kullanılır (p ≥ 1).';
      else not += 'Seriler zaman sırasıyla ve kesintisiz olmalı.';
    } else {
      const liste = durum.veri.sutunlar.filter(c => !c.turetilmis).map(c => [c.ad, c.ad]);
      const yapi = durum.veri.panel || {};
      const bul = r => liste.find(([ad]) => r.test(ad))?.[0];
      giris = secenek('kimlik', 'Kesit kimliği', liste, yapi.kimlik || bul(/^(id|firm|firma|ülke|ulke|country|birim)$/i))
        + secenek('donem', 'Dönem', liste, yapi.donem || bul(/^(year|yil|yıl|tarih|date|dönem|donem|time)$/i) || liste[1]?.[0])
        + alan('spec', 'Denklem', p.spec, 'y c x1 x2') + alan('orneklem', 'Dönem aralığı', '', 'Aktif örneklem');
      not = 'Her kesit ve dönem çifti tek satır olmalı. Aralığı boş bırakırsan aktif örneklem kullanılır. Tüm dönemler için @all yaz.';
    }
    let cikti = '';
    if (s.baslik) {
      let ozet = '';
      if (k === 'ardl') ozet = ardlOzeti(s);
      if (k === 'vecm') ozet = `<section class="ders-ozet" aria-label="VECM özeti">
        <h2>VECM · ${s.rank} denge ilişkisi · ${s.gozlem} gözlem</h2>
        <p>Cointegrating Eq tablosu uzun dönem ilişkisini gösterir. Error Correction tablosundaki CointEq satırları her serinin geçmişteki denge sapmasına nasıl tepki verdiğini anlatır.</p>
        <p>İlk denge ilişkisinin D(${esc(evAd(p.adlar[0]))}) denklemindeki katsayısı ${f(s.alpha[0][0], 6)}. İşareti ve büyüklüğü, denge denklemi için seçilen normalizasyona bağlıdır.</p></section>`;
      cikti = ozet + evKart(s.baslik, s.bloklar);
      if (s.denklem) cikti += tahminCiktisi(s.denklem, s.denklem_baslik);
    }
    return `<form data-f="analiz" class="gor-ayar" autocomplete="off">${giris}
      <button type="submit" class="dugme ana"${s.bekle ? ' disabled' : ''}>${s.bekle ? 'Hesaplanıyor…' : 'Hesapla'}</button>
      <p class="mono analiz-not">${esc(not)}</p></form>${s.hata ? `<p class="hata" role="alert">${esc(s.hata)}</p>` : ''}${cikti}`;
  }
  function ardlOzeti(s) {
    const sinir = s.f_sinir.find(x => x.yuzde === 5);
    const yorum = {
      reject: 'F değeri üst sınırı aşıyor. “Uzun dönemli düzey ilişkisi yoktur” hipotezi reddediliyor.',
      retain: 'F değeri alt sınırın altında. “Uzun dönemli düzey ilişkisi yoktur” hipotezi reddedilemiyor.',
      inconclusive: 'F değeri iki sınır arasında veya sınırda. Bu testle kesin bir karar verilemiyor.',
    };
    const donem = s.uzun_donem.slice(0, s.q.length).map(x => {
      const simdi = s.katsayilar.find(b => b.ad === x.ad);
      return simdi ? `<li><b>${esc(x.ad)}</b> · aynı dönemde ${f(simdi.katsayi, 4)} · uzun dönemde ${f(x.katsayi, 4)}</li>` : '';
    }).join('');
    return `<section class="ders-ozet" aria-label="ARDL özeti"><h2>${esc(s.baslik)} · ${s.gozlem} gözlem</h2>
      <ul>${donem}</ul><p><b>F sınır testi (%5)</b> · F = ${f(s.f, 3)} · alt ${f(sinir.i0, 2)} · üst ${f(sinir.i1, 2)}</p>
      <p>${yorum[sinir.karar]} Eşikler büyük örneklemler içindir. Uzun dönem katsayılarını yorumlamadan önce birim kökleri ve hata düzeltme sonucunu da kontrol et.</p></section>`;
  }
  function ardlAc(spec) {
    const adlar = durum.secim;
    const ornek = durum.veri.ornek && seriVar('TUKETIM') && seriVar('GELIR');
    const denklem = spec ?? (adlar.length > 1 ? [adlar[0], 'c', ...adlar.slice(1)].join(' ') : ornek ? 'tuketim c gelir' : '');
    const p = yeniPencere('ardl', { ad: 'ARDL', gorunum: 'ardl', spec: denklem });
    pencereEkle(p);
    ciz();
    return p;
  }
  function ardlPenceresi(p) {
    return `<div class="pen-bas"><div><p class="ust-yazi">ARDL · ${esc(durum.veri.ad)}</p><h1 class="pen-baslik">Kısa ve uzun dönem ilişkisi</h1></div>
      <div class="arac"><button type="button" class="baglanti" data-e="yazdir">Yazdır</button></div></div>
      <p class="ders-giris">ARDL, bir seriyi kendi geçmişiyle ve diğer serilerin bugünkü ve geçmiş değerleriyle açıklar. Örneğin ARDL(1,1) ile bu çeyreğin tüketimini geçen çeyreğin tüketimi, bu çeyreğin geliri ve geçen çeyreğin geliriyle tahmin edebilirsin.</p>
      <div class="gor-icerik">${analizGorunumu(p)}</div>`;
  }
  function panelAc() {
    const v = durum.veri;
    const secim = durum.secim;
    const spec = secim.length > 1 ? [secim[0], 'c', ...secim.slice(1)].join(' ')
      : v.ornek && v.panel?.kimlik === 'firm' ? 'invest c value capital' : '';
    pencereEkle(yeniPencere('panel', { ad: 'Panel', gorunum: 'fe', spec }));
    ciz();
    pencereyeGit();
  }
  function panelPenceresi(p) {
    const liste = PANEL_ANALIZ.map(({ k, ad }) => `<li><button type="button" class="gor${p.gorunum === k ? ' etkin' : ''}" data-e="gor" data-k="${k}">${ad}</button></li>`).join('');
    return `<div class="pen-bas"><div><p class="ust-yazi">Panel · ${esc(durum.veri.ad)}</p><h1 class="pen-baslik">${PANEL_ANALIZ.find(x => x.k === p.gorunum).ad}</h1></div>
      <div class="arac"><button type="button" class="baglanti" data-e="yazdir">Yazdır</button></div></div>
      <div class="denk-izgara iki-sutun">${gorunumMenusu(liste)}
      <div class="gor-icerik">${analizGorunumu(p)}</div></div>`;
  }
  async function analizCalistir(p, alanlar, arkaPlanda = false) {
    const islem = p.gorunum, veri_id = durum.veri.veri_id;
    if (p.raporlar[islem]?.bekle) return;
    p.alanlar[islem] = alanlar;
    const g = { veri_id, islem, ...alanlar };
    const yol = p.tur === 'denklem' ? 'tani' : p.tur;
    if (p.tur === 'panel') {
      p.spec = g.spec;
      for (const x of PANEL_ANALIZ) p.alanlar[x.k] = alanlar;
      p.raporlar = {};
    } else if (p.tur === 'grup') {
      g.adlar = p.adlar;
      for (const ad of ['gecikme', 'rank', 'ufuk']) if (ad in g) g[ad] = Number(g[ad]);
      if ('sh' in g) g.sh = g.sh === '1';
    } else if (p.tur === 'ardl') {
      p.spec = g.spec;
      g.p = Number(g.p);
      g.case = Number(g.case);
      const q = String(g.q).split(',').map(x => /^\d+$/.test(x.trim()) ? Number(x) : null);
      g.q = q.length === 1 ? q[0] : q;
    } else {
      Object.assign(g, { spec: p.spec, orneklem: p.orneklem, denklem_adi: p.ad, kovaryans: p.kov, dinamik: g.dinamik === '1' });
    }
    const bekle = { bekle: true };
    p.raporlar[islem] = bekle;
    if (!arkaPlanda) {
      ileti('Hesaplanıyor…');
      ciz();
    }
    try {
      const r = await yolla('/api/' + yol, g);
      if (durum.veri?.veri_id !== veri_id || p.raporlar[islem] !== bekle) return;
      if (r.veri) { veriyiTazele(r.veri); delete r.veri; }
      p.raporlar[islem] = r;
      ileti(islem === 'forecast' ? `${evAd(r.ad)} serisine ${r.uretilen} öngörü yazıldı.` : r.baslik);
    } catch (e) {
      p.raporlar[islem] = { hata: e.message };
      ileti(e.message, true);
    }
    if (!arkaPlanda) ciz();
  }

  const SERI_GOR = [{ k: 'tablo', ad: 'Spreadsheet' }, { k: 'istat', ad: 'Descriptive Statistics' }, { k: 'kok', ad: 'Unit Root Test' }];
  const GRUP_GOR = [{ k: 'tablo', ad: 'Spreadsheet' }, { k: 'istat', ad: 'Descriptive Stats' }, { k: 'kor', ad: 'Correlation' }, ...GRUP_ANALIZ];
  const ISTAT_SATIR = [['Mean', 'ortalama'], ['Median', 'ortanca'], ['Maximum', 'en_buyuk'], ['Minimum', 'en_kucuk'], ['Std. Dev.', 'std'], ['Skewness', 'carpiklik'], ['Kurtosis', 'basiklik'], ['Jarque-Bera', 'jb'], ['Probability', 'jb_p'], ['Sum', 'toplam'], ['Sum Sq. Dev.', 'kare_sapma'], ['Observations', 'gozlem']];
  const istatDeger = (st, a) => a === 'gozlem' ? String(st.gozlem) : a === 'jb_p' ? fEv(st.jb_p, 6) : fEv(st[a]);
  function seriPenceresi(p) {
    const seri = p.tur === 'seri', gorler = seri ? SERI_GOR : GRUP_GOR;
    const liste = gorler.map((g) => `<li><button type="button" class="gor${p.gorunum === g.k ? ' etkin' : ''}" data-e="gor" data-k="${g.k}"${p.gorunum === g.k ? ' aria-current="true"' : ''}>${esc(g.ad)}</button></li>`).join('');
    const d = p.veri;
    let icerik;
    if (!d) icerik = '<p class="mono">Yükleniyor…</p>';
    else if (d.hata) icerik = `<p class="hata" role="alert">${esc(p.hata)}</p>`;
    else if (p.gorunum === 'tablo') {
      const satir = d.etiketler.map((e, i) => [e, ...d.adlar.map((a) => fHucre(d.degerler[a][i]))]);
      icerik = evKart('Spreadsheet', [{ tablo: { bas: ['obs', ...d.adlar.map(evAd)], satir } }]) + (d.toplam_satir > d.etiketler.length ? `<p class="mono">${d.toplam_satir} satırdan ilk ${d.etiketler.length} satır.</p>` : '');
    } else if (p.gorunum === 'istat') {
      const st = seri ? d.istat : d.ortak_istat;
      const bas = [`Sample: ${d.orneklem_metin}`];
      icerik = evKart(seri ? 'Descriptive Statistics' : 'Descriptive Stats (Common Sample)', [{ ust: bas },
        { tablo: { bas: ['', ...d.adlar.map(evAd)], satir: ISTAT_SATIR.map(([ad, a]) => [ad, ...d.adlar.map((c) => istatDeger(st[c], a))]) } }]);
    } else if (p.gorunum === 'kor') {
      icerik = d.korelasyon ? evKart('Correlation', [{ ust: ['Correlation', `Sample: ${d.orneklem_metin}`, `Included observations: ${d.ortak_gozlem}`] },
        { tablo: { bas: ['', ...d.adlar.map(evAd)], satir: d.adlar.map((a, i) => [evAd(a), ...d.korelasyon[i].map((x) => fEv(x))]) } }]) : '<p class="mono">Korelasyon için en az iki seri ve üç ortak gözlem gerekir.</p>';
    } else if (!seri) icerik = analizGorunumu(p);
    else icerik = birimKokGorunumu(p);
    return `<div class="pen-bas"><div><p class="ust-yazi">${esc(pencereBasligi(p))} · Workfile: ${esc(evAd(durum.veri.ad.replace(/\.(xlsx|xlsm|csv)$/i, '')))}</p>
        <h1 class="pen-baslik">${esc(p.adlar.map(evAd).join(' '))}</h1></div>
        <div class="arac">${p.tur === 'grup' ? '<button type="button" class="dugme ince" data-e="grup-denklem">Denklem</button>' : ''}<button type="button" class="baglanti" data-e="yazdir">Yazdır</button></div></div>
      <div class="denk-izgara iki-sutun">${gorunumMenusu(liste)}<div class="gor-icerik">${icerik}</div></div>`;
  }
  function birimKokGorunumu(p) {
    const k = p.kok;
    const secim = (id, d, sec_, sec2) => `<select id="${id}" data-d="kok" data-k="${d}">${sec_.map(([v, a]) => `<option value="${v}"${String(v) === String(sec2) ? ' selected' : ''}>${a}</option>`).join('')}</select>`;
    const regler = [['c', 'Intercept'], ['ct', 'Trend and intercept']].concat(k.test !== 'kpss' ? [['n', 'None']] : []);
    return `<form class="gor-ayar" data-f="kok">
        <div class="alan gor-alan"><label for="k-test">Test type</label>${secim('k-test', 'test', [['adf', 'Augmented Dickey-Fuller'], ['pp', 'Phillips-Perron'], ['kpss', 'Kwiatkowski-Phillips-Schmidt-Shin']], k.test)}</div>
        <div class="alan gor-alan"><label for="k-derece">Test for unit root in</label>${secim('k-derece', 'derece', [[0, 'Level'], [1, '1st difference'], [2, '2nd difference']], k.derece)}</div>
        <div class="alan gor-alan"><label for="k-reg">Include in test equation</label>${secim('k-reg', 'reg', regler, k.reg)}</div>
        <button type="submit" class="dugme ince">Testi çalıştır</button></form>
      ${k.hata ? `<p class="hata" role="alert">${esc(k.hata)}</p>` : ''}${k.sonuc ? birimKokKarti(k.sonuc, p.adlar[0], k) : ''}`;
  }
  function adfDenklemKarti(r) {
    const d = r.denklem, z = r.zaman || {};
    const baslik = r.test === 'pp' ? 'Phillips-Perron Test Equation' : 'Augmented Dickey-Fuller Test Equation';
    return evKart(baslik, [
      { ust: [baslik, `Dependent Variable: ${d.bagimli}`, 'Method: Least Squares', `Date: ${z.tarih || ''}   Time: ${z.saat || ''}`,
        `Sample (adjusted): ${d.ornek_bas} ${d.ornek_son}`, `Included observations: ${d.gozlem} after adjustments`] },
      { kat: evKatSatirlari(d.katsayilar) }, { iki: evAltSatirlari(d.ozet) }]);
  }
  function birimKokKarti(r, ad, k) {
    const sa = [evAd(ad), `D(${evAd(ad)})`, `D(${evAd(ad)},2)`][k.derece];
    const exo = { c: 'Constant', ct: 'Constant, Linear Trend', n: 'None' }[k.reg];
    const kr = (y) => fEv(r.kritik[y]);
    if (r.test === 'pp') {
      return evKart('Unit Root Test', [{ ust: [`Null Hypothesis: ${sa} has a unit root`, `Exogenous: ${exo}`, `Bandwidth: ${r.gecikme} (Newey-West fixed) using Bartlett kernel`] },
        { tablo: { bas: ['', 'Adj. t-Stat', 'Prob.*'], satir: [['Phillips-Perron test statistic', fEv(r.istatistik), fEv(r.p, 4)], ['Test critical values:  1% level', kr('1%'), ''], ['5% level', kr('5%'), ''], ['10% level', kr('10%'), '']] } },
        { ust: ['*MacKinnon (1994) one-sided p-values.'] },
        { tablo: { bas: ['', 'Variance'], satir: [['Residual variance (no correction)', fEv(r.ham_varyans)], ['HAC corrected variance (Bartlett kernel)', fEv(r.uzun_varyans)]] } }])
        + (r.denklem ? adfDenklemKarti(r) : '') + `<p class="mono">${esc(r.not)}</p>`;
    }
    if (r.test === 'adf') {
      return evKart('Unit Root Test', [{ ust: [`Null Hypothesis: ${sa} has a unit root`, `Exogenous: ${exo}`, `Lag Length: ${r.gecikme} (Automatic - based on SIC, maxlag=${r.en_cok_gecikme})`] },
        { tablo: { bas: ['', 't-Statistic', 'Prob.*'], satir: [['Augmented Dickey-Fuller test statistic', fEv(r.istatistik), fEv(r.p, 4)], ['Test critical values:  1% level', kr('1%'), ''], ['5% level', kr('5%'), ''], ['10% level', kr('10%'), '']] } },
        { ust: ['*MacKinnon (1996) one-sided p-values.'] }]) + (r.denklem ? adfDenklemKarti(r) : '') + `<p class="mono">${esc(r.not)}</p>`;
    }
    return evKart('Unit Root Test', [{ ust: [`Null Hypothesis: ${sa} is stationary`, `Exogenous: ${exo}`, `Bandwidth: ${r.gecikme} (automatic) using Bartlett kernel`] },
      { tablo: { bas: ['', '', 'LM-Stat.'], satir: [['Kwiatkowski-Phillips-Schmidt-Shin test statistic', '', fEv(r.istatistik)], ['Asymptotic critical values*:', '1% level', kr('1%')], ['', '5% level', kr('5%')], ['', '10% level', kr('10%')]] } },
      { ust: ['*Kwiatkowski-Phillips-Schmidt-Shin (1992, Table 1)'] }]) + `<p class="mono">${esc(r.not)}</p>`;
  }
  function katsayiPenceresi() {
    const d = [...durum.pencereler].reverse().find((p) => p.tur === 'denklem' && p.sonuc);
    if (!d) return '<div class="bos"><h2>Coef: C</h2><p>Katsayı vektörü son tahmin edilen denklemin katsayılarını tutar. Henüz denklem yok.</p></div>';
    return `<div class="pen-bas"><div><p class="ust-yazi">Coef: C · son denklem: ${esc(d.sonuc.komut.toUpperCase())}</p><h1 class="pen-baslik">C</h1></div></div>`
      + evKart('Coefficient vector C', [{ tablo: { bas: ['', 'C1'], satir: d.sonuc.katsayilar.map((k, i) => [`R${i + 1}`, fEv(k.katsayi)]) } }]);
  }

  // ================================================================ diyaloglar
  let geriOdak = null;
  function diyalogKapat() {
    if (durum.diyalog?.bekle) return;
    durum.diyalog = null;
    diyalogCiz();
    geriOdak?.focus({ preventScroll: true });
    geriOdak = null;
  }
  function diyalogCiz() {
    const k = $('diyalog-kok'), d = durum.diyalog;
    const onceki = k.querySelector('.diyalog'), ilkAcilis = !onceki;
    for (const el of [document.querySelector('.ust'), $('icerik')]) el.inert = !!d;
    if (!d) {
      k.replaceChildren();
      document.body.classList.remove('diyalog-acik');
      return;
    }
    const odak = document.activeElement?.id;
    const konum = onceki?.scrollTop || 0;
    document.body.classList.add('diyalog-acik');
    let ic = '';
    if (d.tur === 'denklem') {
      const kesit = durum.veri.veri_turu === 'kesit';
      const kov = [['ols', 'Ordinary'], ['white', 'White'], ['nw', 'HAC (Newey-West)']];
      ic = `<form data-f="denklem" autocomplete="off"><h2 id="dy-bas" class="dy-bas">Equation Estimation</h2>
        <div class="alan"><label for="dy-spec">Equation specification</label>
          <textarea id="dy-spec" rows="3" spellcheck="false">${esc(d.spec)}</textarea>
          <p class="mono">Bağımlı değişken, ardından c ve açıklayıcılar. Örnek: log(wage) c educ exper exper^2${!kesit && d.yontem === 'ls' ? ' · ARMA için sona ar(1) ma(1) ekle.' : ''}</p></div>
        <div class="dy-iki"><div class="alan"><label for="dy-yontem">Method</label><select id="dy-yontem" data-d="dy-yontem">${[['ls', 'LS / ARMA'], ['tsls', 'TSLS · İki aşamalı'], ['binary', 'Logit / Probit'], ['arch', 'ARCH / GARCH']].map(([v, a]) => `<option value="${v}"${(d.yontem || 'ls') === v ? ' selected' : ''}>${a}</option>`).join('')}</select></div>
          <div class="alan"><label for="dy-orneklem">Sample</label><input type="text" id="dy-orneklem" value="${esc(d.orneklem)}" spellcheck="false"></div></div>
        ${d.yontem === 'tsls' ? `<div class="alan"><label for="dy-arac">Instrument list</label>
          <textarea id="dy-arac" rows="2" spellcheck="false">${esc(d.araclar || '')}</textarea>
          <label class="secenek"><input type="checkbox" id="dy-arac-sabit"${d.aracSabit !== false ? ' checked' : ''}><span><b>Include a constant</b></span></label>
          <p class="mono">Dışsal açıklayıcılar ve dışlanmış araçlar. Örnek (Mroz): exper exper^2 mothereduc fathereduc</p></div>` : ''}
        ${d.yontem === 'binary' ? `<fieldset class="alan dy-kov"><legend>Binary estimation method</legend><div class="secenekler yatay">${[['probit', 'Probit'], ['logit', 'Logit']].map(([v, a]) => `<label class="secenek"><input type="radio" name="dy-ikili" value="${v}"${(d.ikiliTur || 'probit') === v ? ' checked' : ''}><span><b>${a}</b></span></label>`).join('')}<label class="secenek"><input type="radio" name="dy-ikili" value="extreme" disabled><span><b>Extreme value</b></span></label></div>
          <p class="mono">Bağımlı değişken 0/1 olmalı. Yoksa Genr ile üret: calisiyor = hours>0</p></fieldset>` : ''}
        ${d.yontem === 'arch' ? `<div class="dy-iki"><div class="alan"><label for="dy-arch">ARCH order</label><select id="dy-arch">${[1, 2, 3, 4, 5].map((n) => `<option${n === (d.archQ || 1) ? ' selected' : ''}>${n}</option>`).join('')}</select></div>
          <div class="alan"><label for="dy-garch">GARCH order</label><select id="dy-garch">${[0, 1, 2, 3].map((n) => `<option${n === (d.garchP === undefined ? 1 : d.garchP) ? ' selected' : ''}>${n}</option>`).join('')}</select></div></div>
          <p class="mono">Mean equation: bağımlı değişken, c ve açıklayıcılar. Varyans denkleminde yalnız sabit var. Error distribution: Normal (Gaussian). Yalnız zaman serisinde.</p>` : ''}
        <fieldset class="alan dy-kov"${d.yontem === 'binary' || d.yontem === 'arch' ? ' hidden' : ''}><legend>Options · Coefficient covariance matrix</legend><div class="secenekler yatay">${kov.map(([v, a]) => `<label class="secenek"><input type="radio" name="dy-kov" value="${v}"${d.kov === v ? ' checked' : ''}${kesit && v === 'nw' ? ' disabled' : ''}><span><b>${a}</b></span></label>`).join('')}</div>
          ${kesit ? '<p class="mono">Kesit veri: HAC (Newey-West) zaman serisi içindir.</p>' : ''}</fieldset>
        ${d.hata ? `<p class="hata" role="alert">${esc(d.hata)}</p>` : ''}
        <div class="dy-dugmeler"><button type="button" class="baglanti" data-e="dy-kapat">İptal</button><button type="submit" class="dugme ana"${d.bekle ? " disabled" : ""}>${d.bekle ? 'Tahmin ediliyor…' : 'Tamam'}</button></div></form>`;
    } else if (d.tur === 'genr') {
      ic = `<form data-f="genr" autocomplete="off"><h2 id="dy-bas" class="dy-bas">Generate Series by Equation</h2>
        <div class="alan"><label for="dy-genr">Enter equation</label><input type="text" id="dy-genr" value="${esc(d.metin)}" placeholder="lw = log(wage)" spellcheck="false">
          <p class="mono">İşlevler: log, exp, sqrt, abs, d, dlog, x(-1), ^, @trend. Örnek: exper2 = exper^2</p></div>
        ${d.hata ? `<p class="hata" role="alert">${esc(d.hata)}</p>` : ''}
        <div class="dy-dugmeler"><button type="button" class="baglanti" data-e="dy-kapat">İptal</button><button type="submit" class="dugme ana">Tamam</button></div></form>`;
    } else if (d.tur === 'sample') {
      ic = `<form data-f="sample" autocomplete="off"><h2 id="dy-bas" class="dy-bas">Sample</h2>
        <div class="alan"><label for="dy-aralik">Sample range pairs</label><input type="text" id="dy-aralik" value="${esc(d.aralik)}" spellcheck="false"><p class="mono">@all ya da başlangıç ve bitiş: ${esc(durum.veri.aralik[0])} ${esc(durum.veri.aralik[1])}</p></div>
        <div class="alan"><label for="dy-kosul">IF condition (optional)</label><input type="text" id="dy-kosul" value="${esc(d.kosul)}" placeholder="wage>0" spellcheck="false"><p class="mono">Birden çok koşul and ile: wage>0 and educ>=12</p></div>
        ${d.hata ? `<p class="hata" role="alert">${esc(d.hata)}</p>` : ''}
        <div class="dy-dugmeler"><button type="button" class="baglanti" data-e="dy-kapat">İptal</button><button type="submit" class="dugme ana">Tamam</button></div></form>`;
    } else if (d.tur === 'veri') {
      ic = `<h2 id="dy-bas" class="dy-bas">Veri aç</h2>${veriAcHtml(false)}<div class="dy-dugmeler"><button type="button" class="baglanti" data-e="dy-kapat">Kapat</button></div>`;
    }
    if (ilkAcilis) {
      k.innerHTML = '<div class="perde" data-e="perde"><div class="diyalog" role="dialog" aria-modal="true" aria-labelledby="dy-bas" tabindex="-1"></div></div>';
    }
    const kutu = k.querySelector('.diyalog');
    kutu.innerHTML = ic;
    kutu.scrollTop = konum;
    if (d.tur === 'veri') ornekleriDoldur();
    if (ilkAcilis) {
      const ilk = kutu.querySelector('textarea, input[type=text], button[data-ornek], select:not([disabled])') || kutu;
      ilk.focus({ preventScroll: true });
      if (ilk.setSelectionRange && ilk.value) ilk.setSelectionRange(ilk.value.length, ilk.value.length);
    } else if (d.hata) {
      const hata = kutu.querySelector('.hata');
      if (hata) { hata.tabIndex = -1; hata.focus(); }
    } else {
      const alan = odak && $(odak);
      (alan && kutu.contains(alan) ? alan : kutu).focus({ preventScroll: true });
    }
  }
  // Özetler, veri seçilmeden önce de ekrana sığar. Tam kaynak notu çalışma dosyasındadır.
  const ORNEK_OZET = {
    tuketim: '60 çeyrek · Tüketim, gelir ve faiz',
    talep: '60 çeyrek · Gelir, fiyat ve talep',
    pwt: '1950–2023 · GSYH, sermaye ve işgücü',
    mroz: '753 gözlem · Ücret, eğitim ve deneyim',
    grunfeld: '10 firma · 1935–1954 · 200 gözlem',
    getiri: '600 ay · Getiri ve oynaklık',
  };
  function veriAcHtml(giris) {
    return `<div class="${giris ? 'giris' : 'veri-sec'}">${giris ? '<div><h1>Çalışma dosyası aç</h1><p class="alt" role="status">Bir veri seti seç veya hazır bir analizle derse başla.</p></div>' : ''}
      ${durum.veriHata ? `<p class="hata" role="alert">${esc(durum.veriHata)}</p>` : ''}
      <div class="iki"><div><h2 class="et">Örnek veriler</h2><ul class="satirlar" id="ornekler"><li class="satir"><span class="mono">Örnekler yükleniyor…</span></li></ul></div>
        <div><h2 class="et">Kendi verin</h2><label class="birak" id="birak">
          <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 16V3m-5 5 5-5 5 5M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4"/></svg>
          <span><b>Excel veya CSV dosyanı buraya bırak</b><span class="mono">.xlsx, .xlsm, .csv · En fazla 10 MB</span></span>
          <input type="file" id="dosya" accept=".xlsx,.xlsm,.csv" aria-label="Dosya seç"><span class="dugme ince">Dosya seç</span></label>
          <p class="dosya-notu">İlk satırda sütun adları olmalı.${TARAYICI ? ' Dosyan bu sekmede işlenir. Sayfayı kapatmadan önce sonuçlarını kaydet.' : ''}
            <a href="${esc(document.querySelector('.kilavuz').href)}#veri" target="_blank" rel="noopener">EViews (.wf1) verisi nasıl aktarılır?</a></p>
          ${giris ? `<section class="hazir-model"><h2 class="et">Hazır analizler</h2>
          <h3>Tüketim, gelir ve faiz</h3><p>60 çeyreklik veriyle tüketim denklemini tahmin et ve tanı testlerini incele.</p>
          <div class="ders-komut"><code>ls tuketim c gelir faiz</code><button type="button" class="dugme ana" data-e="ilk-model">Hazır denklemi çalıştır</button></div></section>
          <section class="hazir-model zaman-ornek"><h3>Zaman serileri</h3>
          <p>ARDL ile kısa ve uzun dönemi karşılaştır. VECM ile Türkiye’de üretim, sermaye ve işgücü ilişkisini incele.</p>
          <div class="arac"><button type="button" class="dugme ince" data-e="ilk-ardl">ARDL örneğini çalıştır</button>
          <button type="button" class="dugme ince" data-e="ilk-vecm">VECM örneğini çalıştır</button></div></section>` : ''}</div></div></div>`;
  }
  async function ornekleriDoldur() {
    const liste = $('ornekler');
    if (!liste) return;
    try {
      if (!durum.ornekler) durum.ornekler = await istek('/api/ornekler');
      if (!liste.isConnected) return;
      liste.innerHTML = durum.ornekler.map((e) => `<li class="satir"><span><b>${esc(e.ad)}</b><span class="mono" title="${esc(e.not)}">${esc(ORNEK_OZET[e.id] || e.not)}</span></span><button type="button" class="dugme ince" data-e="ornek" aria-label="${esc(e.ad)} · Aç" data-ornek="${esc(e.id)}"${e.eksik ? ' disabled' : ''}>${e.eksik ? 'Yüklenemedi' : 'Aç'}</button></li>`).join('');
    } catch (e) { liste.innerHTML = `<li class="satir"><span class="hata">${esc(e.message)}</span></li>`; }
  }

  // ================================================================ işler
  function calismaVar() {
    return durum.veri && (durum.pencereler.length || durum.veri.sutunlar.some(c => c.turetilmis));
  }
  if (TARAYICI) window.addEventListener('beforeunload', e => {
    if (!calismaVar()) return;
    e.preventDefault();
    e.returnValue = true;
  });
  async function veriYukle(yol, secenek, hazirModel = false) {
    if (durum.yukleniyor) return;
    if (calismaVar() && !window.confirm('Yeni veri açınca mevcut analizler ve ürettiğin seriler kapanır. Kaydettiysen devam et.')) return;
    durum.yukleniyor = true;
    try {
      durum.veri = await istek(yol, secenek);
      $('komut').value = '';
      durum.komut.gecmis = [];
      durum.komut.konum = -1;
      Object.assign(durum, { secim: [], pencereler: [], aktif: null, diyalog: null, veriHata: null });
      ileti(durum.veri.panel ? 'Panel verisi açıldı. Panel düğmesiyle sabit etkiler, rassal etkiler ve Hausman testini çalıştırabilirsin.' : `${durum.veri.ad} açıldı: ${durum.veri.toplam} gözlem. Serileri sırayla seç (ilk seçilen bağımlı) ve Denklem'e bas.`);
    } catch (e) { durum.veriHata = e.message; }
    finally { durum.yukleniyor = false; }
    if (!hazirModel || durum.veriHata) ciz();
  }
  function dosyaGonder(d) {
    if (d.size > 10 * 1024 * 1024) { durum.veriHata = 'Dosya çok büyük. En fazla 10 MB yükleyebilirsin.'; return ciz(); }
    if (!/\.(xlsx|xlsm|csv)$/i.test(d.name)) {
      durum.veriHata = /\.wf1$/i.test(d.name)
        ? 'Bu EViews çalışma dosyası doğrudan açılamaz. EViews’te File → Save As ile serileri .xlsx olarak dışa aktar. Aşağıdaki bağlantıda adımları görebilirsin.'
        : 'Yalnız .xlsx, .xlsm ve .csv dosyaları açılır. Dosyanı bu biçimlerden birinde farklı kaydet. Sadece uzantıyı değiştirmek yetmez.';
      return ciz();
    }
    veriYukle('/api/veri', { method: 'POST', body: d, headers: { 'X-Dosya-Adi': encodeURIComponent(d.name) } });
  }
  const yontemAlanlari = (p) => (p.yontem === 'tsls' ? { yontem: 'tsls', araclar: p.araclar, arac_sabit: p.aracSabit !== false }
    : p.yontem === 'binary' ? { yontem: 'binary', binary_tur: p.ikiliTur || 'probit' }
    : p.yontem === 'arch' ? { yontem: 'arch', arch_q: p.archQ || 1, garch_p: p.garchP === undefined ? 1 : p.garchP } : { yontem: 'ls' });
  async function denklemCalistir(p) {
    const g = { veri_id: durum.veri.veri_id, spec: p.spec, kovaryans: p.kov, orneklem: p.orneklem || '', bg_gecikme: p.ayar.bg, arch_gecikme: p.ayar.arch, reset_terim: p.ayar.reset, ...yontemAlanlari(p) };
    if (p.chow !== null) g.chow_nokta = p.chow;
    const s = await yolla('/api/denklem', g);
    if (g.veri_id !== durum.veri?.veri_id) throw new Error('Veri değişti, önceki tahmin kapatıldı.');
    veriyiTazele(s.veri); delete s.veri;
    p.raporlar = {};
    if (!gorunumListesi(s).some(x => x.k === p.gorunum)) p.gorunum = 'cikti';
    p.sonuc = s; p.orneklem = s.orneklem_metin; p.hata = null;
    if (s.chow_not) p.chow = null;
    if (s.veri_turu === 'kesit' && p.het === 'arch') p.het = 'bpg';
    if (p.wald.metin && p.wald.sonuc) await waldCalistir(p, true);
  }
  async function yenidenTahmin(p, degis) {
    const eski = { kov: p.kov, ayar: { ...p.ayar }, chow: p.chow };
    if (degis) degis();
    p.bekle = true; ciz();
    try { await denklemCalistir(p); } catch (e) { Object.assign(p, eski); p.hata = e.message; }
    p.bekle = false; ciz();
  }
  async function waldCalistir(p, sessiz) {
    try {
      p.wald.sonuc = await yolla('/api/wald', { veri_id: durum.veri.veri_id, spec: p.spec, kovaryans: p.kov, orneklem: p.orneklem, kisit: p.wald.metin, ...yontemAlanlari(p) });
      p.wald.hata = null;
    } catch (e) { p.wald.sonuc = null; if (!sessiz) p.wald.hata = e.message; }
  }
  function denklemDiyalogu(p) {
    const sec = durum.secim;
    const spec = p ? p.spec : sec.length ? [...sec, 'c'].join(' ') : '';  // EViews Open as Equation: c sonda
    durum.diyalog = { tur: 'denklem', pencere: p ? p.id : null, spec, orneklem: p ? p.orneklem : durum.veri.orneklem_metin, kov: p ? p.kov : 'ols',
      yontem: p ? p.yontem : 'ls', araclar: p ? p.araclar : '', aracSabit: p ? p.aracSabit : true, ikiliTur: p ? p.ikiliTur : 'probit', archQ: p ? p.archQ : 1, garchP: p ? p.garchP : 1, hata: null };
    diyalogCiz();
  }
  async function denklemAc(o, komuttan) {
    const p = yeniPencere('denklem', o);
    await denklemCalistir(p);
    pencereEkle(p);
    ileti(`${komuttan ? 'Tahmin edildi' : 'Denklem açıldı'}: ${p.sonuc.komut}`);
    return p;
  }
  function seriAc(adlar) {
    const tur = adlar.length === 1 ? 'seri' : 'grup';
    const var_ = durum.pencereler.find((q) => q.tur === tur && q.adlar.join('|') === adlar.join('|'));
    if (var_) { durum.aktif = var_.id; var_.veri = null; } else pencereEkle(yeniPencere(tur, { adlar }));
    ciz();
    pencereyeGit();
  }
  async function seriUret(ad, metin) {
    durum.veri = await yolla('/api/seri-ifade', { veri_id: durum.veri.veri_id, ad, ifade: metin });
    veriyiTazele(durum.veri);
    ileti(`${ad} serisi üretildi: ${ad} = ${metin}`);
  }
  async function orneklemAyarla(metin) {
    const v = await yolla('/api/orneklem', { veri_id: durum.veri.veri_id, metin });
    veriyiTazele(v);
    ileti(`Sample: ${v.orneklem_metin} (${v.secili} gözlem). Açık denklemler kendi örneklemlerini korur; yeni denklemler bunu kullanır.`);
  }

  // ---------------------------------------------------------------- komut satırı
  const KOMUTLAR = 'Desteklenen komutlar: ls, tsls (… @ araçlar), logit, probit, binary(d=l), arch(1,1), ardl(1,1), equation ad.ls, testadd, testdrop, forecast, series / genr, smpl, show, delete.';
  async function komutCalistir(ham) {
    const m = ham.trim();
    if (!m) return;
    const g = durum.komut.gecmis;
    if (g[g.length - 1] !== m) g.push(m);
    durum.komut.konum = -1;
    if (!durum.veri) { ileti('Önce bir örnek seç ya da dosya yükle.', true); return ciz(); }
    let r;
    try {
      if ((r = m.match(/^(?:(\w+)\.)?(testadd|testdrop|forecast)(?:\s+(.+))?$/i))) {
        const p = r[1] ? [...durum.pencereler].reverse().find(q => q.tur === 'denklem' && q.ad === evAd(r[1])) : aktifPencere();
        const k = r[2].toLowerCase();
        if (!p || p.tur !== 'denklem' || !gorunumListesi(p.sonuc).some(x => x.k === k)) throw new Error('Önce bir LS denklemi aç.');
        durum.aktif = p.id;
        p.gorunum = k;
        if (r[3]) {
          const [ad, ...aralik] = r[3].trim().split(/\s+/);
          await analizCalistir(p, k === 'forecast' ? { ad, aralik: aralik.join(' ') || p.orneklem, dinamik: '0' } : { terimler: r[3] });
        }
      }
      else if ((r = m.match(/^ardl(?:\s*\(\s*(\d+)\s*,\s*(\d+(?:\s*,\s*\d+)*)\s*\))?\s+(.+)$/i))) {
        const p = Number(r[1] ?? 1);
        if (p < 1 || p > 12) throw new Error('p için 1–12 arasında bir tam sayı seç.');
        await analizCalistir(ardlAc(r[3]), { spec: r[3], p, q: r[2] ?? '1', case: 3, secim: 'sabit', orneklem: '' });
      }
      else if ((r = m.match(/^ls\s+(.+)$/i))) await denklemAc({ spec: r[1] }, true);
      else if ((r = m.match(/^equation\s+([A-Za-z_]\w{0,23})\s*\.\s*ls\s+(.+)$/i))) await denklemAc({ ad: evAd(r[1]), spec: r[2] }, true);
      else if ((r = m.match(/^(?:equation\s+([A-Za-z_]\w{0,23})\s*\.\s*)?(logit|probit|binary(?:\s*\(\s*d\s*=\s*([lnx])\s*\))?)\s+(.+)$/i))) {
        const k = r[2].toLowerCase(), d_ = (r[3] || '').toLowerCase();
        if (d_ === 'x') throw new Error('Extreme value (d=x) henüz yok; Logit (d=l) ya da Probit (d=n) kullan.');
        const tur = k === 'logit' || d_ === 'l' ? 'logit' : 'probit';
        await denklemAc({ ad: r[1] ? evAd(r[1]) : undefined, spec: r[4].trim(), yontem: 'binary', ikiliTur: tur }, true);
      } else if ((r = m.match(/^(?:equation\s+([A-Za-z_]\w{0,23})\s*\.\s*)?arch(?:\s*\(\s*(\d)\s*(?:,\s*(\d)\s*)?\))?\s+(.+)$/i))) {
        // EViews: arch(p,q) = p ARCH terimi, q GARCH terimi; verilmezse 1
        await denklemAc({ ad: r[1] ? evAd(r[1]) : undefined, spec: r[4].trim(), yontem: 'arch', archQ: Number(r[2] || 1), garchP: r[3] === undefined ? 1 : Number(r[3]) }, true);
      } else if ((r = m.match(/^(?:equation\s+([A-Za-z_]\w{0,23})\s*\.\s*)?tsls\s+(.+)$/i))) {
        const [sp, ar] = r[2].split('@');
        if (ar === undefined || !ar.trim()) throw new Error('TSLS için araç listesi @ işaretinden sonra yazılır. Örnek: tsls log(wage) c educ exper @ exper mothereduc fathereduc');
        await denklemAc({ ad: r[1] ? evAd(r[1]) : undefined, spec: sp.trim(), yontem: 'tsls', araclar: ar.trim() }, true);
      }
      else if ((r = m.match(/^(?:series|genr)\s+([^=\s]+)\s*=\s*(.+)$/i))) await seriUret(r[1], r[2]);
      else if ((r = m.match(/^smpl(?:\s+(.*))?$/i))) await orneklemAyarla((r[1] || '@all').trim());
      else if ((r = m.match(/^show\s+(.+)$/i))) {
        const adlar = r[1].trim().split(/\s+/).map((a) => { const c = sayisalSutunlar().find((x) => x.ad.toLowerCase() === a.toLowerCase()); if (!c) throw new Error(`${evAd(a)} adında seri yok.`); return c.ad; });
        seriAc(adlar); ileti(`Açıldı: ${adlar.map(evAd).join(' ')}`);
      } else if ((r = m.match(/^delete\s+(\S+)$/i))) {
        const c = sayisalSutunlar().find((x) => x.ad.toLowerCase() === r[1].toLowerCase());
        if (!c) throw new Error(`${evAd(r[1])} adında seri yok.`);
        veriyiTazele(await yolla('/api/seri-sil', { veri_id: durum.veri.veri_id, ad: c.ad }));
        ileti(`${c.ad} silindi.`);
      } else throw new Error(`Komut tanınmadı: ${m.split(/\s+/)[0]}. ${KOMUTLAR}`);
      $('komut').value = '';
    } catch (e) { ileti(e.message, true); }
    ciz();
  }

  // ================================================================ olaylar (tek yerden)
  async function dersOrnegi(tur, el) {
    if (durum.yukleniyor || durum.veri) return;
    el.disabled = true;
    el.setAttribute('aria-busy', 'true');
    el.setAttribute('aria-label', 'Hesaplanıyor');
    await veriYukle(tur === 'vecm' ? '/api/ornek/pwt' : '/api/ornek/tuketim', undefined, true);
    if (!durum.veri || durum.veriHata) return;
    el.closest('.giris').inert = true;
    if (tur === 'vecm') {
      const p = yeniPencere('grup', { adlar: ['GSYH', 'SERMAYE', 'ISGUCU'], gorunum: 'johansen' });
      pencereEkle(p);
      await Promise.all([seriVerisiAl(p, true), analizCalistir(p, { gecikme: 2 }, true)]);
      if (aktifPencere() !== p) return;
      const j = p.raporlar.johansen;
      if (j?.iz_rank === 1 && j.maks_rank === 1) {
        p.gorunum = 'vecm';
        await analizCalistir(p, { gecikme: 2, rank: 1 }, true);
      }
      if (aktifPencere() !== p) return;
      ciz();
    } else {
      await komutCalistir(tur === 'ardl' ? 'ardl(1,1) tuketim c gelir' : 'ls tuketim c gelir faiz');
    }
    pencereyeGit();
  }
  const eylemler = {
    'ana-sayfa': (el, e) => {
      e.preventDefault();
      if (durum.veri && !window.confirm('Ana sayfaya dönersen açık veri ve pencereler kapanır. Devam edilsin mi?')) return;
      Object.assign(durum, { veri: null, secim: [], pencereler: [], aktif: null, diyalog: null, veriHata: null });
      if (['#ardl', '#vecm'].includes(location.hash)) history.replaceState(null, '', location.href.split('#')[0]);
      ileti(null);
      $('komut').value = '';
      durum.komut.gecmis = [];
      durum.komut.konum = -1;
      try { sessionStorage.removeItem('ekonometri8'); } catch (er) { /* yok say */ }
      ciz(); window.scrollTo(0, 0);
    },
    'dy-veri': () => { durum.veriHata = null; durum.diyalog = { tur: 'veri' }; diyalogCiz(); },
    'ilk-model': el => dersOrnegi('ls', el),
    'ilk-ardl': el => dersOrnegi('ardl', el),
    'ilk-vecm': el => dersOrnegi('vecm', el),
    'ardl-ac': () => { ardlAc(); pencereyeGit(); },
    'panel-ac': panelAc,
    excel: async (el) => {
      el.disabled = true;
      el.textContent = 'Hazırlanıyor…';
      try {
        const { xlsx } = await yolla('/api/excel', { veri_id: durum.veri.veri_id });
        const bayt = Uint8Array.from(atob(xlsx), c => c.charCodeAt(0));
        const a = document.createElement('a');
        a.href = URL.createObjectURL(new Blob([bayt], {type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'}));
        a.download = 'Ekonometri-veri.xlsx';
        a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 30000);
        ileti('Geçerli sayfanın tüm satırları ve üretilmiş seriler Excel dosyasına aktarıldı.');
      } catch (e) { ileti(e.message, true); }
      ciz();
    },
    'dy-denklem': () => denklemDiyalogu(null),
    'dy-estimate': () => denklemDiyalogu(aktifPencere()),
    'dy-genr': () => { durum.diyalog = { tur: 'genr', metin: '', hata: null }; diyalogCiz(); },
    'dy-sample': () => {
      const m = durum.veri.orneklem_metin || '', i = m.toLowerCase().indexOf(' if ');
      durum.diyalog = { tur: 'sample', aralik: i >= 0 ? m.slice(0, i) : m, kosul: i >= 0 ? m.slice(i + 4) : '', hata: null }; diyalogCiz();
    },
    'dy-kapat': diyalogKapat,
    perde: (el, e) => { if (e.target === el) diyalogKapat(); },
    ornek: (el) => veriYukle('/api/ornek/' + el.dataset.ornek),
    sec: (el, e) => {
      if (e.detail === 2) return; // İkinci tıklamayı dblclick işleyecek.
      const ad = el.dataset.ad, i = durum.secim.indexOf(ad);
      if (i >= 0) durum.secim.splice(i, 1); else durum.secim.push(ad);
      secimiGuncelle();
    },
    'secim-temizle': () => {
      const ad = durum.secim[0];
      durum.secim = [];
      secimiGuncelle();
      $('wf').querySelector(`.wf-oge[data-ad="${CSS.escape(ad)}"]`)?.focus({ preventScroll: true });
    },
    'ac-seri': () => { if (durum.secim.length === 1) seriAc([durum.secim[0]]); },
    'ac-grup': () => { if (durum.secim.length) seriAc([...durum.secim]); },
    'ac-c': () => { const v = durum.pencereler.find((q) => q.tur === 'katsayi'); if (v) durum.aktif = v.id; else pencereEkle(yeniPencere('katsayi', {})); ciz(); },
    'grup-denklem': () => { durum.secim = [...aktifPencere().adlar]; secimiGuncelle(); denklemDiyalogu(null); },
    'pen-sec': (el) => { durum.aktif = el.dataset.id; ciz(); },
    'pen-kapat': (el) => {
      const i = durum.pencereler.findIndex((q) => q.id === el.dataset.id);
      durum.pencereler.splice(i, 1);
      if (durum.aktif === el.dataset.id) durum.aktif = (durum.pencereler[Math.min(i, durum.pencereler.length - 1)] || {}).id || null;
      ciz();
    },
    'gor-kaydir': el => {
      const alan = el.closest('nav').querySelector('ul');
      alan.scrollBy({ left: Number(el.dataset.yon) * alan.clientWidth * .8,
        behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
    },
    gor: (el) => {
      const p = aktifPencere();
      p.gorunum = el.dataset.k;
      ciz();
      const etkin = document.querySelector('.gor.etkin');
      etkin?.focus({ preventScroll: true });
      const hedef = document.querySelector('.gor-icerik');
      if (hedef && hedef.getBoundingClientRect().top < document.querySelector('.ust').getBoundingClientRect().bottom) {
        hedef.scrollIntoView({ block: 'start' });
      }
    },
    evkopya: (el) => panoyaKopyala(evMetinler[Number(el.dataset.no)], el),
    yazdir: () => window.print(),
    halka: halkaSec,
    'test-git': (el) => { const p = aktifPencere(), g = TEST_GORUNUM[el.dataset.kod]; if (!g) return; p.gorunum = g[0]; if (g[1]) p.het = g[1]; ciz(); const i = document.querySelector('.gor-icerik'); if (i && window.innerWidth < 1600) i.scrollIntoView({ block: 'start' }); },
    oneri: (el) => {
      const p = aktifPencere(), e = el.dataset.eylem;
      if (e === 'nw' || e === 'white') yenidenTahmin(p, () => { p.kov = e; });
      else if (e === 'estimate') denklemDiyalogu(p);
      else { durum.diyalog = { tur: 'genr', metin: '', hata: null }; diyalogCiz(); }
    },
  };
  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-e]');
    if (!el || el.disabled) return;
    const fn = eylemler[el.dataset.e];
    if (!durum.diyalog && (el.dataset.e.startsWith('dy-') || ['grup-denklem', 'oneri'].includes(el.dataset.e))) geriOdak = el;
    if (fn) fn(el, e);
  });
  document.addEventListener('dblclick', (e) => {
    const el = e.target.closest('.wf-oge[data-ad]');
    if (!el) return;
    if (!durum.secim.includes(el.dataset.ad)) durum.secim.push(el.dataset.ad);
    seriAc([el.dataset.ad]);
  });
  document.addEventListener('keydown', (e) => {
    if (durum.diyalog && e.key === 'Escape') { e.preventDefault(); diyalogKapat(); return; }
    if (durum.diyalog && e.key === 'Tab') {
      const kutu = document.querySelector('.diyalog');
      const alanlar = [...kutu.querySelectorAll('input, textarea, select, button, a[href]')]
        .filter(el => !el.matches(':disabled') && el.getClientRects().length && el.tabIndex >= 0
          && (el.type !== 'radio' || el.checked || !kutu.querySelector(`input[name="${el.name}"]:checked`)));
      if (!alanlar.length) { e.preventDefault(); return; }
      const i = alanlar.indexOf(document.activeElement);
      if (i < 0 || (e.shiftKey ? i === 0 : i === alanlar.length - 1)) {
        e.preventDefault();
        alanlar[e.shiftKey ? alanlar.length - 1 : 0].focus();
      }
      return;
    }
    if ((e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches('circle[data-e]')) { e.preventDefault(); if (!e.repeat) halkaSec(e.target); return; }
    if (e.target.id === 'dy-spec' && e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); e.target.form.requestSubmit(); return; }
    if (e.target.id === 'komut' && (e.key === 'ArrowUp' || e.key === 'ArrowDown')) {
      const k = durum.komut, g = k.gecmis;
      if (!g.length) return;
      e.preventDefault();
      if (e.key === 'ArrowUp') k.konum = k.konum < 0 ? g.length - 1 : Math.max(0, k.konum - 1);
      else k.konum = k.konum < 0 ? -1 : k.konum + 1 >= g.length ? -1 : k.konum + 1;
      e.target.value = k.konum < 0 ? '' : g[k.konum];
      return;
    }
    if (e.target.classList && e.target.classList.contains('wf-oge') && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) {
      e.preventDefault();
      const hepsi = [...document.querySelectorAll('.wf-oge')], i = hepsi.indexOf(e.target);
      const s = hepsi[i + (e.key === 'ArrowDown' ? 1 : -1)]; if (s) s.focus();
    }
  });
  document.addEventListener('input', (e) => {
    const form = e.target.form, p = aktifPencere();
    if (form?.dataset.f !== 'analiz' || !p) return;
    const alanlar = Object.fromEntries(new FormData(form));
    if (durum.komut.hata) {
      ileti(null);
      $('komut-ileti').textContent = '';
      $('komut-ileti').classList.remove('hata-ileti');
    }
    if (p.tur === 'panel') {
      for (const g of PANEL_ANALIZ) p.alanlar[g.k] = alanlar;
    } else p.alanlar[p.gorunum] = alanlar;
    if (p.tur === 'panel') p.raporlar = {};
    else delete p.raporlar[p.gorunum];
    form.parentElement.querySelectorAll('.ev-kart,.hata,.ders-ozet').forEach(el => el.remove());
    kaydet();
  });
  document.addEventListener('change', async (e) => {
    const el = e.target;
    if (el.id === 'dosya' && el.files[0]) return dosyaGonder(el.files[0]);
    const d = el.dataset && el.dataset.d;
    if (!d) return;
    const p = aktifPencere();
    if (d === 'ayar') yenidenTahmin(p, () => { p.ayar[el.dataset.k] = Number(el.value); });
    else if (d === 'chow') yenidenTahmin(p, () => { p.chow = Number(el.value); });
    else if (d === 'het') { p.het = el.value; ciz(); }
    else if (d === 'dy-yontem') {  // Equation Estimation: yöntem değişince yazılanları koru, alanları yeniden çiz
      const dy = durum.diyalog;
      dy.spec = $('dy-spec').value; dy.orneklem = $('dy-orneklem').value; dy.yontem = el.value;
      dy.kov = (document.querySelector('input[name=dy-kov]:checked') || {}).value || dy.kov;
      if ($('dy-arac')) { dy.araclar = $('dy-arac').value; dy.aracSabit = $('dy-arac-sabit').checked; }
      const ikili = el.form.querySelector('input[name=dy-ikili]:checked');
      if (ikili) dy.ikiliTur = ikili.value;
      if ($('dy-arch')) { dy.archQ = Number($('dy-arch').value); dy.garchP = Number($('dy-garch').value); }
      dy.hata = null;
      diyalogCiz();
    }
    else if (d === 'kok') { p.kok[el.dataset.k] = el.dataset.k === 'derece' ? Number(el.value) : el.value; if (p.kok.test === 'kpss' && p.kok.reg === 'n') p.kok.reg = 'c'; p.kok.sonuc = null; ciz(); }
    else if (d === 'sayfa') {
      if ((durum.pencereler.length || durum.veri.sutunlar.some(c => c.turetilmis)) && !window.confirm('Sayfayı değiştirirsen açık pencereler ve ürettiğin seriler kapanır. Devam?')) { el.value = durum.veri.sayfa; return; }
      try { durum.veri = await yolla('/api/sayfa', { veri_id: durum.veri.veri_id, sayfa: el.value }); Object.assign(durum, { secim: [], pencereler: [], aktif: null }); ileti(`Sayfa: ${el.value}`); } catch (er) { ileti(er.message, true); }
      ciz();
    } else if (d === 'ayirici') {
      if ((durum.pencereler.length || durum.veri.sutunlar.some(c => c.turetilmis)) && !window.confirm('Ayırıcıyı değiştirmek açık analizleri ve üretilmiş serileri sıfırlar. Devam edilsin mi?')) { ciz(); return; }
      try { durum.veri = await yolla('/api/ayirici', { veri_id: durum.veri.veri_id, sutun: el.dataset.sutun, mod: el.value }); Object.assign(durum, { secim: [], pencereler: [], aktif: null }); } catch (er) { ileti(er.message, true); }
      ciz();
    }
  });
  document.addEventListener('submit', async (e) => {
    const form = e.target, t = form.dataset.f;
    if (!t) return;
    e.preventDefault();
    if (t === 'komut') {
      if (durum.yukleniyor) return;
      const komut = $('komut');
      if (komut.readOnly) return;
      komut.readOnly = true;
      const eski = durum.aktif;
      try {
        await komutCalistir(komut.value);
        if (eski !== durum.aktif && durum.aktif && !durum.komut.hata) pencereyeGit();
      }
      finally { komut.readOnly = false; }
      return;
    }
    const d = durum.diyalog, p = aktifPencere();
    if (t === 'analiz') return analizCalistir(p, Object.fromEntries(new FormData(form)));
    if (t === 'denklem') {
      if (d.bekle) return;
      d.spec = $('dy-spec').value; d.orneklem = $('dy-orneklem').value; d.yontem = $('dy-yontem').value;
      if ($('dy-arac')) { d.araclar = $('dy-arac').value; d.aracSabit = $('dy-arac-sabit').checked; }
      const ik = form.querySelector('input[name=dy-ikili]:checked'); if (ik) d.ikiliTur = ik.value;
      if ($('dy-arch')) { d.archQ = Number($('dy-arch').value); d.garchP = Number($('dy-garch').value); }
      d.kov = (form.querySelector('input[name=dy-kov]:checked') || {}).value || 'ols';
      const ek = { yontem: d.yontem, araclar: d.araclar || '', aracSabit: d.aracSabit !== false, ikiliTur: d.ikiliTur || 'probit', archQ: d.archQ || 1, garchP: d.garchP === undefined ? 1 : d.garchP };
      d.bekle = true; d.hata = null; diyalogCiz();
      try {
        if (d.pencere) {
          const q = durum.pencereler.find((x) => x.id === d.pencere);
          const yeni = Object.assign(yeniPencere('denklem', { ad: q.ad, spec: d.spec, kov: d.kov, orneklem: d.orneklem, ayar: q.ayar, het: q.het, gorunum: q.gorunum, ...ek }), { id: q.id });
          await denklemCalistir(yeni);
          durum.pencereler[durum.pencereler.indexOf(q)] = yeni; durum.aktif = yeni.id;
          ileti(`Yeniden tahmin edildi: ${yeni.sonuc.komut}`);
        } else await denklemAc({ spec: d.spec, kov: d.kov, orneklem: d.orneklem, ...ek });
        durum.diyalog = null;
      } catch (er) { d.hata = er.message; d.bekle = false; return diyalogCiz(); }
      ciz();
      pencereyeGit();
      return;
    }
    if (t === 'genr') {
      d.metin = $('dy-genr').value;
      const r = d.metin.match(/^\s*([^=\s]+)\s*=\s*(.+)$/);
      if (!r) { d.hata = 'Biçim: ad = ifade. Örnek: lw = log(wage)'; return ciz(); }
      try { await seriUret(r[1], r[2]); durum.diyalog = null; } catch (er) { d.hata = er.message; }
      return ciz();
    }
    if (t === 'sample') {
      d.aralik = $('dy-aralik').value; d.kosul = $('dy-kosul').value;
      try { await orneklemAyarla((d.aralik.trim() || '@all') + (d.kosul.trim() ? ' if ' + d.kosul.trim() : '')); durum.diyalog = null; } catch (er) { d.hata = er.message; }
      return ciz();
    }
    if (t === 'wald') {
      p.wald.metin = $('wald-kisit').value;
      await waldCalistir(p, false); ciz();
      const el = $('wald-kisit'); if (el) el.focus();
      return;
    }
    if (t === 'kok') {
      const k = p.kok;
      try { k.sonuc = await yolla('/api/birimkok', { veri_id: durum.veri.veri_id, seri: p.adlar[0], test: k.test, derece: k.derece, regresyon: k.reg }); k.hata = null; }
      catch (er) { k.sonuc = null; k.hata = er.message; }
      ciz();
    }
  });
  ['dragenter', 'dragover'].forEach((o) => document.addEventListener(o, (e) => { const k = e.target.closest && e.target.closest('#birak'); if (k) { e.preventDefault(); k.classList.add('uzerinde'); } }));
  ['dragleave', 'drop'].forEach((o) => document.addEventListener(o, (e) => { const k = e.target.closest && e.target.closest('#birak'); if (k) { e.preventDefault(); k.classList.remove('uzerinde'); } }));
  document.addEventListener('drop', (e) => { if (e.target.closest && e.target.closest('#birak') && e.dataTransfer.files[0]) dosyaGonder(e.dataTransfer.files[0]); });

  async function panoyaKopyala(metin, dugme) {
    const eski = dugme.textContent;
    try { await navigator.clipboard.writeText(metin); dugme.textContent = 'Kopyalandı'; }
    catch (e) {
      const t = document.createElement('textarea'); t.value = metin; document.body.appendChild(t); t.select();
      try { document.execCommand('copy'); dugme.textContent = 'Kopyalandı'; } catch (e2) { dugme.textContent = 'Kopyalanamadı'; }
      t.remove();
    }
    setTimeout(() => { dugme.textContent = eski; }, 1600);
  }

  // ---------------------------------------------------------------- başlat
  geriYukle().then(() => {
    ciz();
    if (!durum.veri && ['#ardl', '#vecm'].includes(location.hash)) {
      const tur = location.hash.slice(1);
      dersOrnegi(tur, document.querySelector(`[data-e="ilk-${tur}"]`));
    }
  }, ciz);
  if (!TARAYICI) istek('/api/surum').catch(() => {
    $('isci-durum').textContent = 'Eski sunucu açık. Yeni işlemler için Ekonometri-Demo klasöründeki Ekonometri Aç.command dosyasını başlat.';
    $('isci-durum').hidden = false;
  });
})();
