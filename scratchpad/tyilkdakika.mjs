// İlk dakika: yeni oyuncu neyle karşılaşıyor, ilk büyük para ne zaman geliyor?
//
//   node build-www.mjs && node scratchpad/tyilkdakika.mjs
//
// Oyun yeni oyuncuyu günlük ödül penceresiyle karşılıyordu. Kasa daha ilk
// adımdan dolu olduğu için öğreticinin "arabaları Sevkiyat'a götür, para
// oradan geliyor" adımı kendiliğinden kapanıyordu; ilk müdür de 40.000'e
// on altıncı dakikadan önce alınamıyordu. Ölçülen:
//
//   1. İlk açılışta pencere yok, öğretici görünüyor
//   2. Hediye ilk sevkiyattan önce gelmiyor, gelince bir kez geliyor
//   3. Sevkiyat adımı gerçekten görülüyor
//   4. Hediye ilk müdüre yetiyor
//   5. Yarım kalan ilk oturum hediyeyi kaybetmiyor, ikinci günün ödülü aynı
//   6. Eski kayıtlara dokunulmuyor
//   7. Müdür düğmesi 360 piksellik telefonda ekrana sığıyor
import { chromium } from '/opt/node22/lib/node_modules/playwright/index.mjs';
import { createServer } from 'http';
import { readFileSync } from 'fs';

const PORT = 8651;
const srv = createServer((q, r) => {
  const p = q.url === '/' ? '/index.html' : q.url.split('?')[0];
  let b = null;
  try { b = readFileSync('/home/user/holegame/www-tycoon' + p); } catch {}
  if (b) { r.writeHead(200, { 'content-type': p.endsWith('.js') ? 'text/javascript' : 'text/html' }); r.end(b); }
  else { r.writeHead(404); r.end('no'); }
}).listen(PORT);
const br = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium',
  args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });

let fail = 0;
const ok = (c, ad, not = '') => { if (!c) fail++; console.log(`  ${c ? 'OK  ' : 'FAIL'} ${ad}   ${not}`); };

const ac = async kayit => {
  const cx = await br.newContext({ viewport: { width: 412, height: 915 }, locale: 'en-US' });
  const pg = await cx.newPage();
  pg.on('pageerror', e => { fail++; console.log('HATA ' + e); });
  // Yalnızca ilk açılışta yazılıyor: yenilemede oyunun kendi kaydı kalmalı.
  if (kayit) await pg.addInitScript(k => {
    if (!localStorage.getItem('motorworks_save')) localStorage.setItem('motorworks_save', JSON.stringify(k));
  }, kayit);
  await pg.goto(`http://localhost:${PORT}/`, { waitUntil: 'load', timeout: 90000 });
  await hazir(pg);
  return pg;
};
const hazir = async pg => {
  await pg.waitForFunction(() => typeof window.jeProbe === 'function', null, { timeout: 60000 });
  await pg.evaluate(() => window.jeDrawOff(true));
};
// Arayüz turu oyunun kendi karesinden dönüyor; beklenen şey süre değil hâl.
const bak = pg => pg.evaluate(() => {
  const p = window.jeProbe(), t = window.jeTut();
  return { cash: p.cash, total: p.total, tut: t.id, gorunur: t.gorunur, metin: t.metin,
           tip: t.mudurIpucu, ilk: window.jeIlkSevk(), gun: window.jeDaily(),
           pencere: document.getElementById('daily').classList.contains('show') };
});
const adimBekle = (pg, id) => pg.waitForFunction(i => window.jeTut().id === i, id, { timeout: 20000 })
  .then(() => true, () => false);
// `al`dan alıp `birak`a bırak, yük boşalana kadar küçük adımlarla.
const tasi = (pg, al, birak) => pg.evaluate(async ([al, birak]) => {
  window.jeMove(0, 0);
  window.jeWalk(al);
  for (let i = 0; i < 100 && window.jeProbe().carryKind !== al; i++) window.jeStep(0.1);
  window.jeWalk(birak);
  for (let i = 0; i < 50 && window.jeProbe().carry > 0; i++) window.jeStep(0.05);
}, [al, birak]);

console.log('\n1) İlk açılış');
let pg = await ac();
await pg.waitForFunction(() => window.jeTut().gorunur, null, { timeout: 20000 });
let b = await bak(pg);
ok(!b.pencere, 'günlük ödül penceresi yok');
ok(b.tut === 'yuru' || b.tut === 'al', 'öğreticiyle başlıyor', b.tut);
ok(b.cash === 0 && b.ilk.hal === 1, 'kasa boş, hediye bekliyor', `${b.cash} / ${b.ilk.hal}`);

console.log('\n2) Zinciri ilk kez yürümek');
await pg.evaluate(() => { window.jeMove(0, -1); window.jeStep(0.2); window.jeMove(0, 0); });
await tasi(pg, 0, 1);
await adimBekle(pg, 'panel');
await tasi(pg, 1, 2);
ok(await adimBekle(pg, 'araba'), '"arabaları Sevkiyat\'a götür" adımı görülüyor', (await bak(pg)).tut);
b = await bak(pg);
ok(b.cash === 0, 'sevkiyattan önce para yok', `${b.cash}`);
await tasi(pg, 2, 3);
await pg.waitForFunction(() => window.jeIlkSevk().hal === 2, null, { timeout: 20000 });
b = await bak(pg);
ok(Math.abs(b.cash - b.total - b.ilk.tutar) < 1e-6, 'hediye ilk sevkiyatla geldi', `kasa ${b.cash.toFixed(0)}`);
ok(b.total > 0 && b.total < 100, 'hediye kazanç sayılmıyor', `${b.total.toFixed(0)}`);
ok(/18/.test(b.metin) && b.gorunur, 'şerit hediyeyi söylüyor', b.metin);
ok(await adimBekle(pg, 'al2'), 'ardından "parayı harca"', (await bak(pg)).tut);

console.log('\n3) İlk müdür');
const mudur = await pg.evaluate(() => {
  for (let i = 0; i < 4; i++) window.jeBuy(i, 7);      // dördü de 8. seviyeye
  return { cash: window.jeProbe().cash, fiyat: window.jeMgrCost(0) };
});
ok(mudur.cash >= mudur.fiyat, 'hediye, dört istasyonu 8. seviyeye ve ilk müdürü ödüyor',
   `kasa ${mudur.cash.toFixed(0)} / müdür ${mudur.fiyat}`);
ok(await pg.waitForFunction(() => window.jeTut().mudurIpucu === 1, null, { timeout: 20000 })
  .then(() => true, () => false), 'müdür ipucu çıkıyor');

console.log('\n4) Hediye bir kez');
const once = await pg.evaluate(() => { window.jeSave(); return window.jeProbe(); });
await pg.reload({ waitUntil: 'load' }); await hazir(pg);
await pg.evaluate(() => window.jeStep(1));
await pg.waitForTimeout(500);
b = await bak(pg);
ok(b.ilk.hal === 2 && b.cash - once.cash < 1000, 'yeniden açınca tekrar gelmiyor',
   `${once.cash.toFixed(0)} -> ${b.cash.toFixed(0)}`);
await pg.context().close();

console.log('\n5) İlk sevkiyattan önce bırakan, ertesi gün dönen');
pg = await ac();
await pg.evaluate(() => {
  window.jeSave();
  const k = JSON.parse(localStorage.getItem('motorworks_save'));
  k.dayLast -= 1;
  window.jeKayitDur();
  localStorage.setItem('motorworks_save', JSON.stringify(k));
});
await pg.reload({ waitUntil: 'load' }); await hazir(pg);
b = await bak(pg);
ok(b.pencere && b.gun.streak === 2 && b.gun.pay === 36000, 'ikinci günün ödülü eskisi gibi',
   `gün ${b.gun.streak} · ${b.gun.pay}`);
ok(b.ilk.hal === 1, 'hediye hâlâ bekliyor');
await pg.context().close();

console.log('\n6) Eski kayıtlar');
const eski = { cash: 1234, totalEarned: 5e6, lifetime: 0, branches: 0, lvl: [60, 60, 60, 60],
  mgr: [false, false, false, false], buf: [0, 0, 0], pile: [0, 0, 0], tut: 6, tutV: 2, seen: Date.now() };
for (const [ad, k] of [['bugün oynamış', { ...eski, dayLast: null, dayStreak: 3 }],
                       ['günlük ödülden önceki yapım', eski]]) {
  if (k.dayLast === null) k.dayLast = Math.floor((Date.now() - new Date().getTimezoneOffset() * 60000) / 86400000);
  pg = await ac(k);
  await pg.evaluate(() => { window.jeAutoCarry(true); window.jeStep(5); });
  await pg.waitForTimeout(400);
  b = await bak(pg);
  ok(b.ilk.hal === 0 && Math.abs((b.cash - 1234) - (b.total - 5e6)) < 1, `${ad}: hediye yok, kasa yerinde`);
  ok(b.pencere === !k.dayLast, `${ad}: günlük ödül ${k.dayLast ? 'tekrar çıkmıyor' : 'eskisi gibi çıkıyor'}`);
  await pg.context().close();
}

console.log('\n7) Müdür düğmesi dar telefonda');
pg = await ac();
await pg.setViewportSize({ width: 360, height: 740 });
const sag = await pg.evaluate(() => {
  window.jeWipeProgress();
  for (let i = 0; i < 4; i++) window.jeSetLevel(i, 9);
  const satir = [...document.querySelectorAll('.st')];
  return satir.map(s => Math.round(s.getBoundingClientRect().right -
    s.querySelector('.buy.mgr').getBoundingClientRect().right));
});
ok(sag.every(x => x >= 0), 'dört düğme de satırın içinde', `sağda kalan boşluk ${sag.join(', ')}`);
await pg.context().close();

console.log(fail ? `\n${fail} kontrol düştü` : '\nhepsi geçti');
process.exitCode = fail ? 1 : 0;
await br.close(); srv.close();
