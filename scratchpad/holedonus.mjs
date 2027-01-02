// Fruit Hole'a günlerce gelmeyen oyuncu: 3. ve 7. gün haberi doğru mu, ve
// haberin dediği hediye o gün gerçekten orada mı?
//
//   node build-www.mjs && node scratchpad/holedonus.mjs [--kare]
//
// Haber telefona günler önceden kuruluyor; yanlışsa bunu ilk gören oyuncu
// olur. Saat sahte, eklentiye ne gönderildiği ölçülüyor.
import { chromium } from '/opt/node22/lib/node_modules/playwright/index.mjs';
import { createServer } from 'http';
import { readFileSync } from 'fs';

const srv = createServer((q, r) => {
  const p = q.url === '/' ? '/index.html' : q.url.split('?')[0];
  let b = null;
  if (p === '/bos') b = Buffer.from('<p>bos');
  else try { b = readFileSync('/home/user/holegame/www-fruithole' + p); } catch {}
  if (b) { r.writeHead(200, { 'content-type': p.endsWith('.js') ? 'text/javascript' : 'text/html' }); r.end(b); }
  else { r.writeHead(404); r.end('no'); }
}).listen(8796);
const br = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium',
  args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });
let fail = 0;
const ok = (c, ad, not = '') => { if (!c) fail++; console.log(`  ${c ? 'OK  ' : 'FAIL'} ${ad}   ${not}`); };
const KARE = process.argv.includes('--kare');

// Her grup kendi oyuncusu: ayrı bağlam, aynı anda koşabiliyorlar.
async function oyuncu() {
  const ctx = await br.newContext({ viewport: { width: 360, height: 640 }, locale: 'en-US' });
  await ctx.addInitScript(() => {
    const Asil = Date;
    window.__kay = +(localStorage.getItem('__kay') || 0);
    window.Date = class extends Asil { constructor(...a) { if (a.length) super(...a); else super(Asil.now() + window.__kay); } static now() { return Asil.now() + window.__kay; } };
    window.saat = s => { window.__kay = new Asil(s).getTime() - Asil.now(); localStorage.setItem('__kay', window.__kay); };
    window.__ln = [];
    window.Capacitor = { isNativePlatform: () => true, Plugins: { LocalNotifications: {
      checkPermissions: async () => ({ display: 'granted' }), requestPermissions: async () => ({ display: 'granted' }),
      schedule: async o => { window.__ln.push(['kur', o.notifications]); }, cancel: async o => { window.__ln.push(['sil', o.notifications]); },
    } } };
  });
  const pg = await ctx.newPage();
  pg.setDefaultTimeout(60000);
  pg.hata = [];
  pg.on('pageerror', e => pg.hata.push(String(e).split('\n')[0]));
  // `daily` verilirse yeni oyuncu, yoksa telefondaki kayıtla.
  pg.ac = async (an, daily, ek = {}) => {
    await pg.goto('http://localhost:8796/bos');
    await pg.evaluate(({ an, daily, ek }) => {
      if (daily) { localStorage.clear();
        const k = { level: '9', stats: { levels: 8, stars: 20 }, notif: { asked: true, granted: true },
          daily: { streak: 3, missions: [], rewardClaimed: true, levels: 2, freeBoosters: {}, loot: { type: 'berry', amount: 1 }, ...daily } };
        for (const a in k) localStorage.setItem('fruithole_' + a, typeof k[a] === 'string' ? k[a] : JSON.stringify(k[a])); }
      for (const a in ek) localStorage.setItem(a, ek[a]);
      window.saat(an);
    }, { an, daily, ek });
    await pg.goto('http://localhost:8796/', { waitUntil: 'load' });
    await pg.waitForFunction(() => window.fruitHoleNotif && window.__ln.some(x => x[0] === 'kur'));
    if (!KARE) await pg.evaluate(() => { window.fruitHoleDrawOff(); });
  };
  pg.haber = () => pg.evaluate(() => {
    const son = ad => window.__ln.filter(x => x[0] === ad).pop()[1];
    return { sil: son('sil').map(x => x.id), kur: son('kur').map(n => { const t = new Date(n.schedule.at);
      return { id: n.id, title: n.title, body: n.body, ms: t.getTime(), gun: `${t.getMonth() + 1}-${t.getDate()}`, saat: t.getHours() }; }) };
  });
  pg.ekran = () => pg.evaluate(() => { const p = document.getElementById('daily'), d = JSON.parse(localStorage.getItem('fruithole_daily'));
    const s = [...p.querySelectorAll('button')].filter(b => !b.hidden).pop().getBoundingClientRect();
    return { acik: p.classList.contains('show'), alt: document.getElementById('dailySub').textContent, loot: d.loot, seri: d.streak,
      sig: s.bottom <= 640 && ![...p.querySelectorAll('button, h1, p')].some(e => !e.hidden && e.scrollWidth > e.clientWidth + 1) }; });
  // Ekranda yazanı değil, kasaya gireni ölç.
  pg.al = async () => { const t = (await pg.ekran()).loot.type;
    return pg.evaluate(t => { const k = () => JSON.parse(localStorage.getItem('fruithole_currency') || '{}')[t] || 0;
      const a = k(); document.getElementById('dailyBtn').click(); return k() - a; }, t); };
  pg.kapa = () => ctx.close();
  return pg;
}
const iz = [];
const grup = async f => { const pg = await oyuncu(), out = []; await f(pg, (c, ad, not) => out.push([c, ad, not])); iz.push(...pg.hata); await pg.kapa(); return out; };

const [g1, g2, g3, g4] = await Promise.all([
  grup(async (pg, ok) => {
    // [açılış, o gün oynadı mı, 3. ve 7. günden beklenenler]
    for (const [an, oynadi, bekle, ad] of [
      ['2026-11-10T12:00:00', true, ['11-13', '11-17'], 'oynayıp giden'],
      ['2026-11-10T21:00:00', false, ['11-13', '11-17'], 'akşam açıp oynamadan giden'],
      ['2026-12-29T12:00:00', true, ['1-1', '1-5'], 'yıl dönerken'],
      ['2027-01-29T12:00:00', true, ['2-5'], '3. günü 1 Şubat: kalp haberi kalıyor'],
      ['2027-01-25T12:00:00', true, ['1-28'], '7. günü 1 Şubat: kalp haberi kalıyor'],
      ['2027-03-17T12:00:00', false, ['3-24'], '3. günü 20 Mart: çiçek haberi kalıyor'],
    ]) {
      const g = new Date(an);
      await pg.ac(an, { date: `${g.getFullYear()}-${g.getMonth() + 1}-${g.getDate()}`, levels: oynadi ? 2 : 0 });
      const { sil, kur } = await pg.haber(), d = kur.filter(n => n.id >= 11);
      ok(d.map(n => n.gun).join() === bekle.join() && d.every(n => n.saat === 19 && /gift/i.test(n.title) && n.body),
        ad, kur.map(n => `${n.gun} ${n.title}`).join(' · '));
      ok(new Set(kur.map(n => n.gun)).size === kur.length && kur.every(n => n.ms > g && sil.includes(n.id)), '  günde bir, gelecekte, öncekiler siliniyor');
    }
    // Uygulama arkada beklerken gün döndü: eski haber kalmamalı.
    await pg.ac('2026-11-10T12:00:00', { date: '2026-11-10' });
    await pg.evaluate(async () => { document.getElementById('daily').classList.remove('show'); const gizle = g => { Object.defineProperty(document, 'hidden', { configurable: true, get: () => g }); document.dispatchEvent(new Event('visibilitychange', { bubbles: true })); };
      gizle(true); window.saat('2026-11-13T12:00:00'); gizle(false); await new Promise(r => setTimeout(r, 200)); });
    const s = (await pg.haber()).kur.filter(n => n.id >= 11).map(n => n.gun).join();
    ok(s === '11-16,11-20', 'üç gün arkada duran oyun açılınca haberler yeniden kuruluyor', s);
    ok((await pg.ekran()).acik && /gift/i.test((await pg.ekran()).alt), 've hediyesi de çıkıyor');
  }),
  grup(async (pg, ok) => {
    const gecmis = { 1: [390, 'seri'], 2: [210, 'seri'], 3: [330, 'hediye'], 5: [450, 'hediye'], 7: [570, 'hediye'], 40: [570, 'hediye'] };
    for (const k in gecmis) {
      const [para, tur] = gecmis[k], d = new Date(2026, 10, 10 + +k, 19, 5);
      await pg.ac(d.getTime(), { date: '2026-11-10' });
      const e = await pg.ekran();
      if (KARE && k === '7') await pg.screenshot({ path: '/tmp/holedonus.png' });
      const n = await pg.al();
      ok(e.acik && n === para && (tur === 'hediye') === (/gift/i.test(e.alt) && e.alt.includes(k)), `${k} gün sonra: ${para} meyve, ${tur}`, `+${n} · ${e.alt}`);
      const o = await pg.evaluate(() => window.__fa ? window.__fa.filter(x => x[0] === 'return_gift').map(x => x[1].days) : null);
      ok(JSON.stringify(o) === JSON.stringify(tur === 'hediye' ? [+k] : []), '  olay', JSON.stringify(o));
    }
  }),
  grup(async (pg, ok) => {
    await pg.ac('2026-11-15T12:00:00', { date: '2026-11-10' });
    await pg.ac('2026-11-16T12:00:00');
    ok((await pg.ekran()).loot.amount === 450, 'alınmayan hediye ertesi gün küçülmüyor', (await pg.ekran()).alt);
    await pg.al(); await pg.ac('2026-11-16T20:00:00');
    ok(!(await pg.ekran()).acik, 'alınınca aynı gün bir daha çıkmıyor');
    await pg.ac('2026-11-17T12:00:00');
    const e = await pg.ekran();
    ok(e.acik && !/gift/i.test(e.alt) && e.loot.amount === 330, 'ertesi gün olağan ödül', `${e.alt} ${e.loot.amount}`);
    for (const [date, ad] of [[undefined, 'günü olmayan'], ['bozuk', 'günü bozuk'], ['2026-12-25', 'saati geri alınmış']]) {
      await pg.ac('2026-11-15T12:00:00', { date });
      const b = await pg.ekran();
      ok(b.loot.amount === 210 && !/gift/i.test(b.alt), `${ad} kayıt: hediye yok, ödül sağlam`, `${b.loot.amount}`);
    }
  }),
  grup(async (pg, ok) => {
    const yazi = [];
    for (const dil of ['en', 'tr', 'es', 'pt', 'id', 'ru', 'hi', 'de', 'fr']) {
      await pg.ac('2026-11-17T12:00:00', { date: '2026-11-10' }, { fruithole_lang: yazi.length });
      const x = await pg.ekran(), h = (await pg.haber()).kur.find(n => n.id === 11);
      yazi.push({ dil, alt: x.alt, sig: x.acik && x.sig, haber: `${h.title} ${h.body}` });
    }
    for (const x of yazi) console.log(`     ${x.dil}: ${x.alt} · ${x.haber}`);
    ok(yazi.every(x => x.sig && x.alt.includes('7')), 'dokuz dilde 360×640 ekrana sığıyor', yazi.filter(x => !x.sig).map(x => x.dil).join());
    ok(new Set(yazi.map(x => x.alt)).size === 9 && new Set(yazi.map(x => x.haber)).size === 9, 'dokuz dilin dokuzu da çevrilmiş');
  }),
]);
for (const [ad, g] of [['1) Haberler', g1], ['2) Hediye o gün orada, kasaya giriyor', g2], ['3) Alınmamış hediye, bozuk kayıt', g3], ['4) Dokuz dil', g4]]) {
  console.log('\n' + ad); for (const x of g) ok(...x);
}
ok(!iz.length, 'sayfa hatası yok', iz[0] || '');
console.log(fail ? `\n${fail} kontrol düştü` : '\nhepsi geçti');
await br.close(); srv.close();
process.exit(fail ? 1 : 0);
