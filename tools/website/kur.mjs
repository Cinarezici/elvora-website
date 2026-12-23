// website/ sayfasını tools/website parçalarından kurar: node tools/website/kur.mjs
import { readFileSync as oku, writeFileSync as yaz, existsSync as var_ } from 'node:fs';
import { createHash } from 'node:crypto';
const K = new URL('./', import.meta.url), H = new URL('../../website/', import.meta.url);
const SIRA = ['atolye', 'isler', 'panel', 'asistan', 'bulunma', 'surec', 'sorular', 'yaz'];
const al = (u) => { const y = new URL(u, K); return var_(y) ? oku(y, 'utf8').trim() + '\n' : ''; };
const css = al('temel.css') + SIRA.map(b => al(`bolum/${b}.css`)).join('');
const js = al('ortak.js') + SIRA.map(b => al(`bolum/${b}.js`)).join('');
const v = createHash('sha1').update(css + js).digest('hex').slice(0, 8);
// SSS yapılandırılmış verisi sayfadaki sorulardan üretilir, ikisi hiç ayrışmaz.
const duz = s => s.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').trim();
const ldo = JSON.parse(al('jsonld.json'));
ldo['@graph'].find(x => x['@type'] === 'FAQPage').mainEntity = [...al('bolum/sorular.html').matchAll(/<summary>(.*?)<\/summary><p>(.*?)<\/p>/g)]
  .map(([, q, a]) => ({ '@type': 'Question', name: duz(q), acceptedAnswer: { '@type': 'Answer', text: duz(a) } }));
const ld = JSON.stringify(ldo);
if (!var_(new URL('img/og.jpg', H))) throw new Error('website/img/og.jpg yok');
const html = al('kabuk.html')
  .replace('<!--JSONLD-->\n', () => ld ? `<script type="application/ld+json">${ld}</script>\n` : '')
  .replace('<!--BOLUMLER-->\n', () => SIRA.map(b => al(`bolum/${b}.html`)).join('\n'))
  .replaceAll('__V__', v);
yaz(new URL('index.html', H), html); yaz(new URL('style.css', H), css); yaz(new URL('page.js', H), js);
console.log('kuruldu', v, SIRA.filter(b => !var_(new URL(`bolum/${b}.html`, K))).map(b => 'eksik:' + b).join(' '));
