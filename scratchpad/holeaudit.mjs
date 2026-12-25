// Üretim öncesi geniş tarama: bir yerde hata fırlatıyor mu, bir yerde
// takılıyor mu?
//
//   node build-www.mjs && node scratchpad/holeaudit.mjs
//
// Şimdiye kadarki testler tek tek özellikleri ölçüyordu — boyut kapısı,
// reklam yerleşimi, günlük meydan okuma. Hiçbiri "her yeri gez, bir şey
// patlıyor mu" sorusunu sormuyordu. Kapalı testte 12 kişi vardı ve iki hatayı
// ancak birinin telefon fotoğrafı yakaladı; üretimde o 12 kişi milyon olabilir
// ve orada bir çökme yorum ve iade demek.
//
// Burada aranan şey doğruluk değil, **sağlamlık**: sıfırdan kurulmuş bir
// profille bütün ekranlar açılıyor mu, 19 desenin hepsi kuruluyor mu, ve
// bunların hiçbirinde konsola bir istisna düşüyor mu.

import { chromium } from '/opt/node22/lib/node_modules/playwright/index.mjs';
import { createServer } from 'http';
import { readFileSync } from 'fs';

const srv = createServer((q, r) => {
  const p = q.url === '/' ? '/index.html' : q.url.split('?')[0];
  try {
    const b = readFileSync('/home/user/holegame/www-fruithole' + p);
    r.writeHead(200, { 'content-type': p.endsWith('.js') ? 'text/javascript' : 'text/html' });
    r.end(b);
  } catch { r.writeHead(404); r.end('no'); }
}).listen(8215);

const br = await chromium.launch({
  executablePath: '/opt/pw-browsers/chromium',
  args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'],
});

const fails = [];
const errs = [];
const check = (ok, what, saw) => {
  console.log(`  ${ok ? 'OK  ' : 'FAIL'} ${what}${saw === undefined ? '' : `   ${saw}`}`);
  if (!ok) fails.push(what);
};

// Sıfırdan kurulmuş bir telefon: hiçbir kayıt yok, hiçbir şey satın
// alınmamış, hiçbir bölüm geçilmemiş. Yeni oyuncunun gördüğü şey bu ve
// geliştirirken en az bakılan hal.
const ctx = await br.newContext({ viewport: { width: 412, height: 915 } });
const pg = await ctx.newPage();
pg.on('pageerror', e => errs.push('sayfa: ' + String(e)));
// favicon hariç: tarayıcı onu kendiliğinden istiyor, oyun istemiyor, ve
// Capacitor kabuğunda böyle bir istek zaten olmuyor. Test sunucusunun
// gürültüsünü hata diye saymak, gerçek bir hata çıktığında onu görmeyi
// zorlaştırmaktan başka işe yaramaz.
pg.on('console', m => {
  if (m.type() !== 'error') return;
  if (/favicon\.ico/.test(m.text() + m.location().url)) return;
  errs.push('konsol: ' + m.text());
});
pg.on('response', r => {
  if (r.status() >= 400 && !/favicon\.ico/.test(r.url())) {
    errs.push(`HTTP ${r.status()} ${r.url()}`);
  }
});

// Yük altında SwiftShader'ın bağlamı açılışta bir saniyeliğine kopabiliyor.
// Oyun o zaman kendini duraklatıyor (doğru davranış) ve aşağıdaki kapılar
// bunu "ilk bölüm başlamadı" diye okuyordu. Bağlamı kopan açılış ölçüm
// sayılmıyor: kayıt silinip baştan açılıyor.
for (let deneme = 1; ; deneme++) {
  await pg.goto('http://localhost:8215/', { waitUntil: 'load', timeout: 90000 });
  await pg.waitForFunction(() => window.fruitHoleProbe, null, { timeout: 60000 });
  await pg.waitForTimeout(3000);
  if (!(await pg.evaluate(() => window.fruitHoleGl().logged))) break;
  if (deneme === 4) { check(false, 'ÖLÇÜM YAPILAMADI: bağlam dört açılışta da koptu'); break; }
  console.log(`  açılış ${deneme}: WebGL bağlamı koptu, baştan açılıyor`);
  await pg.evaluate(() => localStorage.clear());
}

// Yeni oyuncunun gördüğü ilk ekran.
//
// Eskiden burada günlük ödül ekranı vardı — oyun oynanmadan önce. "Day 1
// streak" hiçbir şeyin serisi, 35 muz henüz görülmemiş bir dükkânın parası,
// ve en üstteki yeşil düğme oyunun ilk isteğini bir reklam izlemek yapıyordu.
// Artık oyuncu bir şey bitirene kadar beklıyor; ödül kaybolmuyor, ertesi
// açılışta bir anlamı olduğu yerde duruyor.
//
// Menü de aynı yola girdi: yeni oyuncu dokunmadan ilk bölümün içinde.
console.log('\n1. sıfırdan kurulum');
check(!(await pg.isVisible('#daily')), 'ilk açılışta günlük ödül ekranı YOK');
check(await pg.evaluate(() => window.fruitHoleWhere().state === 'playing'),
  'dokunmadan ilk bölüm başlıyor');
check(!(await pg.isVisible('#menu')), 'menü önde değil');
check(await pg.evaluate(() => window.__fa.some(([n, p]) => n === 'level_start' && p.level === 1)),
  'level_start gidiyor');
// Saat ilk hamleyi bekliyor: oyuncu "Oyna"ya basmadı.
const saat = () => pg.evaluate(() => window.fruitHoleWhere().timeLeft);
const hamle = () => pg.evaluate(() => window.__fa.filter(([n]) => n === 'first_move').length);
await pg.waitForTimeout(3000);
const saat0 = await saat();
await pg.waitForTimeout(3000);
check(await saat() === saat0, 'dokunulmadan saat işlemiyor', `${saat0}sn`);
check(await hamle() === 0, 'dokunulmadan first_move gitmiyor');
await pg.mouse.move(206, 600);
await pg.mouse.down();
await pg.mouse.move(206, 500, { steps: 4 });
await pg.waitForFunction(() => window.__fa.some(([n]) => n === 'first_move'), null, { timeout: 15000 }).catch(() => {});
await pg.waitForTimeout(3000);
await pg.mouse.up();
check(await saat() < saat0, 'ilk hamleyle saat başlıyor', `${saat0} -> ${await saat()}sn`);
check(await hamle() === 1, 'first_move bir kez gidiyor', String(await hamle()));
// Menü kaybolmadı: duraklat ekranından ulaşılıyor.
await pg.click('#pauseBtn');
await pg.click('#pauseMenu');
await pg.waitForTimeout(600);
check(await pg.isVisible('#playBtn'), 'duraklat ekranından menüye çıkılıyor');
// Menü sahnesi de kurulmuş olmalı. showMenu() bir zamanlar yalnızca günlük
// ekranı kapatılınca çağrılıyordu, yani o ekranın çıkmadığı her açılışta
// menünün arkasında 1. bölümün tarlası duruyordu.
check(await pg.evaluate(() => window.fruitHoleWhere().state === 'menu'),
  'menü sahnesi kuruldu');
const ver = (await pg.textContent('#verTag') || '').trim();
check(/^v?\d/.test(ver) || ver === 'dev', 'sürüm yazısı var', ver);
const purse0 = await pg.evaluate(() => window.fruitHoleWallet());
check(Object.values(purse0).every(v => v === 0), 'yeni oyuncunun kesesi boş',
  JSON.stringify(purse0));

// Bütün ekranlar açılıp kapanıyor mu? Bir tanesi açılmazsa oyuncu orada
// sıkışır ve geri dönüş yolu yoktur.
console.log('\n2. her ekran açılıp kapanıyor');
const screens = [
  ['levelsBtn', 'levels', 'levelsClose'],
  ['upgBtn', 'upgrades', 'upgClose'],
  ['goalsBtn', 'goals', 'goalsClose'],
  ['awardsBtn', 'goals', 'goalsClose'],
];
for (const [btn, screen, close] of screens) {
  await pg.click('#' + btn);
  await pg.waitForTimeout(500);
  const open = await pg.evaluate(s => document.getElementById(s).classList.contains('show'), screen);
  await pg.evaluate(c => { const e = document.getElementById(c); if (e) e.click(); }, close);
  await pg.waitForTimeout(400);
  const shut = await pg.evaluate(s => !document.getElementById(s).classList.contains('show'), screen);
  check(open && shut, `${btn} açılıp kapanıyor`);
}
check(await pg.isVisible('#playBtn'), 'ekranlardan sonra menüye dönülüyor');

// Bütün desenler kuruluyor mu? Ondokuz desen var ve bir tanesi bir istisna
// fırlatırsa oyuncu o bölüme geldiğinde oyun duruyor — kapalı testte kimse
// 45. bölümün ötesine geçmedi, yani orası hiç görülmedi.
console.log('\n3. bütün desenler kuruluyor');
const bad = [];
const stats = [];
// 1-40 tek tek, sonra 120'ye kadar üçer üçer.
//
// Kırkta duruyordu ve tur çevirmeleri orada bitmiyor: `tier()` yirmi
// dört bölümde bir artıyor, yani 2. tur 49'da, 3. tur 73'te
// başlıyor. Kaan'ın kendi kaydı 90'ın üstünde — yani oyunun en çok
// oynanan bandı, hiçbir ölçümün kurmadığı banttı. Çok ileri bölümler
// (100, 250, 999) aşağıda zaten var ama onlar üç örnek, tarama değil.
const BOLUMLER = [];
for (let n = 1; n <= 40; n++) BOLUMLER.push(n);
for (let n = 43; n <= 120; n += 3) BOLUMLER.push(n);
for (const lvl of BOLUMLER) {
  const before = errs.length;
  const r = await pg.evaluate((n) => {
    const p = window.fruitHoleProbe(n);
    const g = window.fruitHoleGrow();
    const o = window.fruitHoleOrder();
    return { pattern: p.pattern, fruit: p.fruit, seconds: p.seconds, left: g.left,
             mission: o.mission };
  }, lvl);
  if (errs.length > before) bad.push(`${lvl} (${r.pattern})`);
  if (!r.fruit || !r.left) bad.push(`${lvl} (${r.pattern}) boş tarla`);
  // Alt sınır görev tipine göre. Rush bölümünde saat **bilerek** kısa
  // başlıyor (12 saniye) ve yenen her meyveyle doluyor; oradaki 20 saniyelik
  // eşik, tasarımı hata sanardı. Eşiğin varlık sebebi duruyor: kazayla
  // saniyelere inmiş bir saat hâlâ yakalanıyor.
  const enAz = r.mission === 'rush' ? 8 : 20;
  if (!r.seconds || r.seconds < enAz) bad.push(`${lvl} (${r.pattern}) saat ${r.seconds}sn`);
  stats.push(r);
}
check(bad.length === 0, '1-120 arası her bölüm kuruldu, tarlası ve saati var',
  bad.length ? bad.join(', ') : `${stats.length} bölüm`);

const names = [...new Set(stats.map(s => s.pattern))];
check(names.length >= 19, 'ondokuz desenin hepsi göründü', `${names.length} desen`);

// Oyunun bittiği yer yok: 200. bölüm de kurulabiliyor mu? Desenler mod ile
// döndüğü için kurulmalı, ama satır sayısı ve büyüme oranı orada da makul
// kalmalı — sonsuz bir oyunda hiç bakılmayan yer burası.
console.log('\n4. çok ileri bölümler');
for (const n of [100, 250, 999]) {
  const before = errs.length;
  const r = await pg.evaluate((lvl) => {
    const p = window.fruitHoleProbe(lvl);
    return { pattern: p.pattern, fruit: p.fruit, seconds: p.seconds };
  }, n);
  // 100, 250 ve 999'un hiçbiri rush değil (hepsi 10'a bölünüyor ya da
  // sonu 5 değil), yani buradaki eşik olduğu gibi kalıyor.
  check(errs.length === before && r.fruit > 0 && r.seconds > 20,
    `${n}. bölüm kuruluyor`, `${r.pattern}, ${r.fruit} meyve, ${r.seconds}sn`);
}

// Bir bölümü baştan sona oyna: düşme, yeme, bitiş ekranı, sandık, sonraki
// bölüm. Zincirin herhangi bir halkası kopsa oyuncu ilerleyemez.
console.log('\n5. bir bölümün tam turu');
await pg.evaluate(() => { localStorage.setItem('fruithole_level', '1'); });
await pg.reload({ waitUntil: 'load' });
await pg.waitForFunction(() => window.fruitHoleProbe, null, { timeout: 30000 });
// Yalnızca ekran gerçekten açıksa tıkla. `if (d) d.click()` gizli düğmeye de
// basıyor ve işleyici ekranın görünürlüğüne bakmadan ödülü alıyordu; test
// böylece günlük ödülü sessizce tüketip sonraki bölümde "çıkmıyor" diyordu.
if (await pg.isVisible('#daily')) {
  await pg.click('#dailyBtn');
}
await pg.waitForTimeout(2500);
check(await pg.evaluate(() => window.fruitHoleWhere().state === 'playing'), 'bölüm başladı');
await pg.evaluate(() => window.fruitHoleClear());
await pg.waitForTimeout(1500);
check(await pg.isVisible('#overlay'), 'bitiş ekranı geldi');
check(await pg.isVisible('#chest'), 'sandık düştü');
await pg.click('#chest');
await pg.waitForTimeout(800);
const purseChest = await pg.evaluate(() => window.fruitHoleWallet());
check(Object.values(purseChest).some(v => v > 0), 'sandık meyve verdi',
  JSON.stringify(purseChest));
const lvlAfter = await pg.evaluate(() => localStorage.getItem('fruithole_level'));
check(lvlAfter === '2', 'bölüm ilerledi', `bölüm ${lvlAfter}`);
await pg.evaluate(() => document.getElementById('actionBtn').click());
await pg.waitForTimeout(2500);
check(await pg.evaluate(() => window.fruitHoleWhere().state === 'playing'), 'sonraki bölüm başladı');

// Bir bölüm bitirildikten sonra: ödül artık bir anlam taşıyor ve çıkmalı.
console.log('\n6. ikinci açılış');
await pg.evaluate(() => { const b = document.getElementById('toMenuBtn'); if (b) b.click(); });
await pg.waitForTimeout(600);
await pg.reload({ waitUntil: 'load' });
await pg.waitForFunction(() => window.fruitHoleProbe, null, { timeout: 30000 });
await pg.waitForTimeout(1600);
check(await pg.isVisible('#daily'), 'oynadıktan sonraki açılışta günlük ödül çıkıyor');
check(await pg.evaluate(() => window.fruitHoleWhere().state === 'menu'),
  'bölüm geçmiş oyuncu menüyle açılıyor, bölüm kendiliğinden başlamıyor');
const order = await pg.evaluate(() => {
  const d = document.getElementById('daily');
  const ids = [...d.querySelectorAll('button')].map(b => b.id);
  return ids;
});
check(order.indexOf('dailyBtn') < order.indexOf('daily2x'),
  'bedava olan düğme önce geliyor, reklam olan sonra', order.join(' > '));

// Aynı kanca iki kez tanımlanmış mı — kaynağa bakan, tarayıcısız bir
// kontrol. Motor Works'te tam bu oldu (`jeCarryMax`): ikinci tanım
// birincisini eziyor, sayı bekleyen ölçüm dizi alıyor, bütün tablo NaN
// basıyor ve kapılar NaN karşılaştırmasıyla geçtiği için takımda "OK"
// yazıyordu. Burada 144 kanca var; elle bakılacak bir liste değil.
const kaynak = readFileSync('/home/user/holegame/fruithole/index.html', 'utf8');
const tanimlar = [...kaynak.matchAll(/^window\.(fruitHole[A-Za-z0-9]*)\s*=/gm)]
  .map(m => m[1]);
const ikiKez = [...new Set(tanimlar.filter((n, i) => tanimlar.indexOf(n) !== i))];
console.log(`\n${tanimlar.length} kanca · iki kez yazılan ${ikiKez.length}`);
check(ikiKez.length === 0, 'her kanca bir kez tanımlanmış', ikiKez.join(', '));

// Tanımlanmış ama hiç çağrılmayan işlev var mı?
//
// Aynı aileden bir kontrol ve aynı sebeple: **yazılmış ama ölü** olan şey
// kendini göstermiyor. Üçü birden çıktı ve biri zararsız değildi —
// `freeGeoms`, bölüm geçişinde geometriyi GPU'dan bırakmak için yazılmış,
// başındaki yorum sızıntıyı anlatıyor (1. bölümde 13 geometri, 30'da 282,
// 60'ta 572) ve **hiçbir yerden çağrılmıyordu**. Sızıntı başka türlü
// kapandı (`buildHole` artık bir kez kuruluyor), ama okuyan biri için o
// yorum "bu iş yapılıyor" diyordu. Ötekiler `benekTip` ve `iconInner`.
//
// Tarama kaba ve kasten öyle: adı kaynakta bir kezden çok geçiyorsa
// kullanılıyor sayılıyor. 424 işlevde üç tane buldu ve üçü de gerçekten
// ölüydü, yani yanlış alarmı yok.
const islevler = [...new Set([...kaynak.matchAll(/^\s*function ([A-Za-z_$][\w$]*)\s*\(/gm)]
  .map(m => m[1]))];
const olu = islevler.filter(n =>
  (kaynak.match(new RegExp(`\\b${n}\\b`, 'g')) || []).length <= 1);
console.log(`${islevler.length} işlev · hiç çağrılmayan ${olu.length}`);
check(olu.length === 0, 'tanımlanan her işlev kullanılıyor', olu.join(', '));

// Aynı tarama sabitler için. `WATER` böyle bulundu: tarlanın çevresindeki
// turkuaz suyun düz rengi, dalga dokusu yazıldıktan sonra kimsenin
// kullanmadığı bir satır olarak kaldı. Yalnızca BÜYÜK_HARFLİ adlara
// bakılıyor — yerel bir `const` zaten dar bir kapsamda ve okunur.
const sabitler = [...new Set([...kaynak.matchAll(/^const ([A-Z][A-Z0-9_]{2,})\s*=/gm)]
  .map(m => m[1]))];
const oluSabit = sabitler.filter(n =>
  (kaynak.match(new RegExp(`\\b${n}\\b`, 'g')) || []).length <= 1);
console.log(`${sabitler.length} sabit · hiç kullanılmayan ${oluSabit.length}`);
check(oluSabit.length === 0, 'tanımlanan her sabit kullanılıyor', oluSabit.join(', '));

console.log('\nhatalar: ' + (errs.length ? '\n  ' + errs.join('\n  ') : 'yok'));
console.log(fails.length || errs.length
  ? `\n${fails.length} kontrol düştü, ${errs.length} istisna`
  : '\nhepsi geçti');
await br.close();
srv.close();
process.exit(fails.length || errs.length ? 1 : 0);
