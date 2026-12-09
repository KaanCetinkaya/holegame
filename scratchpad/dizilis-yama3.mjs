// 27, 30, 31, 32, 34 ve 35. bölümlerin dizilişleri: dizilis-yama2.mjs'nin
// devamı, aynı kurallar (ekrana sığan motif, her parça tek meyve ve tek
// yükseklik, eğik çizgi en az iki hücre, `motif: true`).
// Kullanım: node scratchpad/dizilis-yama3.mjs (yama2'den sonra)
import fs from 'node:fs';
const DOSYA = new URL('../fruithole/index.html', import.meta.url);
let s = fs.readFileSync(DOSYA, 'utf8').replace(/\r\n/g, '\n');

function nesneDegistir(ad, yeni) {
  const i = s.indexOf(`name: '${ad}'`);
  if (i < 0) throw new Error('yok: ' + ad);
  const bas = s.lastIndexOf('\n  {\n', i) + 1;
  const son = s.indexOf('\n  },\n', i) + '\n  },\n'.length;
  s = s.slice(0, bas) + yeni.trim() + '\n' + s.slice(son);
}

const YARDIM = `// 9 Aralık, üçüncü tur: 27, 30, 31, 32, 34 ve 35.
//
// Star: Şöhret Kaldırımı'nın karoları — beş hücrelik kare çerçeve,
// ortasında artı biçimli bir yıldız. Karolar iki sütun, biri ötekinin
// yarım adım gerisinde. 0 yıldız, 1 çerçeve, -1 boş.
const KARO_ARA = 6;
function yildizKaro(r, c) {
  const sag = c > midCol();
  if (c === midCol()) return -1;
  const x = c - (sag ? midCol() + 3 : midCol() - 3);
  const y = (((r - (sag ? 3 : 0)) % KARO_ARA) + KARO_ARA) % KARO_ARA - 2;
  const ax = Math.abs(x), ay = Math.abs(y);
  if (ax > 2 || ay > 2) return -1;
  if (ax === 2 || ay === 2) return 1;
  return ax + ay <= 1 ? 0 : -1;
}
// Horseshoe: ekrana sığan nallar, ağzı aşağıda, sağa sola kayarak. Bant
// iki hücre kalın; bacakların ucu ayrı. 0 kemer, 1 bacak ucu, -1 boş.
const NAL_ARA = 9;
function nal(r, c) {
  const k = Math.round((r - midRow()) / NAL_ARA);
  const x = c - (midCol() + (k % 2 ? 2 : -2)), y = r - (midRow() + k * NAL_ARA);
  if (y <= 0) {
    const d = Math.hypot(x, y * 1.1);
    return d >= 1.6 && d <= 3.6 ? 0 : -1;
  }
  const ax = Math.abs(x);
  if (y <= 3 && ax >= 1.6 && ax <= 3.6) return y >= 2 ? 1 : 0;
  return -1;
}
// Ring: hedef tahtaları — ortada dolu bir göbek, çevresinde bir halka,
// iki sütun, biri ötekinin yarım adım gerisinde. 0 göbek, 1 halka, -1.
const HEDEF_ARA = 8;
function hedef(r, c) {
  const sag = c > midCol();
  const x = c - (sag ? midCol() + 2.8 : midCol() - 2.8);
  const y = (((r - (sag ? 4 : 0)) % HEDEF_ARA) + HEDEF_ARA) % HEDEF_ARA - 3.5;
  const d = Math.hypot(x, y);
  if (d < 1.6) return 0;
  if (d >= 2.4 && d <= 3.5) return 1;
  return -1;
}
// Diamond: baklava (argyle) — beş hücrelik baklavalar iki iç içe
// kafeste, biri ötekinin köşegen yarım adım gerisinde; aralarında bir
// hücrelik çapraz yol. İlk yazışta baklava dört hücrelik dönmüş bir
// damadan çıkıyordu ve üç hücrelik artılar oldu: ekranda baklava değil
// serpinti. k: 0 birinci kafes, 1 ikinci; d merkeze uzaklık.
function baklava(r, c) {
  const ra = Math.round(r / 6) * 6, ca = midCol() + Math.round((c - midCol()) / 6) * 6;
  const da = Math.abs(r - ra) + Math.abs(c - ca);
  if (da <= 2) return { k: 0, d: da, sira: ra / 6 };
  const rb = Math.round((r - 3) / 6) * 6 + 3;
  const cb = midCol() - 3 + Math.round((c - midCol() + 3) / 6) * 6;
  const db = Math.abs(r - rb) + Math.abs(c - cb);
  if (db <= 2) return { k: 1, d: db, sira: (rb - 3) / 6 };
  return null;
}
`;
const sc = s.indexOf('function shapeCoords(r, c) {');
if (!s.includes('function yildizKaro(')) s = s.slice(0, sc) + YARDIM + s.slice(sc);

nesneDegistir('Cubes', `
  {
    // Küp: üçe üç bloklar, aralarında bir hücre boşluk. Küp dünyanın
    // tarlası bir desen değil bir **yapı**: kenarlar dik, köşeler doksan
    // derece. Adı \`Blocks\` değil \`Cubes\`, çünkü \`Blocks\` zaten var ve
    // oyun ikinci kez aynı adı görünce açılmıyor.
    //
    // 9 Aralık: blok dörde dörtten üçe üçe indi ve her blok tek meyve, tek
    // yükseklik. Eskiden yükseklik ve tür gürültüden geliyordu, dama
    // boşlukları köşe kırıntısı bırakıyordu ve ekranda blok değil karışık
    // kuleler okunuyordu.
    name: 'Cubes', icon: '🟩', theme: 'voxel',
    motif: true,
    props: 0.05,
    noFill: true,
    kalinlastir: false,
    empty: (r, c) => c < 1 || c > COLS - 2 || (c - 1) % 4 === 3 || r % 4 === 3,
    stack: (r, c) => 1 + ((Math.floor(r / 4) + Math.floor((c - 1) / 4)) % 3),
    type: (r, c) => ID[(Math.floor(r / 4) + 2 * Math.floor((c - 1) / 4)) % ID.length],
    big: (r, c) => r % 4 === 1,
  },
`);

nesneDegistir('Star', `
  {
    // Hollywood'un iki düzeninden biri: kaldırımdaki yıldız karoları.
    // 9 Aralık'ta tahta boyunda tek yıldızdan karolara geçti — tek yıldızın
    // kolları ekrandan büyüktü. Çerçeve bir meyve ve alçak, yıldız başka
    // meyve ve yüksek; karodan karoya meyveler dönüyor.
    name: 'Star', icon: '⭐', theme: 'mexico',
    motif: true,
    props: 0.05,
    noFill: true,
    kalinlastir: false,
    empty: (r, c) => yildizKaro(r, c) < 0,
    stack: (r, c) => (yildizKaro(r, c) === 0 ? 3 : 1),
    type: (r, c) => {
      const k = Math.floor((r - (c > midCol() ? 3 : 0)) / KARO_ARA) + (c > midCol() ? 1 : 0);
      const m = ((k % 3) + 3) % 3;
      return yildizKaro(r, c) === 0 ? ID[(m + 2) % ID.length] : ID[m % ID.length];
    },
    big: (r, c) => yildizKaro(r, c) === 0,
  },
`);

nesneDegistir('Horseshoe', `
  {
    // Nal: ekrana sığan nallar, ağzı aşağıda, dokuz satırda bir, sağa sola
    // kayarak. 9 Aralık'ta tahta boyunda tek naldan buraya geçti. Kemer
    // tek meyve, bacak uçları iri — nalın çivili topuğu.
    name: 'Horseshoe', icon: '🧲', theme: 'frontier',
    motif: true,
    props: 0.05,
    noFill: true,
    kalinlastir: false,
    empty: (r, c) => nal(r, c) < 0,
    stack: (r, c) => (nal(r, c) === 0 ? 2 : 1),
    type: (r, c) => {
      const k = Math.round((r - midRow()) / NAL_ARA);
      return ID[(((k % 3) + 3) % 3) % ID.length];
    },
    big: (r, c) => nal(r, c) === 1,
  },
`);

nesneDegistir('Ring', `
  {
    // Hedef: ortada dolu göbek, çevresinde halka — iki sütun, yarım adım
    // kaymış. 9 Aralık'ta tahta boyunda tek halkadan buraya geçti; tek
    // halka ekrandan büyüktü ve 22'deki Zone ile aynı şeydi. Göbek yüksek
    // ve iri, halka alçak ve başka meyve.
    name: 'Ring', icon: '🎯', theme: 'colosseum',
    motif: true,
    props: 0.05,
    noFill: true,
    kalinlastir: false,
    empty: (r, c) => hedef(r, c) < 0,
    stack: (r, c) => (hedef(r, c) === 0 ? 3 : 1),
    type: (r, c) => {
      const sag = c > midCol();
      return hedef(r, c) === 0 ? ID[0] : ID[(sag ? 1 : 2) % ID.length];
    },
    big: (r, c) => hedef(r, c) === 0,
  },
`);

nesneDegistir('Diamond', `
  {
    // Baklava: iki iç içe kafeste beş hücrelik baklavalar; birinci kafes
    // tek meyve ve alçak, ikincisi yüksek ve sıradan sıraya meyve değişiyor. 9 Aralık'ta tahta boyunda tek elmastan buraya
    // geçti; tek elmasın içi dört meyvenin gürültüsüydü.
    name: 'Diamond', icon: '💎', theme: 'dubai',
    motif: true,
    props: 0.05,
    noFill: true,
    kalinlastir: false,
    empty: (r, c) => baklava(r, c) === null,
    stack: (r, c) => { const b = baklava(r, c); return b && b.k ? 2 : 1; },
    type: (r, c) => {
      const b = baklava(r, c);
      if (!b || !b.k) return ID[0];
      return ID[(((b.sira % 2) + 2) % 2 ? 1 : 2) % ID.length];
    },
    big: (r, c) => { const b = baklava(r, c); return !!b && b.k === 0 && b.d <= 1; },
  },
`);

nesneDegistir('Maze', `
  {
    // Labirent: duvarlar iki sıra kalın, aralarında iki sıralık koridor,
    // duvarlar dönüşümlü olarak bir uçta açık — koridor zikzak bir yol.
    // Labirentin duvarı ince, koridoru geniştir.
    //
    // 9 Aralık: her duvar tek meyve ve tek yükseklik. Eskiden duvarlar tek
    // sıraydı, yüksekliği ve rengi 2x3'lük bloklardan geliyordu ve ekranda
    // duvar değil karışık bir kule tarlası okunuyordu.
    name: 'Maze', icon: '🧭', theme: 'paris',
    motif: true,
    props: 0.05,
    noFill: true,
    kalinlastir: false,
    empty: (r, c) => {
      if (r % 4 >= 2) return true;
      return Math.floor(r / 4) % 2 ? c < 2 : c > COLS - 3;
    },
    stack: () => 2,
    type: (r) => ID[Math.floor(r / 4) % 3 % ID.length],
    big: (r, c) => c % 4 === 1,
  },
`);

fs.writeFileSync(DOSYA, s);
console.log('tamam');
