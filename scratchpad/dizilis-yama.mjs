// Tek seferlik yama: 19-22 (Ladder, Stairs, Heart, Zone) birbirinden ayrılsın.
//
// Kaan 9 Aralık'ta bu dört bölümü daire içine alıp "hep aynı düzen var gibi"
// dedi, ve haklıydı: dördü de oynarken aynı şeye benziyordu — dar tahtada
// karışık meyveli, yüksekliği hücreden hücreye değişen dikey kule sıraları.
// Şekiller (merdiven, basamak, kalp, halka) tahta ölçeğindeydi ve ekrana
// sekiz hücre sığıyor; oyuncu şekli değil, yerel karışıklığı görüyordu.
// Üstüne dolgu biçimi (sıra / sütun / halka) biniyor ve dördünü aynı
// dokuya çeviriyordu.
//
// Her birine **ekran ölçeğinde** bir motif: her parça tek meyve, tek
// yükseklik, aralarında temiz boşluk, ve dolgu biçimi yok (`noFill`).
import fs from 'node:fs';
const P = 'fruithole/index.html';
let s = fs.readFileSync(P, 'utf8');
function desenDegis(ad, yeni) {
  const bas = s.indexOf(`    name: '${ad}',`);
  if (bas < 0 || s.indexOf(`    name: '${ad}',`, bas + 1) >= 0) throw new Error('desen: ' + ad);
  const son = s.indexOf('\n  },', bas);
  s = s.slice(0, bas) + yeni.trimEnd() + s.slice(son);
}

desenDegis('Ladder', `    name: 'Ladder', icon: '🪜', theme: 'home',
    props: 0.05,
    // 9 Aralık: raflar tahtayı enine geçen tek meyveli çizgiler, her raf
    // bir öncekinden başka meyve; dikmeler alçak ve tek renk. Eskiden
    // dikmeler üç katlı kuleydi ve ekranda merdiven değil iki dikey sütun
    // okunuyordu — 20 ve 21 ile aynı şey.
    noFill: true,
    empty: (r, c) => ladderAt(r, c) === null,
    type: (r, c) => { const k = ladderAt(r, c);
      if (!k || k.part === 0) return ID[2 % ID.length];
      const raf = Math.round(r / LADDER_STEP);
      return [ID[0], ID[1 % ID.length], ID[3 % ID.length]][raf % 3]; },
    stack: (r, c) => { const k = ladderAt(r, c); return k && k.part === 1 ? 2 : 1; },
    big: (r, c) => { const k = ladderAt(r, c);
      return !!k && k.part === 0 && r % (LADDER_STEP * 3) === 0; },`);

desenDegis('Stairs', `    name: 'Stairs', icon: '📶', theme: 'england',
    // 9 Aralık: basamaklar. Her basamak üç satır derinliğinde, altı sütun
    // genişliğinde dolu bir blok; bir sonraki basamak iki sütun kayıyor ve
    // bir sıra yükseliyor, sonra geri dönüyor (zikzak bir merdiven).
    // Blok tek meyve ve tek yükseklikte, basamaklar arasında bir boş satır.
    // Eskiden bir çapraz kütleydi, her hücre ayrı türde — oynarken 19 ve
    // 21'den ayırt edilmiyordu.
    noFill: true,
    empty: (r, c) => {
      const b = Math.floor(r / 4);
      if (r % 4 === 3) return true;
      const m = b % 6, kay = m < 3 ? m : 6 - m;      // 0 1 2 3 2 1 0 …
      const x0 = midCol() - 5 + kay * 2;
      return c < x0 || c > x0 + 5;
    },
    type: (r) => ID[Math.floor(r / 4) % ID.length],
    stack: (r) => 1 + (Math.floor(r / 4) % 6 < 3 ? Math.floor(r / 4) % 6 : 6 - Math.floor(r / 4) % 6),
    big: (r, c) => r % 4 === 1 && (c === Math.round(midCol())),`);

desenDegis('Heart', `    name: 'Heart', icon: '💛', theme: 'space',
    // 9 Aralık: tek dev kalp yerine üst üste dizili, **ekrana sığan**
    // kalpler — on bir sütun, dokuz satır. Her kalbin kenarı bir meyve ve
    // iki kat, içi başka meyve ve tek kat, ikisinin arasında boş bir yol.
    // Eskiden kalp tahta boyundaydı ve ekranda hiç görünmüyordu: içi dört
    // meyvenin gürültüsü, yüksekliği hücreden hücreye — 19 ve 20 gibi.
    noFill: true,
    empty: (r, c) => {
      const k = kalpHucre(r, c);
      return k > 1 || (k > 0.52 && k < 0.7);
    },
    stack: (r, c) => (kalpHucre(r, c) >= 0.7 ? 2 : 1),
    type: (r, c) => {
      const i = kalpSira(r);
      return kalpHucre(r, c) >= 0.7 ? ID[i % ID.length] : ID[(i + 2) % ID.length];
    },
    big: (r, c) => kalpHucre(r, c) < 0.2,`);

desenDegis('Zone', `    name: 'Zone', icon: '🪂', theme: 'island',
    // 9 Aralık: halkalar tek meyve, tek yükseklik. Şekil zaten ekran
    // ölçeğindeydi ama halkanın içi gürültüden seçilen dört meyveydi,
    // yüksekliği de merkezden uzaklıkla azalıyordu, ve üstüne bir de
    // dolgu biçimi biniyordu: halka okunmuyordu. Artık her halka kendi
    // meyvesi, merkez ada üç kat.
    noFill: true,
    empty: (r, c) => zoneHalka(r, c) < 0,
    stack: (r, c) => [3, 2, 1, 1][zoneHalka(r, c)] || 1,
    type: (r, c) => ID[Math.max(0, zoneHalka(r, c)) % ID.length],`);

// Yardımcılar: Zone'un halka hesabı ve kalp ızgarası, shapeCoords'un önüne.
const yard = `// Zone düzeninin halkası: 0 merkez ada, 1-3 halkalar, -1 boşluk. Mesafe
// hücre biriminde (tahta 13x33, normalize uzayda daire uzun bir elips olur).
function zoneHalka(r, c) {
  const d = Math.hypot(c - midCol(), r - midRow());
  const w = (blob(r, c, 0.45, 171) - 0.5) * 1.2;
  if (d < 1.7 + w) return 0;
  if (Math.abs(d - 4.3) < 0.95 + w) return 1;
  if (Math.abs(d - 7.8) < 1.0 + w) return 2;
  if (Math.abs(d - 11.6) < 1.1 + w) return 3;
  return -1;
}
// Heart düzeninin kalpleri: tahta boyunca on bir satırda bir kalp.
const KALP_ARA = 11;
function kalpSira(r) { return Math.round((r - midRow()) / KALP_ARA); }
// Hücrenin kendi kalbine göre ölçeği: 0 merkez, 1 kenar, > 1 dışarısı.
// Kalp eğrisinin kapalı bir tersi yok, ikiye bölmeyle (12 adım).
function kalpHucre(r, c) {
  const rc = midRow() + kalpSira(r) * KALP_ARA;
  const X = (c - midCol()) / 5.3, Y = -(r - rc) / 4.6 + 0.22;
  const icinde = (k) => {
    const x = X / k, y = Y / k, q = x * x + y * y - 1;
    return q * q * q - x * x * y * y * y <= 0;
  };
  let lo = 0.001, hi = 1.6;
  if (!icinde(hi)) return hi;
  for (let i = 0; i < 12; i++) { const m = (lo + hi) / 2; if (icinde(m)) hi = m; else lo = m; }
  return hi;
}
`;
const capa = 'function shapeCoords(r, c) {';
if (s.split(capa).length !== 2) throw new Error('capa');
s = s.replace(capa, yard + capa);
fs.writeFileSync(P, s);
console.log('dizilis tamam');
