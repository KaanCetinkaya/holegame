// Günün parkuru ve bıçak görünümleri.
//
//   node build-www.mjs && node scratchpad/slgunluk.mjs
//
// "Herkese aynı parkur" sözü ekrana bakarak görülemiyor: iki telefonda
// başka tahta çıksa ikisi de düzgün durur. Ölçülen:
//   1. Aynı gün, başka ilerlemedeki iki oyuncuda aynı tahta; ertesi gün
//      başka; sıradan bölüm hâlâ rastgele
//   2. Altı haftanın her günü bitirilebiliyor
//   3. Bölüm ilerlemesine dokunmuyor, toplam günde bir kez artıyor,
//      yeniden açılışta duruyor, "sonraki" oyuncunun bölümüne dönüyor
//   4. Görünümler doğru sayıda açılıyor, takılan kalıyor, menzile
//      dokunmuyor, kilitli olan takılamıyor
//   5. İlk iki bölümü geçmemiş oyuncuya kapalı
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
}).listen(8747);

const br = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium',
  args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });
let fail = 0;
const ok = (c, ad, not = '') => { if (!c) fail++; console.log(`  ${c ? 'OK  ' : 'FAIL'} ${ad}   ${not}`); };
const hatalar = [];

async function hazir(pg) {
  await pg.waitForFunction(() => typeof window.sliceChal === 'function', null, { timeout: 60000 });
  await pg.evaluate(() => { window.sliceDrawOff(true); document.getElementById('dOk').click(); });
}
async function ac(kayit) {
  const ctx = await br.newContext({ viewport: { width: 412, height: 915 }, locale: 'en-US' });
  const pg = await ctx.newPage();
  pg.on('pageerror', e => hatalar.push(String(e).split('\n')[0]));
  // Kayıt yalnızca ilk açılışta kuruluyor: yeniden yükleme oyunun kendi
  // yazdığını okumalı.
  await pg.addInitScript(kv => {
    if (localStorage.getItem('kuruldu')) return;
    localStorage.setItem('kuruldu', '1');
    for (const [k, v] of Object.entries(kv)) localStorage.setItem(k, JSON.stringify(v));
  }, kayit);
  await pg.goto('http://localhost:8747/', { waitUntil: 'load', timeout: 90000 });
  await hazir(pg);
  return pg;
}
const tahta = (pg, gun) => pg.evaluate(g => {
  window.sliceChalStart(g);
  return JSON.stringify(window.sliceAll());
}, gun);

const a = await ac({ slicerush_level: 3 });
const b = await ac({ slicerush_level: 45, slicerush_blades: [0, 5], slicerush_blade: 5 });
const GUN = await a.evaluate(() => window.sliceChal().bugun);

console.log('\n1) Aynı gün aynı tahta');
{
  let ayni = 0; const farkli = new Set();
  for (let g = GUN; g < GUN + 7; g++) {
    const x = await tahta(a, g), y = await tahta(b, g);
    if (x === y) ayni++;
    farkli.add(x);
  }
  ok(ayni === 7, 'iki oyuncuda yedi günün yedisi de aynı', `${ayni}/7`);
  ok(farkli.size === 7, 'her gün başka bir tahta', `${farkli.size}/7`);
  const [p, q] = await a.evaluate(() => [0, 1].map(() => {
    window.sliceStart(6); return JSON.stringify(window.sliceAll()); }));
  ok(p !== q, 'günün parkurundan sonra sıradan bölüm yine rastgele');
}

console.log('\n2) Altı hafta bitirilebiliyor');
{
  // Sürücü kusursuz değil; geçilemez bir tahta her denemede düşer. Tahta
  // sabit olduğu için ikinci sürücü aynı yolu gitmesin diye adım değişiyor.
  const r = await a.evaluate(gun => {
    const out = [];
    for (let g = gun; g < gun + 42; g++) {
      let gecti = 0, kesim = 0;
      for (const dt of [1 / 60, 1 / 75, 1 / 50]) {
        window.sliceChalStart(g);
        let p = window.sliceProbe();
        for (let i = 0; i < 6000 && p.state === 'playing'; i++) {
          window.sliceAutoPlay(); p = window.sliceStep(dt);
        }
        if (p.state === 'clear') { gecti++; kesim = Math.max(kesim, p.cut / p.total); }
      }
      out.push({ g, z: window.sliceChal().zorluk, gecti, kesim });
    }
    return out;
  }, GUN);
  const olmaz = r.filter(x => !x.gecti);
  for (let z = 4; z <= 10; z++) {
    const l = r.filter(x => x.z === z);
    console.log(`     zorluk ${String(z).padStart(2)} · ${l.length} gün · geçilen deneme ${l.reduce((t, x) => t + x.gecti, 0)}/${l.length * 3} · kesim %${Math.round(l.reduce((t, x) => t + x.kesim, 0) / l.length * 100)}`);
  }
  ok(new Set(r.map(x => x.z)).size === 7, 'haftanın yedi günü yedi zorluk');
  ok(olmaz.length === 0, 'her gün en az bir kez geçildi', olmaz.map(x => `${x.g}@${x.z}`).join(', '));
}
await a.context().close(); await b.context().close();

console.log('\n3) Kayıt ve ilerleme');
const c = await ac({ slicerush_level: 5, slicerush_stars: { 1: 3, 2: 3, 3: 2 } });
const bitir = (gun) => c.evaluate(g => {
  for (let k = 0; k < 8; k++) {
    window.sliceChalStart(g);
    let p = window.sliceProbe();
    for (let i = 0; i < 6000 && p.state === 'playing'; i++) {
      window.sliceAutoPlay(); p = window.sliceStep(1 / (50 + k * 5));
    }
    if (p.state === 'clear') break;
  }
  return { durum: window.sliceProbe().state, chal: window.sliceChal(), harita: window.sliceMap(),
           baslik: document.getElementById('clearTitle').textContent,
           kart: document.getElementById('sAd').textContent };
}, gun);
{
  ok(!(await c.evaluate(() => window.sliceLooks().nokta)), 'yeni görünüm yokken menüde nokta yok');
  await c.click('#chalBtn');
  ok(await c.isVisible('#chalPlay'), 'menüden parkur ekranı açılıyor');
  await c.click('#chalPlay');
  const p = await c.evaluate(() => ({ ...window.sliceProbe(), c: window.sliceChal() }));
  ok(p.state === 'playing' && p.c.oynanan === GUN && p.level === p.c.zorluk, 'OYNA bugünün parkurunu başlatıyor');
  const r = await bitir(GUN);
  console.log('     ' + JSON.stringify(r));
  ok(r.durum === 'clear', 'parkur bitti (ölçümün ön şartı)', r.durum);
  ok(r.chal.sayi === 1 && r.chal.son === GUN && r.chal.yuzde > 0, 'toplam 1 oldu');
  ok(r.harita.maxLevel === 5 && JSON.stringify(r.harita.stars) === '{"1":3,"2":3,"3":2}',
     'en uzak bölüm ve yıldızlar değişmedi');
  ok(/Challenge/.test(r.baslik) && /Ice/.test(r.kart), 'bitiş ekranı parkuru ve açılan görünümü söylüyor', `${r.baslik} · ${r.kart}`);
  const olay = await c.evaluate(() => window.__fa.filter(e => e[0] === 'level_end').pop()[1]);
  ok(olay.mode === 'daily' && olay.success === 1, 'level_end mode=daily');
  ok((await bitir(GUN)).chal.sayi === 1, 'aynı gün ikinci bitiriş toplamı artırmıyor');
  await c.click('#nextBtn');
  const n = await c.evaluate(() => ({ l: window.sliceProbe().level, o: window.sliceChal().oynanan }));
  ok(n.l === 5 && n.o === 0, '"sonraki" oyuncunun kendi bölümünü açıyor', JSON.stringify(n));
  ok((await bitir(GUN + 1)).chal.sayi === 2, 'ertesi gün toplam 2');
}

console.log('\n4) Görünümler');
{
  let l = await c.evaluate(() => { document.getElementById('clearQuitBtn').click(); return window.sliceLooks(); });
  ok(l.liste.filter(x => x.acik).map(x => x.id).join() === 'classic,ice,neon', 'iki parkur iki görünüm açtı');
  ok(l.nokta, 'menüde nokta yanıyor');
  await c.click('#looksBtn');
  const once = await c.evaluate(() => window.sliceMeta().reach);
  await c.click('[data-look="neon"]');
  await c.evaluate(() => document.querySelector('[data-look="rainbow"]').click());
  l = await c.evaluate(() => window.sliceLooks());
  ok(l.takili === 'neon', 'açık olan takıldı, kilitli olan takılmadı', l.takili);
  ok(!l.nokta, 'koleksiyon açılınca nokta söndü');
  ok(await c.evaluate(() => window.sliceMeta().reach) === once, 'menzil değişmedi');
  await c.reload({ waitUntil: 'load' });
  await hazir(c);
  const y = await c.evaluate(() => ({ l: window.sliceLooks(), c: window.sliceChal() }));
  ok(y.l.takili === 'neon' && y.c.sayi === 2 && !y.l.nokta, 'yeniden açılışta duruyor', `${y.l.takili} ${y.c.sayi}`);
  // Her görünüm hatasız kuruluyor mu.
  const kac = await c.evaluate(() => { const l = window.sliceLooks().liste; l.forEach(x => window.sliceLook(x.id)); return l.length; });
  ok(kac > 0, 'bütün görünümler kuruluyor', `${kac}`);
}
await c.context().close();

console.log('\n5) Yeni oyuncu');
{
  const d = await ac({});
  const r = await d.evaluate(() => { window.sliceMenu(); document.getElementById('chalPlay').click();
    return { kapali: !document.getElementById('chalBtn').offsetParent, acik: window.sliceProbe().state === 'playing' }; });
  ok(r.kapali && !r.acik, 'ilk iki bölüm bitmeden düğme yok, parkur başlamıyor');
  await d.context().close();
}

ok(hatalar.length === 0, 'sayfa hatası yok', hatalar.slice(0, 3).join(' | '));
console.log(fail ? `\n${fail} FAIL` : '\nhepsi geçti');
await br.close(); srv.close();
process.exit(fail ? 1 : 0);
