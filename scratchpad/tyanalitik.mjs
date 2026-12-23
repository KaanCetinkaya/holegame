// Motor Works'ün analitik olayları gerçekten gidiyor mu?
//
//   node build-www.mjs && node scratchpad/tyanalitik.mjs
//
// Analitiğin bozulması oyuncuya hiçbir şey göstermez: olay gitmez, oyun
// aynen oynanır, ve bunu ancak haftalar sonra Firebase panelinde sıfır
// görerek anlarsın. Ölçüm iki şeye bakıyor:
//
//   1. Tarayıcıda (eklenti yok) her olay `window.__fa`'ya yazılıyor mu,
//      doğru parametrelerle — oyunun hangi anında hangi olay.
//   2. Cihaz taklidinde (Capacitor + sahte FirebaseAnalytics) aynı olay
//      eklentinin `logEvent`ine `{ name, params }` biçiminde ulaşıyor mu,
//      ve parametrelerde Firebase'in kabul etmediği bir tür (boolean,
//      nesne) var mı.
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
}).listen(8641);

const br = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium',
  args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });

let fail = 0;
const ok = (c, ad, not = '') => { if (!c) fail++; console.log(`  ${c ? 'OK  ' : 'FAIL'} ${ad}   ${not}`); };
const hatalar = [];

async function ac(init) {
  const pg = await br.newPage({ viewport: { width: 412, height: 915 } });
  pg.on('pageerror', e => hatalar.push(String(e).split('\n')[0]));
  await pg.addInitScript(() => localStorage.clear());
  if (init) await pg.addInitScript(init);
  await pg.goto('http://localhost:8641/', { waitUntil: 'load', timeout: 90000 });
  await pg.waitForFunction(() => typeof window.jeProbe === 'function', null, { timeout: 60000 });
  await pg.evaluate(() => window.jeDrawOff(true));
  return pg;
}
const olaylar = pg => pg.evaluate(() => window.__fa.map(([n, p]) => ({ n, p })));
const bul = (l, n, f = () => true) => l.filter(e => e.n === n && f(e.p));

console.log('\n1) Tarayıcı: olaylar window.__fa\'ya yazılıyor');
{
  const pg = await ac();
  const l = await pg.evaluate(async () => {
    window.jeWipeProgress();
    window.__fa.length = 0;
    window.jeGive(1e12);
    window.jeBuy(0, 30);                 // toplam seviye 25'i geçiyor
    window.jeBuyManager(1);
    window.jeReklamSim(true);
    await window.jeBoost();
    // Hızın kendi bekleme süresi var; ikinci denemeden önce sıfırlanıyor.
    window.jeBoostBitir();
    window.jeWipeProgress();
    window.jeGive(1e12);
    window.jeReklamSim(false);
    await window.jeBoost();
    window.jeReklamSim(null);
    window.jeOffline(3 * 3600);          // üç saat yokluk
    window.jeTutSkip();
    return window.__fa.map(([n, p]) => ({ n, p }));
  });
  console.log('     ' + l.map(e => e.n).join(', '));
  ok(bul(l, 'level_up', p => p.level >= 25 && p.branch === 1).length === 1, 'level_up: 25 eşiğinde bir kez', JSON.stringify(bul(l, 'level_up').map(e => e.p)));
  ok(bul(l, 'manager_hire', p => p.station === 1).length === 1, 'manager_hire istasyonla');
  ok(bul(l, 'ad_rewarded', p => p.where === 'boost' && p.ok === 1).length === 1, 'ad_rewarded boost ok=1');
  ok(bul(l, 'ad_rewarded', p => p.where === 'boost' && p.ok === 0).length === 1, 'ad_rewarded boost ok=0 (reklam açılmadı)');
  ok(bul(l, 'offline_return', p => p.minutes >= 170 && p.minutes <= 190).length === 1, 'offline_return dakikayla', JSON.stringify(bul(l, 'offline_return').map(e => e.p)));

  // Dönüş ekranındaki ikiye katlama.
  const l2 = await pg.evaluate(async () => {
    window.__fa.length = 0;
    window.jeReklamSim(true);
    window.jeOffline(3600);
    document.getElementById('wDouble').click();
    await new Promise(r => setTimeout(r, 300));
    window.jeReklamSim(null);
    return window.__fa.map(([n, p]) => ({ n, p }));
  });
  ok(bul(l2, 'ad_rewarded', p => p.where === 'offline_double' && p.ok === 1).length === 1, 'ad_rewarded offline_double');

  // Devir.
  const l3 = await pg.evaluate(() => {
    window.__fa.length = 0;
    window.jeSetEarned(1e30);
    window.jePrestige();
    return window.__fa.map(([n, p]) => ({ n, p }));
  });
  ok(bul(l3, 'prestige', p => p.branch === 2 && p.points > 0).length === 1, 'prestige şube numarasıyla', JSON.stringify(l3.map(e => e.p)));
  await pg.close();
}

console.log('\n2) Öğretici: adımlar gerçekten oynanınca gidiyor');
// Öğretici arayüz turunda ilerliyor (saniyede sekiz), tek bir evaluate
// içinde değil; tyogretici.mjs ile aynı yürüyüş, kısaltılmış.
{
  const pg = await ac();
  const tur = async () => {
    for (let i = 0; i < 3; i++) await pg.evaluate(() => window.jeStep(0.13));
    await pg.waitForTimeout(220);
  };
  await pg.evaluate(() => { window.jeWipeProgress(); window.__fa.length = 0; });
  await tur();
  // Dökümhane ilk külçeleri üretsin: boş pede yürümek bir şey aldırmıyor.
  await pg.evaluate(() => { window.jeMove(0, 0); for (let i = 0; i < 120; i++) window.jeStep(0.125); });
  await pg.evaluate(() => { window.jeMove(0, -1); for (let i = 0; i < 6; i++) window.jeStep(0.1); });
  await tur();
  await pg.evaluate(() => { window.jeMove(0, 0); window.jeWalk(0); for (let i = 0; i < 40; i++) window.jeStep(0.1); });
  await tur();
  await pg.evaluate(() => { window.jeWalk(1); for (let i = 0; i < 20; i++) window.jeStep(0.1); });
  await tur();
  await pg.evaluate(() => { window.jeGive(1e4); window.jeBuy(0, 5); });
  await tur();
  const l = await olaylar(pg);
  const adim = bul(l, 'tutorial_step').map(e => e.p.step);
  console.log(`     tutorial_step: ${adim.join(',') || '-'} · complete: ${bul(l, 'tutorial_complete').length}`);
  ok(adim[0] === 1, 'ilk yürüyüş tutorial_step 1', adim.join(','));
  ok(adim.every((s, i) => i === 0 || s === adim[i - 1] + 1), 'adımlar sırayla, tekrar etmeden', adim.join(','));
  ok(bul(l, 'tutorial_complete').length === 1, 'tutorial_complete bir kez');
  await pg.close();
}

console.log('\n3) Cihaz taklidi: logEvent eklentiye ulaşıyor');
{
  const pg = await ac(() => {
    window.__faNative = [];
    const bos = new Proxy({}, { get: (_, k) => k === 'addListener'
      ? async () => ({ remove() {} }) : async () => ({}) });
    window.Capacitor = { isNativePlatform: () => true, getPlatform: () => 'android',
      Plugins: { AdMob: bos,
        FirebaseAnalytics: { async logEvent(o) { window.__faNative.push(o); } } } };
  });
  const r = await pg.evaluate(async () => {
    window.jeWipeProgress();
    window.__faNative.length = 0;
    window.jeGive(1e12);
    window.jeBuyManager(2);
    window.jeBuy(0, 30);
    await new Promise(r => setTimeout(r, 100));
    return window.__faNative;
  });
  const m = r.find(o => o.name === 'manager_hire');
  ok(!!m && m.params && m.params.station === 2 && m.params.branch === '1', 'manager_hire logEvent\'e geldi, boyut metin', JSON.stringify(m));
  const kotu = r.filter(o => Object.values(o.params || {}).some(v => typeof v !== 'number' && typeof v !== 'string'));
  ok(kotu.length === 0, 'parametrelerin hepsi sayı ya da metin', JSON.stringify(kotu));
  await pg.close();
}

ok(hatalar.length === 0, 'sayfa hatası yok', hatalar.slice(0, 3).join(' | '));
console.log(fail ? `\n${fail} FAIL` : '\nhepsi geçti');
await br.close(); srv.close();
process.exit(fail ? 1 : 0);
