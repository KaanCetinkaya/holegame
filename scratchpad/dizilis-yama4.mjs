// 37-55 arasındaki karışık bölümler: dizilis-yama2/3'ün devamı, aynı
// kurallar (ekrana sığan motif, her parça tek meyve ve tek yükseklik,
// eğik çizgi en az iki hücre, `motif: true`). Kutupsal üçü (Bloom, Cogs,
// Dial) kutupsal kalıyor, yalnızca dolgusu kapanıyor ve kolları tek
// yükseklik oluyor — Whirl'deki gibi.
// Kullanım: node scratchpad/dizilis-yama4.mjs (yama3'ten sonra)
import fs from 'node:fs';
const DOSYA = new URL('../fruithole/index.html', import.meta.url);
let s = fs.readFileSync(DOSYA, 'utf8').replace(/\r\n/g, '\n');

function nesneDegistir(ad, yeni) {
  const i = s.indexOf(`name: '${ad}'`);
  if (i < 0) throw new Error('yok: ' + ad);
  const bas = s.lastIndexOf('\n  {\n', i) + 1;
  const son = s.indexOf('\n  },\n', i) + '\n  },\n'.length;
  s = s.slice(0, bas) + "  " + yeni.trim() + '\n' + s.slice(son);
}
const mod = (a, n) => `(((${a}) % ${n}) + ${n}) % ${n}`;

const YARDIM = `// 9 Aralık, dördüncü tur: 37-55 arasındaki ızgara bölümleri.
//
// Comb: taraklar — iki sıra kalın bir sırt, altında iki hücrede bir diş.
// Sekiz satırda bir tarak. 0 sırt, 1 diş, -1 boş.
function tarak(r, c) {
  const y = ${mod('r', 8)};
  if (c < 1 || c > COLS - 2) return -1;
  if (y < 2) return 0;
  if (y <= 5 && (c - 1) % 2 === 0) return 1;
  return -1;
}
// Lens: yatay mercekler (iki dairenin kesişimi), on bir hücre geniş, beş
// hücre yüksek; yedi satırda bir. Ortadaki sıra ayrı meyve. 0 orta sıra,
// 1 gövde, -1 boş.
function mercek(r, c) {
  const k = Math.round((r - midRow()) / 7);
  const x = c - midCol(), y = r - (midRow() + k * 7);
  const h = 5.775, R = 7.975;
  if (Math.hypot(x, y - h) > R || Math.hypot(x, y + h) > R) return -1;
  return y === 0 ? 0 : 1;
}
// Onion: soğan kubbeler, iki sütun, yarım adım kaymış; çizgili (iki sırada
// bir meyve değişiyor), tepede sivri bir uç. Değer: -1 boş, yoksa
// { y, sag } — y kubbenin tepesinden satır.
function kubbe(r, c) {
  const sag = c > midCol();
  if (c === midCol()) return null;
  const x = c - (sag ? midCol() + 3 : midCol() - 3);
  const y = ${mod('r - (sag ? 5 : 0)', 11)};
  const ax = Math.abs(x);
  if (y >= 1 && y <= 3 && ax <= (y - 1) * 0.7 + 0.3) return { y, sag };
  if (Math.hypot(x, (y - 6) * 1.05) <= 2.9) return { y, sag };
  return null;
}
// Gate: torii kapıları — üstte iki sıra kiriş, altında ince bir ara
// kiriş, iki kalın dikme. On satırda bir. 0 kiriş, 1 dikme, -1 boş.
function torii(r, c) {
  const y = ${mod('r', 10)}, ax = Math.abs(c - midCol());
  if (y === 0 && ax <= 6) return 0;
  if ((y === 1 || y === 3) && ax <= 5) return 0;
  if (y >= 1 && y <= 8 && ax >= 3 && ax <= 4) return 1;
  return -1;
}
// Bolt: iki yıldırım, her biri altı satırlık eğik parçalardan, parça
// sonunda geri sıçrıyor — testere dişi. Üç hücre kalın.
function yildirim(r, c) {
  const y = ${mod('r', 6)};
  for (const [i, taban, yon] of [[0, 3, 1], [1, 9, -1]]) {
    const cx = taban + yon * (y / 6 * 3 - 1.5);
    if (Math.abs(c - cx) <= 1.3) return { i, y };
  }
  return null;
}
// Track: üç parmaklı dinozor izleri, sol ve sağ dönüşümlü, dört satırda
// bir adım. Taban iki kat, parmaklar tek sütun (düz çizgi okunuyor).
// 0 taban, 1 parmak, -1 boş.
function iz(r, c) {
  const sag = c > midCol();
  const merkez = sag ? 7 : 3;
  const y = ${mod('r - merkez', 8)} - (${mod('r - merkez', 8)} > 4 ? 8 : 0);
  const x = c - (sag ? midCol() + 3 : midCol() - 3);
  if (Math.hypot(x, y - 1) <= 1.5) return 0;
  if (x === 0 && y >= -3 && y <= -1) return 1;
  if (Math.abs(x) === 2 && y >= -2 && y <= -1) return 1;
  return -1;
}
// Boomerang: kalın yaylar, dokuz satırda bir, ağzı dönüşümlü sağa ve
// sola bakıyor. 0 gövde, 1 uç, -1 boş.
function bumerang(r, c) {
  const k = Math.round((r - midRow()) / 9);
  const yon = k % 2 ? 1 : -1;
  const X = (c - (midCol() + yon * 2.5)) * yon, y = r - (midRow() + k * 9);
  const d = Math.hypot(X, y);
  const a = Math.abs(Math.atan2(y, -X));
  if (Math.abs(d - 4.2) > 0.9 || a > 1.13) return -1;
  return a > 0.79 ? 1 : 0;
}
// Hourglass: kum saatleri, on bir satırda bir: üstte ve altta iki sıralık
// çerçeve, arada iki üçgen hazne ve tek hücrelik boğaz. 0 çerçeve,
// 1 üst hazne, 2 alt hazne, -1 boş.
function kumSaati(r, c) {
  const k = Math.round((r - midRow()) / 11);
  const y = r - (midRow() + k * 11), x = Math.abs(c - midCol());
  if (Math.abs(y) === 5) return x <= 4 ? 0 : -1;
  if (Math.abs(y) > 5) return -1;
  if (x > 0.6 + Math.abs(y) * 0.85) return -1;
  return y < 0 ? 1 : 2;
}
// Key: dikey anahtarlar, iki sütun, yarım adım kaymış: halka bir baş,
// tek sütun gövde, iki diş. 0 baş, 1 gövde, -1 boş.
function anahtar(r, c) {
  const sag = c > midCol();
  if (c === midCol()) return -1;
  const x = c - (sag ? midCol() + 3 : midCol() - 3);
  const y = ${mod('r - (sag ? 6 : 0)', 12)};
  const d = Math.hypot(x, y - 2.2);
  if (y <= 4.6 && d >= 1 && d <= 2.4) return 0;
  if (x === 0 && y >= 5 && y <= 10) return 1;
  if ((y === 8 || y === 10) && x >= 1 && x <= 2) return 1;
  return -1;
}
// Cross: iç içe geçen artılar — iki kafes, kolları üç hücre; birinci
// kafes iki ve on ikinci sütunlarda, ikincisi ortada, dört satır kaymış.
// 0 birinci kafes, 1 ikinci, -1 boş; yatay kolda olup olmadığı da.
function artilar(r, c) {
  const ya = r - Math.round(r / 8) * 8;
  for (const cx of [midCol() - 4, midCol() + 4]) {
    const x = c - cx;
    if ((ya === 0 && Math.abs(x) <= 3) || (x === 0 && Math.abs(ya) <= 3)) return { k: 0, yatay: ya === 0, b: (((Math.round(r / 8)) % 2) + 2) % 2 };
  }
  const yb = r - 4 - Math.round((r - 4) / 8) * 8, xb = c - midCol();
  if ((yb === 0 && Math.abs(xb) <= 3) || (xb === 0 && Math.abs(yb) <= 3)) return { k: 1, yatay: yb === 0, b: (((Math.round((r - 4) / 8)) % 2) + 2) % 2 };
  return null;
}
// Walls: mazgallı kar surları — iki sıra kalın duvar, üstünde iki hücrelik
// mazgallar, altı satırda bir; iki uçta geçit. 0 mazgal, 1 duvar, -1 boş.
function sur(r, c) {
  const y = ${mod('r', 6)};
  if (c < 1 || c > COLS - 2) return -1;
  if (y === 0) return (c - 1) % 3 !== 2 ? 0 : -1;
  if (y <= 2) return 1;
  return -1;
}
`;
const sc = s.indexOf('function shapeCoords(r, c) {');
if (!s.includes('function tarak(')) s = s.slice(0, sc) + YARDIM + s.slice(sc);

const ORTAK = `    motif: true,
    props: 0.05,
    noFill: true,
    kalinlastir: false,`;
const tur = (k, n = 3) => `ID[(((${k}) % ${n}) + ${n}) % ${n} % ID.length]`;

const desenler = {
  Comb: ['🪮', 'tulip', `Tarak: sekiz satırda bir tarak, iki sıra kalın sırt ve altında iki
    // hücrede bir diş. Sırt bir meyve ve iki kat, dişler başka meyve ve tek.`, `
    empty: (r, c) => tarak(r, c) < 0,
    stack: (r, c) => (tarak(r, c) === 0 ? 2 : 1),
    type: (r, c) => { const k = Math.floor(r / 8); return tarak(r, c) === 0 ? ${tur('k')} : ${tur('k + 1')}; },
    big: (r, c) => tarak(r, c) === 0 && ${mod('r', 8)} === 1,`],
  Lens: ['🥥', 'reef', `Mercek: yedi satırda bir yatay mercek, ortasından geçen sıra ayrı
    // meyve ve üç kat; gövdeler dönüşümlü bir ve iki kat.`, `
    empty: (r, c) => mercek(r, c) < 0,
    stack: (r, c) => { if (mercek(r, c) === 0) return 3; return Math.round((r - midRow()) / 7) % 2 ? 2 : 1; },
    type: (r, c) => { const k = Math.round((r - midRow()) / 7); return mercek(r, c) === 0 ? ${tur('k + 2')} : ${tur('k')}; },
    big: (r, c) => mercek(r, c) === 0,`],
  Onion: ['🧅', 'redsquare', `Soğan kubbe: Kızıl Meydan'ın kubbeleri, iki sütun, yarım adım
    // kaymış, çizgili ve sivri uçlu.`, `
    empty: (r, c) => kubbe(r, c) === null,
    stack: (r, c) => { const k = kubbe(r, c); return k && k.y <= 3 ? 3 : 2; },
    type: (r, c) => { const k = kubbe(r, c); if (!k) return ID[0];
      return k.y <= 3 ? ID[3 % ID.length] : (Math.floor(k.y / 2) % 2 ? ID[k.sag ? 1 : 0] : ID[2 % ID.length]); },
    big: (r, c) => { const k = kubbe(r, c); return !!k && k.y === 6; },`],
  Gate: ['⛩️', 'ming', `Kapı: on satırda bir torii — iki sıra üst kiriş, ince ara kiriş, iki
    // kalın dikme. Kirişler bir meyve, dikmeler başka ve yüksek.`, `
    empty: (r, c) => torii(r, c) < 0,
    stack: (r, c) => (torii(r, c) === 1 ? 3 : 1),
    type: (r, c) => { const k = Math.floor(r / 10); return torii(r, c) === 0 ? ${tur('k')} : ${tur('k + 1')}; },
    big: (r, c) => (torii(r, c) === 1 && ${mod('r', 10)} >= 7) || ${mod('r', 10)} === 0,`],
  Bolt: ['🌩️', 'comic', `Yıldırım: iki yıldırım, testere dişi gibi eğik parçalar, üç hücre
    // kalın. Her diş tek meyve (yıldırım başına iki meyve sırayla), biri
    // iki kat biri tek.`, `
    empty: (r, c) => yildirim(r, c) === null,
    stack: (r, c) => { const y = yildirim(r, c); return y && y.i === 0 ? 2 : 1; },
    type: (r, c) => { const y = yildirim(r, c); const p = (((Math.floor(r / 6)) % 2) + 2) % 2;
      return ID[((y ? y.i * 2 : 0) + p) % ID.length]; },
    big: (r, c) => { const y = yildirim(r, c); return !!y && y.y <= 1; },`],
  Track: ['🦶', 'jurassic', `İz: üç parmaklı dinozor izleri, sol ve sağ dönüşümlü. Taban iki kat,
    // parmaklar tek; her iz kendi meyvesi.`, `
    empty: (r, c) => iz(r, c) < 0,
    stack: (r, c) => (iz(r, c) === 0 ? 2 : 1),
    type: (r, c) => ${tur('Math.floor(r / 4)')},
    big: (r, c) => { const sag = c > midCol();
      const y = ${mod('r - (sag ? 7 : 3)', 8)};
      return iz(r, c) === 0 && y >= 1 && y <= 2; },`],
  Boomerang: ['🪃', 'outback', `Bumerang: dokuz satırda bir kalın yay, ağzı dönüşümlü sağa ve sola.
    // Gövde iki kat, uçlar iri.`, `
    empty: (r, c) => bumerang(r, c) < 0,
    stack: (r, c) => (bumerang(r, c) === 0 ? 2 : 1),
    type: (r, c) => ${tur('Math.round((r - midRow()) / 9)')},
    big: (r, c) => bumerang(r, c) === 1,`],
  Hourglass: ['⌛', 'money', `Kum saati: on bir satırda bir, iki sıra çerçeve ve iki üçgen hazne.
    // Üst hazne bir meyve ve tek kat, alt başka ve iki kat, çerçeve üçüncü
    // ve üç kat; komşu kum saatleri ayrı meyveler.`, `
    empty: (r, c) => kumSaati(r, c) < 0,
    stack: (r, c) => [3, 1, 2][kumSaati(r, c)] || 1,
    type: (r, c) => { const k = Math.round((r - midRow()) / 11), h = kumSaati(r, c);
      return ID[(([2, 0, 1][h] ?? 0) + (((k % 2) + 2) % 2) * 3) % ID.length]; },
    big: (r, c) => kumSaati(r, c) === 0,`],
  Key: ['🔑', 'academy', `Anahtar: dikey anahtarlar, iki sütun, yarım adım kaymış — halka baş,
    // tek sütun gövde, iki diş. Baş iki kat, gövde tek.`, `
    empty: (r, c) => anahtar(r, c) < 0,
    stack: (r, c) => (anahtar(r, c) === 0 ? 2 : 1),
    type: (r, c) => { const sag = c > midCol();
      return ${tur('Math.floor((r - (sag ? 6 : 0)) / 12) + (sag ? 1 : 0)')}; },
    big: (r, c) => anahtar(r, c) === 0,`],
  Cross: ['🔀', 'france', `Artı: iç içe geçen iki kafes artı; kollar üç hücre. Birinci kafes bir
    // meyve ve iki kat, ikincisi başka meyve ve tek; her kafesin komşu
    // artıları da ayrı meyve.`, `
    empty: (r, c) => artilar(r, c) === null,
    stack: (r, c) => { const a = artilar(r, c); return a && a.k === 0 ? 2 : 1; },
    type: (r, c) => { const a = artilar(r, c); return ID[(a ? a.k + 2 * a.b : 0) % ID.length]; },
    big: (r, c) => { const a = artilar(r, c); return !!a && a.k === 0 && a.yatay; },`],
  Walls: ['🧱', 'snow', `Sur: altı satırda bir mazgallı kar suru — iki sıra duvar, üstünde
    // iki hücrelik mazgallar, iki uçta geçit. Her sur kendi meyvesi.`, `
    empty: (r, c) => sur(r, c) < 0,
    stack: (r, c) => (sur(r, c) === 0 ? 3 : 2),
    type: (r, c) => ${tur('Math.floor(r / 6)')},
    big: (r, c) => sur(r, c) === 0,`],
};

for (const [ad, [icon, , aciklama, govde]] of Object.entries(desenler)) {
  const i = s.indexOf(`name: '${ad}'`);
  if (i < 0) throw new Error('yok: ' + ad);
  // Tema eski tanımdan okunuyor: tema listesi ve testler ona bağlı.
  const tema = s.slice(i, s.indexOf('\n', i)).match(/theme: '([^']+)'/)[1];
  nesneDegistir(ad, `
  {
    // ${aciklama}
    //
    // 9 Aralık'ta tahta boyundaki tek şekilden ekrana sığan motife geçti:
    // tek şekil ekrandan büyüktü, içi gürültüyle boyanıyordu ve oyuncu
    // şekli değil karışık meyve ve kule görüyordu.
    name: '${ad}', icon: '${icon}', theme: '${tema}',
${ORTAK}${govde}
  },
`);
}

// Kutupsal üçü: dolgu kapalı, eşya seyrek, her kol/halka tek yükseklik.
function kutupsal(ad, eskiStack, yeniStack) {
  const i = s.indexOf(`name: '${ad}'`);
  const sat = s.indexOf('\n', i);
  if (!s.slice(sat, sat + 80).includes('motif: true')) {
    s = s.slice(0, sat) + '\n    // 9 Aralık: dolgu kapalı, eşya seyrek, her kol tek yükseklik.\n' +
      '    motif: true,\n    props: 0.05,\n    noFill: true,' + s.slice(sat);
  }
  const j = s.indexOf(eskiStack, i);
  if (j < 0 || j - i > 4000) throw new Error('stack yok: ' + ad);
  s = s.slice(0, j) + yeniStack + s.slice(j + eskiStack.length);
}
kutupsal('Bloom', 'stack: (ring) => ridge(Math.min(1, ring / (polarReach * 0.6)), 3),',
  'stack: (ring, turn) => [1, 2, 1, 3, 2][Math.floor((turn + BLOOM_FAZ + 1) * 5) % 5],');
kutupsal('Cogs', 'stack: (ring) => ridge(Math.min(1, ring / 6), 2),',
  'stack: (ring, turn) => 1 + (Math.floor(turn * 16) % 2),');
{
  const eski = "type: (ring, turn) => ID[(Math.floor(turn * 16) + (ring > 3 ? 1 : 0)) % ID.length],";
  if (s.includes(eski)) s = s.replace(eski, 'type: (ring, turn) => ID[Math.floor(turn * 16) % ID.length],');
}
kutupsal('Dial', 'stack: (ring) => 1 + (Math.floor(ring) % 3 === 0 ? 2 : Math.floor(ring) % 3),',
  'stack: (ring) => 1 + (Math.floor(ring / 3) % 3),');

fs.writeFileSync(DOSYA, s);
console.log('tamam');
