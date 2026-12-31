// ---------------------------------------------------------------------
// Kaplama kazandıran etkinlikler (Sevgililer Günü ve Çiçek Günleri):
// açılıyor mu, sayıyor mu, kapanıyor mu?
//
//   node build-www.mjs && node scratchpad/holesevgi.mjs
//   node scratchpad/holesevgi.mjs --kare    (/tmp/sevgi ve /tmp/bahar altına kareler)
//
// Etkinlikler kendiliğinden açılıyor ve o güne kadar kimse görmüyor:
// bozuksa bunu ilk gören oyuncu olur. Tarih tarayıcının saatinden
// veriliyor (`clock.setFixedTime`), bayraktan değil — ölçülen şeylerden
// biri takvimin kendisi.

import { chromium } from '/opt/node22/lib/node_modules/playwright/index.mjs';
import { createServer } from 'http';
import { readFileSync, mkdirSync } from 'fs';

const KARE = process.argv.includes('--kare');
// İkisi aynı kurallarla ölçülüyor; ayrı olan yalnızca bu tablo.
const ETKINLIKLER = [
  { id: 'love', out: '/tmp/sevgi', bayrak: 'fhSevgi', kayit: 'fruithole_sevgi', ikon: '💖',
    yer: 'Valentine', kaplama: 'Sweetheart', bas: '02-01', son: '02-15', onceki: '01-31', sonraki: '02-16',
    ici: '02-10', bitti: '02-20', nesne: ['heart', 'rose', 'loveletter', 'chocobox', 'heartcake'],
    resim: { 3: 'Heart', 23: 'Heart' } },
  { id: 'spring', out: '/tmp/bahar', bayrak: 'fhBahar', kayit: 'fruithole_bahar', ikon: '🌸',
    yer: 'Blossom Days', kaplama: 'Blossom', bas: '03-20', son: '04-04', onceki: '03-19', sonraki: '04-05',
    ici: '03-25', bitti: '04-20', nesne: ['ladybug', 'butterfly', 'bee', 'frog', 'blossomtree'],
    resim: { 3: 'Butterfly', 23: 'Tulip' } },
];
const KAYITLAR = ETKINLIKLER.map(e => e.kayit);
if (KARE) for (const e of ETKINLIKLER) mkdirSync(e.out, { recursive: true });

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
  await pg.waitForFunction(() => window.fruitHoleEtkinlik && window.fruitHoleShowMenu, null, { timeout: 60000 });
  // Günlük ödül perdesi açılışta her şeyin önüne geliyor.
  await pg.evaluate(() => document.getElementById('daily').classList.remove('show'));
  return pg;
}
// Kareye bakmayan bölümlerde çizim kapalı (CLAUDE.md): art arda kurulan
// tahtalar SwiftShader'ın bağlamını düşürüyor, sayfa kendini yeniliyor ve
// ölçüm "sayılmadı" diye okuyor.
const ciz = (pg, acik) => pg.evaluate(a => window.fruitHoleDrawOff(!a), acik);

// İki etkinlik yan yana koşuyor; satırlar karışmasın diye çıktı birikiyor.
async function olc(E) {
const cikti = [];
const yaz = t => cikti.push(t);
const check = (ok, ne, ek) => {
  yaz(`  ${ok ? 'OK  ' : 'FAIL'} ${ne}${ek === undefined ? '' : '   ' + ek}`);
  if (!ok) fails.push(`${E.yer}: ${ne}`);
};
const kare = async (pg, ad) => { if (KARE) { await ciz(pg, true); await pg.waitForTimeout(900); await pg.screenshot({ path: `${E.out}/${ad}.png` }); } };
// Bölümü kur ve hemen kazan; sandığa dokunmadan.
const kazan = (pg, n) => pg.evaluate(([l, id]) => {
  window.fruitHoleProbe(l); window.fruitHoleStartLevel();
  const tema = window.fruitHoleTheme().theme;
  window.fruitHoleClear();
  return { tema, alt: document.getElementById('overlaySub').textContent,
    sahip: window.fruitHoleSkinOwned(id), lv: window.fruitHoleEtkinlik(id).lv };
}, [n, E.id]);

yaz(`\n${E.yer} · 1. takvim`);
{
  const pg = await ac(`2027-${E.onceki}T12:00:00`);
  const gun = () => pg.evaluate(id => window.fruitHoleEtkinlik(id).acik, E.id);
  for (const [t, bek] of [[`2027-${E.onceki}T23:59:00+03:00`, false], [`2027-${E.bas}T00:01:00+03:00`, true],
    [`2027-${E.ici}T12:00:00+03:00`, true], [`2027-${E.son}T23:59:00+03:00`, true], [`2027-${E.sonraki}T00:01:00+03:00`, false]]) {
    await pg.clock.setFixedTime(new Date(t));
    const a = await gun();
    check(a === bek, `${t.slice(0, 16)} ${bek ? 'açık' : 'kapalı'}`);
  }
  await pg.context().close();
}

const VET = { fruithole_level: '24',
  fruithole_stars: JSON.stringify({ 1: 3, 2: 3, 3: 3 }) };
yaz(`\n${E.yer} · 2. beş ayrı etkinlik bölümü kaplamayı açıyor`);
{
  const pg = await ac(`2027-${E.ici}T12:00:00+03:00`, VET);
  await ciz(pg, false);
  await pg.evaluate(() => window.fruitHoleShowMenu());
  const bant = await pg.evaluate(() => document.getElementById('menuBanner').textContent);
  check(/0\/5/.test(bant), 'menü bandı etkinliği söylüyor', bant);
  let o = await kazan(pg, 4);
  check(o.lv.length === 0 && !o.alt.includes(E.ikon), 'sıradan bölüm sayılmıyor', o.alt);
  o = await kazan(pg, 3);
  check(o.alt.includes(`${E.ikon} 1/5`), 'etkinlik bölümü sayılıyor', o.alt);
  o = await kazan(pg, 3);
  check(o.lv.length === 1, 'aynı bölüm ikinci kez sayılmıyor', o.lv.join(','));
  for (const n of [7, 11, 15]) o = await kazan(pg, n);
  check(o.lv.length === 4 && !o.sahip, 'dört bölümde kaplama hâlâ kapalı');
  o = await kazan(pg, 19);
  check(o.sahip, 'beşincide açılıyor, sandığa dokunmadan');
  const oteki = await pg.evaluate(([l, b]) => l.filter(k => k !== b && localStorage.getItem(k) !== null), [KAYITLAR, E.kayit]);
  check(!oteki.length, 'öteki etkinliğin sayacı kıpırdamıyor', oteki.join(' '));
  await pg.click('#chest');
  await pg.waitForFunction(k => document.getElementById('rewardLine').textContent.includes(k), E.kaplama, { timeout: 20000 })
    .then(() => check(true, 'sandık yeni kaplamayı duyuruyor'), () => check(false, 'sandık yeni kaplamayı duyuruyor'));
  await kare(pg, 'kazandin');
  await pg.evaluate(id => { window.fruitHoleWear(id); }, E.id);
  await pg.reload();
  await pg.waitForFunction(() => window.fruitHoleSkin, null, { timeout: 60000 });
  const s = await pg.evaluate(() => window.fruitHoleSkin());
  check(s.active === E.id, 'yeniden açılınca takılı', JSON.stringify(s));
  // Etkinlik bitti: kaplama kalıyor.
  await pg.clock.setFixedTime(new Date(`2027-${E.bitti}T12:00:00+03:00`));
  const m = await pg.evaluate(() => { document.getElementById('upgBtn').click();
    return document.getElementById('skinShop').textContent; });
  check(m.includes(E.kaplama), 'etkinlikten sonra kazananın mağazasında duruyor');
  await pg.context().close();
}

yaz(`\n${E.yer} · 3. kazanmayan oyuncu`);
{
  const pg = await ac(`2027-${E.ici}T12:00:00+03:00`, { ...VET, [E.kayit]: JSON.stringify({ yil: 2027, lv: [3, 7] }) });
  const bak = () => pg.evaluate(k => { document.getElementById('upgBtn').click();
    const r = [...document.querySelectorAll('#skinShop .upg')].find(e => e.textContent.includes(k));
    return r ? { yazi: r.querySelector('.ds').textContent, kilit: r.querySelector('.buy').disabled } : null; }, E.kaplama);
  let r = await bak();
  check(r && /2\/5/.test(r.yazi) && r.kilit, 'etkinlikte kilitli ve sayaçlı', r && r.yazi);
  if (KARE) { await pg.evaluate(() => document.querySelector('#skinShop').lastElementChild.scrollIntoView()); await kare(pg, 'magaza'); }
  await pg.clock.setFixedTime(new Date(`2027-${E.bitti}T12:00:00+03:00`));
  r = await bak();
  check(!r, 'etkinlikten sonra mağazada yok');
  await pg.clock.setFixedTime(new Date(`2028-${E.ici}T12:00:00+03:00`));
  r = await bak();
  check(r && /0\/5/.test(r.yazi), 'gelecek yıl baştan', r && r.yazi);
  await pg.context().close();
}

yaz(`\n${E.yer} · 4. bölümler ve koleksiyon`);
{
  const pg = await ac(`2027-${E.ici}T12:00:00+03:00`, VET);
  await ciz(pg, false);
  const o = await pg.evaluate(E => {
    const b = [];
    const nesne = new Set();
    for (let n = 1; n <= 60; n++) {
      window.fruitHoleSeedField(7000 + n); window.fruitHoleProbe(n); window.fruitHoleStartLevel(); window.fruitHoleUnseedField();
      const t = window.fruitHoleTheme();
      if (t.theme.includes(E.yer)) { b.push(n); t.kinds.forEach(k => nesne.add(k)); }
      if (n % 4 !== 3 && t.theme.includes(E.yer)) return { hata: n };
    }
    const c = window.fruitHoleCollection();
    window[E.bayrak] = false;
    const k = window.fruitHoleCollection();
    return { b, nesne: [...nesne], acik: c.groups.find(g => g.name.includes(E.yer)), kapali: k.groups.find(g => g.name.includes(E.yer)), ayni: c.total === k.total };
  }, E);
  check(!o.hata && o.b.length >= 14, 'ilk 60 bölümde dörtte bir etkinlik', (o.b || []).join(' '));
  for (const k of E.nesne) check(o.nesne.includes(k), `tahtada ${k} çıkıyor`);
  check(o.acik && o.acik.n === 5 && !o.kapali, 'koleksiyonda beş nesnelik sayfa, mevsim dışında yok', JSON.stringify(o.acik));
  const resim = await pg.evaluate(b => { window[b] = true; const a = window.fruitHoleProbe(3); window[b] = false; const c = window.fruitHoleProbe(3);
    return { a: a.fruit, b: c.fruit, sa: a.seconds, sb: c.seconds, tur: a.kind }; }, E.bayrak);
  check(resim.tur === 'resim' && resim.a !== resim.b, 'resim bölümü etkinlikte başka resim çiziyor',
    `${resim.a} parça ${resim.sa} sn, mevsim dışında ${resim.b} parça ${resim.sb} sn`);
  check(o.ayni, 'koleksiyon sayısı değişmiyor');
  await pg.context().close();
}

// Kaydı resim bölümünde duran oyuncu: etkinlik resmi bölüm numarasından
// seçiliyor ve bu seçim sayfa kurulurken de çalışıyor.
yaz(`\n${E.yer} · 5. resim bölümünde duran kayıt açılıyor`);
for (const [lv, t] of [[3, E.ici], [3, E.bitti], [13, E.ici], [23, E.ici]]) {
  const pg = await ac(`2027-${t}T12:00:00+03:00`, { fruithole_level: String(lv) }).catch(() => null);
  const o = pg && await pg.evaluate(async () => {
    window.fruitHoleDrawOff(true); window.fruitHoleStartLevel();
    const a = window.fruitHoleWhere().halfZ; window.fruitHoleProbe(+localStorage.getItem('fruithole_level'));
    return { ad: document.getElementById('patternTag').textContent, a, b: window.fruitHoleWhere().halfZ };
  });
  check(!!o && o.a === o.b && Object.values(E.resim).some(r => o.ad.includes(r)) === (t === E.ici && lv !== 13)
    && (t !== E.ici || !E.resim[lv] || o.ad.includes(E.resim[lv])), `kayıt ${lv}, ${t}`, o && o.ad);
  if (pg) await pg.context().close();
}

if (KARE) {
  for (const dil of ['tr-TR', 'de-DE', 'pt-BR']) {
    const pg = await ac(`2027-${E.ici}T12:00:00+03:00`, { ...VET, fruithole_level: '7', [E.kayit]: JSON.stringify({ yil: 2027, lv: [3] }) }, dil);
    await pg.evaluate(() => window.fruitHoleShowMenu()); await kare(pg, 'menu-' + dil);
    if (dil === 'tr-TR') {
      await pg.click('#levelsBtn'); await kare(pg, 'harita');
      await pg.evaluate(id => { document.getElementById('levels').classList.remove('show'); window.fruitHoleWear(id); }, E.id);
      for (const n of [3, 19]) {
        await pg.evaluate(l => { window.fruitHoleSeedField(7000 + l); window.fruitHoleProbe(l); window.fruitHoleStartLevel(); window.fruitHoleUnseedField(); }, n);
        await kare(pg, 'bolum-' + n);
      }
    }
    await pg.context().close();
  }
}
console.log(cikti.join('\n'));
}
await Promise.all(ETKINLIKLER.map(olc));
await br.close(); srv.close();
console.log(fails.length ? `\n${fails.length} kapı düştü` : '\nhepsi geçti');
process.exit(fails.length ? 1 : 0);
