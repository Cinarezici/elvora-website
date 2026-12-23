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
