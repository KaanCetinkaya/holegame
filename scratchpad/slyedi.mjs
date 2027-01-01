// 7 gün ödülü: yedi ayrı günde günlük ödülü alana Ejder görünümü.
//
//   node build-www.mjs && node scratchpad/slyedi.mjs [--kare]
//
// Bozulursa bunu ancak yedinci gününe gelmiş bir oyuncu görürdü. Saat
// sahte; her "gün" oyunun kendi takvim yolundan geçiyor. Ölçülen:
//   1. Aralıklı yedi gün sayılıyor, aynı gün iki kez sayılmıyor
//   2. Ejder altıncı günde kapalı, yedincide açık; takılıyor, kalıyor
//   3. Uygulama hiç kapanmadan gün dönünce ödül çıkıyor: menüde beklerken,
//      ve tur ortasında döndüyse menüye varınca; geri tuşuyla kapatılan
//      ekran aynı gün menüde yeniden açılmıyor
//   4. Eski serisi olan kaldığı yerden, yedisi dolu olan Ejder'le açılıyor
//   5. Dokuz dilde metin var ve ekran taşmıyor
import { chromium } from '/opt/node22/lib/node_modules/playwright/index.mjs';
import { createServer } from 'http';
import { readFileSync, mkdirSync } from 'fs';

const KARE = process.argv.includes('--kare');
if (KARE) mkdirSync('/tmp/yedi', { recursive: true });
const srv = createServer((q, r) => {
  const p = q.url === '/' ? '/index.html' : q.url.split('?')[0];
  try {
    const b = readFileSync('/home/user/holegame/www-slicer' + p);
    r.writeHead(200, { 'content-type': p.endsWith('.js') ? 'text/javascript' : 'text/html' });
    r.end(b);
  } catch { r.writeHead(404); r.end('no'); }
}).listen(8753);

const br = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium',
  args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });
let fail = 0;
const ok = (c, ad, not = '') => { if (!c) fail++; console.log(`  ${c ? 'OK  ' : 'FAIL'} ${ad}   ${not}`); };
const hatalar = [];
const GUN = 86400000;

async function ac(kayit = {}, boy = { width: 412, height: 915 }) {
  const ctx = await br.newContext({ viewport: boy, locale: 'en-US', deviceScaleFactor: KARE ? 2 : 1 });
  const pg = await ctx.newPage();
  pg.on('pageerror', e => hatalar.push(String(e).split('\n')[0]));
  await pg.addInitScript(kv => {
    // Saat gerçek saatin kaydırılmışı; kaydırma yeniden yüklemede de duruyor.
    const D = Date, kay = () => +(localStorage.getItem('test_kay') || 0);
    window.Date = class extends D {
      constructor(...a) { if (a.length) super(...a); else super(D.now() + kay()); }
      static now() { return D.now() + kay(); }
    };
    if (localStorage.getItem('kuruldu')) return;
    localStorage.setItem('kuruldu', '1');
    for (const [k, v] of Object.entries(kv)) localStorage.setItem(k, JSON.stringify(v));
  }, kayit);
  await pg.goto('http://localhost:8753/', { waitUntil: 'load', timeout: 90000 });
  await hazir(pg);
  return pg;
}
const hazir = async pg => {
  await pg.waitForFunction(() => typeof window.sliceDaily === 'function', null, { timeout: 60000 });
  if (!KARE) await pg.evaluate(() => window.sliceDrawOff(true));
  // Bölüm geçmemiş oyuncu menüsüz açılıyor (`slilk`); ödül menüde.
  await pg.evaluate(() => { if (window.sliceProbe().state !== 'menu') window.sliceMenu(); });
};
const ileri = (pg, gun) => pg.evaluate(ms =>
  localStorage.setItem('test_kay', String(+(localStorage.getItem('test_kay') || 0) + ms)), gun * GUN);
const yenile = async pg => { await pg.reload({ waitUntil: 'load' }); await hazir(pg); };
const gunluk = pg => pg.evaluate(() => window.sliceDaily());
const ejder = pg => pg.evaluate(() => window.sliceLooks().liste.find(l => l.id === 'dragon').acik);
const kare = (pg, ad) => KARE ? pg.screenshot({ path: `/tmp/yedi/${ad}.png` }) : null;
const donus = pg => pg.evaluate(() => document.dispatchEvent(new Event('visibilitychange')));

async function yediGun() {
  const a = await ac();
  console.log('\n1-2) Aralıklı yedi gün');
  const alinan = [];
  // Art arda, bir gün ve beş gün atlayarak: toplam yedi ziyaret.
  for (const [i, ara] of [0, 1, 2, 1, 5, 1, 3].entries()) {
    if (ara) { await ileri(a, ara); await yenile(a); }
    const d = await gunluk(a);
    if (i === 0) await kare(a, '1-gun1');
    if (i === 3) await kare(a, '2-gun4');
    if (i === 6) await kare(a, '3-gun7');
    alinan.push(d.open ? d.pay - d.hediye : 0);
    if (i === 6) {
      ok(!(await ejder(a)), 'altı gün alınmışken Ejder kapalı');
      const n = await a.evaluate(() => window.sliceHatirlat().body);
      ok(/Dragon/.test(n) && !/\{/.test(n), 'yedinci günün bildirimi bıçağı söylüyor', n);
    }
    await a.click('#dOk');
    if (i === 2) {
      await yenile(a);
      ok(!(await gunluk(a)).open, 'aynı gün ikinci kez çıkmıyor');
    }
  }
  ok(alinan.join() === '30,45,65,95,140,200,300', 'atlanan günler sayacı geri almıyor', alinan.join());
  ok(await ejder(a), 'yedinci gün Ejder açıldı');
  ok(await a.isVisible('[data-look="dragon"]'), 'koleksiyon kendiliğinden açıldı');
  await a.waitForTimeout(300); await kare(a, '4-koleksiyon');
  await a.click('[data-look="dragon"]');
  await a.click('#looksClose');
  if (KARE) { await a.evaluate(() => window.sliceStart(4)); await a.waitForTimeout(2500); await kare(a, '5-oyunda'); }
  const olay = await a.evaluate(() => window.__fa.filter(e => e[0] === 'daily_claim').map(e => e[1].day));
  ok(olay.join() === '7', 'daily_claim olayı gün numarasıyla', olay.join());
  await yenile(a);
  ok((await a.evaluate(() => window.sliceLooks().takili)) === 'dragon', 'yeniden açılışta takılı kalıyor');
  await ileri(a, 4); await yenile(a);
  const d = await gunluk(a);
  ok(d.open && d.pay - d.hediye === 300, 'sekizinci gün hâlâ 300', JSON.stringify(d));
  await kare(a, '6-gun8');
  await a.click('#dOk');
  ok(!(await a.isVisible('[data-look="dragon"]')), 'koleksiyon ikinci kez kendiliğinden açılmıyor');

  console.log('\n3) Uygulama açık kalınca');
  await donus(a);
  ok(!(await gunluk(a)).open, 'aynı gün geri dönünce ekran çıkmıyor');
  await ileri(a, 1); await donus(a);
  ok((await gunluk(a)).open, 'menüde beklerken gün döndü, ödül çıktı');
  await a.click('#dOk');
  await a.evaluate(() => window.sliceStart(1));
  await ileri(a, 1); await donus(a);
  ok(!(await gunluk(a)).open, 'tur ortasında araya girmiyor');
  await a.evaluate(() => { document.getElementById('pauseBtn').click(); document.getElementById('quitBtn').click(); });
  ok((await gunluk(a)).open, 'menüye varınca çıkıyor');
  await a.evaluate(() => { document.getElementById('daily').classList.remove('show');
    document.getElementById('goalsBtn').click(); document.getElementById('goalsClose').click(); });
  ok(!(await gunluk(a)).open, 'kapatılan ekran aynı gün menüde yeniden açılmıyor');
  await a.context().close();
}

async function eskiKayit() {
  console.log('\n4) Eski kayıtlar');
  const bugun = Math.floor(Date.now() / GUN);
  const b = await ac({ slicerush_dayStreak: 3, slicerush_dayLast: bugun - 9 });
  ok((await gunluk(b)).pending === 4, 'üç günlük eski seri dördüncü günden sürüyor');
  await b.context().close();
  const c = await ac({ slicerush_dayStreak: 7, slicerush_dayLast: bugun - 9, slicerush_look: 'dragon' });
  ok(await ejder(c) && (await c.evaluate(() => window.sliceLooks().takili)) === 'dragon', 'yedisi dolu olanın Ejder\'i açık');
  await c.context().close();
  const d = await ac({ slicerush_dayStreak: 2, slicerush_dayLast: bugun - 9, slicerush_look: 'dragon' });
  ok((await d.evaluate(() => window.sliceLooks().takili)) === 'classic', 'hak edilmemiş Ejder klasiğe düşüyor');
  await d.context().close();
}

async function diller() {
  console.log('\n5) Diller, dar ekran');
  const metin = new Set(); const kotu = [];
  const pg = await ac({ slicerush_dayStreak: 3 }, { width: 320, height: 568 });
  for (let i = 0; i < 9; i++) {
    // Dil düğmesi sırayla geziyor; her dil için yeniden yüklemek 27 açılış,
    // iki dakika ediyordu.
    if (i) await pg.evaluate(() => document.getElementById('langBtn').click());
    for (const gun of [3, 6, 7]) {
      await pg.evaluate(g => window.sliceSetDay(2, g), gun);
      const r = await pg.evaluate(() => {
        const e = document.getElementById('daily'), k = document.getElementById('dOk').getBoundingClientRect();
        const h = e.querySelector('h2').getBoundingClientRect();
        return { t: document.getElementById('seriKart').textContent + '|' + document.getElementById('dStreak').textContent,
                 n: window.sliceHatirlat().body,
                 sigdi: e.scrollWidth <= e.clientWidth && k.bottom <= innerHeight && h.top >= 0 &&
                   [...e.querySelectorAll('.day,.card')].every(x => x.scrollWidth <= x.clientWidth + 1) };
      });
      metin.add(r.t);
      if (!r.sigdi || /\{|undefined|l_|seri/.test(r.t + r.n)) kotu.push(`${i}/${gun} ${r.t} ${r.n}`);
      if (gun === 3 && (i === 5 || i === 7)) await kare(pg, `7-dil${i}`);
    }
  }
  ok(metin.size === 27, 'dokuz dilin metinleri ayrı', `${metin.size}/27`);
  ok(!kotu.length, '320×568 ekrana sığıyor, eksik metin yok', kotu.join(' ; '));
  await pg.context().close();
}

await yediGun();
await Promise.all([eskiKayit(), diller()]);

ok(hatalar.length === 0, 'sayfa hatası yok', hatalar.slice(0, 3).join(' | '));
console.log(fail ? `\n${fail} FAIL` : '\nhepsi geçti');
await br.close(); srv.close();
process.exit(fail ? 1 : 0);
