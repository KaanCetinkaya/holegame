// Slice Rush'ın analitik olayları gerçekten gidiyor mu?
//
//   node build-www.mjs && node scratchpad/slanalitik.mjs
//
// Analitiğin bozulması oyuncuya hiçbir şey göstermez: olay gitmez, oyun
// aynen oynanır, ve bunu ancak haftalar sonra Firebase panelinde sıfır
// görerek anlarsın. Burada bölümün her çıkışı (geçti, çarptı, devam etti,
// yarıda bıraktı), iki ödüllü reklam ve dükkân tek tek kuruluyor ve
// `window.__fa`'ya doğru olayın doğru parametreyle düştüğüne bakılıyor.
// Sonra cihaz taklidinde aynı olayın eklentinin `logEvent`ine ulaştığına.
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
}).listen(8643);

const br = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium',
  args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });

let fail = 0;
const ok = (c, ad, not = '') => { if (!c) fail++; console.log(`  ${c ? 'OK  ' : 'FAIL'} ${ad}   ${not}`); };
const hatalar = [];

async function ac(init) {
  const pg = await br.newPage({ viewport: { width: 412, height: 915 } });
  pg.on('pageerror', e => hatalar.push(String(e).split('\n')[0]));
  await pg.addInitScript(() => { localStorage.clear(); localStorage.setItem('slicerush_level', '10'); });
  if (init) await pg.addInitScript(init);
  await pg.goto('http://localhost:8643/', { waitUntil: 'load', timeout: 90000 });
  await pg.waitForFunction(() => typeof window.sliceProbe === 'function', null, { timeout: 60000 });
  if (await pg.isVisible('#dOk')) await pg.click('#dOk');
  await pg.evaluate(() => window.sliceDrawOff(true));
  return pg;
}
const olaylar = pg => pg.evaluate(() => window.__fa.map(([n, p]) => ({ n, p })));
const bul = (l, n, f = () => true) => l.filter(e => e.n === n && f(e.p));
const temizle = pg => pg.evaluate(() => { window.__fa.length = 0; });

// Bıçağı bilerek bir sonraki demirin ortasına sür, çarpana kadar.
const carp = pg => pg.evaluate(() => {
  window.sliceStart(6);
  for (let i = 0; i < 6000; i++) {
    const p = window.sliceProbe();
    const demir = window.sliceBars().filter(b => b.d > p.dist).sort((a, b) => a.d - b.d)[0];
    if (demir) window.sliceSetTarget(demir.y);
    const q = window.sliceStep(1 / 60);
    if (q.state !== 'playing') return q.state;
  }
  return 'playing';
});

console.log('\n1) Bölüm geçilince');
const pg = await ac();
{
  await temizle(pg);
  const son = await pg.evaluate(() => { window.sliceStart(1); return window.sliceRun().state; });
  const l = await olaylar(pg);
  console.log('     ' + l.map(e => e.n).join(', ') + `   (durum: ${son})`);
  ok(bul(l, 'level_start', p => p.level === 1 && p.mode === 'story').length === 1, 'level_start level=1 mode=story');
  ok(son !== 'clear' || bul(l, 'level_end', p => p.level === 1 && p.success === 1 && p.cut_pct > 0).length === 1,
     'level_end success=1, kesim yüzdesiyle', JSON.stringify(bul(l, 'level_end').map(e => e.p)));
  ok(son === 'clear', 'otomatik sürücü 1. bölümü geçti (ölçümün ön şartı)', son);

  await temizle(pg);
  await pg.evaluate(() => window.sliceDouble());
  await pg.waitForTimeout(200);
  ok(bul(await olaylar(pg), 'ad_rewarded', p => p.where === 'double' && p.ok === 1).length === 1, 'ad_rewarded double');
}

console.log('\n2) Çarpınca, devam edince, yarıda bırakınca');
{
  await temizle(pg);
  const son = await carp(pg);
  ok(son === 'over', 'bıçak çarptı (ölçümün ön şartı)', son);
  let l = await olaylar(pg);
  const bitis = bul(l, 'level_end', p => p.success === 0);
  ok(bitis.length === 1 && ['bar', 'mine'].includes(bitis[0].p.reason) && bitis[0].p.revived === 0,
     'level_end success=0, sebep ve revived=0', JSON.stringify(bitis.map(e => e.p)));

  await temizle(pg);
  await pg.evaluate(() => window.sliceRevive());
  await pg.waitForTimeout(200);
  ok(bul(await olaylar(pg), 'ad_rewarded', p => p.where === 'revive' && p.ok === 1).length === 1, 'ad_rewarded revive');

  await temizle(pg);
  await pg.evaluate(() => { document.getElementById('pauseBtn').click(); document.getElementById('quitBtn').click(); });
  l = await olaylar(pg);
  ok(bul(l, 'level_quit', p => p.level === 6).length === 1, 'level_quit bölümle', JSON.stringify(l));
}

console.log('\n3) Dükkân');
{
  await temizle(pg);
  await pg.evaluate(() => {
    window.sliceGive(1000);
    document.getElementById('shopBtn').click();
    document.querySelectorAll('#blades .blade')[1].click();
  });
  const l = await olaylar(pg);
  ok(bul(l, 'blade_buy', p => p.blade === 1 && p.price > 0).length === 1, 'blade_buy', JSON.stringify(l));
  // Sahip olunan bıçağa tekrar dokunmak satın alma değil.
  await temizle(pg);
  await pg.evaluate(() => document.querySelectorAll('#blades .blade')[1].click());
  ok(bul(await olaylar(pg), 'blade_buy').length === 0, 'takmak blade_buy göndermiyor');
}
await pg.close();

console.log('\n4) Cihaz taklidi: logEvent eklentiye ulaşıyor');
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
    window.sliceStart(1); window.sliceRun();
    await new Promise(r => setTimeout(r, 100));
    return window.__faNative;
  });
  const s = r.find(o => o.name === 'level_start');
  ok(!!s && s.params && s.params.level === '1' && typeof s.params.max === 'number', 'level_start logEvent\'e geldi, boyut metin', JSON.stringify(s));
  const kotu = r.filter(o => Object.values(o.params || {}).some(v => typeof v !== 'number' && typeof v !== 'string'));
  ok(kotu.length === 0, 'parametrelerin hepsi sayı ya da metin', JSON.stringify(kotu));
  await pg.close();
}

ok(hatalar.length === 0, 'sayfa hatası yok', hatalar.slice(0, 3).join(' | '));
console.log(fail ? `\n${fail} FAIL` : '\nhepsi geçti');
await br.close(); srv.close();
process.exit(fail ? 1 : 0);
