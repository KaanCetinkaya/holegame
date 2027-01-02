// Yedek: tek yol Google Play, ve bu yapımda gerçekten açık mı?
//
// 29 Aralık'a kadar burada elle taşınan bir kod (MW1-…) ölçülüyordu.
// Kaan onu kaldırdı: yedek yalnızca bulut kayıt. Yani bulut bir yapımda
// sessizce kapalı kalırsa oyuncunun **hiç** yedeği yok — ve bunu kimse
// fark etmez, çünkü eksik bir düğme hata vermiyor. Bu dosya onu yakalıyor.
// Buluttaki kaydın doğru gidip geldiği `bulut.mjs`'de ölçülüyor.
//
// Ölçülen:
//   1. Yapım olduğu gibi: telefonda menüde bulut düğmesi var, basınca
//      perde açılıyor, geri tuşu perdeyi kapatıyor ve menü duruyor
//   2. Giriş yapılmamışsa giriş düğmesi çıkıyor, girince buluta yazılıyor
//   3. Kod ekranından hiçbir şey kalmamış
//   4. Eklenti olmayan yerde (tarayıcı) düğme görünmüyor
//   5. Eksik alanlı eski bir kayıt oyunun kendi göç yolundan geçiyor
import { chromium } from '/opt/node22/lib/node_modules/playwright/index.mjs';
import { createServer } from 'http';
import { readFileSync } from 'fs';

const srv = createServer((q, r) => {
  const p = q.url === '/' ? '/index.html' : q.url.split('?')[0];
  let b = null;
  try { b = readFileSync('/home/user/holegame/www-tycoon' + p); } catch {}
  if (b) { r.writeHead(200, { 'content-type': p.endsWith('.js') ? 'text/javascript' : 'text/html' }); r.end(b); }
  else { r.writeHead(404); r.end('no'); }
}).listen(8597);

const br = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium',
  args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });

let fail = 0;
const ok = (c, ad, not = '') => { if (!c) fail++; console.log(`  ${c ? 'OK  ' : 'FAIL'} ${ad}   ${not}`); };

async function ac({ kayit, telefon }) {
  const ctx = await br.newContext({ viewport: { width: 412, height: 915 }, locale: 'en-US' });
  const pg = await ctx.newPage();
  const hata = [];
  pg.on('pageerror', e => hata.push(String(e)));
  await pg.addInitScript(([kayit, telefon]) => {
    if (kayit && !localStorage.getItem('motorworks_save')) localStorage.setItem('motorworks_save', kayit);
    if (!telefon) return;
    window.__yazilan = [];
    let girdi = false;
    window.Capacitor = { isNativePlatform: () => true, Plugins: { PlayGames: {
      isSignedIn: async () => ({ signedIn: girdi }),
      signIn: async o => { if (o && o.silent === false) girdi = true; return { signedIn: girdi }; },
      getPlayer: async () => ({ playerId: 'p1' }),
      addListener: async () => ({ remove() {} }),
      loadSnapshot: async () => ({ snapshot: { name: 'save', data: window.__yazilan.at(-1) || '' } }),
      saveSnapshot: async o => { window.__yazilan.push(o.data); },
      submitScore: async () => {}, showLeaderboard: async () => {},
    } } };
  }, [kayit, telefon]);
  await pg.goto('http://localhost:8597/', { waitUntil: 'load', timeout: 90000 });
  await pg.waitForFunction(() => typeof window.jeProbe === 'function', null, { timeout: 60000 });
  return { ctx, pg, hata };
}
const KAYIT = JSON.stringify({ lvl: [30, 30, 30, 30], mgr: [true, true, true, false], cash: 5e6,
  totalEarned: 2e7, lifetime: 0, branches: 0, seen: Date.now(), tut: 99, tutV: 99 });

console.log('\n1) Telefonda bulut düğmesi');
const t = await ac({ kayit: KAYIT, telefon: true });
await t.pg.evaluate(() => {
  for (const id of ['dOk', 'wOk']) { const e = document.getElementById(id);
    if (e && e.closest('.screen').classList.contains('show')) e.click(); }
  document.getElementById('menuBtn').click();
});
await t.pg.waitForTimeout(400);
const d1 = await t.pg.evaluate(() => {
  const b = document.getElementById('bulutBtn'), r = b.getBoundingClientRect();
  return { menude: !!b.closest('#menu'), gorunur: r.width > 0 && r.height > 0, yazi: b.textContent,
           acik: window.Bulut.durum().acik };
});
ok(d1.acik, 'bulut bu yapımda açık (play-games.json)');
ok(d1.menude && d1.gorunur, 'düğme menüde ve görünüyor', d1.yazi);
const perde = () => t.pg.evaluate(() => ({
  bulut: !!document.querySelector('#bulutPerde.show'),
  menu: document.getElementById('menu').classList.contains('show') }));
await t.pg.evaluate(() => document.getElementById('bulutBtn').click());
await t.pg.waitForTimeout(300);
ok((await perde()).bulut, 'basınca bulut perdesi açılıyor');
await t.pg.goBack({ waitUntil: 'commit' }).catch(() => {});
await t.pg.waitForTimeout(400);
const p1 = await perde();
ok(!p1.bulut && p1.menu, 'geri tuşu perdeyi kapatıyor, menü duruyor', JSON.stringify(p1));

console.log('\n2) Giriş ve kayıt');
await t.pg.evaluate(() => document.getElementById('bulutBtn').click());
ok(await t.pg.evaluate(() => !!document.getElementById('bulutGiris')), 'giriş düğmesi var');
ok(await t.pg.evaluate(() => window.__yazilan.length) === 0, 'girişten önce hiçbir şey gitmiyor');
await t.pg.evaluate(() => document.getElementById('bulutGiris').click());
const yazildi = await t.pg.waitForFunction(() => window.Bulut.durum().durum === 'tamam', null, { timeout: 30000 })
  .then(() => true, () => false);
const giden = await t.pg.evaluate(() => window.__yazilan.at(-1) || '');
ok(yazildi && giden.includes('motorworks_save'), 'girince fabrika buluta yazıldı', `${giden.length} karakter`);

console.log('\n3) Kod ekranı kalktı');
const k = await t.pg.evaluate(() => {
  const d = window.jeDil();
  const metin = JSON.stringify(d.tablo) + JSON.stringify(d.ceviri);
  return { ekran: !!document.getElementById('backup'), dugme: !!document.getElementById('backupBtn'),
           kod: /MW1-/.test(document.body.innerHTML.replace(/<script[\s\S]*?<\/script>/g, '')),
           metin: /backup code|LOAD CODE|KODU Y|Yedek kod/i.test(metin) };
});
ok(!k.ekran && !k.dugme && !k.kod, 'ekran, düğme ve kod kutusu yok', JSON.stringify(k));
ok(!k.metin, 'metinler olmayan bir koda yollamıyor');
ok(!t.hata.length, 'sayfa hatası yok', t.hata.join(' | ').slice(0, 160));
await t.ctx.close();

console.log('\n4) Tarayıcıda');
const w = await ac({ kayit: KAYIT, telefon: false });
ok(await w.pg.evaluate(() => getComputedStyle(document.getElementById('bulutBtn')).display === 'none'),
   'çalışmayacağı yerde düğme görünmüyor');
await w.ctx.close();

console.log('\n5) Eski kayıt göç yolundan geçiyor');
const e = await ac({ kayit: JSON.stringify({ cash: 1234, lvl: [5], mgr: [true] }), telefon: false });
const g = await e.pg.evaluate(() => { const p = window.jeProbe();
  return { cash: p.cash, lvl: p.lvl, mgr: p.mgr, flow: p.flow }; });
ok(g.cash === 1234 && g.lvl[0] === 5 && g.mgr[0] === true, 'var olan değerler korundu', JSON.stringify(g));
ok(g.lvl.length === 4 && g.lvl.every(Number.isFinite) && g.mgr.length === 4, 'eksikler dolduruldu');
ok(Number.isFinite(g.flow), 'ekonomi NaN olmadı', `${g.flow}`);
ok(!e.hata.length, 'sayfa hatası yok', e.hata.join(' | ').slice(0, 160));

console.log(fail ? `\n${fail} kontrol düştü` : '\nhepsi geçti');
process.exitCode = fail ? 1 : 0;
await br.close(); srv.close();
