// Bulut kayıt oyuncunun ilerlemesini hiçbir yolda kaybettirmiyor mu?
//
//   node scratchpad/bulut.mjs            # üç oyun
//   node scratchpad/bulut.mjs slicer     # tek oyun
//
// Gerçek Google yok: `PlayGames` eklentisinin sahtesi, bulutu burada tutan
// iki işlevle konuşuyor. Her "telefon" ayrı bir tarayıcı bağlamı, yani ayrı
// `localStorage`. Gerçek girişin ve gerçek bulutun çalıştığı ancak
// telefonda görülür (BULUT.md, "Dene").
//
// Yayındaki oyunun oyuncuları var ve bu özelliğin yapabileceği en kötü şey
// çalışmamak değil, 90. bölümdeki kaydın üstüne boş bir kayıt yazmak.
// Kapıların çoğu o yüzden "ne yazılmadı" diye soruyor.
import { chromium } from '/opt/node22/lib/node_modules/playwright/index.mjs';
import { createServer } from 'http';
import { readFileSync } from 'fs';

const fab = (lvl, para, ek = {}) => JSON.stringify({ lvl: [lvl, lvl, lvl, lvl],
  mgr: [false, false, false, false], cash: para, totalEarned: para * 3, lifetime: 0,
  branches: 0, seen: Date.now(), tut: 99, tutV: 99, ...ek });
const OYUN = {
  fruithole: {
    A: { fruithole_level: '40', fruithole_stars: '{"1":3,"2":2}', fruithole_currency: '{"berry":5000}' },
    B: { fruithole_level: '55', fruithole_stars: '{"1":3,"2":3}', fruithole_currency: '{"berry":100}' },
    haric: { fruithole_iap: '{"remove_ads":true}', fruithole_lang: '0', fruithole_muted: '1' },
    bak: 'fruithole_level',
  },
  slicer: {
    A: { slicerush_level: '12', slicerush_stars: '{"1":3}', slicerush_coins: '900', slicerush_blades: '[0,1]' },
    B: { slicerush_level: '20', slicerush_stars: '{"1":2}', slicerush_coins: '50', slicerush_blades: '[0]' },
    haric: { slicerush_iap: '{"remove_ads":true}', slicerush_lang: '0', slicerush_muted: 'true' },
    bak: 'slicerush_level',
  },
  tycoon: {
    A: { motorworks_save: fab(20, 5e6) }, B: { motorworks_save: fab(35, 9e7) },
    haric: { tycoon_iap: '{"double":true}' },
    bak: 'motorworks_save',
  },
};
const secili = process.argv.slice(2).filter(a => OYUN[a]);
const oyunlar = secili.length ? secili : Object.keys(OYUN);

let fail = 0;
const br = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium',
  args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });

async function olc(oyun, cikti) {
  const O = OYUN[oyun];
  const ok = (iyi, ad, not = '') => { if (!iyi) fail++; cikti.push(`  ${iyi ? 'OK  ' : 'FAIL'} ${ad}   ${not}`); };
  const baslik = s => cikti.push('\n' + s);
  const oz = o => JSON.parse(o);

  // Yapım kapalı hâliyle geliyor; ölçüm onu açık yapıma çeviriyor, tıpkı
  // `play-games.json`'un yapacağı gibi.
  const html = readFileSync(`/home/user/holegame/www-${oyun}/index.html`, 'utf8')
    .replace(/const BULUT_ACIK = (true|false);/, 'const BULUT_ACIK = false;');
  const srv = createServer((q, r) => {
    const p = q.url.split('?')[0];
    if (p === '/' || p === '/kapali') {
      r.writeHead(200, { 'content-type': 'text/html' });
      r.end(p === '/' ? html.replace('const BULUT_ACIK = false;', 'const BULUT_ACIK = true;') : html);
    } else if (p === '/bos') { r.writeHead(200, { 'content-type': 'text/html' }); r.end(''); }
    else {
      try { const b = readFileSync(`/home/user/holegame/www-${oyun}${p}`);
        r.writeHead(200, { 'content-type': 'text/javascript' }); r.end(b); }
      catch { r.writeHead(404); r.end(); }
    }
  }).listen(0);
  const kok = `http://localhost:${srv.address().port}`;

  const yeniBulut = () => ({ data: '', yazma: 0, okuma: 0, bozuk: false });
  // Bir telefon: kendi deposu, ortak bulut.
  async function telefon(bulut, kv, { girisli = true, hesap = 'p1' } = {}) {
    const ctx = await br.newContext({ viewport: { width: 412, height: 915 }, locale: 'en-US' });
    const f = { ctx, bulut, girisli, hata: [] };
    await ctx.exposeFunction('__oku', () => { bulut.okuma++; return bulut.data; });
    await ctx.exposeFunction('__yaz', d => {
      if (bulut.bozuk) return false;
      bulut.yazma++; bulut.data = d; return true;
    });
    await ctx.addInitScript(([girisli, hesap]) => {
      window.Capacitor = { isNativePlatform: () => true, Plugins: { PlayGames: {
        isSignedIn: async () => ({ signedIn: girisli || !!window.__girdi }),
        signIn: async o => {
          if (o && o.silent === false) window.__girdi = true;
          return { signedIn: girisli || !!window.__girdi };
        },
        getPlayer: async () => ({ playerId: hesap }),
        addListener: async () => ({ remove() {} }),
        loadSnapshot: async () => ({ snapshot: { name: 'save', data: await window.__oku() } }),
        saveSnapshot: async o => { if (!await window.__yaz(o.data)) throw new Error('26572'); },
        submitScore: async () => {}, showLeaderboard: async () => {},
      } } };
    }, [girisli, hesap]);
    ctx.setDefaultTimeout(15000);
    f.pg = await ctx.newPage();
    f.pg.on('pageerror', e => f.hata.push(String(e)));
    await f.pg.goto(kok + '/bos');
    await f.pg.evaluate(kv => { for (const k in kv) localStorage.setItem(k, kv[k]); }, kv);
    f.ac = async (yol = '/') => {
      await f.pg.goto(kok + yol, { waitUntil: 'load', timeout: 60000 });
      await f.pg.waitForFunction(() => document.querySelector('canvas') && window.Bulut, null, { timeout: 60000 });
    };
    // Oyun kapanırken önce arka plana gidiyor.
    f.gizle = async g => {
      await f.pg.evaluate(g => {
        Object.defineProperty(document, 'hidden', { configurable: true, get: () => g });
        document.dispatchEvent(new Event('visibilitychange', { bubbles: true }));
      }, g);
    };
    f.kapat = async () => { await f.gizle(true); await f.pg.waitForTimeout(300); await f.pg.goto(kok + '/bos'); };
    f.bekle = d => f.pg.waitForFunction(d => window.Bulut && window.Bulut.durum().durum === d, d, { timeout: 15000 })
      .then(() => true, () => false);
    f.depo = () => f.pg.evaluate(() => ({ ...localStorage }));
    f.koy = kv => f.pg.evaluate(kv => { for (const k in kv) localStorage.setItem(k, kv[k]); }, kv);
    f.son = async () => { ok(!f.hata.length, 'sayfa hatası yok', f.hata.join(' | ').slice(0, 160)); await ctx.close(); };
    return f;
  }
  // Motor Works'ün kaydı açık oyunda her saniye değişiyor; karşılaştırılan
  // şey istasyon seviyeleri. Ötekilerde bölüm.
  const iz = ham => { if (!ham) return null; if (oyun !== 'tycoon') return ham; return oz(ham).lvl[0]; };
  const izA = iz(O.A[O.bak]), izB = iz(O.B[O.bak]);
  const bulutIz = b => b.data ? iz(oz(b.data).kv[O.bak]) : null;
  const yerelIz = async f => iz((await f.depo())[O.bak]);

  baslik('1) Eski oyuncu, boş bulut: ilerleme buluta çıkıyor, telefondaki aynen duruyor');
  const b1 = yeniBulut();
  const a = await telefon(b1, { ...O.A, ...O.haric });
  await a.ac();
  ok(await a.bekle('tamam'), 'eşitlendi', JSON.stringify(await a.pg.evaluate(() => window.Bulut.durum())));
  ok(bulutIz(b1) === izA, 'bulutta bu ilerleme var', `${bulutIz(b1)}`);
  ok(await yerelIz(a) === izA, 'telefondaki değişmedi');
  const giden = b1.data ? Object.keys(oz(b1.data).kv) : [];
  ok(Object.keys(O.haric).every(k => !giden.includes(k)), 'satın alma, dil ve ses gitmiyor', giden.join(' '));
  await a.kapat();

  baslik('2) Yeni telefon: sormadan geri geliyor');
  const b = await telefon(b1, {});
  await b.ac();
  ok(await b.bekle('tamam'), 'eşitlendi');
  ok(await yerelIz(b) === izA, 'ilerleme geldi', `${await yerelIz(b)}`);
  ok(await b.pg.evaluate(() => !document.querySelector('#bulutPerde.show')), 'soru çıkmadı');
  ok(!(await b.depo()).bulut_bekleyen, 'bekleyen kayıt temizlendi');

  baslik('3) İkinci telefonda ilerlendi, birincisi geride: birincisi sormadan yetişiyor');
  await b.kapat(); await b.koy(O.B); await b.ac();
  ok(await b.bekle('tamam') && bulutIz(b1) === izB, 'ikinci telefon buluta yazdı', `${bulutIz(b1)}`);
  await b.kapat();
  await a.ac();
  await a.pg.waitForFunction(([k, v, ty]) => { const h = localStorage.getItem(k);
    return h && (ty ? JSON.parse(h).lvl[0] : h) === v; }, [O.bak, izB, oyun === 'tycoon'], { timeout: 15000 }).catch(() => {});
  ok(await yerelIz(a) === izB, 'birinci telefon yetişti', `${await yerelIz(a)}`);
  const satin = Object.entries(O.haric).filter(([k]) => /iap/.test(k));
  const da = await a.depo();
  ok(satin.every(([k, v]) => da[k] === v), 'satın alma yerinde kaldı');
  await a.son(); await b.son();

  baslik('4) İki telefonda ayrı ayrı ilerlenmiş: soruluyor, cevaptan önce hiçbir şey yazılmıyor');
  const b4 = yeniBulut();
  const x = await telefon(b4, O.B); await x.ac(); await x.bekle('tamam'); await x.kapat(); await x.son();
  const once = b4.data;
  const y = await telefon(b4, O.A);
  await y.ac();
  ok(await y.bekle('iki'), 'iki kayıt olduğunu anladı');
  ok(await y.pg.waitForSelector('#bulutPerde.show #bulutTelefon', { timeout: 20000 }).then(() => true, () => false), 'soru çıktı');
  if (process.env.GORUNTU) await y.pg.screenshot({ path: `${process.env.GORUNTU}/${oyun}-soru.png` });
  ok(b4.data === once && await yerelIz(y) === izA, 'iki taraf da dokunulmamış');
  await y.pg.click('#bulutKapat');
  await y.gizle(true); await y.gizle(false); await y.pg.waitForTimeout(500);
  ok(b4.data === once, '"sonra" denince buluta yazılmıyor');
  await y.ac(); await y.pg.waitForSelector('#bulutBulut', { timeout: 15000 });
  await Promise.all([y.pg.waitForEvent('load'), y.pg.click('#bulutBulut')]);
  ok(await y.bekle('tamam') && await yerelIz(y) === izB, 'bulut seçildi, o geldi', `${await yerelIz(y)}`);
  const sakli = oz((await y.depo()).bulut_onceki || '{"kv":{}}');
  ok(iz(sakli.kv[O.bak]) === izA, 'telefondaki eski kayıt saklandı');

  baslik('5) Yanlış seçen geri dönebiliyor, ve bulut da onu izliyor');
  await y.pg.evaluate(() => document.getElementById('bulutBtn').click());
  await y.pg.click('#bulutOnceki');
  ok(await y.pg.evaluate(() => !!document.querySelector('#bulutPerde.show')), 'ilk dokunuş yalnızca soruyor');
  if (process.env.GORUNTU) await y.pg.screenshot({ path: `${process.env.GORUNTU}/${oyun}-perde.png` });
  await Promise.all([y.pg.waitForEvent('load'), y.pg.click('#bulutOnceki')]);
  await y.bekle('tamam');
  ok(await yerelIz(y) === izA && bulutIz(b4) === izA, 'eski kayıt iki yerde de geri geldi', `${await yerelIz(y)} · ${bulutIz(b4)}`);
  await y.son();

  baslik('6) Aynı durumda "bu telefon" seçilirse');
  const b6 = yeniBulut(); b6.data = once;
  const z = await telefon(b6, O.A); await z.ac();
  await z.pg.waitForSelector('#bulutTelefon', { timeout: 15000 });
  await z.pg.click('#bulutTelefon');
  ok(await z.bekle('tamam') && bulutIz(b6) === izA && await yerelIz(z) === izA, 'telefondaki buluta çıktı');
  ok(iz(oz((await z.depo()).bulut_onceki || '{"kv":{}}').kv[O.bak]) === izB, 'buluttaki eski kayıt saklandı');
  await z.son();

  baslik('7) Bulut çalışmadığında telefondaki kayıt etkilenmiyor');
  const b7 = yeniBulut();
  const c = await telefon(b7, O.A);
  await c.ctx.route('**/bos', r => r.continue());
  await c.pg.addInitScript(() => Object.defineProperty(navigator, 'onLine', { configurable: true, get: () => !window.__yokBag && !sessionStorage.yok }));
  await c.pg.evaluate(() => { sessionStorage.yok = '1'; });
  await c.ac();
  ok(await c.bekle('yok') && b7.yazma === 0, 'çevrimdışı: hiç yazılmıyor');
  await c.pg.evaluate(() => { delete sessionStorage.yok; dispatchEvent(new Event('online')); });
  ok(await c.bekle('tamam') && b7.yazma === 1, 'bağlantı gelince yazıyor');
  b7.bozuk = true; await c.kapat(); await c.koy(O.B); await c.ac();
  ok(await c.bekle('hata') && await yerelIz(c) === izB, 'yazma reddedildi, telefondaki duruyor');
  b7.bozuk = false; await c.ac();
  ok(await c.bekle('tamam') && bulutIz(b7) === izB, 'sonraki açılışta kendini toparlıyor, sormadan');
  await c.son();

  baslik('8) Okunamayan ve daha yeni sürümden gelen bulut');
  const b8 = yeniBulut(); b8.data = JSON.stringify({ v: 99, kv: {} });
  const d = await telefon(b8, O.A); await d.ac();
  ok(await d.bekle('yeni') && b8.yazma === 0, 'yeni sürümün kaydına dokunulmuyor');
  b8.data = '{yarım'; await d.ac();
  ok(await d.bekle('tamam') && bulutIz(b8) === izA, 'bozuk bulutun yerine telefondaki yazılıyor');
  await d.son();

  baslik('9) Giriş yapmamış oyuncu ve kapalı yapım');
  const b9 = yeniBulut();
  const e = await telefon(b9, O.A, { girisli: false }); await e.ac();
  await e.pg.waitForTimeout(500);
  ok(b9.okuma === 0 && b9.yazma === 0, 'giriş yokken buluta gidilmiyor');
  await e.pg.evaluate(() => document.getElementById('bulutBtn').click());
  const derin = await e.pg.evaluate(() => history.state);
  await e.pg.goBack({ timeout: 3000 }).catch(() => {});
  await e.pg.waitForTimeout(300);
  ok(!!derin && await e.pg.evaluate(() => !document.querySelector('#bulutPerde.show')), 'geri tuşu perdeyi kapatıyor');
  await e.pg.evaluate(() => document.getElementById('bulutBtn').click());
  await e.pg.click('#bulutGiris');
  ok(await e.bekle('tamam') && bulutIz(b9) === izA, 'düğmeden girince kaydediyor');
  await e.son();
  const b10 = yeniBulut();
  const g = await telefon(b10, O.A); await g.ac('/kapali'); await g.pg.waitForTimeout(500);
  ok(b10.okuma === 0 && await g.pg.evaluate(() => getComputedStyle(document.getElementById('bulutBtn')).display === 'none'
    && !document.getElementById('bulutPerde')), 'kapalı yapımda düğme yok, buluta gidilmiyor');
  await g.son();

  if (oyun !== 'tycoon') {
    baslik('10) Tur ortasında sayfa yenilenmiyor, soru çıkmıyor');
    const b11 = yeniBulut(); b11.data = once;
    const t = await telefon(b11, O.A, { girisli: false }); await t.ac();
    await t.pg.evaluate(() => { window.__girdi = true; document.getElementById('playBtn').click(); });
    await t.gizle(false);
    // Giriş turdayken tamamlanıyor: soru tur bitene kadar beklemeli.
    await t.pg.evaluate(() => { document.getElementById('bulutBtn').click(); });
    await t.pg.evaluate(() => { const p = document.getElementById('bulutGiris'); document.getElementById('bulutPerde').classList.remove('show'); p.click(); });
    ok(await t.bekle('iki'), 'karar bekliyor');
    await t.pg.waitForTimeout(2500);
    ok(await t.pg.evaluate(() => !document.querySelector('#bulutPerde.show')), 'turda perde çıkmadı');
    ok(b11.data === once && await yerelIz(t) === izA, 'hiçbir şey yazılmadı');
    await t.son();
  }
  srv.close();
}
await Promise.all(oyunlar.map(async o => {
  const cikti = [];
  try { await olc(o, cikti); }
  catch (e) { fail++; cikti.push(`  FAIL ölçülemedi: ${String(e.stack).slice(0, 400)}`); }
  // Çıktı oyun oyun basılıyor: üçü aynı anda koşuyor, satırlar karışırdı.
  console.log(`\n===== ${o}` + cikti.join('\n'));
}));
await br.close();
console.log(fail ? `\n${fail} FAIL` : '\nhepsi OK');
process.exit(fail ? 1 : 0);
