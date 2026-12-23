// Menüdeki "Diğer oyunlar" yalnızca yayındaki oyunu mu gösteriyor?
//
//   node build-www.mjs && node scratchpad/holediger.mjs
//
// Kapalı testteki bir oyuna giden bağlantı oyuncuyu "bulunamadı" sayfasına
// götürür. Hangi oyunun açık olduğunu docs/oyunlar.json söylüyor; burada o
// cevap telefondaki yoldan (yerel uygulama taklidi + ağ) veriliyor.
//
//   1. Cevap yok, bozuk ya da hepsi kapalı → düğme yok
//   2. Biri açık → yalnızca o listede, adres doğru paket
//   3. Çevrimdışı açılışta son bilinen cevap geçerli; kapatılınca gidiyor
//   4. Hiç oynamamış oyuncuda düğme yok
//   5. Geri tuşu ekranı kapatıyor
//   6. Düğme ekrana sığıyor ve Play'e, sandığa, alt çubuğa binmiyor
import { chromium } from '/opt/node22/lib/node_modules/playwright/index.mjs';
import { createServer } from 'http';
import { readFileSync, mkdirSync } from 'fs';

const srv = createServer((q, r) => {
  const p = q.url === '/' ? '/index.html' : q.url.split('?')[0];
  try {
    const b = readFileSync('/home/user/holegame/www-fruithole' + p);
    r.writeHead(200, { 'content-type': p.endsWith('.js') ? 'text/javascript' : 'text/html' });
    r.end(b);
  } catch { r.writeHead(404); r.end('no'); }
}).listen(8793);
mkdirSync('/tmp/diger', { recursive: true });

let fail = 0;
const ok = (c, ad, not = '') => { if (!c) fail++; console.log(`  ${c ? 'OK  ' : 'FAIL'} ${ad}   ${not}`); };

const br = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium',
  args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });

// cevap: metin → 200 gövdesi, null → ağ yok
async function ac(cevap, { w = 360, h = 740, dil = '0', kayit = {}, yeni = false } = {}) {
  const cx = await br.newContext({ viewport: { width: w, height: h }, locale: 'en-US' });
  const pg = await cx.newPage();
  pg.hata = [];
  pg.on('pageerror', e => pg.hata.push(String(e).split('\n')[0]));
  pg.istek = 0;
  await pg.route('https://kaancetinkaya.github.io/**', r => {
    pg.istek++;
    return cevap === null ? r.abort()
      : r.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: cevap });
  });
  await pg.addInitScript(({ dil, kayit, yeni }) => {
    window.Capacitor = { isNativePlatform: () => true, Plugins: {} };
    window.__acilan = [];
    window.open = (u, t) => { window.__acilan.push([u, t]); return null; };
    localStorage.setItem('fruithole_lang', dil);
    if (!yeni) {
      localStorage.setItem('fruithole_level', '14');
      localStorage.setItem('fruithole_stats', JSON.stringify({ levels: 13 }));
    }
    for (const k in kayit) localStorage.setItem(k, kayit[k]);
  }, { dil, kayit, yeni });
  await pg.goto('http://localhost:8793/', { waitUntil: 'load' });
  await pg.waitForFunction(() => window.fruitHoleDiger && window.fruitHoleShowMenu, null, { timeout: 90000 });
  await pg.waitForTimeout(1500);
  await pg.evaluate(() => {
    if (document.getElementById('daily').classList.contains('show')) document.getElementById('dailyBtn').click();
  });
  await pg.waitForTimeout(500);
  pg.gorunur = await pg.evaluate(() => !document.getElementById('digerBtn').hidden);
  return pg;
}
const kapat = async pg => { ok(!pg.hata.length, 'sayfa hatası yok', pg.hata[0] || ''); await pg.context().close(); };

console.log('\n1) Açık oyun yoksa düğme yok');
for (const [ad, c] of [['ikisi de kapalı', '{"slicerush":false,"motorworks":false}'], ['ağ yok', null],
                       ['bozuk cevap', '<html>'], ['true değil', '{"slicerush":"false","motorworks":1}']]) {
  const pg = await ac(c);
  ok(pg.istek === 1, `${ad}: soruldu`, `${pg.istek} istek`);
  ok(!pg.gorunur, `${ad}: düğme yok`);
  await kapat(pg);
}

console.log('\n2) Yalnızca açık olan listede');
{
  const pg = await ac('{"slicerush":false,"motorworks":true}');
  ok(pg.gorunur, 'düğme göründü');
  await pg.click('#digerBtn');
  const l = await pg.$$eval('#digerList .nm', e => e.map(x => x.textContent));
  ok(l.join() === 'Motor Works', 'listede yalnızca Motor Works', l.join());
  await pg.click('#digerList .buy');
  const s = await pg.evaluate(() => ({ a: window.__acilan, fa: window.__fa.filter(x => x[0] === 'cross_promo') }));
  ok(s.a.length === 1 && s.a[0][1] === '_system' &&
     new URL(s.a[0][0]).searchParams.get('id') === 'com.kaancetinkaya.motorworks', 'doğru mağaza sayfası', JSON.stringify(s.a));
  ok(s.fa.length === 1 && s.fa[0][1].game === 'motorworks', 'cross_promo olayı', JSON.stringify(s.fa));

  await pg.goBack({ waitUntil: 'commit' }).catch(() => {});
  await pg.waitForTimeout(400);
  const g = await pg.evaluate(() => [document.getElementById('diger').classList.contains('show'),
                                     document.getElementById('menu').classList.contains('show')]);
  ok(!g[0] && g[1], 'geri tuşu menüye döndü', g.join());
  await kapat(pg);
}

console.log('\n3) Son bilinen cevap');
{
  const kayit = { fruithole_diger: '{"slicerush":true}' };
  const a = await ac(null, { kayit });
  ok(a.gorunur, 'çevrimdışı: son cevap geçerli');
  await kapat(a);
  const b = await ac('{"slicerush":false,"motorworks":false}', { kayit });
  ok(!b.gorunur, 'kapatılınca düğme gidiyor');
  await kapat(b);
}

console.log('\n4) Yeni oyuncu');
{
  const pg = await ac('{"slicerush":true,"motorworks":true}', { yeni: true });
  ok(!pg.gorunur, 'hiç oynamamış oyuncuda düğme yok');
  await kapat(pg);
}

console.log('\n5) Yerleşim');
// Üç dil yan yana, boylar aynı sayfada değiştirilerek: her boy için ayrı
// açılış bir dakika fazladan bekletiyordu ve ölçtüğü şey yalnızca CSS.
await Promise.all(['0', '1', '7'].map(async dil => {
  const pg = await ac('{"slicerush":true,"motorworks":true}', { dil });
  for (const [w, h] of [[320, 568], [360, 640], [360, 740], [412, 915]]) {
    await pg.setViewportSize({ width: w, height: h });
    await pg.waitForTimeout(400);
    const m = await pg.evaluate(() => {
      const r = id => { const b = document.getElementById(id).getBoundingClientRect(); return [b.left, b.top, b.right, b.bottom]; };
      const d = r('digerBtn');
      const carp = o => Math.min(d[2], o[2]) - Math.max(d[0], o[0]) > 0 && Math.min(d[3], o[3]) - Math.max(d[1], o[1]) > 0;
      return { d: d.map(Math.round), binen: ['playTray', 'tchestBtn', 'menuNav', 'menuTop', 'menuBanner', 'menuShelf'].filter(id => carp(r(id))) };
    });
    ok(m.d[2] - m.d[0] > 40 && m.d[0] >= 0 && m.d[2] <= w && !m.binen.length, `${w}×${h} dil ${dil}`, `${m.d} ${m.binen}`);
    if (dil === '1') await pg.screenshot({ path: `/tmp/diger/menu-${w}x${h}.png` });
    await pg.evaluate(() => document.getElementById('digerBtn').click());
    const t = await pg.evaluate(() => {
      const l = [...document.querySelectorAll('#digerList .upg, #digerClose')];
      return l.length === 3 && l.every(e => {
        const b = e.getBoundingClientRect();
        return b.left >= 0 && b.right <= innerWidth && b.top >= 0 && b.bottom <= innerHeight && e.scrollWidth <= e.clientWidth + 1; });
    });
    ok(t, `${w}×${h} dil ${dil}: liste sığıyor`);
    if (dil === '1') await pg.screenshot({ path: `/tmp/diger/liste-${w}x${h}.png` });
    await pg.evaluate(() => document.getElementById('digerClose').click());
  }
  await kapat(pg);
}));

console.log(fail ? `\n${fail} kontrol düştü` : '\nhepsi geçti');
process.exitCode = fail ? 1 : 0;
await br.close(); srv.close();
