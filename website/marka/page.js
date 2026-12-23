(() => {
  const $ = (s, k = document) => k.querySelector(s), $$ = (s, k = document) => [...k.querySelectorAll(s)];
  const sakin = matchMedia('(prefers-reduced-motion: reduce)');
  const dar = matchMedia('(max-width: 860px)');

  // Telefon menüsü: seçince, dışarı dokununca ya da Escape ile kapanır
  const menu = $('.menu');
  menu.addEventListener('click', e => { if (e.target.closest('a')) menu.open = false; });
  document.addEventListener('click', e => { if (!menu.contains(e.target)) menu.open = false; });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && menu.open) { menu.open = false; $('summary', menu).focus(); }
  });

  // Videolar: sayfa yüklendikten sonra, yalnız görünürken oynar
  const filmler = () => {
    const tasarruf = navigator.connection && navigator.connection.saveData;
    const goz = new IntersectionObserver(l => l.forEach(({ target: v, isIntersecting }) => {
      if (!isIntersecting) return v.pause();
      if (v.dataset.durdu) return;
      if (!v.src) v.src = v.dataset.src + (dar.matches ? '-k.mp4' : '.mp4');
      v.play().catch(() => {});
    }), { threshold: .25 });
    $$('video[data-src]').forEach(v => {
      const d = v.nextElementSibling;
      if (sakin.matches || tasarruf) v.dataset.durdu = '1';
      const yaz = () => { d.setAttribute('aria-label', v.dataset.durdu ? 'Videoyu oynatın' : 'Videoyu durdurun'); };
      d.hidden = false; yaz();
      d.addEventListener('click', () => {
        if (v.paused) {
          delete v.dataset.durdu;
          if (!v.src) v.src = v.dataset.src + (dar.matches ? '-k.mp4' : '.mp4');
          v.play().catch(() => {});
        } else { v.dataset.durdu = '1'; v.pause(); }
        yaz();
      });
      goz.observe(v);
    });
  };

  // Kayaden sayfası: ekrana girince bir kez makine parkuruna kadar kayar
  const uzun = $('.pencere.uzun');
  const uzunGoz = new IntersectionObserver(l => {
    if (l.some(e => e.isIntersecting)) { uzunGoz.disconnect(); uzun.classList.add('gez'); }
  }, { threshold: .6 });
  uzunGoz.observe(uzun);

  // Diğer işler: ada gelince görüntü ve sahne rengi değişir
  const sahne = $('.digerleri'), liste = $$('.is', sahne);
  let bekle, kay;
  const sec = li => {
    if (li.classList.contains('secili')) return;
    liste.forEach(x => {
      const s = x === li;
      x.classList.toggle('secili', s);
      $('button', x).setAttribute('aria-expanded', s);
      $('.pencere', x).classList.remove('gez');
    });
    sahne.dataset.is = li.dataset.is;
    gezdir(li);
  };
  const gezdir = li => {
    clearTimeout(kay);
    kay = setTimeout(() => $('.pencere', li).classList.add('gez'), 900);
  };
  liste.forEach(li => {
    const b = $('button', li);
    // Fare sağdaki bağlantıya giderken geçtiği adlar seçilmesin: ad üstünde durmak gerekir
    b.addEventListener('pointermove', e => {
      if (e.pointerType !== 'mouse' || dar.matches || (bekle && e.movementX <= 0)) return;
      clearTimeout(bekle); bekle = setTimeout(() => sec(li), 200);
    });
    b.addEventListener('pointerleave', () => { clearTimeout(bekle); bekle = 0; });
    b.addEventListener('focus', () => { if (!dar.matches && b.matches(':focus-visible')) sec(li); });
    b.addEventListener('click', () => {
      const once = b.getBoundingClientRect().top;
      sec(li);
      // Üstteki iş kapanınca dokunulan ad parmağın altından kaymasın
      if (dar.matches) scrollBy({ top: b.getBoundingClientRect().top - once, behavior: 'instant' });
    });
  });
  const ilk = new IntersectionObserver(l => { if (l[0].isIntersecting) { ilk.disconnect(); gezdir($('.is.secili', sahne)); } }, { threshold: .35 });
  ilk.observe(sahne);

  // Örnek panel
  const baslik = $('#baslik'), hedef = $('#os-b'), foto = $('#os-f');
  baslik.addEventListener('input', () => { hedef.textContent = baslik.value.trim() || 'Başlık boş'; });
  $$('input[name=foto]').forEach(r => r.addEventListener('change', () => {
    const g = r.nextElementSibling; foto.src = g.src; foto.alt = g.alt;
  }));
  $('.yonetim').addEventListener('submit', e => e.preventDefault());

  // Form
  const form = $('.talep'), durum = $('.f-durum'), gonder = $('[type=submit]', form);
  form.noValidate = true;
  // Hata yazısı ilgili alanın altına konur ve alana bağlanır
  const uyari = document.createElement('span');
  uyari.id = 'f-hata'; uyari.className = 'f-hata'; uyari.setAttribute('aria-hidden', 'true');
  const temizle = () => {
    const a = $('[aria-invalid]', form);
    durum.textContent = ''; uyari.remove();
    if (a) { a.removeAttribute('aria-invalid'); a.removeAttribute('aria-describedby'); }
  };
  const hata = (alan, yazi) => {
    uyari.textContent = yazi;
    (alan.type === 'checkbox' ? alan.nextElementSibling : alan.parentElement).append(uyari);
    alan.setAttribute('aria-invalid', 'true'); alan.setAttribute('aria-describedby', 'f-hata');
    alan.focus();
  };
  form.addEventListener('input', temizle);
  form.addEventListener('submit', async e => {
    e.preventDefault();
    const f = form.elements;
    temizle();
    const tel = f.telefon.value.replace(/\D/g, '');
    if (!f.ad.value.trim()) return hata(f.ad, 'Adınızı yazın.');
    if (!f.telefon.value.trim() && !f.email.value.trim()) return hata(f.telefon, 'Size dönebilmemiz için telefon ya da e-posta yazın.');
    if (f.telefon.value.trim() && tel.length < 10) return hata(f.telefon, 'Telefon numarası eksik görünüyor.');
    if (!f.email.checkValidity()) return hata(f.email, 'E-posta adresini kontrol edin.');
    if (!f.onay.checked) return hata(f.onay, 'Göndermek için aydınlatma metni kutusunu işaretleyin.');
    gonder.disabled = true; gonder.textContent = 'Gönderiliyor';
    try {
      const y = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
      if (!y.ok) throw 0;
      form.classList.add('bitti');
      form.innerHTML = '<p class="buyuk" tabindex="-1">Talebiniz bize ulaştı.</p><p>1 iş günü içinde sizi arar ya da yazarız.</p>';
      $('p', form).focus();
    } catch {
      gonder.disabled = false; gonder.textContent = 'Görüşme isteyin';
      durum.textContent = 'Gönderilemedi. Yeniden deneyin ya da merhaba@elvoraglobal.com adresine yazın.';
      gonder.focus();
    }
  });

  // Açılış süresi: gerçek ölçüm, 3 saniyenin altındaysa yazılır
  const hiz = () => setTimeout(() => {
    const n = performance.getEntriesByType('navigation')[0], s = n && n.loadEventEnd / 1000;
    if (!s || s >= 3) return;
    const p = $('#hiz');
    p.textContent = `Bu sayfa sizde ${Math.max(s, .1).toFixed(1).replace('.', ',')} saniyede açıldı.`;
    p.hidden = false;
  }, 0);
  const yuklendi = () => { hiz(); filmler(); };
  document.readyState === 'complete' ? yuklendi() : addEventListener('load', yuklendi);
})();
