// 14, 15, 17, 24, 25 ve 29. bölümlerin dizilişleri: tahta ölçeğindeki
// şekiller ekrana sığan motiflere çevriliyor (19-22'de tutan yol).
// Kullanım: node scratchpad/dizilis-yama2.mjs
import fs from 'node:fs';
const DOSYA = new URL('../fruithole/index.html', import.meta.url);
let s = fs.readFileSync(DOSYA, 'utf8').replace(/\r\n/g, '\n');

function nesneDegistir(ad, yeni) {
  const i = s.indexOf(`name: '${ad}'`);
  if (i < 0) throw new Error('yok: ' + ad);
  const bas = s.lastIndexOf('\n  {\n', i) + 1;
  const son = s.indexOf('\n  },\n', i) + '\n  },\n'.length;
  s = s.slice(0, bas) + yeni.trim().split('\n').map(l => l).join('\n') + '\n' + s.slice(son);
}

// --- yardımcılar: shapeCoords'un önüne ---
const YARDIM = `
// 9 Aralık, ikinci tur: 14, 15, 17, 25 ve 29'un motifleri. Hepsi aynı
// kurala uyuyor: motif ekrana sığıyor (oyun kamerası enine sekiz-dokuz
// hücre gösteriyor), her parçası tek meyve ve tek yükseklik.
//
// Hepsinde ortak bir ders: **bir hücre kalınlığında eğik çizgi ekranda
// çizgi değil serpinti**. İlk yazışta patlamanın ışınları, kaburgaların
// yayı ve pinball kanatları tek hücreydi; yandan bakan kamerada çapraz
// komşular birbirine değmiyor ve göz bir şekil değil dağınık meyve görüyor.
// Düz (yatay/dikey) tek sıra okunuyor, eğik olan en az iki hücre olmalı.
//
// Blast: patlama yıldızı — dolu bir çekirdek ve altı kalın uç. Yıldızlar
// on bir satırda bir, sağa sola kayarak. 0 çekirdek, 1 gövde, -1 boş.
const PATLAMA_ARA = 11;
function patlama(r, c) {
  const k = Math.round((r - midRow()) / PATLAMA_ARA);
  const x = c - (midCol() + (k % 2 ? 1 : -1)), y = r - (midRow() + k * PATLAMA_ARA);
  const d = Math.hypot(x, y);
  if (d < 1.6) return 0;
  const a = Math.atan2(y, x) + (k % 2 ? Math.PI / 6 : 0);
  const sinir = 2.6 + 2.9 * Math.pow(Math.abs(Math.cos(a * 3)), 2.2);
  return d <= sinir ? 1 : -1;
}
// Flipper: on iki satırlık bir masa parçası — üstte üç yuvarlak tampon,
// altta iki eğik kanat, kanatların arasında boşluk. 0 tampon, 1 kanat, -1.
const MASA_ARA = 12;
function masa(r, c) {
  const y = ((r % MASA_ARA) + MASA_ARA) % MASA_ARA, x = c - midCol();
  for (const [tx, ty] of [[-3.5, 2.5], [3.5, 2.5], [0, 5.5]])
    if (Math.hypot(x - tx, y - ty) < 1.6) return 0;
  // Kanat: kenardan ortaya inen kalın bir çizgi, ortada iki hücre açık.
  const ax = Math.abs(x);
  if (ax >= 1.5 && ax <= 6.5 && Math.abs(y - (8 + (6.5 - ax) * 0.5)) < 1.1) return 1;
  return -1;
}
// Ribs: balık kılçığı. Ortada tek sütun omurga, iki yanda kenara doğru
// aşağı inen kaburgalar — iki sıra kalın, iki hücrede bir basamak iniyor.
// Düz bir kaburga 19'daki merdivenin basamağı olurdu.
const KILCIK_ARA = 6;
function kilcik(r, c) {
  const dx = Math.abs(c - midCol());
  if (dx < 0.5) return { part: 0, k: 0 };
  if (dx > 6) return null;
  const kay = Math.floor((dx - 1) / 2);
  const y = r - kay;
  if (((y % KILCIK_ARA) + KILCIK_ARA) % KILCIK_ARA >= 2) return null;
  return { part: 1, k: Math.floor(y / KILCIK_ARA), dx };
}
// Arrow: iki sütun yol oku, biri ötekinin yarım adım gerisinde. Okun başı
// üç sıralık bir üçgen, sapı dört sıra ve iki hücre. 0 baş, 1 sap, -1.
const OK_ARA = 10;
function yolOku(r, c) {
  const sag = c > midCol();
  if (c === midCol()) return { part: -1 };
  const x = c - (sag ? midCol() + 3.5 : midCol() - 3.5);
  const y = (((r - (sag ? 5 : 0)) % OK_ARA) + OK_ARA) % OK_ARA;
  if (y <= 2 && Math.abs(x) <= y + 0.5) return { part: 0, sag, y, x };
  if (y >= 3 && y <= 6 && Math.abs(x) <= 1) return { part: 1, sag, y, x };
  return { part: -1 };
}
`;
const sc = s.indexOf('function shapeCoords(r, c) {');
if (sc < 0) throw new Error('shapeCoords yok');
if (!s.includes('function patlama(')) s = s.slice(0, sc) + YARDIM.trimStart() + s.slice(sc);

nesneDegistir('Blast', `
  {
    // Patlama: çizgi romanın "POW" yıldızı. 9 Aralık'ta tahta boyunda tek
    // yıldızdan ekrana sığan yıldız dizisine geçti — tek yıldızın ışınları
    // ekrandan büyüktü ve oyuncu yalnızca karışık bir kütle görüyordu.
    // Çekirdek bir meyve ve yüksek, gövde başka meyve ve alçak; gövdenin
    // meyvesi yıldızdan yıldıza değişiyor — iki renkli baskı.
    name: 'Blast', icon: '💥', theme: 'comic',
    props: 0.05,
    noFill: true,
    kalinlastir: false,
    empty: (r, c) => patlama(r, c) < 0,
    stack: (r, c) => (patlama(r, c) === 0 ? 3 : 1),
    type: (r, c) => {
      const k = Math.round((r - midRow()) / PATLAMA_ARA);
      return patlama(r, c) === 0 ? ID[0] : ID[(1 + (((k % 3) + 3) % 3)) % ID.length];
    },
    big: (r, c) => patlama(r, c) === 0 && (r + c) % 3 === 0,
  },
`);

nesneDegistir('Flipper', `
  {
    // Flipper: pinball masası, yukarıdan. 9 Aralık'ta tek dev masadan
    // ekrana sığan masa parçalarına geçti: her on iki satırda üç tampon ve
    // iki kanat. Tamponlar yüksek ve tek meyve, kanatlar alçak ve başka
    // meyve — oyuncu tampondan tampona sekiyor, kanatların arasından iniyor.
    name: 'Flipper', icon: '🕹️', theme: 'arcade',
    props: 0.05,
    noFill: true,
    kalinlastir: false,
    empty: (r, c) => masa(r, c) < 0,
    stack: (r, c) => (masa(r, c) === 0 ? 3 : 1),
    type: (r, c) => {
      const k = Math.floor(r / MASA_ARA);
      return masa(r, c) === 0 ? ID[(k * 2) % ID.length] : ID[(k * 2 + 1) % ID.length];
    },
    big: (r, c) => {
      const y = ((r % MASA_ARA) + MASA_ARA) % MASA_ARA;
      return masa(r, c) === 0 && Math.round(y) === 5 && c === midCol();
    },
  },
`);

nesneDegistir('Ribs', `
  {
    // Kaburga: balık kılçığı. 9 Aralık'ta düz kaburgalardan kenara doğru
    // aşağı inen, iki sıra kalın kaburgalara geçti; eskiden kaburgalar tahtayı enine geçen düz
    // çizgilerdi ve 19'daki merdivenle aynı şeyi gösteriyordu. Omurga tek
    // meyve ve üç kat, kaburgalar sırayla üç meyve ve tek kat.
    name: 'Ribs', icon: '🦴', theme: 'italy',
    props: 0.05,
    noFill: true,
    kalinlastir: false,
    empty: (r, c) => kilcik(r, c) === null,
    stack: (r, c) => { const k = kilcik(r, c); return k && k.part === 0 ? 3 : 1; },
    type: (r, c) => {
      const k = kilcik(r, c);
      if (!k || k.part === 0) return ID[0];
      return [ID[1 % ID.length], ID[3 % ID.length], ID[2 % ID.length]][((k.k % 3) + 3) % 3];
    },
    big: (r, c) => { const k = kilcik(r, c); return !!k && k.part === 1 && k.dx === 6; },
  },
`);

nesneDegistir('Arrow', `
  {
    // Ok: yolun üstüne boyanmış oklar, iki sütun, biri ötekinin yarım adım
    // gerisinde. 9 Aralık'ta tahta boyunda tek oktan buraya geçti — tek ok
    // ekrandan büyüktü ve oyuncu kamanın içinde dört meyvenin gürültüsünü
    // görüyordu. Okun başı yüksek, sapı alçak; sol sütun bir meyve, sağ
    // sütun başka, saplar üçüncü.
    name: 'Arrow', icon: '➡️', theme: 'drivein',
    props: 0.05,
    noFill: true,
    kalinlastir: false,
    empty: (r, c) => yolOku(r, c).part < 0,
    stack: (r, c) => (yolOku(r, c).part === 0 ? 2 : 1),
    type: (r, c) => {
      const o = yolOku(r, c);
      if (o.part === 1) return ID[2 % ID.length];
      return o.sag ? ID[1 % ID.length] : ID[0];
    },
    big: (r, c) => { const o = yolOku(r, c); return o.part === 0 && o.y === 0 && o.x < 0; },
  },
`);

nesneDegistir('Lanes', `
  {
    // Koridorlar: üç şerit, her biri üç sütun geniş, aralarında bir sütun
    // boşluk; her sekiz satırda bir enine geçit. Bu bir siluet değil
    // **dizilim** — düzeni aradaki boşluk veriyor.
    //
    // Teması \`mixed\` (Everything): oyundaki tek kullanılmayan temaydı ve
    // her koridoru ayrı meyve olan bir tahta için en doğru ad o.
    //
    // 9 Aralık: şeritler tek meyve ve tek yükseklik. Eskiden iki kenarda
    // yüksek bloklar, ortada tek sütunluk koridorlar vardı ve ekranda dört
    // meyve, iki yükseklik, sık eşya birbirine karışıyordu.
    name: 'Lanes', icon: '🛣️', theme: 'mixed',
    props: 0.05,
    noFill: true,
    kalinlastir: false,
    empty: (r, c) => c === 0 || c === COLS - 1 || (c - 1) % 4 === 3 || r % 8 === 7,
    stack: (r, c) => [2, 1, 2][Math.floor((c - 1) / 4)] || 1,
    type: (r, c) => ID[Math.min(2, Math.floor((c - 1) / 4)) % ID.length],
    big: (r, c) => (c - 1) % 4 === 1 && r % 8 === 3,
  },
`);

// Whirl: kutupsal kalıyor (mağaza metni kutupsal desenleri sayıyor), ama
// kollar inceliyor ve her kol tek yükseklik.
{
  const i = s.indexOf("name: 'Whirl'");
  const j = s.indexOf('big: (ring) => ring % 4 === 3,', i);
  let parca = s.slice(i, j);
  const eskiStack = parca.slice(parca.indexOf('    // Girdabın kolları'), parca.indexOf('    // Altı halkada bir'));
  parca = parca
    .replace("name: 'Whirl', icon: '🍥', polar: true, theme: 'india',",
      "name: 'Whirl', icon: '🍥', polar: true, theme: 'india',\n" +
      "    // 9 Aralık: dolgu biçimi kapalı, eşya seyrek, her kol tek yükseklik.\n" +
      "    // Kolların üstüne halka ya da sıra dolgusu binince kol yer yer\n" +
      "    // kesiliyordu; yüksekliği halkadan halkaya değişince de ekranda kol\n" +
      "    // değil dağınık kuleler okunuyordu.\n" +
      "    props: 0.05,\n    noFill: true,")
    .replace(eskiStack,
      "    // Her kol kendi yüksekliğinde: biri alçak, biri orta, biri yüksek.\n" +
      "    stack: (ring, turn) => {\n" +
      "      const arm = Math.round((turn - ring * 0.045) * 3);\n" +
      "      return [2, 1, 3][((arm % 3) + 3) % 3];\n" +
      "    },\n");
  if (!parca.includes('noFill') || parca.includes('ring % 5 === 0')) throw new Error('Whirl yaması tutmadı');
  s = s.slice(0, i) + parca + s.slice(j);
}

fs.writeFileSync(DOSYA, s);
console.log('tamam');

// --- dev, kule ve simge boş zemine ---
// Motif desenlerinde (aşağıdaki liste) dev meyve, kule ve büyük nesne bir
// meyvenin üstüne değil, en az meyve silecek boş zemine konuyor.
const MOTIFLI = ['Ladder', 'Stairs', 'Heart', 'Zone', 'Blast', 'Flipper',
  'Ribs', 'Arrow', 'Lanes', 'Whirl'];
for (const ad of MOTIFLI) {
  const i = s.indexOf(`name: '${ad}'`);
  const satirSonu = s.indexOf('\n', i);
  if (s.slice(satirSonu, satirSonu + 40).includes('motif: true')) continue;
  s = s.slice(0, satirSonu) + '\n    motif: true,' + s.slice(satirSonu);
}
const TOHUM = `// Motifli desende dev, kule ve simge nereye konuyor.
//
// Üçü de rastgele bir meyveyi tohum alıp çevresini siliyordu. Siluetin
// tamamı dolu olan tahtada bu bir oyuk; ekrana sığan motiflerde (kalp,
// ok, yıldız) ise motifin kendisi. 9 Aralık'ta sayıldı: 14. bölümde
// devler elli bir, kuleler yedi parça siliyordu, 29'da simgeler kırk üç
// — Kaan'ın "hep aynı, karışık" dediği görüntünün yarısı buydu, motif
// doğru çizilmiş ama üstü delinmişti.
//
// Motifli desende tohum bir meyve değil boş zemin: yirmi dört rastgele
// hücre deneniyor, çevresinde en az meyve olan seçiliyor. Türü en yakın
// meyveden alıyor, yani dev yine yanındaki motifin renginde. Öteki
// desenlere dokunulmuyor.
function motifTohum(aday, bosluk, spawnUzak) {
  const rastgele = aday[Math.floor(rnd() * aday.length)];
  if (!currentPattern || !currentPattern.motif) return rastgele;
  const hucreler = gridCells();
  let en = null, enSay = Infinity;
  for (let i = 0; i < 24; i++) {
    const h = hucreler[Math.floor(rnd() * hucreler.length)];
    if (Math.hypot(h.x - SPAWN_X, h.z - spawnZ()) < spawnUzak) continue;
    let say = 0;
    for (const f of fruits) if (!f.eaten && Math.hypot(f.x - h.x, f.z - h.z) <= bosluk) say++;
    if (say < enSay) { en = h; enSay = say; }
  }
  if (!en) return rastgele;
  let yakin = null, yd = Infinity;
  for (const f of fruits) {
    if (f.eaten || f.prop || f.bomb) continue;
    const d = Math.hypot(f.x - en.x, f.z - en.z);
    if (d < yd) { yd = d; yakin = f; }
  }
  return yakin ? { x: en.x, z: en.z, type: yakin.type, eaten: false } : rastgele;
}

`;
if (!s.includes('function motifTohum(')) {
  const gi = s.indexOf('function placeGiants() {');
  s = s.slice(0, gi) + TOHUM + s.slice(gi);
  const degis = (eski, yeni, kac) => {
    const n = s.split(eski).length - 1;
    if (n !== kac) throw new Error(`${eski}: ${n}`);
    s = s.split(eski).join(yeni);
  };
  degis('const seed = spots[Math.floor(rnd() * spots.length)];',
        'const seed = motifTohum(spots, CLEAR, 3.4);', 1);
  // Simge ve kule aynı satırı taşıyor; boşlukları kendi BOSLUK'ları.
  const satir = 'const tohum = aday[Math.floor(rnd() * aday.length)];';
  const ilk = s.indexOf(satir), ikinci = s.indexOf(satir, ilk + 1);
  if (ilk < 0 || ikinci < 0) throw new Error('tohum satırı');
  s = s.slice(0, ikinci) + 'const tohum = motifTohum(aday, BOSLUK, 3.4);' + s.slice(ikinci + satir.length);
  s = s.slice(0, ilk) + 'const tohum = motifTohum(aday, BOSLUK, 4.2);' + s.slice(ilk + satir.length);
}
fs.writeFileSync(DOSYA, s);
console.log('tohum tamam');

// Ladder'ın iri payı: devler artık merdiveni silmediği için küçük parça
// arttı ve pay %7.8'e indi (`holemix` sınırı %8). Dikmedeki iri parça on
// iki satırda birden sekiz satırda bire.
{
  const eski = "return !!k && k.part === 0 && r % (LADDER_STEP * 3) === 0; },";
  if (s.includes(eski)) {
    s = s.replace(eski, "return !!k && k.part === 0 && r % (LADDER_STEP * 2) === 0; },");
    fs.writeFileSync(DOSYA, s);
  }
}
