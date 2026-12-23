(function () {
  'use strict';

  /* Kapıdaki levha: İzmir saatine göre açık ya da kapalı */
  var levha = document.querySelector('[data-levha]');
  function saatiYaz() {
    var p = {};
    new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Istanbul', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
      .formatToParts(new Date()).forEach(function (x) { p[x.type] = x.value; });
    var saat = Number(p.hour);
    var acik = p.weekday !== 'Sat' && p.weekday !== 'Sun' && saat >= 9 && saat < 18;
    levha.querySelector('[data-levha-durum]').textContent = acik ? 'Dükkân açık' : 'Dükkân kapalı, site açık';
    levha.querySelector('[data-levha-not]').textContent = acik ? 'İzmir’de saat ' + p.hour + '.' + p.minute : 'Yazın, 1 iş günü içinde döneriz';
  }
  if (levha) {
    saatiYaz();
    setInterval(function () { if (!document.hidden) saatiYaz(); }, 20000);
    document.addEventListener('visibilitychange', function () { if (!document.hidden) saatiYaz(); });
  }

  /* Telefon menüsü */
  var menu = document.querySelector('.dar-menu');
  menu.addEventListener('click', function (e) { if (e.target.closest('a')) menu.open = false; });
  document.addEventListener('click', function (e) { if (menu.open && !menu.contains(e.target)) menu.open = false; });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && menu.open) { menu.open = false; menu.querySelector('summary').focus(); }
  });

  /* Görüşme formu */
  var form = document.querySelector('[data-form]');
  var dugme = form.querySelector('button');
  var genelHata = form.querySelector('[data-form-hata]');
  var dugmeYazi = dugme.textContent;
  var gidiyor = false;
  form.noValidate = true;

  function hataYaz(alan, yazi) {
    var kutu = document.getElementById('h-' + alan.id.slice(2));
    kutu.textContent = yazi;
    if (yazi) alan.setAttribute('aria-invalid', 'true'); else alan.removeAttribute('aria-invalid');
  }
  function denetle() {
    var a = form.elements, ilk = null;
    function bak(alan, yazi) { hataYaz(alan, yazi); if (yazi && !ilk) ilk = alan; }
    var tel = a.telefon.value.trim(), eposta = a.email.value.trim();
    bak(a.ad, a.ad.value.trim() ? '' : 'Adınızı yazın.');
    bak(a.firma, a.firma.value.trim() ? '' : 'Firmanızın adını yazın.');
    bak(a.telefon, !tel && !eposta ? 'Telefon ya da e-posta yazın.' :
      tel && tel.replace(/\D/g, '').length < 10 ? 'Numara eksik görünüyor. Alan koduyla yazın.' : '');
    bak(a.email, eposta && !/^\S+@\S+\.\S+$/.test(eposta) ? 'E-posta adresi eksik görünüyor.' : '');
    bak(a.onay, a.onay.checked ? '' : 'Devam etmek için onay kutusunu işaretleyin.');
    return ilk;
  }
  form.addEventListener('input', function (e) {
    if (e.target.getAttribute('aria-invalid')) hataYaz(e.target, '');
    if (e.target.name === 'email') hataYaz(form.elements.telefon, '');
  });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (gidiyor) return;
    genelHata.textContent = '';
    var ilk = denetle();
    if (ilk) { ilk.focus(); return; }
    gidiyor = true;
    dugme.setAttribute('aria-disabled', 'true');
    dugme.textContent = 'Gönderiliyor';
    fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })
      .then(function (r) {
        if (!r.ok) throw new Error('yanit');
        var tamam = document.querySelector('[data-tamam]');
        form.hidden = true;
        form.style.display = 'none';
        tamam.hidden = false;
        tamam.focus({ preventScroll: true });
        tamam.scrollIntoView({ block: 'center' });
      })
      .catch(function () {
        genelHata.textContent = 'Talebiniz gönderilemedi. Bağlantınızı denetleyip yeniden deneyin ya da merhaba@elvoraglobal.com adresine yazın.';
      })
      .then(function () {
        gidiyor = false;
        dugme.removeAttribute('aria-disabled');
        dugme.textContent = dugmeYazi;
      });
  });
})();
