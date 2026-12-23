/* isler: filmler, dil karesi, ortak makine örneği, altı işin vitrini */
(() => {
  const K = document.getElementById('isler'); if (!K) return;
  const az = Elvora.azHareket, $ = (s, k = K) => k.querySelector(s), $$ = (s, k = K) => [...k.querySelectorAll(s)];

  /* Filmler: video öğesi ancak film ekrana gelince (ya da düğmeye basılınca) oluşur. */
  $$('.film').forEach(f => {
    const d = document.createElement('button'); let v, elle = null, gorunur = false;
    d.type = 'button';
    const yaz = () => {
      const o = v && !v.paused; d.textContent = o ? 'Filmi durdurun' : 'Filmi oynatın';
      d.setAttribute('aria-label', `${f.dataset.ad} filmini ${o ? 'durdurun' : 'oynatın'}`);
    };
    const oynat = () => {
      if (!v) {
        v = document.createElement('video');
        v.muted = v.loop = v.playsInline = true; v.setAttribute('muted', ''); v.setAttribute('playsinline', '');
        v.preload = 'none'; v.width = 1200; v.height = 750; v.disablePictureInPicture = true;
        v.setAttribute('aria-label', `${f.dataset.ad} sitesinde yukarıdan aşağıya gezinme, sessiz film`);
        v.src = matchMedia('(max-width:700px)').matches ? f.dataset.kucuk : f.dataset.film;
        v.addEventListener('playing', () => v.classList.add('hazir'), { once: true });
        ['play', 'pause'].forEach(o => v.addEventListener(o, yaz));
        d.before(v);
      }
      v.play().catch(yaz);
    };
    d.onclick = () => { if (v && !v.paused) { elle = false; v.pause(); } else { elle = true; oynat(); } };
    f.append(d); yaz();
    const izin = () => elle ?? !(az.matches || navigator.connection?.saveData);
    const bak = () => { if (gorunur && izin()) oynat(); else v?.pause(); };
    new IntersectionObserver(e => { gorunur = e.at(-1).intersectionRatio >= .35; bak(); }, { threshold: [0, .35, .6] }).observe(f);
    az.addEventListener('change', bak);
  });

  /* Kayaden dilleri */
  const kare = $('.dil-kare'), kareler = $$('img', kare), dugmeler = $$('.dil-sec button'), not = $('.dil-not');
  const NOT = { tr: 'Arapçada sayfa sağdan sola döner: logo sağa, düğmeler sola geçer.', de: 'Almanca, İsviçre Almancası, İngilizce, Fransızca, Rusça ve Bulgarca da aynı menüden seçilir.', ar: 'Sayfa sağdan sola döndü: logo sağa, düğmeler sola geçti.' };
  let dil = 'tr';
  kareler[0].classList.add('dip');
  const dilSec = async y => {
    if (y === dil) return; dil = y;
    dugmeler.forEach(b => b.setAttribute('aria-pressed', b.dataset.dil === y));
    not.textContent = NOT[y];
    const yeni = kareler.find(i => i.dataset.dil === y); yeni.loading = 'eager';
    try { await yeni.decode(); } catch {}
    if (dil !== y) return;
    const onceki = $('.ust-kat', kare) || $('.dip', kare);
    kareler.forEach(i => i.classList.remove('dip', 'ust-kat'));
    if (onceki !== yeni) onceki.classList.add('dip');
    yeni.classList.add('ust-kat');
  };
  dugmeler.forEach(b => {
    b.onclick = () => dilSec(b.dataset.dil);
    const isit = () => { const i = new Image(); i.src = kareler.find(k => k.dataset.dil === b.dataset.dil).src; };
    b.addEventListener('pointerenter', isit, { once: true }); b.addEventListener('focus', isit, { once: true });
  });

  /* Ortak makine örneği */
  const havuz = $('.havuz'), ekle = $('.ekle .dugme'), durum = $('.ekle [role=status]');
  ekle.removeAttribute('aria-pressed');
  ekle.onclick = () => {
    const e = havuz.classList.toggle('ekli');
    ekle.textContent = e ? 'Geri alın' : 'Makine ekle';
    durum.textContent = e ? 'Hyundai Wia L400LC iki örnek listeye de eklendi.' : 'Makine iki örnek listeden de kaldırıldı.';
  };

  /* Altı iş: geniş ekranda sekme, dar ekranda alt alta akış */
  const genis = matchMedia('(min-width:1000px)'), altili = $('.altili'), adlar = $('.adlar'), sahneler = $('.sahneler');
  const sekme = $$('button', adlar), isler = $$('.is', sahneler);
  let secili = 0, bekle;
  const sec = (n, odak) => {
    secili = (n + sekme.length) % sekme.length;
    sekme.forEach((b, i) => { b.setAttribute('aria-selected', i === secili); b.tabIndex = i === secili ? 0 : -1; });
    isler.forEach((s, i) => s.classList.toggle('secili', i === secili));
    for (const p of ['--z', '--y']) altili.style.setProperty(p, isler[secili].style.getPropertyValue(p));
    if (odak) sekme[secili].focus();
  };
  const kur = () => {
    const g = genis.matches;
    const r = (e, o) => Object.entries(o).forEach(([a, d]) => g ? e.setAttribute(a, d) : e.removeAttribute(a));
    r(adlar, { role: 'tablist', 'aria-orientation': 'vertical', 'aria-label': 'Diğer altı iş' });
    sekme.forEach((b, i) => r(b, { role: 'tab', 'aria-controls': isler[i].id }));
    isler.forEach((s, i) => r(s, { role: 'tabpanel', 'aria-labelledby': sekme[i].id }));
    if (g) sec(secili); else { altili.style.removeProperty('--z'); altili.style.removeProperty('--y'); }
  };
  sekme.forEach((b, i) => {
    b.onclick = () => { clearTimeout(bekle); sec(i); };
    b.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') { clearTimeout(bekle); bekle = setTimeout(sec, 110, i); } });
    b.addEventListener('pointerleave', () => clearTimeout(bekle));
  });
  adlar.addEventListener('keydown', e => {
    const n = { ArrowDown: secili + 1, ArrowRight: secili + 1, ArrowUp: secili - 1, ArrowLeft: secili - 1, Home: 0, End: sekme.length - 1 }[e.key];
    if (n !== undefined) { e.preventDefault(); sec(n, true); }
  });
  genis.addEventListener('change', kur); kur();
})();
