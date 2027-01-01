// Günlerce gelmeyen oyuncu: haber doğru günde mi gidiyor, hediye gerçekten
// orada mı?
//
//   node build-www.mjs && node scratchpad/sldonus.mjs [--kare]
//
// Haber telefona günler önceden kuruluyor; yanlışsa bunu ilk gören oyuncu
// olur. Ölçülen, eklentiye **ne gönderildiği**, haberdeki sayının o gün
// ekranda çıkanla ve kasaya girenle aynı olduğu. Saat sahte.
import { chromium } from '/opt/node22/lib/node_modules/playwright/index.mjs';
import { createServer } from 'http';
import { readFileSync } from 'fs';

const srv = createServer((q, r) => {
  const p = q.url === '/' ? '/index.html' : q.url.split('?')[0];
  let b = null;
  try { b = readFileSync('/home/user/holegame/www-slicer' + p); } catch {}
  if (b) { r.writeHead(200, { 'content-type': p.endsWith('.js') ? 'text/javascript' : 'text/html' }); r.end(b); }
  else { r.writeHead(404); r.end('no'); }
}).listen(8797);
const br = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium',
  args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });
let fail = 0;
const hata = [];
const KARE = process.argv.includes('--kare');

// Her bölüm kendi sayfasında, hepsi yan yana: tek sayfada sırayla 130
// saniyeydi. Yazdıkları birikip sırayla basılıyor.
async function bolum(ad, is) {
const cikti = [`\n${ad}`], yaz = s => cikti.push(s);
const ok = (c, ad, not = '') => { if (!c) fail++; yaz(`  ${c ? 'OK  ' : 'FAIL'} ${ad}   ${not}`); };
const ctx = await br.newContext({ viewport: { width: 320, height: 568 }, locale: 'en-US', deviceScaleFactor: KARE ? 2 : 1 });
await ctx.addInitScript(() => {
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
pg.on('pageerror', e => hata.push(String(e).split('\n')[0]));

// Oyunu verilen anda aç. `seri` verilirse o gün ödülünü almış bir kayıtla.
async function ac(an, seri, ek = {}) {
  await pg.goto('http://localhost:8797/bos');
  await pg.evaluate(({ an, seri, ek }) => {
    window.saat(...an);
    if (seri === undefined) return;
    const izin = localStorage.getItem('__izin'), kay = localStorage.getItem('__kay');
    localStorage.clear(); localStorage.setItem('__kay', kay); if (izin) localStorage.setItem('__izin', izin);
    const g = Math.floor((Date.now() - new Date().getTimezoneOffset() * 60000) / 86400000);
    const k = { level: 6, dayLast: g, dayStreak: seri, notifAsked: true, coins: 0, ...ek };
    for (const a in k) localStorage.setItem('slicerush_' + a, JSON.stringify(k[a]));
  }, { an, seri, ek });
  await pg.goto('http://localhost:8797/', { waitUntil: 'load' });
  await pg.waitForFunction(() => typeof window.sliceDaily === 'function' && (window.sliceDrawOff(true), true));
  await pg.waitForTimeout(60);
}
// Eklentiye giden son kurulum (açılışta ya da ödül alınınca).
const kurulan = () => pg.evaluate(() => {
  const son = ad => (window.__ln.filter(x => x[0] === ad).pop() || [0, []])[1];
  return { sil: son('sil').map(x => x.id), kur: son('kur').map(n => ({ id: n.id, title: n.title, body: n.body,
    at: n.schedule.at.getTime(), gun: n.schedule.at.toDateString(), saat: n.schedule.at.getHours() })) };
});
const ekran = () => pg.evaluate(() => ({ ...window.sliceDaily(), baslik: document.getElementById('dBas').textContent,
  alt: document.getElementById('dStreak').textContent, yazan: +document.getElementById('dCoins').textContent }));
const kasa = () => pg.evaluate(() => JSON.parse(localStorage.getItem('slicerush_coins') || '0'));
const al = async () => { const a = await kasa(); await pg.evaluate(() => document.getElementById('dOk').click());
  await pg.waitForTimeout(60); return (await kasa()) - a; };
try { await is({ pg, ac, kurulan, ekran, al, ok, yaz }); }
catch (e) { ok(false, 'bölüm yarıda kaldı', String(e).split('\n')[0]); }
await ctx.close();
return cikti.join('\n');
}
const gunAdi = g => new Date(2027, 0, g).toDateString();
const para = n => +(n.body.match(/(\d+) coins/) || [])[1];
const ODUL = [30, 45, 65, 95, 140, 200, 300];

const isler = [
bolum('1) Ödülünü alıp giden: haberler', async ({ pg, ac, kurulan, ekran, al, ok, yaz }) => {
for (const s of [0, 12, 23]) {
  await ac([2027, 0, 4, s, 30], 2);
  const { sil, kur } = await kurulan();
  ok(kur.map(n => `${n.gun} ${n.saat}`).join() === [5, 7, 11].map(g => `${gunAdi(g)} 19`).join(), `${s}:30'da çıkan: 1., 3. ve 7. gün 19:00`, kur.map(n => n.gun).join(', '));
  ok(kur.length > 1 && kur.every(n => sil.includes(n.id)) && new Set(kur.map(n => n.id)).size === kur.length, 'hepsi her açılışta siliniyor');
  if (s === 12) for (const n of kur) yaz(`     ${n.gun}  ${n.title} — ${n.body}`);
}
}),
...[1, 2, 6, 7].map(seri => bolum(`1) ${seri}. günden sonra giden: haber, ekran, kasa`, async ({ pg, ac, kurulan, ekran, al, ok, yaz }) => {
let az = [], sira = [], hafta = 0;
  for (const k of [1, 2, 3, 7, 30]) {
    const ek = seri === 7 ? { look: 'dragon' } : {};
    await ac([2027, 0, 4, 12, 0], seri, ek);
    const haber = (await kurulan()).kur.find(n => n.gun === gunAdi(4 + k));
    await ac([2027, 0, 4 + k, 19, 5]);
    const e = await ekran();
    if (KARE && seri === 1 && k === 7) await pg.screenshot({ path: '/tmp/sldonus.png' });
    const n = await al();
    if (k === 7) hafta = n;
    // Her gün gelenin aynı sürede aldığı, son gün dahil.
    let her = 0; for (let i = 1; i <= Math.min(7, k); i++) her += ODUL[Math.min(7, seri + i) - 1];
    if (k >= 3 && !(n < her)) az.push(`seri ${seri} ${k}g: ${n}/${her}`);
    sira.push(`${seri}/${k}g ${n}`);
    const hediyeli = k >= 3;
    ok(e.open && e.yazan === n && n > 0 && (haber ? para(haber) === n : k === 2 || k === 30) &&
      /gift/i.test(e.baslik) === hediyeli && e.alt.includes(`+${e.hediye} coins`) === hediyeli,
      `seri ${seri}, ${k} gün sonra: haber, ekran ve kasa aynı`, `+${n} · ${haber?.body || 'haber yok'}`);
    if (k === 30) {
      ok(hafta === n, 'bir aydan dönen, bir haftadan dönenle aynı');
    }
  }
ok(!az.length, 'her gün gelen hep daha çok alıyor', az.join(' | '));
yaz('     ' + sira.join(' · '));
})),
bolum('2) Açıp almadan kapatan', async ({ pg, ac, kurulan, ekran, al, ok, yaz }) => {
await ac([2027, 0, 4, 12, 0], 2);
await ac([2027, 0, 7, 12, 0]);                      // 3. gün, ekranı gördü
let k2 = (await kurulan()).kur;
ok(k2.filter(n => n.gun === gunAdi(7)).length === 1 && k2.length === 2, 'üçüncü güne iki haber düşmüyor', k2.map(n => n.gun).join(', '));
ok(para(k2[0]) === (await ekran()).yazan, 'o akşamki haber hediyeyi söylüyor', k2[0].body);
const uc = (await ekran()).yazan;
await ac([2027, 0, 8, 12, 0]);
ok((await ekran()).yazan >= uc, 'ertesi gün küçülmüyor', `${uc} → ${(await ekran()).yazan}`);
await ac([2027, 0, 20, 12, 0]);
k2 = (await kurulan()).kur;
ok(k2.length === 1 && k2[0].at > new Date(2027, 0, 20, 12).getTime(), 'geçmişe haber kurulmuyor', k2.map(n => n.gun).join(', '));
await al();
const olay = await pg.evaluate(() => window.__fa.filter(e => e[0] === 'return_gift').map(e => e[1].days));
ok(olay.join() === '16', 'return_gift olayı gün sayısıyla', olay.join());
ok((await kurulan()).kur.map(n => n.gun).join() === [21, 23, 27].map(gunAdi).join(), 'alınca haberler yeniden o günden sayılıyor');
await ac([2027, 0, 20, 20, 0]);
ok(!(await ekran()).open, 'aynı gün bir daha çıkmıyor');
await ac([2027, 0, 21, 12, 0]);
let e = await ekran();
ok(e.open && !e.hediye && !/gift/i.test(e.baslik), 'ertesi gün olağan ödül', e.baslik);
await al();
ok(!(await pg.evaluate(() => window.__fa.some(x => x[0] === 'return_gift'))), 'olağan ödül hediye diye sayılmıyor');
}),
bolum('3) Eski, geri alınmış ve bozuk saat', async ({ pg, ac, kurulan, ekran, al, ok, yaz }) => {
await ac([2027, 0, 4, 12, 0], 0, { dayLast: 0 });
ok(!(await ekran()).hediye && (await kurulan()).kur.length === 1, 'hiç ödül almamış oyuncu yıllardır yok sayılmıyor');
await ac([2027, 0, 20, 12, 0], 3); await ac([2027, 0, 4, 12, 0]);
const e = await ekran();
ok(!e.hediye && e.yazan === 95, 'saati geri alınan telefonda hediye yok', `${e.yazan}`);
await ac([2027, 0, 4, 12, 0], 3, { dayLast: 'x' });
ok(Number.isFinite((await ekran()).yazan) && (await al()) > 0, 'bozuk gün parayı bozmuyor');
}),
bolum('4) Uygulama açıkken dönen', async ({ pg, ac, kurulan, ekran, al, ok, yaz }) => {
await ac([2027, 0, 4, 12, 0], 2);
await pg.evaluate(() => { window.saat(2027, 0, 9, 12, 0); document.dispatchEvent(new Event('visibilitychange', { bubbles: true })); });
const e = await ekran();
ok(e.open && e.hediye > 0 && (await al()) === e.yazan, 'beş gün arka planda kalan da hediyeyi alıyor', `+${e.yazan}`);
}),
bolum('5) İzin yoksa', async ({ pg, ac, kurulan, ekran, al, ok, yaz }) => {
await ac([2027, 0, 4, 12, 0], 2);
await pg.evaluate(() => localStorage.setItem('__izin', 'denied'));
await ac([2027, 0, 4, 12, 0], 2);
ok(!(await kurulan()).kur.length, 'hiçbir haber kurulmuyor');

}),
bolum('6) Dokuz dil, 320×568', async ({ pg, ac, kurulan, ekran, al, ok, yaz }) => {
await ac([2027, 0, 4, 12, 0], 2);
const bak = [];
for (let i = 0; i < 9; i++) {
  if (i) await pg.evaluate(() => document.getElementById('langBtn').click());
  await pg.evaluate(() => window.sliceSetDay(7, 2));
  await pg.evaluate(() => window.sliceSetDay(0, 6));      // haberler bugünden sayılsın
  const haber = await pg.evaluate(() => window.sliceHatirlatPlan().map(n => n.title + ' — ' + n.body));
  await pg.evaluate(() => window.sliceSetDay(0, 2));
  const haber2 = await pg.evaluate(() => window.sliceHatirlatPlan().map(n => n.title + ' — ' + n.body));
  await pg.evaluate(() => window.sliceSetDay(7, 2));
  if (KARE) await pg.screenshot({ path: `/tmp/sldonus-${i}.png` });
  bak.push({ haber: haber2[1], ejder: haber[1], ...(await pg.evaluate(() => {
    const d = document.getElementById('daily'), r = document.getElementById('dOk').getBoundingClientRect(), h = document.getElementById('dBas');
    return { bas: h.textContent, alt: document.getElementById('dStreak').textContent,
      sig: r.bottom <= innerHeight && h.getBoundingClientRect().top >= 0 && d.scrollWidth <= d.clientWidth &&
        ![...d.querySelectorAll('.btn,.card,h2,p,.day')].some(x => x.scrollWidth > x.clientWidth + 1) };
  })) });
}
for (const x of bak) yaz(`     ${x.bas} · ${x.alt} · ${x.haber}`);
ok(bak.every(x => x.sig), 'sığıyor');
ok(['bas', 'alt', 'haber', 'ejder'].every(k => new Set(bak.map(x => x[k])).size === 9), 'dokuz dilin dokuzu da ayrı yazı');
ok(bak.every(x => /\d/.test(x.alt) && /\d/.test(x.haber) && !/[{}]|undefined|notif|donus/.test(x.alt + x.bas + x.haber + x.ejder)), 'sayı yazıyor, boş metin yok');
}),
];
for (const b of await Promise.all(isler)) console.log(b);

if (hata.length) fail++;
console.log(`\n  ${hata.length ? 'FAIL' : 'OK  '} sayfa hatası yok   ${hata[0] || ''}`);
console.log(fail ? `\n${fail} kontrol düştü` : '\nhepsi geçti');
process.exitCode = fail ? 1 : 0;
await br.close(); srv.close();
