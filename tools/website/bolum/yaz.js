/* Yaz: firma adı iki yönlü eşlenir, alanlar denetlenir, talep Formspree'ye gider. */
(() => {
  const K = document.getElementById('yaz'); if (!K) return;
  const F = K.querySelector('.y-form'), $ = s => F.querySelector(s);
  const firma = $('#y-firma'), sektor = $('#y-sektor'), konu = $('[name=_subject]'), durum = $('[role=status]'), dugme = $('button');
  let sonSektor = null, gidiyor = false;
  F.noValidate = true;

  // Depo 40 harfte keser; buradaki uzun ünvan bozulmasın diye yalnız ilk 40 harf karşılaştırılır.
  Elvora.firma.on(v => {
    if (firma.value.slice(0, 40) !== v.ad) firma.value = v.ad;
    if (v.sektor !== sonSektor) {
      sonSektor = v.sektor;
      const o = $(`option[data-k="${v.sektor}"]`); if (o) sektor.value = o.value;
    }
  });
  firma.addEventListener('input', () => Elvora.firma.set({ ad: firma.value }));
  sektor.addEventListener('change', () => {
    const k = sektor.selectedOptions[0].dataset.k;
    if (k) { sonSektor = k; Elvora.firma.set({ sektor: k }); }
  });

  const denetle = e => {
    const tamam = e.checkValidity() && (e.type === 'checkbox' || !!e.value.trim()), kutu = e.closest('.y-f'), id = e.id + '-h';
    let m = document.getElementById(id);
    const ek = e.id === 'y-istek' ? 'y-istek-n' : '';
    e.setAttribute('aria-invalid', !tamam);
    if (tamam) { m?.remove(); ek ? e.setAttribute('aria-describedby', ek) : e.removeAttribute('aria-describedby'); return true; }
    if (!m) { m = document.createElement('span'); m.className = 'y-hata'; m.id = id; kutu.append(m); e.setAttribute('aria-describedby', (ek + ' ' + id).trim()); }
    m.textContent = e.dataset.e; return false;
  };
  F.addEventListener('input', e => { if (e.target.getAttribute('aria-invalid') === 'true') denetle(e.target); });

  F.addEventListener('submit', async ev => {
    ev.preventDefault(); if (gidiyor) return;
    durum.textContent = '';
    const eksik = [...F.querySelectorAll('[required]')].filter(e => !denetle(e));
    if (eksik.length) { eksik[0].focus(); return; }
    konu.value = 'Website talebi: ' + firma.value.trim();
    gidiyor = true; dugme.setAttribute('aria-disabled', 'true');
    const yazi = dugme.textContent; dugme.textContent = 'Gönderiliyor';
    try {
      const r = await fetch(F.action, { method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(F) });
      if (!r.ok) throw r.status;
      const d = document.createElement('div'), h = document.createElement('h3'), p = document.createElement('p');
      d.className = 'y-tamam'; d.tabIndex = -1;
      h.textContent = 'Talebiniz bize ulaştı.';
      p.textContent = `1 iş günü içinde ${$('#y-mail').value.trim()} adresine yazacağız. Aklınıza eklemek istediğiniz bir şey gelirse merhaba@elvoraglobal.com adresine yazabilirsiniz.`;
      d.append(h, p); F.replaceWith(d); K.querySelector('h2').textContent = 'Teşekkürler.'; K.querySelector('.on').remove(); d.focus({ preventScroll: true });
      if (d.getBoundingClientRect().top < 70) d.scrollIntoView({ block: 'center', behavior: Elvora.azHareket.matches ? 'auto' : 'smooth' });
    } catch {
      gidiyor = false; dugme.removeAttribute('aria-disabled'); dugme.textContent = yazi;
      const a = document.createElement('a'); a.href = 'mailto:merhaba@elvoraglobal.com'; a.textContent = 'merhaba@elvoraglobal.com';
      durum.replaceChildren('Talebiniz gönderilemedi, yazdıklarınız duruyor. Yeniden deneyin veya ', a, ' adresine yazın.');
    }
  });
})();
