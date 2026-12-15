// Hedef ve günlük ödül hangi hızdan ödeniyor — teorik mi, kasaya giren mi?
//
//   node build-www.mjs && node scratchpad/tyodulhiz.mjs
//
// `goalPay` ve `dailyPay` "kendi gelirinin N saniyesi" diye ödüyor ve gelir
// olarak `chain().income` okuyor: zincirin **teorik** hızı, yani bütün
// istasyonlar beslenseydi. Müdürü olmayan bir istasyonu kimse beslemiyorsa
// o hızın kasayla ilgisi yok (`tyhiz` ekranda bunu düzeltti, ödülde
// kalmıştı). Bu betik önce farkı ölçüyor: birkaç fabrika aşamasında teorik
// hız, işçi boşta dururken kasaya giren, ve kusursuz taşıyıcıyla
// (`jeAutoCarry`) kasaya giren.
import { chromium } from '/opt/node22/lib/node_modules/playwright/index.mjs';
import { createServer } from 'http';
import { readFileSync } from 'fs';

const srv = createServer((q, r) => {
  const p = q.url === '/' ? '/index.html' : q.url.split('?')[0];
  let b = null;
  try { b = readFileSync('/home/user/holegame/www-tycoon' + p); } catch {}
  if (b) { r.writeHead(200, { 'content-type': p.endsWith('.js') ? 'text/javascript' : 'text/html' }); r.end(b); }
  else { r.writeHead(404); r.end('no'); }
}).listen(8577);

const br = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium',
  args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });

// Her aşama kendi sayfasında: bir öncekinin tamponları ve ortalaması
// sonrakine taşınmasın.
async function olc(asama) {
  const pg = await br.newPage({ viewport: { width: 412, height: 915 } });
  await pg.addInitScript(() => localStorage.clear());
  await pg.goto('http://localhost:8577/', { waitUntil: 'load', timeout: 90000 });
  await pg.waitForFunction(() => typeof window.jeProbe === 'function', null, { timeout: 60000 });
  const r = await pg.evaluate(a => {
    window.jeDrawOff && window.jeDrawOff(true);
    for (let i = 0; i < 4; i++) window.jeSetLevel(i, a.lv);
    for (let i = 0; i < a.mgr; i++) window.jeGiveManager(i);
    window.jeTeleport(0, 8); window.jeMove(0, 0);
    const kasa = (sn, oto) => {
      window.jeAutoCarry(oto);
      for (let i = 0; i < 400; i++) window.jeStep(0.05);          // oturması için
      const once = window.jeProbe().cash;
      for (let i = 0; i < sn * 20; i++) window.jeStep(0.05);
      return (window.jeProbe().cash - once) / sn;
    };
    const teorik = window.jeProbe().income;
    const bos = kasa(20, false);
    const oto = kasa(20, true);
    return { teorik, bos, oto };
  }, asama);
  await pg.close();
  return r;
}

const ASAMALAR = [
  { ad: 'açılış, seviye 5, müdür yok',   lv: 5,   mgr: 0 },
  { ad: 'seviye 25, müdür yok',          lv: 25,  mgr: 0 },
  { ad: 'seviye 60, müdür yok (Kaan)',   lv: 60,  mgr: 0 },
  { ad: 'seviye 60, 1 müdür',            lv: 60,  mgr: 1 },
  { ad: 'seviye 60, 2 müdür',            lv: 60,  mgr: 2 },
  { ad: 'seviye 60, 3 müdür',            lv: 60,  mgr: 3 },
  { ad: 'seviye 100, 4 müdür',           lv: 100, mgr: 4 },
];
const f = x => x >= 1e6 ? (x / 1e6).toFixed(2) + 'M' : x >= 1e3 ? (x / 1e3).toFixed(1) + 'K' : x.toFixed(2);
console.log('aşama                          teorik     işçi boşta   kusursuz taşıyıcı   teorik/boş   teorik/kusursuz');
for (const a of ASAMALAR) {
  const r = await olc(a);
  const k = (x, y) => y > 0 ? '×' + (x / y).toFixed(1) : '∞';
  console.log(`${a.ad.padEnd(30)} ${f(r.teorik).padStart(8)}   ${f(r.bos).padStart(10)}   ${f(r.oto).padStart(17)}   ${k(r.teorik, r.bos).padStart(10)}   ${k(r.teorik, r.oto).padStart(15)}`);
}
await br.close(); srv.close();
