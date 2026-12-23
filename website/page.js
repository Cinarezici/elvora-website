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
/* Açılış: ziyaretçinin firması için canlı çizilen dört ayrı mini site. */
(() => {
  const kok = document.getElementById('atolye');
  if (!kok) return;
  const $ = (s, k = kok) => k.querySelector(s), $$ = (s, k = kok) => [...k.querySelectorAll(s)];
  const n = (v) => +v.toFixed(1), { PI, sin, cos, max, min } = Math;
  const yol = (p, kapa = 1) => 'M' + p.map(a => n(a[0]) + ' ' + n(a[1])).join('L') + (kapa ? 'Z' : '');
  const AD = '<span data-ad></span>';
  /* Sabit tohumlu rastgele: çizim her seferinde aynı çıksın. */
  const zar = (t) => () => ((t = (t * 16807) % 2147483647) - 1) / 2147483646;

  /* ---------- Üretim: solu teknik resim, sağı işlenmiş çelik olan flanşlı dişli ---------- */
  function uretim(id) {
    const X = 372, Y = 384, R = 300, DIS = 44, K = 226, YUZ = 158, D = 92;
    const kutup = (r, a) => [X + r * cos(a), Y + r * sin(a)];
    const dis = [];
    for (let i = 0; i < DIS; i++) {
      const a = (i / DIS) * 2 * PI - PI / 2, s = 2 * PI / DIS;
      [[R - 25, -.36], [R - 9, -.23], [R, -.13], [R, .13], [R - 9, .23], [R - 25, .36]].forEach(([r, k]) => dis.push(kutup(r, a + k * s)));
    }
    const yarim = dis.filter(p => p[0] >= X - .5).sort((p, q) => Math.atan2(p[1] - Y, p[0] - X) - Math.atan2(q[1] - Y, q[0] - X));
    const kirp = 'polygon(' + [[X, Y - R], ...yarim, [X, Y + R]].map(p => n((p[0] - X + R) / R / 2 * 100) + '% ' + n((p[1] - Y + R) / R / 2 * 100) + '%').join(',') + ')';
    let delik = '';
    for (let i = 0; i < 8; i++) {
      const [x, y] = kutup(K, i * PI / 4 + PI / 8), sag = x > X;
      delik += sag ? `<circle class="oyuk" cx="${n(x)}" cy="${n(y)}" r="27" fill="url(#${id}h)"/><circle class="oyuk" cx="${n(x)}" cy="${n(y)}" r="19" fill="#0c1829"/>`
        : `<circle class="ciz" pathLength="1" cx="${n(x)}" cy="${n(y)}" r="27"/><circle class="ciz" pathLength="1" cx="${n(x)}" cy="${n(y)}" r="19"/><path class="eksen" d="M${n(x - 38)} ${n(y)}h76M${n(x)} ${n(y - 38)}v76"/>`;
    }
    const d1 = `M${X} ${Y - D}A${D} ${D} 0 1 0 ${X} ${Y + D}`;
    /* Kesit: önden görünüşle aynı yükseklikte, izdüşüm çizgileriyle bağlı */
    const sx = 776, kes = (s) => yol([[sx, Y + s * D], [sx + 128, Y + s * D], [sx + 128, Y + s * 146], [sx + 116, Y + s * YUZ], [sx + 84, Y + s * YUZ], [sx + 84, Y + s * (K - 19)], [sx, Y + s * (K - 19)]]) +
      yol([[sx, Y + s * (K + 19)], [sx + 84, Y + s * (K + 19)], [sx + 84, Y + s * (R - 8)], [sx + 76, Y + s * R], [sx + 8, Y + s * R], [sx, Y + s * (R - 8)]]);
    const ok = (x, y, a) => `<path class="ok" transform="translate(${x} ${y}) rotate(${a})" d="M0 0L16-4.5V4.5Z"/>`;
    return `<header class="u-ust"><span class="logo"><b data-ilk></b><span class="sig" data-ad></span></span><nav><i>Parçalar</i><i>Makine parkuru</i><i>Kalite</i><i>İletişim</i></nav><s class="burger"></s></header>
    <div class="u-yazi"><p class="buyuk sig">${AD}, çizimden parçaya.</p><p class="ara">Teknik resminizi gönderin. Malzemeyi, işlemeyi ve teslimi birlikte konuşalım.</p><b class="tus">Teknik resim gönderin</b></div>
    <div class="u-sahne"><div class="metal"><div style="clip-path:${kirp}"><i></i><i></i><i></i></div></div>
      <svg viewBox="0 0 1000 768"><defs>
        <pattern id="${id}t" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V9" stroke="#8fb0d0" stroke-width="1.6"/></pattern>
        <linearGradient id="${id}h" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#33475f"/><stop offset="1" stop-color="#f4f8fb"/></linearGradient>
        <radialGradient id="${id}g"><stop offset=".72" stop-color="#0b1626"/><stop offset="1" stop-color="#1d3350"/></radialGradient></defs>
      <path d="M${X} ${Y - D}A${D} ${D} 0 0 1 ${X} ${Y + D}Z" fill="url(#${id}g)" class="oyuk"/>
      <path class="ciz kalin" pathLength="1" d="${yol(dis)}"/>
      <circle class="ince" cx="${X}" cy="${Y}" r="${R - 12}" stroke-dasharray="16 5 3 5"/>
      <path class="ince" d="M${X} ${Y - K}A${K} ${K} 0 0 0 ${X} ${Y + K}" stroke-dasharray="16 5 3 5"/>
      <path class="ciz" pathLength="1" d="M${X} ${Y - YUZ}A${YUZ} ${YUZ} 0 0 0 ${X} ${Y + YUZ}"/><path class="ciz" pathLength="1" d="M${X} ${Y - YUZ + 11}A${YUZ - 11} ${YUZ - 11} 0 0 0 ${X} ${Y + YUZ - 11}"/>
      <path class="ciz kalin" pathLength="1" d="${d1}"/>${delik}
      <path class="eksen" d="M${X - R - 46} ${Y}H${sx + 172}M${X} ${Y - R - 40}V${Y + R + 40}"/>
      <g class="olcu"><path d="M${X} ${Y - R}H${sx - 12}M${X} ${Y + R}H${sx - 12}M${X + YUZ} ${Y - YUZ}" stroke-dasharray="3 7"/></g>
      <path class="tarama" d="${kes(-1)}${kes(1)}" fill="url(#${id}t)"/><path class="ciz kalin" pathLength="1" d="${kes(-1)}${kes(1)}"/>
      <path class="ciz" pathLength="1" d="M${sx} ${Y - D}V${Y + D}M${sx + 128} ${Y - D}V${Y + D}"/>
      <g class="olcu"><path d="M${sx + 84} ${Y - R}H${sx + 196}M${sx + 84} ${Y + R}H${sx + 196}M${sx + 182} ${Y - R}V${Y - 26}M${sx + 182} ${Y + 26}V${Y + R}"/>${ok(sx + 182, Y - R, 90)}${ok(sx + 182, Y + R, -90)}<text x="${sx + 182}" y="${Y + 11}">D</text>
        <path d="M${sx} ${Y - R - 8}V${Y - R - 56}M${sx + 84} ${Y - R - 8}V${Y - R - 56}M${sx - 40} ${Y - R - 44}H${sx + 124}"/>${ok(sx, Y - R - 44, 180)}${ok(sx + 84, Y - R - 44, 0)}<text x="${sx + 146}" y="${Y - R - 33}">b</text>
        <path d="M${n(X - D * .77)} ${n(Y - D * .64)}L${n(X + D * .77)} ${n(Y + D * .64)}"/>${ok(n(X - D * .77), n(Y - D * .64), 39.7)}${ok(n(X + D * .77), n(Y + D * .64), 219.7)}<text class="kutu" x="${X - 20}" y="${Y - 20}">d</text></g>
    </svg></div>
    <div class="u-alt"><p><span>Teknik resim</span>PDF, STEP veya DWG</p><p><span>Malzeme</span>Çelik</p><p><span>İşlem</span>Tornalama, frezeleme</p><p class="antet"><span>Hazırlayan</span><em class="sig" data-ad></em></p></div>`;
  }

  /* ---------- Davet: avizesi yanan bir salon, simetrik ---------- */
  function davet(id) {
    const X = 500, r = zar(41);
    const halka = (y, a, b, t) => [X + a * cos(t), y + b * sin(t)];
    let arka = '', on = '', mum = '', isik = '';
    const N = 44;
    for (let i = 0; i < N; i++) {
      const t = (i / N) * 2 * PI, one = sin(t) > 0;
      const p0 = halka(34, 26, 5, t), p1 = halka(142, 158, 25, t), p2 = halka(212, 8, 2, t);
      const c1 = [X + 46 * cos(t), 116 + 12 * sin(t)], c2 = [X + 128 * cos(t), 196 + 14 * sin(t)];
      const s = `<path d="M${n(p0[0])} ${n(p0[1])}Q${n(c1[0])} ${n(c1[1])} ${n(p1[0])} ${n(p1[1])}Q${n(c2[0])} ${n(c2[1])} ${n(p2[0])} ${n(p2[1])}"/>`;
      if (one) on += s; else arka += s;
    }
    for (let i = 0; i < 20; i++) {
      const t = (i / 20) * 2 * PI + .16, [x, y] = halka(136, 186, 31, t), one = sin(t) > 0, k = one ? 1 : .72;
      mum += `<g class="mum" style="--i:${i < 10 ? i : 20 - i}"><path d="M${n(x)} ${n(y)}v${n(-11 * k)}" stroke="#f3dcc4" stroke-width="${2.2 * k}"/><circle cx="${n(x)}" cy="${n(y - 15 * k)}" r="${n(15 * k)}" fill="url(#${id}m)"/><ellipse cx="${n(x)}" cy="${n(y - 15.5 * k)}" rx="${1.7 * k}" ry="${3.6 * k}" fill="#fffaf0"/></g>`;
    }
    /* Kemerli duvar */
    let kemer = '';
    [-3, -2, -1, 0, 1, 2, 3].forEach(i => { const x = X + i * 138, w = 46; kemer += `<path d="M${x - w} 372V${236}A${w} ${w} 0 0 1 ${x + w} 236V372Z" fill="url(#${id}k)"/><path d="M${x} ${236 - w}V372M${x - w} 236H${x + w}M${x - w} 282H${x + w}M${x - w} 328H${x + w}M${x - w} 236A${w} ${w} 0 0 1 ${x + w} 236" stroke="#8b4a5e" stroke-opacity=".5" stroke-width="1.6" fill="none"/>`; });
    /* Masalar: ortada yürüyüş yolu, iki yanda uzaklaşan sıralar */
    let masa = `<path d="M0 372H1000V582H0Z" fill="url(#${id}z)"/>`;
    [[5.2, 3], [3.7, 3], [2.55, 2], [1.75, 2]].forEach(([z, say], s) => {
      for (const yan of [-1, 1]) for (let k = say - 1; k >= 0; k--) {
        const o = 1 / z, x = X + yan * (430 + k * 350) * o * 1.28, y = 322 + 330 * o, a = 118 * o * 1.28, b = a * .27, h = a * .62;
        if (x < -90 || x > 1090) continue;
        let sandalye = '', ustu = '';
        for (let c = 0; c < 7; c++) {
          const t = PI + (c + .5) / 7 * PI, cx = x + a * 1.2 * cos(t), cy = y + b * 1.25 * sin(t), w = a * .15, u = cy - h * .62;
          sandalye += `<path d="M${n(cx - w)} ${n(cy + h * .5)}V${n(u)}Q${n(cx)} ${n(u - w * .7)} ${n(cx + w)} ${n(u)}V${n(cy + h * .5)}M${n(cx - w * .35)} ${n(u - w * .2)}V${n(cy)}M${n(cx + w * .35)} ${n(u - w * .2)}V${n(cy)}" stroke-width="${n(a * .028)}"/>`;
        }
        for (let c = 0; c < 5; c++) { const t = c / 5 * 2 * PI + r(); ustu += `<ellipse cx="${n(x + a * .62 * cos(t))}" cy="${n(y + b * .62 * sin(t))}" rx="${n(a * .13)}" ry="${n(b * .15)}" fill="#fff4e4" opacity=".75"/>`; }
        masa += `<g class="masa" style="--i:${3 - s}"><g fill="none" stroke="#c98f7a" stroke-opacity=".8">${sandalye}</g><path d="M${n(x - a)} ${n(y)}C${n(x - a * 1.02)} ${n(y + h * .5)} ${n(x - a * 1.08)} ${n(y + h * .8)} ${n(x - a * 1.1)} ${n(y + h)}Q${n(x)} ${n(y + h + b * 1.5)} ${n(x + a * 1.1)} ${n(y + h)}C${n(x + a * 1.08)} ${n(y + h * .8)} ${n(x + a * 1.02)} ${n(y + h * .5)} ${n(x + a)} ${n(y)}Z" fill="url(#${id}o)"/><ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(a)}" ry="${n(b)}" fill="url(#${id}u)"/>${ustu}<circle cx="${n(x)}" cy="${n(y - b * .8)}" r="${n(a * .62)}" fill="url(#${id}m)"/><path d="M${n(x)} ${n(y)}v${n(-a * .34)}" stroke="#e9c9a2" stroke-width="${n(a * .05)}"/><ellipse cx="${n(x)}" cy="${n(y - a * .42)}" rx="${n(a * .035)}" ry="${n(a * .08)}" fill="#fffaf0"/></g>`;
      }
    });
    return `<svg class="d-sahne" viewBox="0 0 1000 582"><defs>
        <radialGradient id="${id}m"><stop stop-color="#ffd694" stop-opacity=".95"/><stop offset=".25" stop-color="#ffb765" stop-opacity=".42"/><stop offset="1" stop-color="#ff9a4d" stop-opacity="0"/></radialGradient>
        <radialGradient id="${id}b"><stop stop-color="#ffb46b" stop-opacity=".5"/><stop offset=".45" stop-color="#d1695a" stop-opacity=".2"/><stop offset="1" stop-color="#8c3350" stop-opacity="0"/></radialGradient>
        <linearGradient id="${id}k" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#1d2350"/><stop offset="1" stop-color="#4b2a58"/></linearGradient>
        <linearGradient id="${id}o" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#c99a90"/><stop offset="1" stop-color="#4b2338"/></linearGradient>
        <linearGradient id="${id}z" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#6b3040"/><stop offset=".35" stop-color="#45202f"/><stop offset="1" stop-color="#3c1a30"/></linearGradient><radialGradient id="${id}u"><stop stop-color="#fff0dc"/><stop offset="1" stop-color="#e2b7a2"/></radialGradient></defs>
      ${kemer}<ellipse class="hale" cx="500" cy="150" rx="430" ry="300" fill="url(#${id}b)"/>
      ${masa}
      <path d="M500 0V30" stroke="#e8c79c" stroke-width="2"/><g class="boncuk"><g opacity=".45">${arka}</g>${on}</g>
      <g fill="none" stroke="#e8c79c"><ellipse cx="500" cy="34" rx="26" ry="5" stroke-width="2.4"/><ellipse cx="500" cy="142" rx="158" ry="25" stroke-width="2.6"/><ellipse cx="500" cy="138" rx="186" ry="31" stroke-width="1.2" opacity=".7"/></g>
      ${mum}<circle cx="500" cy="217" r="4.5" fill="#ffe9c8"/></svg>
    <header class="d-ust"><nav><i>Salonlar</i><i>Davetler</i></nav><nav><i>Galeri</i><i>İletişim</i></nav><s class="burger"></s></header>
    <div class="d-yazi"><p class="isim sig" data-ad></p><p class="ara">Davetinizi anlatın, salonu ona göre hazırlayalım.</p></div>
    <div class="d-alt"><p><span>Davetiniz</span>Düğün</p><p><span>Ay</span>Eylül</p><p><span>Gün</span>Cumartesi akşamı</p><b class="tus">Bu tarihi sorun</b></div>`;
  }

  /* ---------- Yapı: kesiti alınmış aksonometrik bina ---------- */
  function yapi(id) {
    const U = 45, A = 28 * PI / 180, F = 15.5 * PI / 180, ca = cos(A), sa = sin(A), cf = cos(F), sf = sin(F);
    const p = (x, y, z) => [184 + (x * ca - y * sa) * U, 652 + ((x * sa + y * ca) * sf - z * cf) * U];
    const s = (q, f, ek = '') => `<path d="${yol(q)}" fill="${f}"${ek}/>`;
    const qx = (x, y0, y1, z0, z1, f, e) => s([p(x, y0, z0), p(x, y1, z0), p(x, y1, z1), p(x, y0, z1)], f, e);
    const qy = (y, x0, x1, z0, z1, f, e) => s([p(x0, y, z0), p(x1, y, z0), p(x1, y, z1), p(x0, y, z1)], f, e);
    const qz = (z, x0, x1, y0, y1, f, e) => s([p(x0, y0, z), p(x1, y0, z), p(x1, y1, z), p(x0, y1, z)], f, e);
    const kutu = (x0, y0, z0, x1, y1, z1, u, o, g) => qz(z1, x0, x1, y0, y1, u) + qy(y1, x0, x1, z0, z1, o) + qx(x1, y0, y1, z0, z1, g);
    const B = '#6f1d2c', B2 = '#4f121e', W = 11, D = 5.2, H = 2.85, S = .26;
    const agac = (x, y, z, k) => { const [a, b] = p(x, y, z), u = U * k; return `<ellipse cx="${n(a + u * .25)}" cy="${n(b)}" rx="${n(u * .7)}" ry="${n(u * .22)}" fill="#8d7a63" opacity=".4"/><path d="M${n(a)} ${n(b)}V${n(b - u * 1.2)}" stroke="#5c4636" stroke-width="${n(u * .09)}"/><circle cx="${n(a)}" cy="${n(b - u * 1.75)}" r="${n(u * .74)}" fill="#6f7a4d"/><circle cx="${n(a + u * .2)}" cy="${n(b - u * 1.95)}" r="${n(u * .5)}" fill="#8c9660"/>`; };
    const saksi = (x, y, z) => { const [a, b] = p(x, y, z); return `<path d="M${n(a - 5)} ${n(b - 11)}h10l-2 11h-6z" fill="#a9603f"/><path d="M${n(a)} ${n(b - 11)}q-14-8-10-22q8 6 10 20q0-20 6-28q6 14-4 29q8-12 14-12q0 9-13 14" fill="#66714a"/>`; };
    const lamba = (x, y, z) => { const [a, b] = p(x, y, z), [, c] = p(x, y, z - .85); return `<path d="M${n(a)} ${n(b)}V${n(c)}" stroke="${B2}" stroke-width="1.2"/><path d="M${n(a - 8)} ${n(c + 7)}q8-14 16 0z" fill="${B}"/><ellipse cx="${n(a)}" cy="${n(c + 8)}" rx="26" ry="18" fill="url(#${id}l)"/>`; };
    const koltuk = (x, y, z, f, f2, f3, w = 2.2) => kutu(x, y, z, x + w, y + .28, z + .85, f, f2, f3) + kutu(x, y + .28, z, x + w, y + 1, z + .42, f, f2, f3) + kutu(x + w - .22, y + .1, z, x + w, y + 1, z + .6, f, f2, f3);
    const yatak = (x, y, z) => kutu(x, y, z, x + 1.9, y + .12, z + .95, '#a26a4b', '#8b553a', '#7a4830') + kutu(x, y + .12, z, x + 1.9, y + 2.4, z + .42, '#fbf4ea', '#e6d6c4', '#d3bfaa') + kutu(x, y + 1, z + .42, x + 1.9, y + 2.4, z + .47, '#a94a54', '#93404a', B) + qz(z + .44, x + .2, x + .85, y + .25, y + .7, '#fff') + qz(z + .44, x + 1.05, x + 1.7, y + .25, y + .7, '#fff');
    const masa = (x, y, z) => kutu(x + .05, y + .05, z, x + .13, y + .13, z + .6, B2, B2, B2) + kutu(x + 1.4, y + .9, z, x + 1.48, y + .98, z + .6, B2, B2, B2) + kutu(x + .05, y + .9, z, x + .13, y + .98, z + .6, B2, B2, B2) + kutu(x, y, z + .6, x + 1.55, y + 1.05, z + .68, '#c08a5e', '#a26a43', '#8b5835');
    const mutfak = (x, z) => kutu(x, .02, z, x + 3, .7, z + .8, '#f7eee2', '#9b4a4f', '#7c3640') + kutu(x, .02, z + 1.4, x + 3, .38, z + 2.05, '#e9dccb', '#b4666a', '#7c3640') + qy(.71, x + 1, x + 1.03, z, z + .8, B2) + qy(.71, x + 2, x + 2.03, z, z + .8, B2);
    const merdiven = (x, z) => { let m = ''; for (let i = 0; i < 9; i++) m = kutu(x + i * .27, .15, z, x + (i + 1) * .27, 1.35, z + (9 - i) * .27, '#eaddcb', '#c9b69f', '#b8a38b') + m; return m; };
    const kapi = (x, z) => qy(.02, x, x + .9, z, z + 1.95, '#a26a4b') + qy(.03, x + .7, x + .78, z + .9, z + 1, '#f3e3cf');
    const pencere = (x, w, z) => qy(.02, x - .08, x + w + .08, z + .62, z + 2.08, '#fff8ee') + qy(.03, x, x + w, z + .7, z + 2, `url(#${id}p)`) + qy(.04, x + w / 2 - .03, x + w / 2 + .03, z + .7, z + 2, '#fff8ee');
    const zemin = ['#cdb79c', '#c99b72', '#d9c7b0', '#c08f68'];
    const kat = (f, ic, bolme) => {
      const z = f * H, i = z + S, t = z + H;
      let g = kutu(0, 0, z, W, D, i, zemin[f], B, B2);
      for (let q = 1; q < 9 && f % 2; q++) g += `<path d="M${p(0, q * .58, i).map(n)}L${p(W, q * .58, i).map(n)}" stroke="#7a4a2c" stroke-opacity=".22"/>`;
      g += qy(0, 0, W, i, t, `url(#${id}d)`) + qx(0, 0, D, i, t, '#e2d2bd') + ic(i);
      g += qx(W, 0, D, z, t, '#bda68b');
      for (const y of [.55, 2.95]) g += qx(W + .01, y, y + 1.7, i + .35, i + 2.05, '#8c7560') + qx(W + .02, y + .1, y + 1.6, i + .35, i + 1.95, `url(#${id}c)`) + qx(W + .03, y + .82, y + .88, i + .35, i + 1.95, '#e6d7c3');
      if (f) g += kutu(W, .3, z, W + 1, D - .3, z + .16, '#d8c7b0', B, B2) + qx(W + 1, .3, D - .3, z + .16, z + .95, '#8a2b3b', ' fill-opacity=".28"') + `<path d="M${p(W + 1, .3, z + .95).map(n)}L${p(W + 1, D - .3, z + .95).map(n)}L${p(W, D - .3, z + .95).map(n)}" fill="none" stroke="${B}" stroke-width="2.4"/>`;
      g += qy(D, 0, .24, i, t, B) + qx(.24, D - .01, D, i, t, B2) + qy(D, W - .24, W, z, t, B) + (bolme ? qy(D, bolme, bolme + .16, i, t, B) : '');
      return `<g class="kat" style="--i:${f}">${g}</g>`;
    };
    const bol = (x, i) => qx(x + .16, 0, D, i, i + H - S, '#d9c6ae') + qx(x + .17, 1.9, 2.9, i, i + 1.95, '#efe2d0');
    const katlar = kat(0, i => qy(.02, .5, 5.4, i + .3, i + 2.1, `url(#${id}p)`) + qy(.03, 2.1, 2.18, i + .3, i + 2.1, '#fff8ee') + qy(.03, 3.8, 3.88, i + .3, i + 2.1, '#fff8ee') + kutu(.9, 1.5, i, 3.3, 2.2, i + .85, '#c08a5e', '#a26a43', '#8b5835') + lamba(2, 2, i + 2.4) + saksi(4.9, 1, i) + bol(6, i) + merdiven(7.3, i), 6)
      + kat(1, i => pencere(.7, 1.5, i) + yatak(.7, .2, i) + saksi(3, .8, i) + bol(3.7, i) + pencere(4.6, 2.2, i) + koltuk(4.7, .5, i, '#b85d62', '#9b4a50', '#83404a', 2.5) + masa(5.2, 2.6, i) + lamba(6, 3, i + 2.4) + qy(.02, 8.1, 9.3, i + .9, i + 1.9, B) + qy(.03, 8.2, 9.2, i + 1, i + 1.8, '#e7c9a4') + saksi(9.7, 1, i), 3.7)
      + kat(2, i => mutfak(.5, i) + masa(1.3, 2.4, i) + lamba(2.1, 3, i + 2.4) + kapi(4.4, i) + bol(6.4, i) + pencere(7.4, 1.7, i) + yatak(7.4, .2, i), 6.4)
      + kat(3, i => pencere(.7, 2.4, i) + koltuk(.7, .5, i, '#d8b08a', '#bd9068', '#a67a54', 2.5) + saksi(3.8, .8, i) + masa(1.4, 2.6, i) + bol(4.8, i) + kapi(5.6, i) + mutfak(7.3, i) + lamba(8.6, 2.4, i + 2.4), 4.8);
    const zc = 4 * H, y = p(.35, D, zc + .42);
    let cati = kutu(0, 0, zc, W, D, zc + S, '#e6d8c5', B, B2) + qz(zc + S + .01, .4, W - .4, .4, D - .4, '#d3c1aa');
    for (const a of [6.3, 9.9]) cati += kutu(a, .7, zc + S, a + .14, .84, zc + 2, B, B, B2);
    cati += koltuk(6.9, 1.2, zc + S, '#fbf4ea', '#e0cfba', '#cdb9a1', 2.3) + saksi(5.6, 1.1, zc + S) + saksi(10.4, 2.3, zc + S);
    for (const a of [6.3, 9.9]) cati += kutu(a, 3.1, zc + S, a + .14, 3.24, zc + 2, B, B, B2);
    for (let k = 0; k < 9; k++) cati += kutu(6.2 + k * .46, .5, zc + 2, 6.32 + k * .46, 3.5, zc + 2.14, '#a34450', B, B2);
    cati += kutu(.6, .5, zc + S, 2.6, 2.1, zc + 1.5, '#efe3d2', '#cbb79e', '#b39d84');
    cati += `<g transform="matrix(${n(ca * 100) / 100} ${(sa * sf).toFixed(3)} 0 ${cf.toFixed(3)} ${n(y[0])} ${n(y[1])})"><text class="tabela" data-ad data-en="${n(U * (W - .7))}" y="-4"></text></g>`;
    const yer = kutu(-1.5, -1.2, -.55, W + 2.6, D + 1.9, 0, '#c7b69e', `url(#${id}y)`, B2) + qz(.01, -1.2, W + 2.3, D + .4, D + 1.4, '#e4d8c6') + agac(-.8, 1, 0, 1.15);
    return `<header class="y-ust"><span class="logo sig" data-ad></span><nav><i>Projeler</i><i>Daireler</i><i>Şantiye</i><i>İletişim</i></nav><b class="tus">Randevu alın</b><s class="burger"></s></header>
    <div class="y-yazi"><p class="buyuk sig">${AD} ile dairenizi kat\u00a0kat\u00a0gezin.</p></div>
    <ol class="y-kat"><li><b>Teras</b>Ortak bahçe</li><li><b>Üst kat</b>Salon ve mutfak</li><li class="sec"><b>Orta katlar</b>Aile daireleri</li><li><b>Zemin</b>Dükkân ve giriş</li></ol>
    <svg class="y-sahne" viewBox="0 0 720 800"><defs>
      <linearGradient id="${id}d" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#fbf3e7"/><stop offset="1" stop-color="#eaddca"/></linearGradient>
      <linearGradient id="${id}p" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#a9c0c4"/><stop offset="1" stop-color="#e8e6d6"/></linearGradient>
      <linearGradient id="${id}c" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#ffe2b0"/><stop offset="1" stop-color="#d79a63"/></linearGradient>
      <radialGradient id="${id}l"><stop stop-color="#ffd58c" stop-opacity=".9"/><stop offset="1" stop-color="#ffd58c" stop-opacity="0"/></radialGradient>
      <pattern id="${id}y" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="8" height="8" fill="#8f3a45"/><path d="M0 0V8" stroke="${B2}" stroke-width="3"/></pattern></defs>
      ${yer}${katlar}<g class="kat" style="--i:4">${cati}</g>${agac(2.6, D + 1.6, 0, .72)}${agac(8.9, D + 1.6, 0, .85)}</svg>`;
  }

  /* ---------- Tarım: ufka giden sıralar, alçak güneş ---------- */
  function tarim(id) {
    const VX = 610, UF = 238, r = zar(97);
    const g = (x, z) => [VX + x * 128 / z, UF + 222 / z];
    let bant = '', cali = '';
    for (let i = -46; i <= 46; i++) { const a = g(i - .3, .8), b = g(i + .3, .8); bant += `M${VX + i * .5} ${UF}L${n(a[0])} ${n(a[1])}L${n(b[0])} ${n(b[1])}Z`; }
    const zs = []; for (let z = 7.6; z > .9; z /= 1.105) zs.push(z);
    zs.forEach((z, k) => {
      let satir = '';
      for (let i = -44; i <= 44; i++) {
        const [x, y] = g(i, z); if (x < -70 || x > 1070) continue;
        const b = 72 / z * (.9 + r() * .22);
        satir += `<use href="#${id}s${(r() * 3) | 0}" x="-50" y="-60" width="100" height="70" transform="translate(${n(x + (r() - .5) * 6 / z)} ${n(y)}) scale(${(b / 100).toFixed(3)})"/>`;
      }
      cali += `<g class="sira" style="--i:${zs.length - k};--u:${n(100 * k / zs.length)}%">${satir}</g>`;
    });
    const sema = (t) => { const q = zar(t); let a = '', b = '', c = ''; for (let i = 0; i < 9; i++) { const x = 12 + i * 9.5, h = 26 + 22 * sin(i / 8 * PI) + q() * 7, w = 12 + q() * 5; a += `<circle cx="${n(x)}" cy="${n(66 - h * .62)}" r="${n(w)}"/>`; b += `<circle cx="${n(x + 1)}" cy="${n(62 - h * .82)}" r="${n(w * .66)}"/>`; c += `<circle cx="${n(x + 2)}" cy="${n(59 - h)}" r="${n(w * .24)}"/>`; } return `<ellipse cx="50" cy="63" rx="56" ry="9" fill="#0e3420" opacity=".55"/><g fill="#17512f">${a}</g><g fill="#2f7a3b">${b}</g><g fill="#a5bd4b" opacity=".85">${c}</g>`; };
    let servi = ''; for (let i = 0; i < 26; i++) { const x = 20 + i * 39 + r() * 22, h = 10 + r() * 20; if (Math.abs(x - VX) < 70) continue; servi += `M${n(x - 3.4)} ${UF + 1}Q${n(x - 4)} ${n(UF - h * .7)} ${n(x)} ${n(UF - h)}Q${n(x + 4)} ${n(UF - h * .7)} ${n(x + 3.4)} ${UF + 1}Z`; }
    /* Kasa ve portakallar */
    let por = ''; [[14, 15], [42, 9], [72, 7], [103, 8], [133, 12], [160, 17], [28, 27], [58, 22], [89, 20], [119, 23], [147, 29]].forEach(([x, y]) => { por += `<g transform="translate(${x + 4} ${y - 8})"><circle r="17" fill="url(#${id}n)"/><path d="M-2-13q6-9 13-6q-4 8-13 6" fill="#3d7f35"/></g>`; });
    const tahta = (y) => `<rect y="${y}" width="184" height="26" fill="#d9a563"/><path d="M0 ${y + 24.5}H184" stroke="#8f5f2c" stroke-width="3"/><path d="M8 ${y + 9}q60-5 100 0t70-1M20 ${y + 17}q50 4 150 0" stroke="#b98343" fill="none"/>`;
    const Y = ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara'];
    const urun = [['Portakal', '#ff8a1f', [[1, 4], [11, 12]]], ['Nar', '#c22e4a', [[9, 11]]], ['Kiraz', '#8e1735', [[5, 7]]], ['Üzüm', '#7a9a2f', [[7, 10]]]];
    return `<svg class="t-sahne" viewBox="0 0 1000 450"><defs>
        <symbol id="${id}s0" viewBox="0 0 100 70" overflow="visible">${sema(5)}</symbol><symbol id="${id}s1" viewBox="0 0 100 70" overflow="visible">${sema(61)}</symbol><symbol id="${id}s2" viewBox="0 0 100 70" overflow="visible">${sema(233)}</symbol>
        <radialGradient id="${id}g" cx=".5" cy=".42"><stop stop-color="#fff3b8"/><stop offset=".55" stop-color="#ffc940"/><stop offset="1" stop-color="#ff9d26"/></radialGradient>
        <radialGradient id="${id}h"><stop offset=".3" stop-color="#ffdf7a"/><stop offset="1" stop-color="#ffdf7a" stop-opacity="0"/></radialGradient>
        <linearGradient id="${id}f" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#d9b548"/><stop offset=".25" stop-color="#8a8f3a"/><stop offset="1" stop-color="#3f4a24"/></linearGradient>
        <radialGradient id="${id}n" cx=".36" cy=".3"><stop stop-color="#ffc766"/><stop offset=".5" stop-color="#ff8f1f"/><stop offset="1" stop-color="#d9610b"/></radialGradient></defs>
      <circle cx="${VX}" cy="${UF - 34}" r="330" fill="url(#${id}h)"/><circle class="gunes" cx="${VX}" cy="${UF - 36}" r="142" fill="url(#${id}g)"/>
      <path d="M0 ${UF - 14}C120 ${UF - 30} 230 ${UF - 24} 340 ${UF - 16}S520 ${UF - 8} 610 ${UF - 8}S800 ${UF - 58} 1000 ${UF - 34}V${UF + 4}H0Z" fill="#8fae52"/><path d="M0 ${UF - 8}C160 ${UF - 26} 280 ${UF - 6} 460 ${UF - 3}S860 ${UF - 26} 1000 ${UF - 12}V${UF + 4}H0Z" fill="#5d8a3f"/><path d="${servi}" fill="#234f2c"/>
      <rect y="${UF}" width="1000" height="240" fill="url(#${id}f)"/><path class="bant" d="${bant}" fill="#245c31" opacity=".8"/>${cali}
      <g class="kasa" transform="translate(770 322)"><ellipse cx="96" cy="106" rx="116" ry="13" fill="#0c2a18" opacity=".55"/>${por}${tahta(20)}${tahta(50)}${tahta(80)}<path d="M0 18h13v90H0zM171 18h13v90h-13z" fill="#bd8442"/><rect x="15" y="43" width="154" height="40" fill="#fbf3cf"/><text class="kasa-ad" data-ad data-en="138" x="92" y="70" text-anchor="middle"></text></g></svg>
    <header class="t-ust"><span class="logo sig" data-ad></span><nav><i>Ürünler</i><i>Hasat takvimi</i><i>İhracat</i><i>İletişim</i></nav><s class="burger"></s></header>
    <p class="buyuk sig">${AD}, bahçeden limana.</p><b class="tus">Ürün listesini isteyin</b>
    <div class="t-alt"><p class="t-ay"><i></i>${Y.map(a => `<i>${a}</i>`).join('')}</p>${urun.map(([a, c, d]) => `<p><b>${a}</b>${d.map(([x, y]) => `<u style="grid-column:${x + 1}/${y + 2};background:${c}"></u>`).join('')}</p>`).join('')}</div>`;
  }

  const SITE = {
    uretim: { ciz: uretim, ad: 'Üretim', ozet: 'üretim sitesi. Lacivert zeminde teknik resmi çizilen çelik bir dişli, menüde parçalar, makine parkuru ve kalite, altta teklif için teknik resim gönderme alanı var' },
    davet: { ciz: davet, ad: 'Düğün ve davet', ozet: 'düğün ve davet sitesi. Avizesi yanan bir gece salonu, ortada firmanın adı, altta müsait tarih sorma alanı var' },
    yapi: { ciz: yapi, ad: 'Yapı', ozet: 'yapı sitesi. Taş rengi zeminde kesiti alınmış dört katlı bir bina ve yanında kat listesi var' },
    tarim: { ciz: tarim, ad: 'Tarım ve ihracat', ozet: 'tarım ve ihracat sitesi. Alçak güneşe uzanan bahçe sıraları, üzerinde firmanın adı olan bir portakal kasası ve altta hasat takvimi var' }
  };

  const girdi = $('#atolye-ad'), ayna = $('.ayna'), imlec = $('.imlec'), ozet = $('.ozet'), gor = $$('.gorunum');
  let sektor = '', ad = null, sayac = 0, ozetZ, ilk = true;

  const alan = Elvora.adres;

  /* Yazıyı kendi kutusuna sığana kadar küçültür; oranlar cqw olduğu için boyut değişince de geçerli kalır. */
  function sigdir(e) {
    let k = 1; e.style.setProperty('--k', 1);
    const f = parseFloat(getComputedStyle(e).fontSize) * .17; /* harf kuyruklarının satır dışına taşma payı */
    while (k > .2 && (e.scrollWidth > e.clientWidth + 1 || e.scrollHeight > e.clientHeight + f * k)) { k -= .05; e.style.setProperty('--k', k.toFixed(2)); }
  }
  function yazdir() {
    const a = ad || 'Firmanız', site = $$('.site:last-child');
    site.forEach(s => {
      $$('[data-ad]', s).forEach(e => { e.textContent = a; });
      $$('[data-ilk]', s).forEach(e => { e.textContent = [...a][0].toLocaleUpperCase('tr'); });
      $$('.sig', s).forEach(sigdir);
      $$('text[data-en]', s).forEach(e => { e.style.fontSize = ''; const w = e.getComputedTextLength(), en = +e.dataset.en; if (w > en) e.style.fontSize = (parseFloat(getComputedStyle(e).fontSize) * en / w).toFixed(2) + 'px'; });
    });
    $('.sekme-ad').textContent = a + ' | ' + SITE[sektor].ad;
    $('.im').textContent = [...a][0].toLocaleUpperCase('tr');
    $$('.alan').forEach(e => { e.textContent = alan(a); });
  }
  function kur(yeni) {
    sektor = yeni; kok.dataset.sektor = yeni;
    gor.forEach((g, i) => {
      const s = document.createElement('div');
      s.className = 'site s-' + yeni + (ilk ? '' : ' gelen');
      s.innerHTML = SITE[yeni].ciz('at' + (++sayac) + (i ? 'b' : 'a'));
      const eski = [...g.children]; g.append(s);
      if (ilk || Elvora.azHareket.matches) eski.forEach(e => e.remove());
      else { while (eski.length > 1) eski.shift().remove(); setTimeout(() => eski.forEach(e => e.remove()), 620); }
    });
  }
  function anlat() {
    clearTimeout(ozetZ);
    ozetZ = setTimeout(() => { const a = ad || 'Firmanız'; ozet.textContent = `Taslak: ${a} için ${SITE[sektor].ozet}. Örnek adres: ${alan(a)}.`; }, 1100);
  }
  /* Girdi: uzun ad küçülür; imleç yazının sonundaysa kalın kırmızı imleç gösterilir. */
  function boyGirdi() {
    ayna.textContent = girdi.value; girdi.parentNode.style.setProperty('--k', 1);
    const en = girdi.clientWidth - 14, w = ayna.offsetWidth;
    if (w > en) girdi.parentNode.style.setProperty('--k', max(.3, en / w * .985).toFixed(3));
    imlecKoy();
  }
  function imlecKoy() {
    const odak = document.activeElement === girdi, son = girdi.selectionStart === girdi.value.length && girdi.selectionEnd === girdi.value.length;
    const goster = odak ? son : !girdi.value;
    imlec.hidden = !goster; girdi.classList.toggle('kendi', odak && goster);
    imlec.style.transform = `translateX(${ayna.offsetWidth}px)`;
    imlec.style.animation = 'none'; void imlec.offsetWidth; imlec.style.animation = '';
  }

  Elvora.firma.on((v) => {
    const y = SITE[v.sektor] ? v.sektor : 'uretim', a = v.ad.trim().replace(/\s+/g, ' '), degisti = y !== sektor || a !== ad;
    if (girdi.value !== v.ad && girdi.value.trim() !== a) girdi.value = v.ad;
    boyGirdi();
    if (!degisti) return;
    ad = a;
    if (y !== sektor) { $(`input[value="${y}"]`).checked = true; kur(y); }
    yazdir(); if (!ilk || ad) anlat();
    ilk = false;
  });
  girdi.addEventListener('input', () => Elvora.firma.set({ ad: girdi.value }));
  ['focus', 'blur', 'keyup', 'pointerup', 'select'].forEach(o => girdi.addEventListener(o, imlecKoy));
  $('.sektor').addEventListener('change', (e) => Elvora.firma.set({ sektor: e.target.value }));
  $('.girdi').addEventListener('submit', (e) => { e.preventDefault(); girdi.blur(); });
  document.fonts?.ready.then(() => { boyGirdi(); yazdir(); });
  let en = innerWidth; addEventListener('resize', () => { if (en !== innerWidth) { en = innerWidth; boyGirdi(); yazdir(); } });
})();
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
