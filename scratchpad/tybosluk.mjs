// Oyunun tavsiyesini dinleyen oyuncu yeni araçları ne zaman görüyor?
//
//   node build-www.mjs && node scratchpad/tybosluk.mjs
//
// Oyuncu burada **ekrandaki altın çerçeveyi** okuyor ve yalnızca onu
// yükseltiyor. 26 Aralık 2026'ya kadar çerçeve hep darboğazdaydı ve bu
// oyuncu üçüncü aracı (Pickup) 49:47'de görüyordu: ilk üç dakikada her şey
// açılıyor, sonra kırk altı dakika yeni hiçbir şey gelmiyordu.
// `tykademe` bunu yakalamadı, çünkü oyuncuya iki uyarıyı da okutuyor.
//
// Eşikler ölçümün üstünde: çerçeve düzeldikten sonra Pickup 4-5. dakikada,
// Sports (15 dakikada bir devirle) 22. dakikada geliyor. Eskisi 50 ve 50.
import { chromium } from '/opt/node22/lib/node_modules/playwright/index.mjs';
import { createServer } from 'http';
import { readFileSync } from 'fs';
const srv = createServer((q, r) => {
  const p = q.url === '/' ? '/index.html' : q.url.split('?')[0];
  try {
    const b = readFileSync('/home/user/holegame/www-tycoon' + p);
    r.writeHead(200, { 'content-type': p.endsWith('.js') ? 'text/javascript' : 'text/html' });
    r.end(b);
  } catch { r.writeHead(404); r.end('no'); }
}).listen(8643);
const br = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium',
  args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });
const pg = await br.newPage({ viewport: { width: 412, height: 915 } });
await pg.addInitScript(() => localStorage.clear());
await pg.goto('http://localhost:8643/', { waitUntil: 'load', timeout: 90000 });
await pg.waitForFunction(() => typeof window.jeProbe === 'function', null, { timeout: 60000 });
await pg.evaluate(() => window.jeDrawOff(true));

let fail = 0;
const ok = (c, ad, not = '') => { if (!c) fail++; console.log(`  ${c ? 'OK  ' : 'FAIL'} ${ad}   ${not}`); };
const f = s => s ? Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0') : 'hiç';
const kosu = (devirDk, dk) => pg.evaluate(({ devirDk, dk }) => {
  window.jeWipeProgress(); window.jeTutSkip(); window.jeAutoCarry(true);
  const satir = [...document.querySelectorAll('.st')];
  const ilk = {}; let son = 0;
  for (let sn = 1; sn <= dk * 60; sn++) {
    window.jeRun(1);
    for (let i = 0; i < 4; i++) window.jeBuyManager(i);
    window.jeRefresh();
    window.jeBuy(satir.findIndex(e => e.classList.contains('neck')), 'max');
    if (sn % 5 === 0) for (const g of window.jeGoals()) window.jeClaimGoal(g.id);
    const p = window.jeProbe();
    if (!ilk[p.product]) ilk[p.product] = sn;
    if (devirDk && sn - son >= devirDk * 60 && window.jeCanPrestige()) {
      window.jePrestige(); window.jeAutoCarry(true); son = sn;
      for (let k = 0; k < 40; k++) for (const id of ['price', 'cheap', 'start', 'tas', 'line']) window.jeResBuy(id, 1);
    }
  }
  return { ilk, lvl: window.jeProbe().lvl };
}, { devirDk, dk });
const duz = await kosu(0, 30), dvr = await kosu(15, 45);
for (const [ad, o] of [['devirsiz', duz], ['15 dk devir', dvr]])
  console.log(`  ${ad.padEnd(12)} SUV ${f(o.ilk.SUV)} · Pickup ${f(o.ilk.Pickup)} · Sports ${f(o.ilk.Sports)} · seviyeler ${o.lvl}`);
ok(duz.ilk.Pickup && duz.ilk.Pickup <= 600, 'çerçeveyi izleyen Pickup’ı ilk on dakikada görüyor', f(duz.ilk.Pickup));
ok(dvr.ilk.Sports && dvr.ilk.Sports <= 1800, 'devreden oyuncu Sports’u ilk yarım saatte görüyor', f(dvr.ilk.Sports));
console.log(fail ? `\n${fail} kontrol düştü` : '\nhepsi geçti');
await br.close(); srv.close(); process.exit(fail ? 1 : 0);
