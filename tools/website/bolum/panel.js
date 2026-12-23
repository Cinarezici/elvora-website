/* panel: tarayıcıda çalışan yönetici paneli denemesi. Yazılan her şey textContent/value ile basılır, sunucuya istek yoktur. */
(() => {
  const kok = document.querySelector('#panel .masa');
  if (!kok) return;
  const E = window.Elvora;
  const kopya = (v) => JSON.parse(JSON.stringify(v));
  const h = (ad, oz, ...ic) => {
    const e = document.createElement(ad);
    for (const [k, v] of Object.entries(oz || {})) {
      if (v == null || v === false) continue;
      if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
      else if (k in e && typeof v !== 'string') e[k] = v;
      else e.setAttribute(k, v === true ? '' : v);
    }
    e.append(...ic.flat().filter(x => x != null && x !== false));
    return e;
  };
  const saat = () => new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' });
  const boyut = (b) => b > 1e6 ? (b / 1e6).toLocaleString('tr-TR', { maximumFractionDigits: 1 }) + ' MB' : Math.max(1, Math.round(b / 1e3)) + ' KB';

  /* ---- örnek içerik ---- */
  const RENK = [['Lacivert', '#1f3f8f'], ['Petrol', '#0f5f63'], ['Zeytin', '#56601a'], ['Kiremit', '#a03a20'], ['Mürdüm', '#6b2750'], ['Antrasit', '#2f3644']];
  const svg = (vb, ic, ek = '') => `<svg viewBox="${vb}" ${ek} fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">${ic}</svg>`;
  const don = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
  const kutup = (cx, cy, r, i, n, b = 0) => [cx + r * Math.cos(b + i * 2 * Math.PI / n), cy + r * Math.sin(b + i * 2 * Math.PI / n)].map(x => x.toFixed(1));
  const RESIM = {
    uretim: '<g stroke="#fff"><g stroke-opacity=".35" stroke-dasharray="26 6 4 6"><path d="M200 10V390M10 200H390"/><circle cx="200" cy="200" r="118"/></g><circle cx="200" cy="200" r="158" fill="#fff" fill-opacity=".08"/><circle cx="200" cy="200" r="82"/><circle cx="200" cy="200" r="66" fill="#000" fill-opacity=".22"/>'
      + don(8, i => { const [x, y] = kutup(200, 200, 118, i, 8, Math.PI / 8); return `<circle cx="${x}" cy="${y}" r="15" fill="#000" fill-opacity=".22"/>`; })
      + '</g>',
    davet: '<g stroke="#fff"><path d="M0 60Q100 130 200 70T400 50" stroke-opacity=".6"/>' + don(13, i => `<circle cx="${16 + i * 31}" cy="${[82, 98, 104, 101, 91, 80, 74, 74, 77, 78, 74, 68, 60][i]}" r="6" fill="#ffe2a8" stroke="none"/>`)
      + don(4, i => { const g = i * 34; return `<path d="M${60 + g} 400V${230 + g * .5}a${140 - g} ${140 - g} 0 0 1 ${280 - 2 * g} 0V400" fill="#fff" fill-opacity=".07"/>`; }) + '</g>',
    yapi: '<g stroke="#fff" stroke-opacity=".85"><path d="M70 400V70l170-36v366" fill="#fff" fill-opacity=".07"/><path d="M240 120l110 26v254h-110z" fill="#000" fill-opacity=".16"/>'
      + don(24, i => { const c = i % 4, r = i >> 2, x = 88 + c * 37, y = 100 + r * 48 - c * 5; return `<path d="M${x} ${y}h22v28h-22z" fill="${[2, 7, 9, 16, 21].includes(i) ? '#ffd992' : '#000'}" fill-opacity="${[2, 7, 9, 16, 21].includes(i) ? 1 : .2}"/>`; })
      + don(12, i => `<path d="M${258 + (i % 2) * 44} ${166 + (i >> 1) * 38}h26v18h-26z" stroke-opacity=".5"/>`) + '</g>',
    tarim: '<circle cx="280" cy="112" r="50" fill="#ffd992"/><path d="M0 190Q110 130 220 180T400 160V400H0z" fill="#fff" fill-opacity=".12"/>'
      + don(11, i => `<path d="M200 196L${-300 + i * 100} 400" stroke="#fff" stroke-opacity=".55" stroke-width="3" stroke-dasharray="1 ${11 + Math.abs(5 - i)}" stroke-linecap="round"/>`).replaceAll('stroke-width="3"', 'stroke-width="9"'),
  };
  const SEKIL = {
    flans: '<circle cx="60" cy="50" r="42"/><circle cx="60" cy="50" r="17"/>' + don(6, i => { const [x, y] = kutup(60, 50, 30, i, 6); return `<circle cx="${x}" cy="${y}" r="4.5"/>`; }),
    mil: '<path d="M4 40h22v20H4zM26 28h34v44H26zM60 36h38v28H60zM98 42h18v16H98z"/><path d="M26 39h34M26 50h34M26 61h34"/>',
    govde: '<path d="M14 82V36l20-20h52l20 20v46z"/><circle cx="44" cy="52" r="15"/><circle cx="80" cy="56" r="9"/><path d="M6 82h108v8H6z"/>',
    salon: '<path d="M10 90V46a50 40 0 0 1 100 0v44zM60 8v18M46 34h28l-6-8H52z"/><path d="M22 90V62h16v28M52 90V62h16v28M82 90V62h16v28"/>',
    bahce: '<path d="M10 90h100M30 90V58M30 58a18 20 0 1 1 1 0M90 90V62M90 62a15 17 0 1 1 1 0M4 14q56 26 112 0"/><path d="M50 90V72h20v18"/>',
    teras: '<path d="M8 90h104M16 90V66h88v24M36 66V90M60 66V90M84 66V90M60 66V20M28 38q32-32 64 0z"/>',
    kat: '<path d="M16 14h88v72H16zM16 48h38M54 14v20M54 48v38M54 62h26M80 62v24M80 14v28"/>',
    kose: '<path d="M10 14h100v46H72v26H10zM10 44h36M46 14v18M46 44v42M72 14v28M72 60h-8"/>',
    dubleks: '<path d="M10 90V44l50-34 50 34v46zM10 60h100M60 60v30M30 60V46h16v14M74 60V46h16v14M60 90l24-30"/>',
    limon: '<path d="M16 58c6-26 34-38 60-26 8 4 12 4 20 4-2 8-2 12-4 20-8 26-38 34-58 18-6-4-10-6-18-6 0-4-1-6 0-10z"/><path d="M36 54q8-14 24-14"/>',
    portakal: '<circle cx="60" cy="50" r="38"/><circle cx="60" cy="50" r="31"/>' + don(8, i => { const [x, y] = kutup(60, 50, 31, i, 8); return `<path d="M60 50L${x} ${y}"/>`; }),
    nar: '<path d="M60 22c30 0 42 20 42 38S84 94 60 94 18 78 18 60s12-38 42-38zM50 23L46 6l10 7 4-9 4 9 10-7-4 17"/>' + don(7, i => { const [x, y] = kutup(60, 58, i ? 15 : 0, i, 6); return `<circle cx="${x}" cy="${y}" r="5"/>`; }),
  };
  const SEKTOR = {
    uretim: { renk: 0, baslik: ['Parçanızı çizimden üretiriz', 'Parts machined to your drawing'], tanitim: ['Talaşlı imalat, kaynak ve yüzey işlem aynı çatı altında.', 'Machining, welding and finishing under one roof.'],
      cogul: ['Ürünler', 'Products'], tekil: 'Ürün', durum: [['Stokta', 'In stock'], ['Tükendi', 'Sold out']], ornek: 'Örneğin: Konik dişli',
      urun: [['flans', 'Flanş DN100', 'Flange DN100'], ['mil', 'Dişli mil', 'Geared shaft'], ['govde', 'Redüktör gövdesi', 'Gearbox housing']], talep: 'Dişli mil için 40 adet teklif almak istiyoruz.' },
    davet: { renk: 4, baslik: ['Davetiniz için üç ayrı mekân', 'Three venues for your celebration'], tanitim: ['Düğün, nişan ve kına için salon, bahçe ve teras.', 'A hall, a garden and a terrace for weddings and engagements.'],
      cogul: ['Mekânlar', 'Venues'], tekil: 'Mekân', durum: [['Müsait', 'Available'], ['Dolu', 'Booked']], ornek: 'Örneğin: Kış bahçesi',
      urun: [['salon', 'Büyük salon', 'Grand hall'], ['bahce', 'Bahçe', 'Garden'], ['teras', 'Teras', 'Terrace']], talep: 'Eylülde 300 kişilik düğün için bahçe boş mu?' },
    yapi: { renk: 3, baslik: ['Oturuma hazır daireler', 'Homes ready to move into'], tanitim: ['Kat planı, durum ve teslim bilgisi her dairenin kendi sayfasında.', 'Floor plan, status and handover details for every home.'],
      cogul: ['Daireler', 'Homes'], tekil: 'Daire', durum: [['Satışta', 'For sale'], ['Satıldı', 'Sold']], ornek: 'Örneğin: 1+1 bahçe katı',
      urun: [['kat', '2+1 ara kat', 'Two-bedroom, mid floor'], ['kose', '3+1 köşe', 'Three-bedroom, corner'], ['dubleks', '4+1 dubleks', 'Four-bedroom duplex']], talep: '3+1 köşe daireyi cumartesi görebilir miyiz?' },
    tarim: { renk: 2, baslik: ['Bahçeden limana taze ürün', 'Fresh produce, orchard to port'], tanitim: ['Hasat, seçme, paketleme ve ihracat evrakı tek elden.', 'Harvest, sorting, packing and export papers handled by one team.'],
      cogul: ['Ürünler', 'Produce'], tekil: 'Ürün', durum: [['Stokta', 'In stock'], ['Tükendi', 'Sold out']], ornek: 'Örneğin: Mandalina',
      urun: [['limon', 'Limon', 'Lemon'], ['portakal', 'Portakal', 'Orange'], ['nar', 'Nar', 'Pomegranate']], talep: 'İki palet limon için fiyat alabilir miyiz?' },
  };
  const BOLUM = { urunler: null, hakkimizda: ['Hakkımızda', 'About us'], form: ['Talep formu', 'Request form'], konum: ['Çalışma saatleri', 'Opening hours'] };
  const L = (c) => c[dil === 'en' ? 1 : 0];

  /* ---- durum ---- */
  let sno = 0, dil = 'tr', gorunum = 'yayin', ad = 'Firmanız', taslak, yayin, surumler, talepler, dokundu = false, yaziyor = false;
  const tohum = (s) => ({ sektor: s, baslik: [...SEKTOR[s].baslik], tanitim: [...SEKTOR[s].tanitim], renk: SEKTOR[s].renk, foto: '',
    urun: SEKTOR[s].urun.map(([sekil, tr, en]) => ({ id: ++sno, sekil, ad: [tr, en], durum: 0, acik: true })), sira: ['urunler', 'hakkimizda', 'form', 'konum'] });
  const S = () => SEKTOR[taslak.sektor];
  const bolumAdi = (k) => k === 'urunler' ? S().cogul : BOLUM[k];
  const farklar = () => {
    const f = [], es = (a) => JSON.stringify(taslak[a]) === JSON.stringify(yayin[a]);
    if (!es('baslik')) f.push('ana başlık'); if (!es('tanitim')) f.push('tanıtım metni'); if (!es('renk')) f.push('renk');
    if (!es('foto')) f.push('kapak fotoğrafı'); if (!es('urun')) f.push(S().cogul[0].toLocaleLowerCase('tr')); if (!es('sira')) f.push('bölüm sırası');
    return f;
  };

  /* ---- panel iskeleti ---- */
  const yonAd = h('span'), yonDurum = h('p', { class: 'yon-durum' }), haber = h('p', { class: 'haber', role: 'status' });
  const yayimla = h('button', { class: 'dugme', type: 'button', onclick: yayimlaT }, 'Yayımla');
  const SEKME = [['sayfa', 'Sayfa'], ['urun', 'Ürünler'], ['talep', 'Talepler'], ['surum', 'Sürümler']];
  const sekmeD = {}, bolme = {};
  const sekmeler = h('div', { class: 'sekmeler', role: 'tablist', 'aria-label': 'Panel bölümleri', onkeydown: (e) => {
    const i = SEKME.findIndex(([k]) => sekmeD[k] === document.activeElement), y = { ArrowRight: (i + 1) % 4, ArrowLeft: (i + 3) % 4, Home: 0, End: 3 }[e.key];
    if (i < 0 || y === undefined) return;
    e.preventDefault(); const k = SEKME[y][0]; sekmeAc(k); sekmeD[k].focus();
  } }, SEKME.map(([k, t]) => sekmeD[k] = h('button', { type: 'button', role: 'tab', id: 'pnl-s-' + k, 'aria-controls': 'pnl-b-' + k, onclick: () => sekmeAc(k) }, t)));
  const govde = h('div', { class: 'govde' }, SEKME.map(([k]) => bolme[k] = h('div', { role: 'tabpanel', id: 'pnl-b-' + k, 'aria-labelledby': 'pnl-s-' + k })));
  function sekmeAc(k) {
    for (const [x] of SEKME) { const s = x === k; sekmeD[x].setAttribute('aria-selected', s); sekmeD[x].tabIndex = s ? 0 : -1; bolme[x].hidden = !s; }
    govde.scrollTop = 0;
  }
  const dilSec = (y) => { dil = y; panelDoldur(); siteCiz(); };
  const dilDugme = () => ['tr', 'en'].map(d => h('button', { type: 'button', 'data-dil': d, 'aria-label': d === 'tr' ? 'Türkçe' : 'İngilizce', onclick: () => dilSec(d) }, d.toUpperCase()));

  /* Sayfa sekmesi */
  const metinAlani = (kimlik, etiket, alan, satir) => {
    const g = h('textarea', { id: kimlik, rows: String(satir), maxlength: alan === 'baslik' ? '70' : '160',
      oninput: () => { taslak[alan][dil === 'en' ? 1 : 0] = g.value.replace(/\n/g, ' '); yaziyor = alan === 'baslik'; degisti('acilis', '', false); },
      onkeydown: (e) => { if (e.key === 'Enter') e.preventDefault(); },
      onblur: () => { if (yaziyor) { yaziyor = false; site.querySelector('.yaziyor')?.classList.remove('yaziyor'); } } });
    const not = h('small'); return { kap: h('div', { class: 'alan' }, h('label', { for: kimlik }, etiket), g, not), g, not };
  };
  const mBaslik = metinAlani('pnl-baslik', 'Ana başlık', 'baslik', 2), mTanitim = metinAlani('pnl-tanitim', 'Tanıtım metni', 'tanitim', 2);
  const dilKutu = h('div', { class: 'ikili', role: 'group', 'aria-label': 'Düzenlenen dil' }, dilDugme());
  const renkler = h('div', { class: 'renkler' }, RENK.map(([t, r], i) => h('label', { title: t, style: `--r:${r}` },
    h('input', { type: 'radio', name: 'pnl-renk', value: String(i), 'aria-label': t, onchange: () => { taslak.renk = i; degisti('acilis', `Vurgu rengi ${t.toLocaleLowerCase('tr')} oldu.`); } }), h('i'))));
  const fotoGir = h('input', { type: 'file', accept: 'image/*', 'aria-label': 'Kapak fotoğrafı seçin', onchange: fotoAl });
  const fotoSil = h('button', { type: 'button', class: 'kucuk', onclick: () => { taslak.foto = ''; degisti('acilis', 'Fotoğraf kaldırıldı.'); fotoGir.focus(); } }, 'Fotoğrafı kaldırın');
  const siraL = h('ul', { class: 'sira' });
  bolme.sayfa.append(
    h('div', { class: 'dil-satir' }, h('span', {}, 'Düzenlenen dil'), dilKutu), mBaslik.kap, mTanitim.kap,
    h('fieldset', { class: 'alan' }, h('legend', {}, 'Vurgu rengi'), renkler),
    h('div', { class: 'alan' }, h('span', {}, 'Kapak fotoğrafı'), h('div', { class: 'dosya' }, h('label', { class: 'kucuk' }, fotoGir, 'Fotoğraf seçin'), fotoSil), h('small', {}, 'Bilgisayarınızda kalır, yalnız bu denemede görünür.')),
    h('div', { class: 'alan' }, h('span', {}, 'Bölüm sırası'), siraL),
    h('button', { type: 'button', class: 'bastan', onclick: () => { basla(E.firma.get().sektor); sekmeAc('sayfa'); soyle('Deneme baştan başladı.'); } }, 'Denemeyi baştan başlatın'));

  async function fotoAl() {
    const d = fotoGir.files[0]; fotoGir.value = '';
    if (!d) return;
    try {
      const b = await createImageBitmap(d, { imageOrientation: 'from-image' }), o = Math.min(1, 1600 / Math.max(b.width, b.height));
      const c = h('canvas'); c.width = Math.round(b.width * o); c.height = Math.round(b.height * o); c.getContext('2d').drawImage(b, 0, 0, c.width, c.height);
      const y = await new Promise(r => c.toBlob(r, 'image/webp', .82)), son = y && y.size < d.size ? y : d;
      taslak.foto = URL.createObjectURL(son);
      degisti('acilis', son === y ? `Fotoğraf eklendi. ${boyut(d.size)} yerine ${boyut(y.size)} olarak yüklenecek.` : 'Fotoğraf eklendi.');
    } catch { soyle('Bu dosya açılamadı. JPG, PNG veya WebP bir fotoğraf seçin.'); }
  }
  const ok = (y) => { const s = h('span'); s.innerHTML = svg('0 0 20 20', y < 0 ? '<path d="M10 16V4M5 9l5-5 5 5"/>' : '<path d="M10 4v12M5 11l5 5 5-5"/>', 'width="20" height="20"'); return s.firstChild; };
  function siraCiz() {
    siraL.replaceChildren(...taslak.sira.map((k, i) => h('li', {}, h('span', {}, bolumAdi(k)[0]), [-1, 1].map(y => {
      const son = i + y < 0 || i + y >= taslak.sira.length;
      return h('button', { type: 'button', 'data-t': k + y, 'aria-disabled': son && 'true', 'aria-label': `${bolumAdi(k)[0]} bölümünü ${y < 0 ? 'yukarı' : 'aşağı'} taşıyın`, onclick: () => {
        if (son) return;
        const s = taslak.sira; [s[i], s[i + y]] = [s[i + y], s[i]];
        siraCiz(); siraL.querySelector(`[data-t="${k + y}"]`).focus(); degisti(k, `${bolumAdi(k)[0]} ${s.indexOf(k) + 1}. sıraya geçti.`);
      } }, ok(y));
    }))));
  }

  /* Ürünler sekmesi */
  const yeniAd = h('input', { type: 'text', id: 'pnl-yeni', maxlength: '48', autocomplete: 'off' }), yeniEt = h('label', { for: 'pnl-yeni' }), yeniNot = h('small');
  const urunL = h('ul');
  bolme.urun.append(h('form', { class: 'alan', novalidate: true, onsubmit: (e) => {
    e.preventDefault(); const t = yeniAd.value.trim();
    if (!t) { soyle(`Önce ${S().tekil.toLocaleLowerCase('tr')} adını yazın.`); yeniAd.focus(); return; }
    const u = { id: ++sno, sekil: '', ad: [t, t], durum: 0, acik: true }; taslak.urun.unshift(u); yeniAd.value = '';
    urunCiz(); degisti('u' + u.id, `${t} eklendi. Yayımlayınca sitede görünür.`);
  } }, yeniEt, h('div', { class: 'ekle' }, yeniAd, h('button', { type: 'submit', class: 'kucuk' }, 'Ekle')), yeniNot), urunL);
  function urunCiz() {
    urunL.replaceChildren(...taslak.urun.map(u => {
      const kutu = h('input', { type: 'checkbox', role: 'switch', checked: u.acik, 'aria-label': `${u.ad[0]} sitede görünsün`, onchange: () => {
        u.acik = kutu.checked; sat.classList.toggle('kapali', !u.acik); yazi.textContent = u.acik ? 'Sitede' : 'Gizli';
        degisti(u.acik ? 'u' + u.id : 'urunler', u.acik ? `${u.ad[0]} yeniden görünüyor.` : taslak.urun.some(x => x.acik) ? `${u.ad[0]} gizlendi, kaydı panelde duruyor.` : 'Görünen kayıt kalmadı, bölüm de siteden kalktı. Birini açınca geri gelir.');
      } }), yazi = h('span', {}, u.acik ? 'Sitede' : 'Gizli');
      const dd = S().durum.map((t, i) => h('button', { type: 'button', 'aria-pressed': String(u.durum === i), onclick: () => {
        u.durum = i; dd.forEach((b, j) => b.setAttribute('aria-pressed', j === i)); degisti('u' + u.id, `${u.ad[0]}: ${t[0].toLocaleLowerCase('tr')}.`);
      } }, t[0]));
      const sat = h('li', { class: 'kayit' + (u.acik ? '' : ' kapali') }, h('strong', {}, u.ad[0]), h('div', { class: 'ikili', role: 'group', 'aria-label': `${u.ad[0]} durumu` }, dd), h('label', { class: 'anahtar' }, yazi, kutu));
      return sat;
    }));
  }

  /* Talepler ve sürümler */
  function talepCiz() {
    const yeni = talepler.filter(t => !t.tamam).length;
    sekmeD.talep.replaceChildren('Talepler', ...(yeni ? [h('b', { 'aria-label': `${yeni} yeni` }, String(yeni))] : []));
    bolme.talep.replaceChildren(...(talepler.length ? talepler.map(t => h('article', { class: 'talep' + (t.tamam ? ' tamam' : '') },
      h('header', {}, h('strong', {}, t.ad), h('span', {}, `${t.kaynak}, ${t.saat}`)), h('p', {}, t.metin),
      h('button', { type: 'button', class: 'kucuk', onclick: () => { const i = talepler.indexOf(t); t.tamam = !t.tamam; talepCiz(); bolme.talep.querySelectorAll('.kucuk')[i].focus(); } }, t.tamam ? 'Yeniden açın' : 'Yanıtlandı işaretleyin')))
      : [h('div', { class: 'bosluk-not' }, h('strong', {}, 'Henüz talep yok'), h('p', {}, 'Sitedeki talep formunu gönderin. Yazdığınız burada, geldiği saatle görünür.'),
        h('button', { type: 'button', class: 'kucuk', onclick: () => { ekranAc('site'); if (!sirada('form')) return; git('form', true); site.querySelector('form input').focus({ preventScroll: true }); } }, 'Forma gidin'))]));
  }
  const sirada = (k) => site.querySelector(`[data-k="${k}"]`);
  function surumCiz() {
    bolme.surum.replaceChildren(h('ul', {}, surumler.map((s, i) => h('li', { class: 'surum' }, h('div', {}, h('strong', {}, `Sürüm ${s.no}`), h('span', {}, `${s.saat}, ${s.not}`)),
      i ? h('button', { type: 'button', class: 'kucuk', 'aria-label': `Sürüm ${s.no} içeriğine dönün`, onclick: () => {
        taslak = kopya(s.veri); panelDoldur(); degisti('acilis', `Sürüm ${s.no} taslağa alındı. Siteye çıkması için yayımlayın.`);
      } }, 'Bu sürüme dönün') : h('em', {}, 'Yayında')))),
    surumler.length < 2 && h('div', { class: 'bosluk-not' }, h('strong', {}, 'Geri dönecek sürüm yok'), h('p', {}, 'Bir değişiklik yapıp yayımlayın. Önceki hâli burada kalır, istediğinizde dönersiniz.'),
      h('button', { type: 'button', class: 'kucuk', onclick: () => { sekmeAc('sayfa'); mBaslik.g.focus(); } }, 'Başlığı değiştirin')) || '');
  }
  function yayimlaT() {
    const f = farklar();
    if (!f.length) { soyle('Yayımlanacak değişiklik yok. Önce bir şeyi değiştirin.'); return; }
    yayin = kopya(taslak);
    surumler.unshift({ no: surumler[0].no + 1, saat: saat(), not: f.join(', ') + ' değişti', veri: kopya(yayin) }); surumler.length = Math.min(5, surumler.length);
    gorunum = 'yayin'; surumCiz(); siteCiz(); ustCiz(); soyle(`Yayımlandı. Sürüm ${surumler[0].no} artık ziyaretçinin gördüğü site.`); ekranYeni();
  }

  /* ---- site ---- */
  const site = h('div', { class: 'site', tabindex: '0', role: 'region', 'aria-label': 'Deneme sitesi' });
  const gorD = {}, gozNot = h('p');
  const gozUst = h('div', { class: 'goz-ust' }, h('div', { class: 'ikili', role: 'group', 'aria-label': 'Hangi hâli görünsün' },
    [['yayin', 'Yayındaki'], ['taslak', 'Taslak']].map(([k, t]) => gorD[k] = h('button', { type: 'button', onclick: () => { gorunum = k; siteCiz(); } }, t))), gozNot);
  const gAd = h('input', { type: 'text', maxlength: '50', autocomplete: 'off' }), gMetin = h('input', { type: 'text', maxlength: '140', autocomplete: 'off' });
  const gEt1 = h('span'), gEt2 = h('span'), gonder = h('button', { type: 'submit', class: 's-gonder' }), sonuc = h('div', { class: 's-sonuc', role: 'status' });
  const form = h('form', { novalidate: true, onsubmit: (e) => {
    e.preventDefault(); const a = gAd.value.trim(), m = gMetin.value.trim();
    if (!a || !m) { sonuc.textContent = L(['Adınızı ve ne istediğinizi yazın.', 'Please fill in your name and request.']); (a ? gMetin : gAd).focus(); return; }
    talepAl({ ad: a, metin: m, kaynak: 'Site formu' }); gMetin.value = '';
    sonuc.replaceChildren(L(['Talep panele düştü. ', 'Request received in the panel. ']), dar.matches ? h('button', { type: 'button', onclick: () => { ekranAc('panel'); sekmeD.talep.focus({ preventScroll: true }); } }, L(['Panelde görün', 'See it in the panel'])) : '');
  } }, h('label', {}, gEt1, gAd), h('label', {}, gEt2, gMetin), gonder, sonuc);
  function talepAl(t) {
    talepler.unshift({ saat: saat(), tamam: false, ...t }); talepCiz(); sekmeAc('talep'); soyle(`${t.ad} adıyla yeni talep geldi.`);
  }
  document.addEventListener('elvora:talep', (e) => { talepAl(e.detail); ekranAc('panel'); });

  function siteCiz() {
    const v = gorunum === 'yayin' ? yayin : taslak, s = SEKTOR[v.sektor], yer = site.scrollTop, acik = v.urun.filter(u => u.acik);
    const adi = (k) => L(k === 'urunler' ? s.cogul : BOLUM[k]), sira = v.sira.filter(k => k !== 'urunler' || acik.length);
    site.lang = dil; site.style.setProperty('--v', RENK[v.renk][1]);
    const resim = h('div', { class: 's-resim' });
    if (v.foto) resim.append(h('img', { src: v.foto, alt: '' })); else resim.innerHTML = svg('0 0 400 400', RESIM[v.sektor], 'preserveAspectRatio="xMidYMid slice"');
    gEt1.textContent = L(['Adınız', 'Your name']); gEt2.textContent = L(['Ne lazım?', 'What do you need?']); gonder.textContent = L(['Deneme talebi gönderin', 'Send a test request']);
    const ic = {
      urunler: () => h('ul', { class: 's-urunler' }, acik.map(u => {
        const f = h('figure'); if (u.sekil) f.innerHTML = svg('0 0 120 100', SEKIL[u.sekil]); else f.textContent = L(['Fotoğraf eklenmedi', 'No photo yet']);
        return h('li', { class: 's-urun' + (u.durum ? ' yok' : ''), 'data-k': 'u' + u.id }, f, h('strong', {}, L(u.ad)), h('span', {}, L(s.durum[u.durum])));
      })),
      hakkimizda: () => h('p', {}, L([`${ad} hakkında kısa bir tanıtım yazısı burada durur. Kuruluş yılı, ekip ve çalışma biçimi panelden yazılır.`, `A short introduction to ${ad} goes here. History, team and way of working are edited in the panel.`])),
      form: () => form,
      konum: () => h('p', {}, L(['Hafta içi 08.30 ile 18.00 arası, cumartesi 13.00’e kadar.', 'Weekdays 08.30 to 18.00, Saturdays until 13.00.'])),
    };
    site.replaceChildren(
      h('div', { class: 's-ust' }, h('strong', {}, ad), h('div', { class: 's-bolumler' }, sira.slice(0, 3).map(k => h('button', { type: 'button', onclick: () => git(k, false) }, adi(k)))),
        h('div', {}, ['tr', 'en'].map(d => h('button', { type: 'button', 'aria-pressed': String(d === dil), 'aria-label': d === 'tr' ? 'Türkçe' : 'English', onclick: () => { dilSec(d); site.querySelector('.s-ust div:last-child [aria-pressed=true]').focus(); } }, d.toUpperCase())))),
      h('div', { class: 's-acilis', 'data-k': 'acilis' }, h('div', { class: 's-yazi' }, h('h4', { class: yaziyor && 'yaziyor' }, L(v.baslik)), h('p', {}, L(v.tanitim))), resim),
      ...sira.map(k => h('div', { class: 's-bol', 'data-k': k }, h('h5', {}, adi(k)), ic[k]())),
      h('p', { class: 's-alt' }, L([`${ad}, deneme sitesi`, `${ad}, demo site`])));
    site.scrollTop = yer;
    for (const k in gorD) gorD[k].setAttribute('aria-pressed', k === gorunum);
    gozNot.textContent = gorunum === 'yayin' ? 'Ziyaretçinin şu an gördüğü' : farklar().length ? 'Yalnız siz görüyorsunuz' : 'Yayındakiyle aynı';
  }
  function git(k, iz) {
    const e = sirada(k); if (!e) return;
    const y = e.getBoundingClientRect().top - site.getBoundingClientRect().top + site.scrollTop, b = e.offsetHeight, H = site.clientHeight;
    const gor = y >= site.scrollTop && y + Math.min(b, H) <= site.scrollTop + H + 1;
    if (!gor || !iz) site.scrollTo({ top: k === 'acilis' ? 0 : Math.max(0, y - (b < H * .6 ? (H - b) / 3 : 0)), behavior: E.azHareket.matches ? 'auto' : 'smooth' });
    if (iz) { e.classList.add('degisti'); setTimeout(() => e.classList.remove('degisti'), 1150); }
  }

  /* ---- ortak ---- */
  const dar = matchMedia('(max-width:900px)'), ekD = {};
  const ekranSec = h('div', { class: 'ekran-sec', role: 'group', 'aria-label': 'Görünen ekran' }, [['panel', 'Panel'], ['site', 'Site']].map(([k, t]) => ekD[k] = h('button', { type: 'button', onclick: () => ekranAc(k) }, t)));
  function ekranAc(k) { kok.dataset.ekran = k; for (const x in ekD) ekD[x].setAttribute('aria-pressed', x === k); ekD[k].classList.remove('yeni'); ekD[k].removeAttribute('aria-label'); if (k === 'site' && bekleyen) { git(bekleyen, true); bekleyen = ''; } }
  let bekleyen = '';
  const ekranYeni = () => { if (dar.matches && kok.dataset.ekran === 'panel') { ekD.site.classList.add('yeni'); ekD.site.setAttribute('aria-label', 'Site, değişiklik var'); } };
  const soyle = (t) => { haber.textContent = t; };
  function ustCiz() {
    const n = farklar().length;
    yonDurum.textContent = n ? `${n} değişiklik yayımlanmadı` : 'Site güncel'; yayimla.classList.toggle('bos', !n);
    const y = dil === 'en' ? 1 : 0;
    mBaslik.not.textContent = y ? 'Türkçe başlık ayrı durur, burada değişmez.' : ''; mBaslik.not.hidden = !y;
    mTanitim.not.hidden = true; fotoSil.hidden = !taslak.foto;
  }
  function degisti(k, t, iz = true) {
    dokundu = true; gorunum = 'taslak'; siteCiz(); ustCiz(); soyle(t || 'Taslak kaydedildi. Ziyaretçi henüz görmüyor.');
    if (dar.matches && kok.dataset.ekran === 'panel') { bekleyen = k; ekranYeni(); if (iz) haber.append(' ', h('button', { type: 'button', class: 'gor', onclick: () => ekranAc('site') }, 'Sitede görün')); } else git(k, iz);
    if (!iz) sirada(k)?.classList.remove('degisti');
  }
  function panelDoldur() {
    const y = dil === 'en' ? 1 : 0;
    mBaslik.g.value = taslak.baslik[y]; mTanitim.g.value = taslak.tanitim[y]; mBaslik.g.lang = mTanitim.g.lang = dil;
    dilKutu.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.dil === dil));
    renkler.querySelectorAll('input').forEach((r, i) => { r.checked = i === taslak.renk; });
    yeniEt.textContent = `Yeni ${S().tekil.toLocaleLowerCase('tr')} adı`; yeniNot.textContent = S().ornek; sekmeD.urun.textContent = S().cogul[0];
    siraCiz(); urunCiz(); ustCiz();
  }
  function basla(s) {
    taslak = tohum(SEKTOR[s] ? s : 'uretim'); yayin = kopya(taslak); dil = 'tr'; gorunum = 'yayin'; dokundu = false; talepler = [];
    surumler = [{ no: 1, saat: saat(), not: 'ilk yayın', veri: kopya(yayin) }];
    gAd.value = 'Deneme Ziyaretçi'; gMetin.value = S().talep; sonuc.textContent = '';
    panelDoldur(); talepCiz(); surumCiz(); siteCiz(); site.scrollTop = 0;
  }
  kok.replaceChildren(ekranSec,
    h('div', { class: 'yon' }, h('div', { class: 'yon-ust' }, h('div', {}, h('p', { class: 'yon-ad' }, yonAd, ' yönetimi'), yonDurum), yayimla), sekmeler, govde, haber),
    h('div', { class: 'goz' }, gozUst, site));
  sekmeAc('sayfa'); ekranAc('panel');
  E.firma.on(f => {
    ad = f.ad || 'Firmanız'; yonAd.textContent = ad;
    if (!taslak || (!dokundu && !talepler.length && f.sektor !== taslak.sektor)) { basla(f.sektor); soyle('Başlığı değiştirerek başlayın.'); } else siteCiz();
  });
})();
