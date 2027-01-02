// Ödüllü reklam açılmadığında ya da geç açıldığında oyun doğru davranıyor mu?
//
//   node build-www.mjs && node scratchpad/slreklam.mjs
//
// Üç vaka da oyunda gerçekten yanlıştı (betik eski kodda düştü):
//   • yüklenip gösterilemeyen reklam düğmeyi sonsuza kadar kilitliyordu;
//   • "devam et" yüklenirken "tekrar" diyen oyuncunun yeni turuna reklam
//     açılıyor, izlenince o tur ileri atlıyor ve devam hakkı yanıyordu;
//   • "×2" yüklenirken sonraki bölüme geçenin yeni turu yarıda kasaya
//     yazılıyor, turun geri kalan parası gidiyordu.
//
// Eklenti sahte (`window.Capacitor`), davranışı AdMob eklentisinin Android
// kaynağından: gösterilemeyince `showRewardVideoAd` ne dönüyor ne hata
// veriyor, yalnızca `onRewardedVideoAdFailedToShow` geliyor.
import { chromium } from '/opt/node22/lib/node_modules/playwright/index.mjs';
import { createServer } from 'http';
import { readFileSync } from 'fs';

const srv = createServer((q, r) => {
  const p = q.url === '/' ? '/index.html' : q.url.split('?')[0];
  try {
    const b = readFileSync('/home/user/holegame/www-slicer' + p);
    r.writeHead(200, { 'content-type': p.endsWith('.js') ? 'text/javascript' : 'text/html' });
    r.end(b);
  } catch { r.writeHead(404); r.end('no'); }
}).listen(8647);

const fails = [];
const check = (ok, ne, ek = '') => {
  console.log(`  ${ok ? 'OK  ' : 'FAIL'} ${ne}${ek === '' ? '' : '   ' + ek}`);
  if (!ok) fails.push(ne);
};
const uyu = ms => new Promise(r => setTimeout(r, ms));

const br = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium',
  args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });
const pg = await br.newPage({ viewport: { width: 412, height: 915 }, locale: 'en-US' });
const hata = [];
pg.on('pageerror', e => hata.push(String(e).split('\n')[0]));
await pg.addInitScript(() => {
  localStorage.clear();
  localStorage.setItem('slicerush_level', '6');
  const d = {}, R = window.__reklam = { hazirla: 0, goster: 0, yuklendi: null,
    olay: (ad, v = {}) => (d[ad] || []).slice().forEach(f => f(v)),
    dinleyen: () => Object.values(d).reduce((s, a) => s + a.length, 0) };
  window.Capacitor = { isNativePlatform: () => true, Plugins: { AdMob: {
    initialize: async () => {},
    addListener: async (ad, f) => { (d[ad] ||= []).push(f); return { remove: () => { d[ad] = d[ad].filter(x => x !== f); } }; },
    prepareRewardVideoAd: () => { R.hazirla++; return new Promise((r, x) => { R.yuklendi = r; R.yuklenemedi = m => x(new Error(m)); }); },
    showRewardVideoAd: () => { R.goster++; return new Promise(() => {}); },
  } } };
});
await pg.goto('http://localhost:8647/', { waitUntil: 'load' });
await pg.waitForFunction(() => typeof window.sliceMeta === 'function', null, { timeout: 60000 });
await pg.evaluate(() => window.sliceDrawOff());

// Düğmelere DOM'dan basılıyor: sürücüsüz tur çarpar, sürücülü tur biter.
const bas = id => pg.evaluate(i => document.getElementById(i).click(), id);
const yazi = id => pg.evaluate(i => ({ t: document.getElementById(i).textContent, k: document.getElementById(i).disabled }), id);
const oku = () => pg.evaluate(() => ({ ...window.sliceMeta(), ...window.__reklam, durum: window.sliceProbe().state }));
const olay = (ad, v) => pg.evaluate(([a, x]) => window.__reklam.olay(a, x), [ad, v]);
const yukle = async () => { await pg.evaluate(() => window.__reklam.yuklendi({})); await uyu(150); };
const izle = async () => { await olay('onRewardedVideoAdReward'); await olay('onRewardedVideoAdDismissed'); await uyu(150); };
const carp = () => pg.evaluate(() => { window.sliceStart(6);
  let s; for (let i = 0; i < 4000; i++) { s = window.sliceStep().state; if (s !== 'playing') break; } return s; });
const bitir = () => pg.evaluate(() => { window.sliceStart(6); return window.sliceRun().state; });

console.log('\n1. devam et: yüklendi ama gösterilemedi');
check(await carp() === 'over', 'tur çarpmayla bitti');
const ilk = (await yazi('reviveBtn')).t;
await bas('reviveBtn'); await yukle();
await olay('onRewardedVideoAdFailedToShow', { code: 1, message: 'GOSTERILEMEDI' }); await uyu(150);
let y = await yazi('reviveBtn');
check(!y.k && y.t === ilk, 'düğme geri geldi', y.t);
check(!(await oku()).revived, 'devam hakkı yanmadı');
check(await pg.evaluate(() => window.__reklam.dinleyen()) === 0, 'dinleyici kalmadı');
await bas('reviveBtn'); await yukle(); await izle();
let o = await oku();
check(o.revived && o.durum === 'playing', 'yeniden denenip izlenince tur sürüyor', o.durum);

console.log('\n2. devam et: hiç yüklenemedi');
await carp(); await bas('reviveBtn');
await pg.evaluate(() => window.__reklam.yuklenemedi('no fill')); await uyu(150);
y = await yazi('reviveBtn');
check(!y.k && y.t === ilk, 'düğme geri geldi', y.t);

console.log('\n3. devam et yüklenirken "tekrar"');
await carp(); await bas('reviveBtn'); await uyu(50);
let g = (await oku()).goster;
await bas('retryBtn'); await yukle();
check((await oku()).goster === g, 'yeni turun üstüne reklam açılmadı');
await izle();
check(!(await oku()).revived, 'yeni turun devam hakkı duruyor');

console.log('\n4. ×2: yüklendi ama gösterilemedi');
check(await bitir() === 'clear', 'bölüm bitti');
let once = await oku();
await bas('dblBtn'); await yukle();
await olay('onRewardedVideoAdFailedToShow', { code: 1, message: 'GOSTERILEMEDI' }); await uyu(150);
y = await yazi('dblBtn'); o = await oku();
check(y.t === 'AD DID NOT OPEN', 'düğme reklamın açılmadığını söylüyor', y.t);
check(once.runCoins > 0 && o.coins - once.coins === once.runCoins, 'para bir kat yazıldı', `${once.runCoins} → +${o.coins - once.coins}`);

console.log('\n5. ×2 yüklenirken sonraki bölüm');
await bitir(); once = await oku();
await bas('dblBtn'); await uyu(50);
g = (await oku()).goster;
await pg.evaluate(() => document.getElementById('clearRetry').click());
await yukle(); o = await oku();
check(o.goster === g, 'yeni turun üstüne reklam açılmadı');
check(o.coins - once.coins === once.runCoins, 'biten turun parası bir kat yazıldı');
await izle();
check(!(await oku()).banked, 'yeni turun parası yarıda kasaya yazılmadı');

console.log('\n6. ×2 izlenince');
await bitir(); once = await oku();
await bas('dblBtn'); await yukle(); await izle(); o = await oku();
check(once.runCoins > 0 && o.coins - once.coins === once.runCoins * 2, 'iki kat yazıldı', `${once.runCoins} → +${o.coins - once.coins}`);

console.log('\nhatalar: ' + (hata.length ? hata.join(' | ') : 'yok'));
console.log(fails.length ? `\n${fails.length} HATA:\n  ` + fails.join('\n  ') : '\nhepsi geçti');
await br.close(); srv.close();
process.exit(fails.length || hata.length ? 1 : 0);
