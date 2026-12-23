/* Bulunma: künyedeki bilgi, arama sonucu ve yapay zekâ yanıtında aynı anda işaretlenir. */
(() => {
  const K = document.getElementById('bulunma'); if (!K) return;
  const $ = s => K.querySelector(s), $$ = s => [...K.querySelectorAll(s)];
  const sahne = $('.b-sahne'), hat = $('.b-hat'), adG = $('#b-ad'), sehirG = $('#b-sehir'), sekG = $('#b-sektor');
  const buyut = s => s.charAt(0).toLocaleUpperCase('tr') + s.slice(1);
  const S = {
    uretim: { is: 'özel parça üretimi', bolge: 'Türkiye ve Avrupa', dil: 'Türkçe, İngilizce, Almanca', iletisim: 'teklif formu',
      soru: '{sehir} çevresinde özel parça üreten, Almanca yazışabileceğim bir firma arıyorum.', amac: 'Fiyat almak için' },
    davet: { is: 'düğün salonu', bolge: 'şehir merkezi ve çevresi', dil: 'Türkçe, İngilizce', iletisim: 'müsaitlik formu',
      soru: '{sehir} çevresinde düğün salonu arıyorum. Yurt dışından gelen akrabalarım için İngilizce bilgi de lazım.', amac: 'Tarih sormak için' },
    yapi: { is: 'konut projeleri', bolge: 'şehir merkezi ve çevre ilçeler', dil: 'Türkçe, İngilizce', iletisim: 'proje bilgi formu',
      soru: '{sehir} çevresinde konut projesi yapan, İngilizce bilgi alabileceğim bir firma var mı?', amac: 'Daire planı istemek için' },
    tarim: { is: 'yaş meyve ihracatı', bolge: 'Avrupa ve Orta Doğu', dil: 'Türkçe, İngilizce, Arapça', iletisim: 'ihracat teklif formu',
      soru: '{sehir} çevresinden yaş meyve ihraç eden, Arapça yazışabileceğim bir firma arıyorum.', amac: 'Fiyat almak için' }
  };
  let secili = 'dil', sektor = 'uretim', ad = '', kare = 0;

  const bilgi = () => ({ ad: ad.trim() || 'Firmanız', sehir: sehirG.value.trim() || 'Şehriniz', ...S[sektor] });
  // {alan} işaretlerini tıklanabilir <mark> yapar; yazı yalnız textContent ile girer.
  const kur = (el, kalip, b) => {
    el.replaceChildren(...kalip.split(/(\{\w+\})/).filter(Boolean).map(p => {
      const m = p.match(/^\{(\w+)\}$/); if (!m) return document.createTextNode(p);
      const a = m[1].toLowerCase(), e = document.createElement('mark');
      e.dataset.b = a; e.textContent = m[1] === a ? b[a] : buyut(b[a]); return e;
    }));
  };
  const yaz = () => {
    const b = bilgi(), M = {
      sorgu: `{sehir} ${b.is}`, site: '{ad}', baslik: '{ad} | {Is}, {sehir}',
      ozet: `Hizmet bölgesi {bolge}. {dil} yazışabilirsiniz. ${b.amac} {iletisim} sitede.`,
      soru: b.soru,
      cevap: '{ad} aradığınıza uyuyor. {sehir} merkezli firmanın işi {is}. Hizmet bölgesi {bolge}. {dil} yazışabilirsiniz. Başlamak için sitedeki {iletisim} yeterli.'
    };
    if (sektor === 'davet') M.cevap = '{ad} aradığınıza uyuyor. İşletme bir {is}, adresi {sehir}. Hizmet bölgesi {bolge}. {dil} bilgi alabilirsiniz. Tarih sormak için sitedeki {iletisim} yeterli.';
    for (const k in M) kur($(`[data-m="${k}"]`), M[k], b);
    $('.b-harf').textContent = b.ad.charAt(0).toLocaleUpperCase('tr');
    for (const k of ['bolge', 'dil', 'iletisim']) $(`button[data-b="${k}"] .b-deger`).textContent = buyut(b[k]);
    isaretle();
  };
  const isaretle = ciz => {
    $$('[data-b]').forEach(e => {
      const s = e.dataset.b === secili; e.classList.toggle('secili', s);
      if (e.tagName === 'BUTTON') e.setAttribute('aria-pressed', s);
    });
    cancelAnimationFrame(kare); kare = requestAnimationFrame(() => hatlar(ciz));
  };
  const sec = b => { if (b === secili) return; secili = b; isaretle(true); };

  // Künye satırından iki görünümün kenarına bağlantı; yazının üzerinden geçmez, satır hizasında durur.
  const hatlar = ciz => {
    hat.replaceChildren();
    if (getComputedStyle(hat).display === 'none') return;
    const o = sahne.getBoundingClientRect(), s = $('.b-satir.secili').getBoundingClientRect(), y0 = s.top + s.height / 2 - o.top;
    const yol = (d, c) => { const p = document.createElementNS('http://www.w3.org/2000/svg', 'path'); p.setAttribute('d', d); if (c) p.setAttribute('class', c); p.setAttribute('pathLength', 1); hat.append(p); };
    [['.b-arama', 1], ['.b-yanit', -1]].forEach(([q, yon]) => {
      const g = $(q), r = g.getBoundingClientRect(), x0 = (yon > 0 ? s.left : s.right) - o.left, x1 = (yon > 0 ? r.right + 16 : r.left - 16) - o.left, orta = (x0 + x1) / 2;
      g.querySelectorAll('mark.secili').forEach(m => {
        const k = [...m.getClientRects()], a = k[0].top - o.top, z = k[k.length - 1].bottom - o.top, y = (a + z) / 2;
        yol(`M${x0} ${y0}C${orta} ${y0} ${orta} ${y} ${x1} ${y}`, ciz && !Elvora.azHareket.matches ? 'b-ciz' : '');
        yol(`M${x1} ${a}V${z}`, 'b-uc');
      });
    });
  };

  sahne.addEventListener('click', e => { const b = e.target.closest('[data-b]'); if (b) sec(b.dataset.b); });
  sahne.addEventListener('focusin', e => { const b = e.target.closest('.b-satir'); if (b && e.target.matches('input,select')) sec(b.dataset.b); });
  adG.addEventListener('input', () => Elvora.firma.set({ ad: adG.value }));
  sekG.addEventListener('change', () => Elvora.firma.set({ sektor: sekG.value }));
  sehirG.addEventListener('input', yaz);
  Elvora.firma.on(v => {
    ad = v.ad; sektor = S[v.sektor] ? v.sektor : 'uretim';
    if (adG.value !== ad) adG.value = ad;
    sekG.value = sektor; yaz();
  });
  new ResizeObserver(() => hatlar()).observe(sahne);
  document.fonts?.ready.then(() => hatlar());
})();
