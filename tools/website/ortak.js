/* Ziyaretçinin firması: açılışta yazılan ad ve sektör sayfa boyunca buradan okunur. */
window.Elvora = (() => {
  const D = new Set(), A = 'elvora-firma';
  let v = { ad: '', sektor: 'uretim' };
  try { v = { ...v, ...JSON.parse(sessionStorage.getItem(A) || '{}') }; } catch {}
  const boya = () => document.querySelectorAll('[data-firma]').forEach(e => { e.textContent = v.ad || e.dataset.firma || 'Firmanız'; });
  const adresYaz = () => document.querySelectorAll('[data-adres]').forEach(e => { e.textContent = adres(v.ad); });
  const adres = a => (a.toLocaleLowerCase('tr').replace(/ı/g, 'i').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ß/g, 'ss').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'firmaniz') + '.com.tr';
  const firma = {
    get: () => ({ ...v }),
    set(y) {
      v = { ...v, ...y }; v.ad = String(v.ad).slice(0, 40);
      try { sessionStorage.setItem(A, JSON.stringify(v)); } catch {}
      boya(); adresYaz(); D.forEach(f => f({ ...v }));
    },
    on(f) { D.add(f); f({ ...v }); return () => D.delete(f); }
  };
  boya(); adresYaz();
  const menu = document.querySelector('.menu');
  menu.addEventListener('click', e => { if (e.target.closest('a')) menu.open = false; });
  document.addEventListener('click', e => { if (!menu.contains(e.target)) menu.open = false; });
  menu.addEventListener('keydown', e => { if (e.key === 'Escape') { menu.open = false; menu.firstElementChild.focus(); } });
  const ust = document.querySelector('.ust');
  addEventListener('scroll', () => ust.classList.toggle('kaydi', scrollY > 8), { passive: true });
  return { firma, adres, azHareket: matchMedia('(prefers-reduced-motion: reduce)') };
})();
