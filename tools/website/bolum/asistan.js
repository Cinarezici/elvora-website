/* asistan: önceden yazılmış örnek konuşmalar. Yapay zekâ servisine ya da sunucuya istek gitmez. */
(() => {
  const kok = document.querySelector('#asistan');
  if (!kok) return;
  const E = window.Elvora, $ = (s) => kok.querySelector(s);
  const K = (saat, soru, yanit, tur, konu, urun, adim, taslak, dil = 'tr') => ({ saat, soru, yanit, tur, konu, urun, adim, taslak, dil });
  const ORNEK = {
    uretim: [
      K('02.14', 'DN100 paslanmaz flanş üretiyor musunuz, çizimi nasıl göndereceğim?', 'Evet, DN100 flanşı paslanmaz olarak üretiyoruz. Çiziminizi PDF, STEP ya da DWG olarak teklif formuna ekleyebilirsiniz. Adedi ve malzeme kalitesini de yazarsanız teklif daha çabuk hazırlanır. Telefonunuzu bırakırsanız sabah sizi ararlar.',
        'Teknik soru, teklife yakın', 'Paslanmaz flanş, çizim gönderecek', 'Flanş DN100', 'Çizimi isteyin, adedi ve malzeme kalitesini sorun', 'Günaydın, DN100 flanş için çiziminizi bekliyoruz. Kaç adet düşünüyorsunuz, hangi malzeme kalitesi olsun?'),
      K('23.40', 'Paslanmaz DN100 flanştan 200 adet lazım, fiyatı nedir?', 'DN100 flanşı paslanmaz olarak üretiyoruz. Fiyat, malzeme kalitesine ve teslim tarihine göre değişiyor; elimde kesin rakam olmadığı için tahmin yazmıyorum. Telefonunuzu bırakırsanız satış ekibi sabah sizi arar.',
        'Teklif isteği', '200 adet paslanmaz flanş', 'Flanş DN100', 'Malzeme kalitesini ve teslim tarihini sorun, teklifi yazılı gönderin', 'Günaydın, 200 adet DN100 flanş için hangi malzeme kalitesini istiyorsunuz ve ne zamana gerekiyor?'),
      K('04.35', 'Liefern Sie Getriebewellen auch nach Deutschland?', 'Ja, wir liefern Getriebewellen auch nach Deutschland. Preis und Lieferzeit hängen von Zeichnung und Stückzahl ab, deshalb nenne ich Ihnen hier keine Zahl. Unter welcher Telefonnummer erreicht Sie unser Vertrieb?',
        'İhracat talebi', 'Almanya’ya dişli mil sevkiyatı', 'Dişli mil', 'Teknik çizimi ve adedi isteyin, Almanca teklif gönderin', 'Guten Morgen, für ein Angebot benötigen wir bitte die Zeichnung und die Stückzahl der Getriebewellen.', 'de')],
    davet: [
      K('01.20', '12 Haziran cumartesi akşamı büyük salon boş mu?', 'O tarihi hemen not alıyorum. Büyük salonun kesin durumunu salon yetkilisi takvimden doğruluyor, onaylanmadan boş demek istemem. Telefonunuzu bırakırsanız sabah ilk iş sizi ararlar.',
        'Tarih sorusu', '12 Haziran cumartesi, akşam', 'Büyük salon', 'Takvime bakın, kişi sayısını sorup arayın', 'Günaydın, 12 Haziran akşamı için büyük salonu kontrol ediyoruz. Yaklaşık kaç misafiriniz olacak?'),
      K('23.55', '300 kişilik yemekli düğün ne kadar tutar?', '300 misafiri yemekli olarak büyük salonda ağırlayabiliyoruz. Tutar menüye ve güne göre değişiyor; yanlış bir rakam yazmamak için fiyatı yetkiliye bırakıyorum. Telefonunuzu yazarsanız menülerle birlikte arasınlar.',
        'Fiyat isteği', '300 kişilik yemekli düğün', 'Büyük salon', 'Tarihi sorun, menü seçenekleriyle yazılı teklif verin', 'Günaydın, 300 kişilik düğününüz için menüleri gönderelim. Düşündüğünüz bir tarih var mı?'),
      K('03.10', 'Wir leben in Köln und heiraten im August. Kann man den Garten mieten?', 'Ja, den Garten kann man für Hochzeiten mieten. Welche Termine im August noch frei sind, prüft unser Team im Kalender, das kann ich hier nicht zusagen. Unter welcher Telefonnummer erreichen wir Sie?',
        'Tarih sorusu', 'Köln’den aile, ağustosta düğün', 'Bahçe', 'Ağustos takvimine bakın, Almanca dönüş yapın', 'Guten Morgen, welcher Tag im August passt Ihnen am besten, und wie viele Gäste erwarten Sie?', 'de')],
    yapi: [
      K('00.45', '3+1 köşe dairenin fiyatı nedir, krediye uygun mu?', '3+1 köşe daire şu an satışta. Güncel fiyat ve krediye uygunluk bilgisi bende yok, yanlış yönlendirmek istemem; ikisini de satış ofisi netleştirir. Telefonunuzu bırakırsanız sabah sizi ararlar.',
        'Fiyat isteği', 'Fiyat ve krediye uygunluk', '3+1 köşe', 'Kredi durumunu doğrulayın, fiyatı yazılı iletin', 'Günaydın, 3+1 köşe daire için fiyat ve kredi bilgisini hazırlıyoruz. Daireyi görmek ister misiniz?'),
      K('22.50', 'Hafta sonu örnek daireyi gezebilir miyiz?', 'Örnek daireyi cumartesi randevuyla gezebilirsiniz. Saati satış ofisi sizinle birlikte belirliyor. Telefonunuzu bırakırsanız uygun saatleri söylemek için ararlar.',
        'Randevu', 'Cumartesi örnek daire ziyareti', 'Örnek daire', 'Arayıp cumartesi için saat verin', 'Günaydın, cumartesi örnek daireyi birlikte gezelim. Öğleden önce mi, sonra mı uygun olur?'),
      K('03.25', 'Ich suche eine Wohnung mit fünf Zimmern. Ist noch etwas frei?', 'Ja, unsere Duplexwohnung mit fünf Zimmern steht noch zum Verkauf. Den aktuellen Preis nennt Ihnen das Verkaufsbüro, ich habe ihn hier nicht. Unter welcher Telefonnummer dürfen wir Sie anrufen?',
        'Satış talebi', 'Yurt dışından, beş odalı daire arıyor', '4+1 dubleks', 'Kat planını Almanca gönderin, arama saati isteyin', 'Guten Morgen, gern senden wir Ihnen den Grundriss der Duplexwohnung. Wann passt Ihnen ein Anruf?', 'de')],
    tarim: [
      K('05.05', 'İki palet limonun bugünkü fiyatı ne?', 'Limon şu an stokta ve palet olarak veriyoruz. Fiyat her gün değiştiği için burada rakam yazmıyorum; günün fiyatını satış ekibi söyler. Telefonunuzu bırakırsanız sabah ararlar.',
        'Fiyat isteği', 'İki palet limon', 'Limon', 'Günün fiyatını ve teslim yerini konuşun', 'Günaydın, iki palet limon için bugünkü fiyatı iletelim. Teslimat hangi şehre olacak?'),
      K('23.15', 'Nar hasadı ne zaman başlıyor?', 'Nar hasadı çoğu yıl sonbaharda başlıyor. Bu yılın kesin tarihini bahçe ekibi olgunluğa bakıp veriyor, ben gün söyleyemem. Telefonunuzu bırakırsanız tarih belli olunca haber verirler.',
        'Bilgi sorusu', 'Bu yılın nar hasat tarihi', 'Nar', 'Tarih netleşince arayın, istediği miktarı sorun', 'Günaydın, nar hasat tarihi belli olunca size haber vereceğiz. Ne kadar almayı düşünüyorsunuz?'),
      K('02.50', 'Können Sie Bio-Orangen nach Hamburg liefern?', 'Orangen liefern wir auch nach Hamburg. Ob die aktuelle Ernte ein Bio-Zertifikat hat, kann ich hier nicht bestätigen, das prüft unser Exportteam. Unter welcher Telefonnummer erreichen wir Sie?',
        'İhracat talebi', 'Hamburg’a organik portakal', 'Portakal', 'Sertifika durumunu doğrulayın, Almanca dönüş yapın', 'Guten Morgen, wir prüfen das Bio-Zertifikat der aktuellen Ernte. Welche Menge benötigen Sie?', 'de')],
  };
  const el = (ad, sinif, metin) => { const e = document.createElement(ad); if (sinif) e.className = sinif; if (metin != null) e.textContent = metin; return e; };
  const saatler = $('.saatler'), konusma = $('.konusma'), yanit = $('.yanit'), cevap = $('.cevap'), fis = $('.fis'), dl = $('.fis dl'), dus = $('.dus');
  let sektor = '', no = 0, tel = '';

  function goster(i, oyna) {
    no = i; tel = '';
    const k = ORNEK[sektor][i], de = k.dil === 'de';
    [...saatler.children].forEach((b, j) => b.setAttribute('aria-pressed', j === i));
    yanit.lang = k.dil;
    yanit.replaceChildren(...k.yanit.split(' ').flatMap((s, j) => { const e = el('span', '', s); e.style.setProperty('--i', j); return [e, ' ']; }));
    const b = el('button', 'dugme', 'Örnek bir numara bırakın'); b.type = 'button';
    b.addEventListener('click', () => telefon(k)); cevap.replaceChildren(b);
    dl.replaceChildren(...[['Tür', k.tur], ['Konu', k.konu], ['İlgilendiği', k.urun], ['Dil', de ? 'Almanca, kayıt Türkçe' : 'Türkçe'], ['Telefon', 'Bekleniyor'], ['Sonraki adım', k.adim], [de ? 'Yanıt taslağı, Almanca' : 'Yanıt taslağı', k.taslak]].map(([t, d], j) => {
      const s = el('div', j === 6 ? 'taslak' : ''), dd = el('dd', j === 4 ? 'bekler' : '', d); dd.style.setProperty('--i', j);
      if (j === 6) dd.lang = k.dil;
      s.append(el('dt', '', t), dd); return s;
    }));
    const p = el('button', 'dugme', 'Panele gönderin'); p.type = 'button';
    p.addEventListener('click', () => {
      document.dispatchEvent(new CustomEvent('elvora:talep', { detail: { ad: k.konu, metin: `${k.tur}. ${tel ? 'Telefon: ' + tel + ' (örnek)' : 'Telefon bırakmadı'}. ${k.dil === 'de' ? 'Almanca yazdı. ' : ''}${k.adim}.`, kaynak: 'Asistan', saat: k.saat } }));
      const m = el('p', '', 'Not panele geldi. '), a = el('a', '', 'Panelde görün'); a.href = '#panel-deneme'; m.append(a); dus.replaceChildren(m); a.focus({ preventScroll: true });
    });
    dus.replaceChildren(p);
    for (const e of [konusma, fis]) { e.classList.remove('oynar'); if (oyna && !E.azHareket.matches) { void e.offsetWidth; e.classList.add('oynar'); } }
  }
  function telefon(k) {
    const de = k.dil === 'de', n = de ? '+49 000 0000000' : '0500 000 00 00', p = el('p', 'yeni');
    const t = el('span', '', de ? 'Danke. Die Nummer ist notiert, Ihre Anfrage ist weitergeleitet.' : 'Teşekkürler, numaranızı not aldım ve talebinizi ilettim.'); t.lang = k.dil;
    p.append(el('strong', '', `${n} (örnek numara)`), t); p.tabIndex = -1; cevap.replaceChildren(p); p.focus({ preventScroll: true });
    fis.classList.remove('oynar'); tel = n;
    const d = dl.children[4].lastChild; d.textContent = n; d.className = 'yeni';
  }
  E.firma.on(f => {
    const s = ORNEK[f.sektor] ? f.sektor : 'uretim';
    if (s === sektor) return;
    sektor = s;
    saatler.replaceChildren(...ORNEK[s].map((k, i) => {
      const b = el('button'), q = el('span', '', k.soru); b.type = 'button'; q.lang = k.dil;
      b.append(el('time', '', k.saat), q); b.addEventListener('click', () => goster(i, true)); return b;
    }));
    goster(0, false);
  });
})();
