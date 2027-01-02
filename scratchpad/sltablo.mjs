// Liderlik tablosu: puan adil mi, doğru tabloya mı gidiyor?
//
//   node build-www.mjs && node scratchpad/sltablo.mjs
//
// Bu katmanın bütün hataları sessiz (bkz. `holeboard.mjs`): yanlış eklenti
// adı ya da parametre, telefonda "düğmeye bastım, bir şey olmadı" demek.
// Gerçek Google burada yok; eklentinin yerine çağrıları yazan bir sahtesi
// konuyor. Ölçülen:
//   1. Puan 0-10.000 arasında, ortadan kesen kenardan kesenden fazla
//      alıyor, ve haftanın uzun günü kısa gününden avantajlı değil
//   2. Puan yalnızca biten parkurdan, doğru kimlikle ve en iyisi gidiyor
//   3. Giriş açılışta sorulmuyor, dokununca soruluyor; başarısızlık
//      ekranda yazıyor; çevrimdışı biten parkur sonraki açılışta gidiyor,
//      dünkü gitmiyor
//   4. Eklenti yoksa düğme yok
//   5. Bitiş ekranı dokuz dilde, küçük telefonda taşmıyor
import { chromium } from '/opt/node22/lib/node_modules/playwright/index.mjs';
import { createServer } from 'http';
import { readFileSync } from 'fs';

const ID = 'SAHTE_TABLO';
const srv = createServer((q, r) => {
  const p = q.url === '/' ? '/index.html' : q.url.split('?')[0];
  try {
    let b = readFileSync('/home/user/holegame/www-slicer' + p);
    // Kimlik burada veriliyor: ölçüm Play Console'daki kimliğe bağlı değil.
    if (p === '/index.html')
      b = String(b).replace(/const LEADERBOARD_ID = '[^']*';/, `const LEADERBOARD_ID = '${ID}';`);
    r.writeHead(200, { 'content-type': p.endsWith('.js') ? 'text/javascript' : 'text/html' });
    r.end(b);
  } catch { r.writeHead(404); r.end('no'); }
}).listen(8751);

const br = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium',
  args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });
let fail = 0;
const ok = (c, ad, not = '') => { if (!c) fail++; console.log(`  ${c ? 'OK  ' : 'FAIL'} ${ad}   ${not}`); };
const hatalar = [];

// girmis: bu telefonda daha önce girilmiş. ag: gönderim çalışıyor mu.
function sahte({ girmis, reddet, ag }) {
  window.__pg = [];
  window.__ayar = { girmis, reddet, ag };
  const yaz = (ad, a) => window.__pg.push({ ad, ...(a || {}) });
  window.Capacitor = { isNativePlatform: () => true, Plugins: { PlayGames: {
    async signIn(o) {
      yaz('signIn', o);
      const s = window.__ayar;
      if (o && o.silent === false && !s.reddet) s.girmis = true;
      return { signedIn: !!s.girmis };
    },
    async submitScore(o) { yaz('submitScore', o); if (!window.__ayar.ag) throw new Error('ağ yok'); },
    async showLeaderboard(o) { yaz('showLeaderboard', o); },
  } } };
}
async function ac({ kayit = {}, pg: ayar = { girmis: true, ag: true }, w = 412, h = 915 } = {}) {
  const ctx = await br.newContext({ viewport: { width: w, height: h }, locale: 'en-US' });
  const pg = await ctx.newPage();
  pg.on('pageerror', e => hatalar.push(String(e).split('\n')[0]));
  if (ayar) await pg.addInitScript(sahte, ayar);
  await pg.addInitScript(kv => {
    if (localStorage.getItem('kuruldu')) return;
    localStorage.setItem('kuruldu', '1');
    for (const [k, v] of Object.entries(kv)) localStorage.setItem(k, JSON.stringify(v));
  }, { slicerush_level: 5, ...kayit });
  await pg.goto('http://localhost:8751/', { waitUntil: 'load', timeout: 90000 });
  await pg.waitForFunction(() => typeof window.sliceChal === 'function', null, { timeout: 60000 });
  await pg.evaluate(() => { window.sliceDrawOff(true); document.getElementById('dOk').click(); });
  return pg;
}
const cagri = (pg, ad) => pg.evaluate(a => window.__pg.filter(c => c.ad === a), ad);
// Parkuru bitir. `kay`: meyvenin ortasından ne kadar uzağa nişan alınıyor.
const bitir = (pg, gun, kay = 0) => pg.evaluate(([g, kay]) => {
  for (let k = 0; k < 10; k++) {
    window.sliceChalStart(g);
    let p = window.sliceProbe();
    for (let i = 0; i < 6000 && p.state === 'playing'; i++) {
      if (window.sliceAutoPlay() === 'cut' && kay) window.sliceSetTarget(window.sliceProbe().hedefY + kay);
      p = window.sliceStep(1 / (50 + k * 4));
    }
    if (p.state === 'clear') return { bitti: true, puan: window.sliceChal().turPuani, kesim: p.cut / p.total };
  }
  return { bitti: false };
}, [gun, kay]);

console.log('\n1) Puan');
{
  const pg = await ac();
  const gun = await pg.evaluate(() => window.sliceChal().bugun);
  const orta = [], kenar = [];
  for (let g = gun; g < gun + 14; g++) {
    // Küçük bir kayma: meyveyi kaçırtmıyor, yalnızca ortadan ayırıyor.
    const a = await bitir(pg, g), b = await bitir(pg, g, 0.12);
    if (a.bitti) orta.push({ z: await pg.evaluate(() => window.sliceChal().zorluk), ...a });
    if (b.bitti) kenar.push(b);
  }
  const ort = l => Math.round(l.reduce((t, x) => t + x.puan, 0) / l.length);
  console.log('     ' + orta.map(x => `z${x.z}:${x.puan} (%${Math.round(x.kesim * 100)})`).join('  '));
  const kes = l => Math.round(l.reduce((t, x) => t + x.kesim, 0) / l.length * 100);
  console.log(`     ortadan ${ort(orta)} (kesim %${kes(orta)}) · kenardan ${ort(kenar)} (kesim %${kes(kenar)})`);
  // Uzun bıçak satın alınıyor; tabloyu cüzdan sıralamamalı. Kapı değil,
  // tablo: sürücü insan değil ve fark gürültüsüne yakın.
  for (const i of [0, 3, 5]) {
    await pg.evaluate(k => window.sliceBlade(k), i);
    const l = [];
    for (let g = gun; g < gun + 14; g++) { const x = await bitir(pg, g); if (x.bitti) l.push(x); }
    console.log(`     bıçak ${i}: puan ${ort(l)} · kesim %${kes(l)} · ${l.length}/14`);
  }
  await pg.evaluate(() => window.sliceBlade(0));
  ok(orta.length >= 12 && orta.every(x => x.puan > 0 && x.puan <= 10000), 'puan 0-10.000 arasında', `${orta.length}/14 gün`);
  ok(ort(orta) > ort(kenar), 'ortadan kesmek daha çok puan');
  ok(new Set(orta.map(x => x.puan)).size === orta.length, 'puanlar birbirinden ayrı, sıralama yapıyor');
  await pg.context().close();
}

console.log('\n2) Gönderim');
{
  const pg = await ac();
  const gun = await pg.evaluate(() => window.sliceChal().bugun);
  const ilk = await cagri(pg, 'signIn');
  ok(ilk.length === 1 && ilk[0].silent !== false, 'açılışta yalnızca sessiz giriş');
  await pg.evaluate(g => { window.sliceChalStart(g);
    for (let i = 0; i < 6000 && window.sliceProbe().state === 'playing'; i++) window.sliceStep(1 / 60); }, gun);
  const carpti = await pg.evaluate(() => window.sliceProbe().state);
  ok(carpti === 'over' && !(await cagri(pg, 'submitScore')).length, 'yarıda kalan parkur puan göndermiyor', carpti);
  const r = await bitir(pg, gun);
  const s = await cagri(pg, 'submitScore');
  ok(r.bitti && s.length === 1 && s[0].leaderboardId === ID && s[0].score === r.puan, 'biten parkur doğru kimlikle gitti', JSON.stringify(s));
  await bitir(pg, gun, 0.45);
  const son = (await cagri(pg, 'submitScore')).pop();
  const en = await pg.evaluate(() => window.sliceChal().puan);
  ok(son.score === en && en >= r.puan, 'sonraki denemede günün en iyisi gidiyor', `${en}`);
  const n = (await cagri(pg, 'submitScore')).length;
  await pg.evaluate(() => { document.getElementById('clearQuitBtn').click(); window.sliceStart(3); window.sliceRun(6000); });
  ok((await cagri(pg, 'submitScore')).length === n, 'sıradan bölüm puan göndermiyor');
  ok(!(await pg.isVisible('#cPuanSat')) && !(await pg.isVisible('#clearRetry')), 'sıradan bölümün bitiş ekranı değişmedi');
  await bitir(pg, gun);
  ok(await pg.isVisible('#cPuanSat'), 'parkurun bitişinde puan satırı var');
  await pg.click('#cPuanSat');
  await pg.waitForFunction(() => window.__pg.some(c => c.ad === 'showLeaderboard'), null, { timeout: 5000 });
  ok((await cagri(pg, 'showLeaderboard'))[0].leaderboardId === ID, 'puana dokununca tablo açılıyor');
  await pg.click('#clearRetry');
  const t = await pg.evaluate(() => ({ s: window.sliceProbe().state, o: window.sliceChal().oynanan }));
  ok(t.s === 'playing' && t.o === gun, 'tekrar dene aynı parkuru açıyor', JSON.stringify(t));
  await pg.context().close();
}

console.log('\n3) Giriş');
{
  const pg = await ac({ pg: { girmis: false, reddet: true, ag: true } });
  const gun = await pg.evaluate(() => window.sliceChal().bugun);
  await bitir(pg, gun);
  ok(!(await cagri(pg, 'submitScore')).length, 'girmemiş oyuncuda gönderim denenmiyor');
  await pg.evaluate(() => document.getElementById('clearQuitBtn').click());
  await pg.click('#chalBtn');
  const yazi = () => pg.textContent('#boardBtn');
  ok(/SIGN IN/.test(await yazi()), 'düğme girişi teklif ediyor', await yazi());
  await pg.click('#boardBtn');
  await pg.waitForFunction(() => /COULD NOT/.test(document.getElementById('boardBtn').textContent), null, { timeout: 5000 });
  ok(!(await cagri(pg, 'showLeaderboard')).length, 'giriş olmadıysa söyleniyor, tablo istenmiyor', await yazi());
  await pg.evaluate(() => { window.__ayar.reddet = false; });
  await pg.click('#boardBtn');
  await pg.waitForFunction(() => window.__pg.some(c => c.ad === 'showLeaderboard'), null, { timeout: 5000 });
  const sira = await pg.evaluate(() => window.__pg.map(c => c.ad));
  ok(sira.indexOf('submitScore') > 0 && sira.indexOf('submitScore') < sira.indexOf('showLeaderboard'),
     'girince bugünün puanı tablodan önce gidiyor', sira.join(' '));
  await pg.context().close();

  const c = await ac({ pg: { girmis: true, ag: false } });
  await bitir(c, gun);
  const puan = await c.evaluate(() => window.sliceChal().puan);
  await c.context().close();
  for (const [ad, g, bekle] of [['çevrimdışı biten parkur sonraki açılışta gidiyor', gun, 1], ['dünün puanı gitmiyor', gun - 1, 0]]) {
    const d = await ac({ kayit: { slicerush_chal: { gun: g, yuzde: 80, yildiz: 2, deneme: 1, son: g, sayi: 1, puan } } });
    await d.waitForTimeout(500);
    const s = await cagri(d, 'submitScore');
    ok(s.length === bekle && (!bekle || s[0].score === puan), ad, `${s.length}`);
    await d.context().close();
  }
}

console.log('\n4) Eklenti yok');
{
  const pg = await ac({ pg: null });
  await pg.click('#chalBtn');
  ok(!(await pg.isVisible('#boardBtn')), 'düğme görünmüyor');
  await pg.context().close();
}

console.log('\n5) Küçük telefon, dokuz dil');
{
  const pg = await ac({ w: 360, h: 568 });
  const gun = await pg.evaluate(() => window.sliceChal().bugun);
  await bitir(pg, gun);
  const dert = [];
  for (let i = 0; i < 9; i++) {
    const d = await pg.evaluate(() => {
      document.getElementById('langBtn').click();
      const cik = [];
      for (const id of ['clearRetry', 'clearQuitBtn', 'cPuanSat', 'boardBtn']) {
        const e = document.getElementById(id);
        const ekran = id === 'boardBtn' ? 'chal' : 'clear';
        document.querySelectorAll('.screen').forEach(s => s.classList.toggle('show', s.id === ekran));
        if (id === 'boardBtn') for (const y of ['boardIn', 'board', 'boardNo']) {
          const d = window.sliceDil();
          e.textContent = d.dil >= 2 ? d.ceviri[y][d.dil - 2] : d.metin[y][d.dil];
          if (e.scrollWidth > e.clientWidth + 1) cik.push(`${id}/${y}`);
        } else if (e.scrollWidth > e.clientWidth + 1 || !e.offsetWidth) cik.push(id);
        else if (e.getBoundingClientRect().height < 44) cik.push(id + ' alçak');
        const s = document.getElementById(ekran);
        if (s.scrollWidth > innerWidth + 1) cik.push(ekran + ' yatay');
      }
      return { dil: document.documentElement.lang, cik };
    });
    if (d.cik.length) dert.push(`${d.dil}: ${d.cik.join(', ')}`);
  }
  ok(!dert.length, 'yeni yazılar kutusuna sığıyor', dert.join(' | '));
  await pg.context().close();
}

ok(hatalar.length === 0, 'sayfa hatası yok', hatalar.slice(0, 3).join(' | '));
console.log(fail ? `\n${fail} FAIL` : '\nhepsi geçti');
await br.close(); srv.close();
process.exit(fail ? 1 : 0);
