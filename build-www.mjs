#!/usr/bin/env node
// CDN'li kaynak HTML'leri (tarayıcıda çift tıklamayla açılan sürümler) alır ve
// Capacitor'ın paketleyeceği, kütüphanesi yerel olan www dizinlerini üretir.
//
//   index.html            -> www/index.html            (Hole:       three + rapier)
//   fruithole/index.html  -> www-fruithole/index.html  (Fruit Hole: three)
//
// Node ile yazılmış, çünkü Windows'ta `bash` her zaman bulunmuyor.
//
//   node build-www.mjs        (veya: npm run build:www)

import { readFileSync, writeFileSync, copyFileSync, mkdirSync, existsSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

const ROOT = dirname(fileURLToPath(import.meta.url));
const r = (...p) => join(ROOT, ...p);

// Bir eşleşme bulunamazsa sessizce yanlış dosya üretmek yerine hata veriyoruz:
// kaynak HTML'deki import satırı değişmişse bunu build sırasında bilmek gerekir.
function swap(text, from, to, label) {
  if (!text.includes(from)) {
    throw new Error(`${label}: beklenen satır bulunamadı -> ${from}`);
  }
  return text.split(from).join(to);
}

// Bulut kayıt: ortak dosya sayfaya gömülüyor, ve özellik ancak
// `play-games.json` o oyun için hazır diyorsa açılıyor. Play Console'da
// "Kayıtlı oyunlar" açılmadan çıkan bir paket, oyuncuya her seferinde hata
// veren bir düğme gösterirdi.
const PLAY_GAMES = JSON.parse(readFileSync(r('play-games.json'), 'utf8'));
const BULUT = readFileSync(r('bulut', 'bulut.js'), 'utf8');
function bulutKoy(html, app) {
  const p = PLAY_GAMES[app];
  html = swap(html, '<script src="../bulut/bulut.js"></script>',
    `<script>\n${BULUT}</script>`, `${app}/index.html (bulut.js)`);
  if (p.bulutKayit && !p.gamesId) {
    throw new Error(`play-games.json: ${app}.bulutKayit true ama gamesId boş.`);
  }
  if (p.bulutKayit) {
    html = swap(html, 'const BULUT_ACIK = false;', 'const BULUT_ACIK = true;',
      `${app}/index.html (BULUT_ACIK)`);
  }
  console.log(`${app}: bulut kayıt ${p.bulutKayit ? 'AÇIK' : 'kapalı (play-games.json)'}.`);
  return html;
}

// ---- Hole -> www/ ----
mkdirSync(r('www'), { recursive: true });
let hole = readFileSync(r('index.html'), 'utf8');
hole = swap(hole,
  '"three": "https://esm.sh/three@0.161.0"',
  '"three": "./three.module.js"', 'index.html');
hole = swap(hole,
  "from 'https://esm.sh/@dimforge/rapier3d-compat@0.14.0'",
  "from './rapier.es.js'", 'index.html');
writeFileSync(r('www', 'index.html'), hole);
console.log('www/index.html güncellendi (Hole).');

// ---- Fruit Hole -> www-fruithole/ ----
mkdirSync(r('www-fruithole'), { recursive: true });
let fruit = readFileSync(r('fruithole', 'index.html'), 'utf8');
fruit = swap(fruit,
  '"three": "https://esm.sh/three@0.161.0"',
  '"three": "./three.module.js"', 'fruithole/index.html');

// Reklamlar: test mi, gerçek mi.
//
// Kendi canlı reklamına tıklamak AdMob hesabını kapattırıyor, bu yüzden
// kaynak dosyada ADS_TESTING her zaman true kalıyor — tarayıcıda açtığında
// da, sıradan bir derlemede de test reklamı geliyor. Gerçek reklamlar
// yalnızca LIVE_ADS=1 ile açılıyor, yani `npm run release:fruithole` ile.
//
// Bu eskiden elle çevrilen bir sabitti ve iki yönde de tuzaktı: açık
// unutulursa üretim sürümü hiç gelir getirmiyor, kapalı unutulursa kendi
// reklamına tıklayıp hesabı yakıyorsun. İkisini de "hatırlamak" tutuyordu.
// Artık hangi komutu çalıştırdığın belirliyor ve derleme çıktısı hangisini
// ürettiğini her seferinde yazıyor — unutulacak bir şey kalmıyor.
// Sürüm yazısı: menünün köşesinde hangi derlemenin telefonda olduğunu
// gösteriyor. Kaynakta 'dev' yazıyor, gerçek numara buradan, tek doğru
// kaynaktan — app-version.json'dan — giriyor. İki yere elle yazılsaydı
// er geç ayrışırdı ve "güncelleme indi mi" sorusunu yanlış yanıtlardı;
// tam da o soruyu çözmek için konulmuş bir yazı için en kötü hata bu.
const V = JSON.parse(readFileSync(r('app-version.json'), 'utf8')).fruithole;
fruit = swap(fruit, "const APP_VERSION = 'dev';",
  `const APP_VERSION = '${V.versionName} (${V.versionCode})';`,
  'fruithole/index.html (APP_VERSION)');

const LIVE_ADS = process.env.LIVE_ADS === '1';
if (LIVE_ADS) {
  fruit = swap(fruit, 'const ADS_TESTING = true;', 'const ADS_TESTING = false;',
    'fruithole/index.html (LIVE_ADS)');
}

// Başlangıç bölümü: yalnızca telefonda bir bölümü ölçmek için.
//
//   cross-env START_LEVEL=24 npm run apk:fruithole
//
// Yirmi dördüncü bölümün telefonda takılıp takılmadığını görmek için yirmi üç
// bölüm oynamak gerekiyordu; kaydı elle kurcalamak da mağaza sürümünde mümkün
// değil, o derleme hata ayıklamaya kapalı. Bayrak sürüm yazısına da giriyor,
// çünkü ekranda hangi derlemenin olduğu karışırsa ölçüm de karışır.
const START_LEVEL = parseInt(process.env.START_LEVEL || '0', 10);
if (START_LEVEL > 0) {
  fruit = swap(fruit, 'const START_LEVEL = 0;', `const START_LEVEL = ${START_LEVEL};`,
    'fruithole/index.html (START_LEVEL)');
  fruit = fruit.replace(`const APP_VERSION = '${V.versionName} (${V.versionCode})';`,
    `const APP_VERSION = '${V.versionName} — test L${START_LEVEL}';`);
}
writeFileSync(r('www-fruithole', 'index.html'), bulutKoy(fruit, 'fruithole'));

// menu-bg.png deliberately does NOT travel with the build any more.
//
// It was the painted menu backdrop, added in a2741de and replaced in
// 1052e99 by the live 3D diorama the menu shows now. The image stopped
// being referenced by anything at that point, but this line kept copying
// it, so every bundle since has carried 96KB that nothing loads. The
// source file stays in fruithole/assets/ in case the painted look is ever
// wanted again; it just is not shipped.

if (existsSync(r('www', 'three.module.js'))) {
  copyFileSync(r('www', 'three.module.js'), r('www-fruithole', 'three.module.js'));
} else {
  console.warn('UYARI: www/three.module.js yok, www-fruithole/ kütüphanesiz kaldı.');
}
console.log(LIVE_ADS
  ? 'www-fruithole/index.html güncellendi (Fruit Hole) — REKLAMLAR GERÇEK. Bu derlemeyi kendi telefonunda oynama, kendi reklamına tıklamak hesabı kapattırır.'
  : 'www-fruithole/index.html güncellendi (Fruit Hole) — reklamlar test.');
if (START_LEVEL > 0) {
  console.log(`UYARI: bu bir TEST derlemesi — oyun ${START_LEVEL}. bölümden ` +
    'açılıyor ve ilerleme kaydedilmiyor. Mağazaya bunu yükleme.');
}

// ---- Slice Rush -> www-slicer/ ----
mkdirSync(r('www-slicer'), { recursive: true });
let slicer = readFileSync(r('slicer', 'index.html'), 'utf8');
slicer = swap(slicer,
  '"three": "https://esm.sh/three@0.161.0"',
  '"three": "./three.module.js"', 'slicer/index.html');

// Sürüm yazısı ve reklam anahtarı, Fruit Hole'daki ile aynı gerekçeyle.
//
// Bu iki satır burada yoktu ve ikisi de sessiz kaybediyordu: LIVE_ADS yalnızca
// Fruit Hole'u çeviriyordu, yani `npm run aab:slicer` ile üretilen bir mağaza
// paketi **test reklamı** taşıyor ve hiç gelir getirmiyordu. Derleme başarılı
// olduğu için bunu ancak AdMob panelinde aylar sonra sıfır görerek fark
// ederdin.
const SV = JSON.parse(readFileSync(r('app-version.json'), 'utf8')).slicer;
slicer = swap(slicer, "const APP_VERSION = 'dev';",
  `const APP_VERSION = '${SV.versionName} (${SV.versionCode})';`,
  'slicer/index.html (APP_VERSION)');
if (LIVE_ADS) {
  slicer = swap(slicer, 'const ADS_TESTING = true;', 'const ADS_TESTING = false;',
    'slicer/index.html (LIVE_ADS)');
}
// Tablo kimliği dolu, proje kimliği boşsa giriş telefonda sessizce düşüyor:
// oyuncu düğmeyi görüyor, basıyor ve hiçbir şey açılmıyor.
if (/const LEADERBOARD_ID = '[^']+';/.test(slicer) && !PLAY_GAMES.slicer.gamesId) {
  throw new Error('slicer/index.html LEADERBOARD_ID dolu ama play-games.json slicer.gamesId boş.');
}
writeFileSync(r('www-slicer', 'index.html'), bulutKoy(slicer, 'slicer'));

if (existsSync(r('www', 'three.module.js'))) {
  copyFileSync(r('www', 'three.module.js'), r('www-slicer', 'three.module.js'));
} else {
  console.warn('UYARI: www/three.module.js yok, www-slicer/ kütüphanesiz kaldı.');
}
console.log(LIVE_ADS
  ? 'www-slicer/index.html güncellendi (Slice Rush) — REKLAMLAR GERÇEK. Bu derlemeyi kendi telefonunda oynama, kendi reklamına tıklamak hesabı kapattırır.'
  : 'www-slicer/index.html güncellendi (Slice Rush) — reklamlar test.');

// ---- Motor Works -> www-tycoon/ ----
mkdirSync(r('www-tycoon'), { recursive: true });
let tycoon = readFileSync(r('tycoon', 'index.html'), 'utf8');
tycoon = swap(tycoon,
  '"three": "https://esm.sh/three@0.161.0"',
  '"three": "./three.module.js"', 'tycoon/index.html');

// Sürüm yazısı: menünün altında, hangi derlemenin telefonda olduğunu
// söylüyor. Burada yoktu ve "bu güncel sürüm mü" sorusunun başka bir
// cevabı yok — telefondaki paketin numarasını dışarıdan görmenin yolu
// yok, ve yanlış cevap "düzeltme gelmemiş" ile "düzeltme işe yaramamış"
// arasındaki farkı kaybettiriyor.
const TV = JSON.parse(readFileSync(r('app-version.json'), 'utf8')).tycoon;
tycoon = swap(tycoon, "const APP_VERSION = 'dev';",
  `const APP_VERSION = '${TV.versionName} (${TV.versionCode})';`,
  'tycoon/index.html (APP_VERSION)');

// Motor Works'te de aynı reklam anahtarı var ve o da çevrilmiyordu.
if (LIVE_ADS) {
  tycoon = swap(tycoon, 'const ADS_TESTING = true;', 'const ADS_TESTING = false;',
    'tycoon/index.html (LIVE_ADS)');
}
writeFileSync(r('www-tycoon', 'index.html'), bulutKoy(tycoon, 'tycoon'));

if (existsSync(r('www', 'three.module.js'))) {
  copyFileSync(r('www', 'three.module.js'), r('www-tycoon', 'three.module.js'));
} else {
  console.warn('UYARI: www/three.module.js yok, www-tycoon/ kütüphanesiz kaldı.');
}
console.log(LIVE_ADS
  ? 'www-tycoon/index.html güncellendi (Motor Works) — REKLAMLAR GERÇEK.'
  : 'www-tycoon/index.html güncellendi (Motor Works) — reklamlar test.');

console.log('\nSonra:');
console.log('  npm run sync:hole        # Hole');
console.log('  npm run sync:fruithole   # Fruit Hole');
console.log('  npm run sync:slicer      # Slice Rush');
console.log('  npm run sync:tycoon      # Motor Works');
