// ---------------------------------------------------------------------
// Sevgililer Günü etkinliği: açılıyor mu, sayıyor mu, kapanıyor mu?
//
//   node build-www.mjs && node scratchpad/holesevgi.mjs
//   node scratchpad/holesevgi.mjs --kare    (/tmp/sevgi altına kareler)
//
// Etkinlik şubatta kendiliğinden açılacak ve o güne kadar kimse görmeyecek:
// bozuksa bunu ilk gören oyuncu olur. Tarih tarayıcının saatinden
// veriliyor (`clock.setFixedTime`), bayraktan değil — ölçülen şeylerden
// biri takvimin kendisi.

import { chromium } from '/opt/node22/lib/node_modules/playwright/index.mjs';
import { createServer } from 'http';
import { readFileSync, mkdirSync } from 'fs';

const KARE = process.argv.includes('--kare');
const OUT = '/tmp/sevgi';
if (KARE) mkdirSync(OUT, { recursive: true });

const srv = createServer((q, r) => {
  const p = q.url === '/' ? '/index.html' : q.url.split('?')[0];
  try {
    const b = readFileSync('/home/user/holegame/www-fruithole' + p);
    r.writeHead(200, { 'content-type': p.endsWith('.js') ? 'text/javascript' : 'text/html' });
    r.end(b);
  } catch { r.writeHead(404); r.end('no'); }
}).listen(8631);

const br = await chromium.launch({
  executablePath: '/opt/pw-browsers/chromium',
  args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'],
});
const fails = [];
const check = (ok, ne, ek) => {
  console.log(`  ${ok ? 'OK  ' : 'FAIL'} ${ne}${ek === undefined ? '' : '   ' + ek}`);
  if (!ok) fails.push(ne);
};

async function ac(tarih, kayit = {}, dil = 'en-US') {
  const ctx = await br.newContext({ viewport: { width: 412, height: 915 }, locale: dil, timezoneId: 'Europe/Istanbul',
    deviceScaleFactor: KARE ? 2 : 1 });
  const pg = await ctx.newPage();
  pg.on('pageerror', e => { console.log('  SAYFA HATASI: ' + e); fails.push(String(e)); });
  await pg.clock.setFixedTime(new Date(tarih));
  await pg.addInitScript(k => {
    if (localStorage.length) return;
    for (const [a, v] of Object.entries(k)) localStorage.setItem(a, v);
  }, kayit);
  await pg.goto('http://localhost:8631/', { waitUntil: 'load' });
  await pg.waitForFunction(() => window.fruitHoleSevgi && window.fruitHoleShowMenu, null, { timeout: 60000 });
  // Günlük ödül perdesi açılışta her şeyin önüne geliyor.
  await pg.evaluate(() => document.getElementById('daily').classList.remove('show'));
  return pg;
}
// Kareye bakmayan bölümlerde çizim kapalı (CLAUDE.md): art arda kurulan
// tahtalar SwiftShader'ın bağlamını düşürüyor, sayfa kendini yeniliyor ve
// ölçüm "sayılmadı" diye okuyor.
const ciz = (pg, acik) => pg.evaluate(a => window.fruitHoleDrawOff(!a), acik);
const kare = async (pg, ad) => { if (KARE) { await ciz(pg, true); await pg.waitForTimeout(900); await pg.screenshot({ path: `${OUT}/${ad}.png` }); } };
// Bölümü kur ve hemen kazan; sandığa dokunmadan.
const kazan = (pg, n) => pg.evaluate(l => {
  window.fruitHoleProbe(l); window.fruitHoleStartLevel();
  const tema = window.fruitHoleTheme().theme;
  window.fruitHoleClear();
  return { tema, alt: document.getElementById('overlaySub').textContent,
    sahip: window.fruitHoleSkinOwned('love'), lv: window.fruitHoleSevgi().lv };
}, n);

console.log('\n1. takvim');
{
  const pg = await ac('2027-01-31T12:00:00');
  const gun = (d) => pg.evaluate(async () => window.fruitHoleSevgi().acik);
  for (const [t, bek] of [['2027-01-31T23:59:00+03:00', false], ['2027-02-01T00:01:00+03:00', true],
    ['2027-02-14T12:00:00+03:00', true], ['2027-02-15T23:59:00+03:00', true], ['2027-02-16T00:01:00+03:00', false]]) {
    await pg.clock.setFixedTime(new Date(t));
    const a = await gun();
    check(a === bek, `${t.slice(0, 16)} ${bek ? 'açık' : 'kapalı'}`);
  }
  await pg.context().close();
}

const VET = { fruithole_level: '24',
  fruithole_stars: JSON.stringify({ 1: 3, 2: 3, 3: 3 }) };
console.log('\n2. beş ayrı kalpli bölüm kaplamayı açıyor');
{
  const pg = await ac('2027-02-10T12:00:00+03:00', VET);
  await ciz(pg, false);
  await pg.evaluate(() => window.fruitHoleShowMenu());
  const bant = await pg.evaluate(() => document.getElementById('menuBanner').textContent);
  check(/0\/5/.test(bant), 'menü bandı etkinliği söylüyor', bant);
  let o = await kazan(pg, 4);
  check(o.lv.length === 0 && !/💖/.test(o.alt), 'kalpsiz bölüm sayılmıyor', o.alt);
  o = await kazan(pg, 3);
  check(/💖 1\/5/.test(o.alt), 'kalpli bölüm sayılıyor', o.alt);
  o = await kazan(pg, 3);
  check(o.lv.length === 1, 'aynı bölüm ikinci kez sayılmıyor', o.lv.join(','));
  for (const n of [7, 11, 15]) o = await kazan(pg, n);
  check(o.lv.length === 4 && !o.sahip, 'dört bölümde kaplama hâlâ kapalı');
  o = await kazan(pg, 19);
  check(o.sahip, 'beşincide açılıyor, sandığa dokunmadan');
  await pg.click('#chest');
  await pg.waitForFunction(() => /Sweetheart/.test(document.getElementById('rewardLine').textContent), null, { timeout: 20000 })
    .then(() => check(true, 'sandık yeni kaplamayı duyuruyor'), () => check(false, 'sandık yeni kaplamayı duyuruyor'));
  await kare(pg, 'kazandin');
  await pg.evaluate(() => { window.fruitHoleWear('love'); });
  await pg.reload();
  await pg.waitForFunction(() => window.fruitHoleSkin, null, { timeout: 60000 });
  const s = await pg.evaluate(() => window.fruitHoleSkin());
  check(s.active === 'love', 'yeniden açılınca takılı', JSON.stringify(s));
  // Etkinlik bitti: kaplama kalıyor.
  await pg.clock.setFixedTime(new Date('2027-03-01T12:00:00+03:00'));
  const m = await pg.evaluate(() => { document.getElementById('upgBtn').click();
    return document.getElementById('skinShop').textContent; });
  check(/Sweetheart/.test(m), 'martta kazananın mağazasında duruyor');
  await pg.context().close();
}

console.log('\n3. kazanmayan oyuncu');
{
  const pg = await ac('2027-02-10T12:00:00+03:00', { ...VET, fruithole_sevgi: JSON.stringify({ yil: 2027, lv: [3, 7] }) });
  const bak = () => pg.evaluate(() => { document.getElementById('upgBtn').click();
    const r = [...document.querySelectorAll('#skinShop .upg')].find(e => /Sweetheart/.test(e.textContent));
    return r ? { yazi: r.querySelector('.ds').textContent, kilit: r.querySelector('.buy').disabled } : null; });
  let r = await bak();
  check(r && /2\/5/.test(r.yazi) && r.kilit, 'etkinlikte kilitli ve sayaçlı', r && r.yazi);
  if (KARE) { await pg.evaluate(() => document.querySelector('#skinShop').lastElementChild.scrollIntoView()); await kare(pg, 'magaza'); }
  await pg.clock.setFixedTime(new Date('2027-02-20T12:00:00+03:00'));
  r = await bak();
  check(!r, 'etkinlikten sonra mağazada yok');
  await pg.clock.setFixedTime(new Date('2028-02-05T12:00:00+03:00'));
  r = await bak();
  check(r && /0\/5/.test(r.yazi), 'gelecek yıl baştan', r && r.yazi);
  await pg.context().close();
}

console.log('\n4. bölümler ve koleksiyon');
{
  const pg = await ac('2027-02-10T12:00:00+03:00', VET);
  await ciz(pg, false);
  const o = await pg.evaluate(() => {
    const b = [];
    const nesne = new Set();
    for (let n = 1; n <= 60; n++) {
      window.fruitHoleSeedField(7000 + n); window.fruitHoleProbe(n); window.fruitHoleStartLevel(); window.fruitHoleUnseedField();
      const t = window.fruitHoleTheme();
      if (/Valentine/.test(t.theme)) { b.push(n); t.kinds.forEach(k => nesne.add(k)); }
      if (n % 4 !== 3 && /Valentine/.test(t.theme)) return { hata: n };
    }
    const c = window.fruitHoleCollection();
    window.fhSevgi = false;
    const k = window.fruitHoleCollection();
    return { b, nesne: [...nesne], acik: c.groups.find(g => /Valentine/.test(g.name)), kapali: k.groups.find(g => /Valentine/.test(g.name)), ayni: c.total === k.total };
  });
  check(!o.hata && o.b.length >= 14, 'ilk 60 bölümde dörtte bir kalpli', (o.b || []).join(' '));
  for (const k of ['heart', 'rose', 'loveletter', 'chocobox', 'heartcake']) check(o.nesne.includes(k), `tahtada ${k} çıkıyor`);
  check(o.acik && o.acik.n === 5 && !o.kapali, 'koleksiyonda beş nesnelik sayfa, mevsim dışında yok', JSON.stringify(o.acik));
  const resim = await pg.evaluate(() => { window.fhSevgi = true; const a = window.fruitHoleProbe(3); window.fhSevgi = false; const b = window.fruitHoleProbe(3);
    return { a: a.fruit, b: b.fruit, sa: a.seconds, sb: b.seconds, tur: a.kind }; });
  check(resim.tur === 'resim' && resim.a !== resim.b, 'resim bölümü etkinlikte kalp çiziyor',
    `${resim.a} parça ${resim.sa} sn, mevsim dışında ${resim.b} parça ${resim.sb} sn`);
  check(o.ayni, 'koleksiyon sayısı değişmiyor');
  await pg.context().close();
}

// Kaydı resim bölümünde duran oyuncu: kalp resmi bölüm numarasından
// seçiliyor ve bu seçim sayfa kurulurken de çalışıyor.
console.log('\n5. resim bölümünde duran kayıt açılıyor');
for (const [lv, t] of [[3, '2027-02-10'], [3, '2027-03-10'], [13, '2027-02-10'], [23, '2027-02-10']]) {
  const pg = await ac(t + 'T12:00:00+03:00', { fruithole_level: String(lv) }).catch(() => null);
  const o = pg && await pg.evaluate(async () => {
    window.fruitHoleDrawOff(true); window.fruitHoleStartLevel();
    const a = window.fruitHoleWhere().halfZ; window.fruitHoleProbe(+localStorage.getItem('fruithole_level'));
    return { ad: document.getElementById('patternTag').textContent, a, b: window.fruitHoleWhere().halfZ };
  });
  check(!!o && o.a === o.b && /Heart/.test(o.ad) === (t === '2027-02-10' && lv !== 13), `kayıt ${lv}, ${t}`, o && o.ad);
  if (pg) await pg.context().close();
}

if (KARE) {
  for (const dil of ['tr-TR', 'de-DE', 'pt-BR']) {
    const pg = await ac('2027-02-10T12:00:00+03:00', { ...VET, fruithole_level: '7', fruithole_sevgi: JSON.stringify({ yil: 2027, lv: [3] }) }, dil);
    await pg.evaluate(() => window.fruitHoleShowMenu()); await kare(pg, 'menu-' + dil);
    if (dil === 'tr-TR') {
      await pg.click('#levelsBtn'); await kare(pg, 'harita');
      await pg.evaluate(() => { document.getElementById('levels').classList.remove('show'); window.fruitHoleWear('love'); });
      for (const n of [3, 19]) {
        await pg.evaluate(l => { window.fruitHoleSeedField(7000 + l); window.fruitHoleProbe(l); window.fruitHoleStartLevel(); window.fruitHoleUnseedField(); }, n);
        await kare(pg, 'bolum-' + n);
      }
    }
    await pg.context().close();
  }
}
await br.close(); srv.close();
console.log(fails.length ? `\n${fails.length} kapı düştü` : '\nhepsi geçti');
process.exit(fails.length ? 1 : 0);
