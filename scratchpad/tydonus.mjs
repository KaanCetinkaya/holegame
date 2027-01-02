// Günlerce gelmeyen oyuncu: haber doğru günde mi gidiyor, hediye gerçekten
// orada mı?
//
//   node build-www.mjs && node scratchpad/tydonus.mjs [--kare]
//
// Haber telefona günler önceden kuruluyor; yanlışsa bunu ilk gören oyuncu
// olur. Ölçülen, eklentiye **ne gönderildiği** ve haberin söylediği sayının
// o gün açınca ekranda çıkan sayıyla aynı olduğu. Saat sahte.
import { chromium } from '/opt/node22/lib/node_modules/playwright/index.mjs';
import { createServer } from 'http';
import { readFileSync } from 'fs';

const srv = createServer((q, r) => {
  const p = q.url === '/' ? '/index.html' : q.url.split('?')[0];
  let b = null;
  try { b = readFileSync('/home/user/holegame/www-tycoon' + p); } catch {}
  if (b) { r.writeHead(200, { 'content-type': p.endsWith('.js') ? 'text/javascript' : 'text/html' }); r.end(b); }
  else { r.writeHead(404); r.end('no'); }
}).listen(8795);
const br = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium',
  args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });
let fail = 0;
const ok = (c, ad, not = '') => { if (!c) fail++; console.log(`  ${c ? 'OK  ' : 'FAIL'} ${ad}   ${not}`); };
const KARE = process.argv.includes('--kare');

const ctx = await br.newContext({ viewport: { width: 360, height: 640 }, locale: 'en-US' });
await ctx.addInitScript(() => {
  // Yalnızca `Date.now` değil `new Date()` de: gün numarası ikisini kullanıyor.
  const Asil = Date, kay = () => +(localStorage.getItem('__kay') || 0);
  window.Date = class extends Asil { constructor(...a) { super(...(a.length ? a : [Asil.now() + kay()])); } static now() { return Asil.now() + kay(); } };
  window.saat = (...a) => localStorage.setItem('__kay', new Asil(...a).getTime() - Asil.now());
  window.__ln = [];
  window.Capacitor = { isNativePlatform: () => true, Plugins: { LocalNotifications: {
    checkPermissions: async () => ({ display: localStorage.getItem('__izin') || 'granted' }),
    requestPermissions: async () => ({ display: localStorage.getItem('__izin') || 'granted' }),
    schedule: async o => { window.__ln.push(['kur', o.notifications]); },
    cancel: async o => { window.__ln.push(['sil', o.notifications]); },
  } } };
});
const pg = await ctx.newPage();
pg.setDefaultTimeout(60000);
const hata = [];
pg.on('pageerror', e => hata.push(String(e).split('\n')[0]));

const TABAN = { tut: 6, tutV: 2, tipMgr: 1, tipNez: 1, tipDevir: 1, tipSip: 1, tipYaris: 1, cash: 5e6, totalEarned: 5e7,
  lvl: [60, 60, 60, 60], mgr: [true, true, true, true], buf: [0, 0, 0], pile: [0, 0, 0] };
// Oyunu verilen anda aç. `kayit` verilmezse telefondaki kayıtla.
async function ac(an, kayit) {
  await pg.goto('http://localhost:8795/bos');
  await pg.evaluate(({ an, kayit }) => {
    window.saat(...an);
    if (!kayit) return;
    const g = Math.floor((Date.now() - new Date().getTimezoneOffset() * 60000) / 86400000);
    localStorage.setItem('motorworks_save', JSON.stringify({ seen: Date.now(), dayLast: g, dayStreak: 3, ...kayit }));
  }, { an, kayit });
  await pg.goto('http://localhost:8795/', { waitUntil: 'load' });
  await pg.waitForFunction(() => typeof window.jeProbe === 'function' && window.jeDrawOff());
}
// Uygulamadan çık; eklentiye giden son kurulum.
const cik = () => pg.evaluate(async () => {
  window.__ln.length = 0;
  Object.defineProperty(document, 'hidden', { configurable: true, get: () => true });
  document.dispatchEvent(new Event('visibilitychange', { bubbles: true }));
  await new Promise(r => setTimeout(r, 100));
  const son = ad => (window.__ln.filter(x => x[0] === ad).pop() || [0, []])[1];
  return { sil: son('sil').map(x => x.id), kur: son('kur').map(n => ({ id: n.id, title: n.title, body: n.body,
    at: n.schedule.at.getTime(), gun: new Date(n.schedule.at.getTime()).toDateString(), saat: new Date(n.schedule.at.getTime()).getHours() })) };
});
const ekran = () => pg.evaluate(() => ({ acik: document.getElementById('daily').classList.contains('show'),
  baslik: document.getElementById('dTitle').textContent, alt: document.getElementById('dSub').textContent,
  gun: document.getElementById('dStreak').textContent, d: window.jeDaily() }));
const al = () => pg.evaluate(() => { const a = window.jeProbe().cash; document.getElementById('dOk').click(); return window.jeProbe().cash - a; });
const yaz = ms => new Date(ms).toString().slice(0, 21);

console.log('\n1) Haberler (haftanın yedi günü, üç ayrı saatte çıkış)');
let cift = [], yanlis = [], gecmis = 0, sizan = 0, atlanan = 0;
for (let g = 4; g <= 10; g++) for (const s of [0, 12, 23]) {
  await ac([2027, 0, g, s, 30], TABAN);
  const { sil, kur } = await cik();
  const don = kur.filter(n => n.id >= 3), yar = kur.find(n => n.id === 2);
  if (new Set(kur.map(n => n.gun)).size !== kur.length) cift.push(`${g} Ocak ${s}:30`);
  const bekle = [2, 3, 7].filter(k => new Date(2027, 0, g + k).toDateString() !== yar?.gun);
  atlanan += 3 - bekle.length;
  const cikan = don.map(n => [Math.round((new Date(n.gun) - new Date(2027, 0, g)) / 86400000), +n.body.match(/\d+/)?.[0], n.saat]);
  if (JSON.stringify(cikan) !== JSON.stringify(bekle.map(k => [k, k, 19]))) yanlis.push(`${g} Ocak ${s}:30 ${JSON.stringify(cikan)}`);
  const an = new Date(2027, 0, g, s, 30).getTime();
  gecmis += kur.filter(n => n.at <= an).length;
  sizan += kur.filter(n => !sil.includes(n.id)).length;
  if (s === 12 && g === 5) for (const n of kur) console.log(`     ${yaz(n.at)}  ${n.title} — ${n.body}`);
}
ok(!yanlis.length, '2., 3. ve 7. gün 19:00, yazan gün doğru', yanlis.join(' | '));
ok(!cift.length && !yanlis.length, 'hiçbir güne iki haber düşmüyor', cift.join(' | ') || `yarışa denk gelen ${atlanan} haber atlandı`);
ok(atlanan > 0, 'yarışla çakışan gün gerçekten denendi');
ok(!gecmis && !yanlis.length, 'geçmişe kurulmuyor');
ok(!sizan && !yanlis.length, 'kurulan her haber her açılışta siliniyor');

console.log('\n2) Gece yarısını oyunda geçiren');
await ac([2027, 0, 4, 23, 50], TABAN);
await pg.evaluate(() => window.saat(2027, 0, 5, 0, 20));
const gy = (await cik()).kur.filter(n => n.id >= 3);
ok(gy[0]?.gun === new Date(2027, 0, 6).toDateString(), 'günler son ödül gününden sayılıyor', gy.map(n => n.gun).join(', '));

console.log('\n3) Haberin dediği hediye o gün orada');
const birim = [];
for (const k of [1, 2, 3, 7, 30]) {
  await ac([2027, 0, 4, 12, 0], TABAN);
  const haber = (await cik()).kur.find(n => n.id >= 3 && n.gun === new Date(2027, 0, 4 + k).toDateString());
  await ac([2027, 0, 4 + k, 19, 5]);
  const e = await ekran();
  if (KARE && k === 7) await pg.screenshot({ path: '/tmp/tydonus.png' });
  const n = await al();
  const seri = k === 1 ? 4 : 1, gun = Math.min(7, k);
  birim.push({ k, n, pay: n / (k === 1 ? 4 : gun) });
  ok(e.acik && e.d.streak === seri, `${k} gün sonra: ekran açık, seri ${seri}`, `+${n.toExponential(3)} · ${e.alt}`);
  if (k === 1) ok(!/gift/i.test(e.baslik + e.alt), 'her gün gelen eski ekranı görüyor', e.baslik);
  else ok(/gift/i.test(e.baslik) && e.alt.includes(`${gun} days`) && (k === 30 ? !haber : !!haber && haber.body.includes(`${gun} days`)),
    `ekrandaki gün haberdekiyle aynı`, `${haber?.body || 'haber yok'}`);
}
const taban = birim[0].pay;
ok(birim.every(b => Math.abs(b.pay / taban - 1) < 0.01), 'ödenen: gün başına bir günlük ödül, en fazla 7',
  birim.map(b => `${b.k}g ×${(b.n / taban).toFixed(2)}`).join(' · '));

console.log('\n4) Alınmamış hediye');
await ac([2027, 0, 4, 12, 0], TABAN); await cik();
await ac([2027, 0, 9, 12, 0]); await cik();                    // gördü, almadan kapattı
await ac([2027, 0, 9, 18, 0]);
ok((await ekran()).alt.includes('5 days'), 'aynı gün yine duruyor', (await ekran()).alt);
await cik(); await ac([2027, 0, 10, 12, 0]);
ok((await ekran()).alt.includes('5 days'), 'ertesi gün küçülmüyor', (await ekran()).alt);
await al(); await cik(); await ac([2027, 0, 10, 20, 0]);
ok(!(await ekran()).acik, 'alınınca aynı gün bir daha çıkmıyor');
await cik(); await ac([2027, 0, 11, 12, 0]);
const so = await ekran();
ok(so.acik && !/gift/i.test(so.baslik), 'ertesi gün olağan ödül', so.gun);
ok(!(await pg.evaluate(() => window.__fa.some(e => e[0] === 'return_gift'))), 'olağan ödül dönüş hediyesi diye sayılmıyor');

console.log('\n5) Eski ve bozuk kayıt');
await ac([2027, 0, 4, 12, 0], { ...TABAN, dayLast: 0, dayStreak: 0 });
ok(!/gift/i.test((await ekran()).baslik), 'gün kaydı olmayan eski oyuncu 20.000 gün yok sayılmıyor');
await ac([2027, 0, 4, 12, 0], { ...TABAN, dayBekle: 'x' });
const b1 = await ekran(); const n1 = await al();
ok(Number.isFinite(n1) && n1 > 0, 'bozuk sayı parayı bozmuyor', `${b1.gun} +${n1}`);

console.log('\n6) İzin yoksa');
await pg.evaluate(() => localStorage.setItem('__izin', 'denied'));
await ac([2027, 0, 4, 12, 0], TABAN);
ok(!(await cik()).kur.length, 'hiçbir haber kurulmuyor');

console.log('\n7) Ekran dokuz dilde 360×640');
await ac([2027, 0, 4, 12, 0], TABAN); await cik();
await ac([2027, 0, 11, 12, 0]);
const bak = [];
for (let i = 0; i < 9; i++) bak.push(await pg.evaluate(() => {
  document.getElementById('langBtn').click();
  document.getElementById('daily').classList.remove('show'); document.getElementById('welcome').classList.remove('show'); document.getElementById('menu').classList.remove('show');
  Object.defineProperty(document, 'hidden', { configurable: true, get: () => false });
  document.dispatchEvent(new Event('visibilitychange', { bubbles: true }));
  const p = document.getElementById('daily'), r = document.getElementById('dOk').getBoundingClientRect(), h = window.jeDonusNotif();
  return { dil: window.jeDil().dil ?? '', alt: document.getElementById('dSub').textContent, acik: p.classList.contains('show'),
    bas: p.querySelector('h2').textContent, haber: h[0]?.body, sig: r.bottom <= 640 && p.querySelector('h2').getBoundingClientRect().top >= 0 &&
      ![...p.querySelectorAll('.btn,.card,h2,p')].some(e => e.scrollWidth > e.clientWidth + 1) };
}));
for (const x of bak) console.log(`     ${x.bas} · ${x.alt} · ${x.haber}`);
ok(bak.every(x => x.acik && x.sig), 'sığıyor');
ok(new Set(bak.map(x => x.alt)).size === 9 && new Set(bak.map(x => x.haber)).size === 9, 'dokuz dilin dokuzu da ayrı yazı');
ok(bak.every(x => x.alt.includes('7') && !/[{}]|undefined/.test(x.alt + x.haber)), 'gün sayısı yazıyor');

ok(!hata.length, 'sayfa hatası yok', hata[0] || '');
console.log(fail ? `\n${fail} kontrol düştü` : '\nhepsi geçti');
process.exitCode = fail ? 1 : 0;
await br.close(); srv.close();
