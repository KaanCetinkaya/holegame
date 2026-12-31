// Hata avında (31 Aralık 2026) bulunanlar geri gelmesin.
//
//   node build-www.mjs && node scratchpad/slhata.mjs
//   KLASOR=/tmp/www-eski node scratchpad/slhata.mjs   # başka bir yapımda
//
// Her madde oyunda gerçekten yanlıştı: betik eski yapımda koşturuldu ve
// biri dışında hepsi düştü. O biri ("para iki kez yazılmıyor") düzeltmenin
// kendisini bekliyor. Akışa dair yeni bir hata bulununca `VAKA`ya ekle.
// Her madde kendi sekmesinde ve kendi kaydıyla koşuyor.
import { chromium } from '/opt/node22/lib/node_modules/playwright/index.mjs';
import { createServer } from 'http';
import { readFileSync } from 'fs';

const KLASOR = process.env.KLASOR || '/home/user/holegame/www-slicer';
const srv = createServer((q, r) => {
  const p = q.url === '/' ? '/index.html' : q.url.split('?')[0];
  try {
    const b = readFileSync(KLASOR + p);
    r.writeHead(200, { 'content-type': p.endsWith('.js') ? 'text/javascript' : 'text/html' });
    r.end(b);
  } catch { r.writeHead(404); r.end('no'); }
}).listen(8698);

const uyu = ms => new Promise(r => setTimeout(r, ms));
const br = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium',
  args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });

// Sayfayı aç. `gun`: takvim kaç gün ileri; `__ileri` ile sonradan da oynatılıyor.
// Bugünün ödülü alınmış geliyor, yoksa her madde önce onu kapatmak zorunda kalırdı.
async function ac({ kayit = {}, odul = false, cizim = false, eklenti = '' } = {}) {
  const cx = await br.newContext({ viewport: { width: 412, height: 915 }, locale: 'en-US' });
  const pg = await cx.newPage();
  pg.hata = [];
  pg.on('pageerror', e => pg.hata.push(String(e).split('\n')[0]));
  await pg.addInitScript(([kayit, odul, eklenti]) => {
    const D = Date;
    window.__kayma = 0;
    window.Date = class extends D {
      constructor(...a) { a.length ? super(...a) : super(D.now() + window.__kayma); }
      static now() { return D.now() + window.__kayma; }
    };
    if (!localStorage.getItem('kuruldu')) {
      localStorage.setItem('kuruldu', '1');
      const t = new D(), gun = Math.floor((t.getTime() - t.getTimezoneOffset() * 60000) / 86400000);
      const k = { level: 6, dayLast: odul ? gun - 1 : gun, dayStreak: 1, ...kayit };
      for (const a in k) localStorage.setItem('slicerush_' + a, JSON.stringify(k[a]));
    }
    if (eklenti === 'bildirim') {
      window.__kurulan = [];
      window.Capacitor = { isNativePlatform: () => true, Plugins: { LocalNotifications: {
        checkPermissions: async () => ({ display: 'granted' }), cancel: async () => {},
        schedule: async o => { window.__kurulan.push(o.notifications[0]); } } } };
    }
    if (eklenti === 'tablo') {
      window.__puan = [];
      window.Capacitor = { isNativePlatform: () => true, Plugins: { PlayGames: {
        signIn: async () => ({ signedIn: true }), isSignedIn: async () => ({ signedIn: true }),
        addListener: async () => ({ remove() {} }),
        submitScore: async o => { if (window.__cevrimdisi) throw new Error('ag yok'); window.__puan.push(o.score); } } } };
    }
  }, [kayit, odul, eklenti]);
  await pg.goto('http://localhost:8698/', { waitUntil: 'load' });
  await pg.waitForFunction(() => typeof window.sliceMeta === 'function', null, { timeout: 60000 });
  if (!cizim) await pg.evaluate(() => window.sliceDrawOff());
  pg.bas = id => pg.evaluate(i => document.getElementById(i).click(), id);
  pg.ekran = () => pg.evaluate(() => [...document.querySelectorAll('.screen.show')].map(s => s.id).join(','));
  pg.kasa = () => pg.evaluate(() => JSON.parse(localStorage.getItem('slicerush_coins') || '0'));
  // Arka plana git, istenirse gün dönsün, geri gel.
  pg.gizle = (gun = 0) => pg.evaluate(async g => {
    const ayar = v => { Object.defineProperty(document, 'hidden', { configurable: true, get: () => v });
      document.dispatchEvent(new Event('visibilitychange', { bubbles: true })); };
    ayar(true); window.__kayma += g * 86400000; ayar(false);
  }, gun);
  // Sürücü turun bir kısmını oynuyor, sonra bıçak tavanda kalıp çarpıyor.
  pg.carp = (n = 6) => pg.evaluate(n => {
    for (let k = 0; k < 40; k++) {
      window.sliceStart(n);
      for (let i = 0; i < 4000 && window.sliceProbe().state === 'playing'; i++) {
        if (window.sliceProbe().cut < 12) window.sliceAutoPlay(); else window.sliceSetTarget(k % 2 ? 0 : 9);
        window.sliceStep();
        // Bitmesin: biten bir tur kasayı ve komboyu değiştirirdi.
        if (window.sliceProbe().dist > window.sliceProbe().courseEnd - 2) break;
      }
      const p = window.sliceProbe();
      if (p.state === 'over') return p;
    }
    return null;
  }, n);
  return pg;
}

const VAKA = {
  'geri tuşu günlük ödülde oyundan çıkmıyor': async (ok, ac) => {
    const pg = await ac({ odul: true });
    ok(await pg.ekran() === 'menu,daily', 'ödül menünün üstünde açık', await pg.ekran());
    const once = await pg.kasa();
    ok(await pg.evaluate(() => !!(history.state && history.state.sl)), 'geri tuşunun kapatacağı bir şey var');
    await pg.goBack({ waitUntil: 'commit' }).catch(() => {}); await uyu(300);
    const e = await pg.ekran().catch(() => 'sayfa gitti');
    ok(e === 'menu', 'menüdeyiz', e);
    ok(await pg.kasa().catch(() => 0) > once, 'ödül alındı');
    ok(!await pg.evaluate(() => !!(history.state && history.state.sl)).catch(() => 1), 'menüde fazladan girdi yok');
  },
  'bitiş ekranında kapatılan oyun parayı kaybetmiyor': async (ok, ac) => {
    const pg = await ac();
    const p = await pg.evaluate(() => { window.sliceStart(6); window.sliceRun(); return { ...window.sliceMeta(), d: window.sliceProbe().state }; });
    ok(p.d === 'clear' && p.runCoins > 0, 'bölüm bitti', `🪙 ${p.runCoins}`);
    await pg.reload(); await pg.waitForFunction(() => window.sliceMeta);
    let c = (await pg.evaluate(() => window.sliceMeta())).coins;
    ok(c === p.coins + p.runCoins, 'para yeni açılışta kasada', `${c}`);
    await pg.evaluate(() => window.sliceDrawOff());
    const q = await pg.carp();
    const m = await pg.evaluate(() => window.sliceMeta());
    await pg.reload(); await pg.waitForFunction(() => window.sliceMeta);
    c = (await pg.evaluate(() => window.sliceMeta())).coins;
    ok(q && m.runCoins > 0 && c === m.coins + m.runCoins, 'çarpma ekranında da', `${m.coins}+${m.runCoins} → ${c}`);
  },
  'para iki kez yazılmıyor': async (ok, ac) => {
    const pg = await ac({ kayit: { iap: { remove_ads: true } } });
    await pg.carp();
    const a = await pg.evaluate(() => window.sliceMeta());
    await pg.bas('reviveBtn'); await uyu(100);
    ok(await pg.kasa() === a.coins, 'devam edince turun parası kasadan çıktı', `${await pg.kasa()}`);
    const b = await pg.evaluate(() => { window.sliceRun(); return { ...window.sliceMeta(), d: window.sliceProbe().state }; });
    await pg.bas(b.d === 'clear' ? 'clearQuitBtn' : 'overQuitBtn');
    ok(await pg.kasa() === a.coins + b.runCoins, 'çıkışta bir kez yazıldı', `${a.coins}+${b.runCoins} → ${await pg.kasa()}`);
  },
  'devam edilen turun kesimleri bir kez sayılıyor': async (ok, ac) => {
    const pg = await ac({ kayit: { iap: { remove_ads: true } } });
    await pg.carp();
    const a = await pg.evaluate(() => ({ ...window.sliceGoals().stats, kes: window.sliceProbe().cut }));
    await pg.bas('reviveBtn'); await uyu(100);
    const b = await pg.evaluate(() => { window.sliceRun(); return { ...window.sliceGoals().stats, kes: window.sliceProbe().cut }; });
    ok(b.cuts - a.cuts === b.kes - a.kes, 'yalnızca yeni kesimler eklendi', `+${b.cuts - a.cuts}, kesilen ${b.kes - a.kes}`);
    ok(b.runs === a.runs, 'aynı tur ikinci kez sayılmadı', `${a.runs} → ${b.runs}`);
  },
  'çarpan turun kombosu da sayılıyor': async (ok, ac) => {
    const pg = await ac();
    const p = await pg.carp();
    const g = await pg.evaluate(() => window.sliceGoals().list.find(x => x.id === 'combo10'));
    ok(p && p.streak >= 10 && g.claimable, 'x10 yapıp çarpan hedefi alabiliyor', `kombo ${p && p.streak}, hedef ${g.at}`);
  },
  'devam edince hemen yeniden çarpılmıyor': async (ok, ac) => {
    const pg = await ac({ kayit: { level: 30, iap: { remove_ads: true } } });
    let devam = 0, ayni = 0;
    for (let i = 0; i < 24; i++) {
      if (!await pg.carp(28)) continue;
      await pg.bas('reviveBtn'); await uyu(20);
      // Parmak düğmeden ekrana dönene kadar kimse yönetmiyor.
      const d = await pg.evaluate(() => { for (let i = 0; i < 60; i++) window.sliceStep(); return window.sliceProbe().state; });
      devam++; if (d === 'over') ayni++;
    }
    ok(devam > 15 && ayni === 0, 'bir saniye dokunmayan yaşıyor', `${devam} devamın ${ayni} tanesi hemen çarptı`);
  },
  'gece yarısından sonra "tekrar" yeni günün parkuru': async (ok, ac) => {
    const pg = await ac();
    const a = await pg.evaluate(() => { window.sliceChalStart(); window.sliceRun(); window.__kayma += 86400000;
      document.getElementById('clearRetry').click(); return window.sliceChal(); });
    ok(a.oynanan === a.bugun, 'oynanan bugünün parkuru', `${a.oynanan} / ${a.bugun}`);
  },
  'ikinci parmak bıçağı zıplatmıyor': async (ok, ac) => {
    const pg = await ac();
    const r = await pg.evaluate(() => {
      const app = document.getElementById('app'), y = () => window.sliceProbe().hedefY;
      const at = (t, id, cy) => app.dispatchEvent(new PointerEvent(t, { pointerId: id, clientX: 200, clientY: cy, bubbles: true }));
      window.sliceStart(6);
      at('pointerdown', 1, 500); at('pointermove', 1, 490);
      const bir = y();
      at('pointerdown', 2, 800); at('pointermove', 1, 489);
      const iki = y();
      at('pointerup', 2, 800);
      const uc = y(); at('pointermove', 1, 380);
      return { bir, iki, uc, dort: y() };
    });
    ok(Math.abs(r.iki - r.bir) < 0.1, 'ikinci dokunuş yüksekliği değiştirmedi', `${r.bir} → ${r.iki}`);
    ok(r.dort - r.uc > 0.5, 'o parmak kalkınca ilki yönetmeye devam ediyor', `${r.uc} → ${r.dort}`);
  },
  'duraklatma düğmesi fareyle de çalışıyor': async (ok, ac) => {
    const pg = await ac({ cizim: false });
    await pg.evaluate(() => window.sliceStart(6));
    await pg.locator('#pauseBtn').click({ force: true });
    const d = await pg.evaluate(() => window.sliceProbe().state);
    ok(d === 'paused', 'duraklattı', d);
  },
  'ilk dersi bırakan menüde dersin yazısını görmüyor': async (ok, ac) => {
    const pg = await ac({ kayit: { level: 1 } });
    const once = await pg.evaluate(() => { for (let i = 0; i < 400; i++) window.sliceStep(); return window.sliceIlk().parmak; });
    ok(once, 'ders parmağı gösteriyordu');
    await pg.bas('pauseBtn'); await pg.bas('quitBtn');
    const s = await pg.evaluate(() => [window.sliceIlk().parmak, window.sliceIpucu().gorunur]);
    ok(!s[0] && !s[1], 'parmak ve yazı menüde yok', s.join());
  },
  'oyunu kapatmayan, "sonraki" ile ertesi günün ödülünü görüyor': async (ok, ac) => {
    const pg = await ac();
    await pg.evaluate(() => { window.sliceStart(6); window.sliceRun(200); });
    await pg.gizle(1);
    await pg.bas('resumeBtn');
    const d = await pg.evaluate(() => window.sliceRun().state);
    await pg.bas('nextBtn');
    ok(d === 'clear' && (await pg.ekran()).includes('daily'), 'ödül çıktı', `${d}, ${await pg.ekran()}`);
    await pg.bas('dOk');
    const p = await pg.evaluate(() => window.sliceProbe());
    ok(p.state === 'playing' && p.level === 7, 'alınca sıradaki bölüm açıldı', `${p.state} ${p.level}`);
  },
  'parkur ekranı ertesi gün tazeleniyor': async (ok, ac) => {
    const pg = await ac();
    await pg.evaluate(() => { window.sliceChalStart(); window.sliceRun(); });
    await pg.bas('clearQuitBtn'); await pg.bas('chalBtn');
    const a = await pg.evaluate(() => document.getElementById('chalBest').textContent);
    await pg.gizle(1);
    const b = await pg.evaluate(() => document.getElementById('chalBest').textContent);
    ok(a !== '—' && b === '—', 'dünkü sonuç bugününki diye durmuyor', `${a} → ${b}`);
  },
  'çevrimdışı biten parkurun puanı geri dönünce gidiyor': async (ok, ac) => {
    const pg = await ac({ eklenti: 'tablo' });
    await uyu(200);
    await pg.evaluate(() => { window.__cevrimdisi = true; window.sliceChalStart(); window.sliceRun(); });
    await uyu(100);
    const a = await pg.evaluate(() => window.__puan.length);
    await pg.evaluate(() => { window.__cevrimdisi = false; });
    await pg.gizle(); await uyu(200);
    const b = await pg.evaluate(() => window.__puan.length);
    ok(a === 0 && b >= 1, 'puan gönderildi', `${a} → ${b}`);
  },
  'hatırlatma dile ve güne uyuyor': async (ok, ac) => {
    const pg = await ac({ eklenti: 'bildirim' });
    await uyu(200);
    const son = () => pg.evaluate(() => { const n = window.__kurulan.at(-1); return n && { t: n.title, at: +n.schedule.at, simdi: Date.now() }; });
    await pg.bas('langBtn'); await uyu(100);
    ok((await son()).t === 'Günlük ödülün hazır', 'dil değişince metni de değişti', (await son()).t);
    await pg.gizle(3); await uyu(100);
    const s = await son();
    ok(s.at > s.simdi, 'günler sonra dönünce yeniden kuruldu', new Date(s.at).toISOString());
  },
  'dil değişince turun yazıları da değişiyor': async (ok, ac) => {
    const pg = await ac();
    await pg.evaluate(() => window.sliceStart(6));
    await pg.bas('pauseBtn'); await pg.bas('langBtn');
    const t = await pg.evaluate(() => document.getElementById('levelTag').textContent);
    ok(t === 'BÖLÜM 6', 'bölüm etiketi', t);
  },
  'ekran kartı düşünce tur duruyor': async (ok, ac) => {
    const pg = await ac();
    const dene = (ileri, bekle = 0) => pg.evaluate(async ([ileri, bekle]) => {
      window.sliceStart(6);
      for (let i = 0; i < 600 && ileri && window.sliceProbe().dist < 5; i++) { window.sliceAutoPlay(); window.sliceStep(1 / 60); }
      const c = document.querySelector('canvas'), x = c.getContext('webgl2').getExtension('WEBGL_lose_context');
      const olay = ad => new Promise(r => c.addEventListener(ad, () => setTimeout(r, 50), { once: true }));
      let b = olay('webglcontextlost'); x.loseContext(); await b;
      const dustu = window.sliceProbe().state;
      const perde = () => [...document.querySelectorAll('.screen.show')].map(e => e.id).join(',');
      const kisa = perde();
      if (bekle) await new Promise(r => setTimeout(r, bekle));
      const uzun = perde();
      b = olay('webglcontextrestored'); x.restoreContext(); await b;
      return { dustu, dondu: window.sliceProbe().state, kisa, uzun, perde: perde() };
    }, [ileri, bekle]);
    const orta = await dene(true), bas = await dene(false), gec = await dene(false, 3500);
    ok(orta.dustu === 'paused' && orta.dondu === 'paused', 'tur ortasında duraklatıldı, oyuncuyu bekliyor', JSON.stringify(orta));
    ok(bas.dustu === 'paused' && bas.dondu === 'playing' && !bas.kisa && !bas.perde, 'ilk meyveden önce düşüp dönünce oyun kendisi sürüyor', JSON.stringify(bas));
    ok(gec.uzun === 'pause' && gec.dondu === 'paused' && gec.perde === 'pause', 'üç saniyede dönmezse perde çıkıyor ve bekliyor', JSON.stringify(gec));
  },
};

// Üçer üçer: maddeler birbirinden bağımsız sekmelerde.
const sonuc = {}, sira = Object.keys(VAKA).filter(a => !process.env.VAKA || a.includes(process.env.VAKA));
const kuyruk = [...sira];
await Promise.all([0, 1, 2].map(async () => {
  for (let ad; (ad = kuyruk.shift());) {
    const s = sonuc[ad] = [], sayfalar = [];
    const ok = (iyi, ne, ek = '') => s.push([!!iyi, ne, ek]);
    try { await VAKA[ad](ok, async o => { const p = await ac(o); sayfalar.push(p); return p; }); }
    catch (e) { ok(false, 'madde yarıda kaldı', String(e).split('\n')[0].slice(0, 160)); }
    for (const p of sayfalar) { if (p.hata.length) ok(false, 'sayfa hatası', p.hata[0]); await p.context().close(); }
  }
}));
let fail = 0, dusen = 0;
for (const ad of sira) {
  console.log('\n' + ad);
  for (const [iyi, ne, ek] of sonuc[ad]) { if (!iyi) fail++; console.log(`  ${iyi ? 'OK  ' : 'FAIL'} ${ne}${ek === '' ? '' : '   ' + ek}`); }
  if (sonuc[ad].some(x => !x[0])) dusen++;
}
console.log(fail ? `\n${sira.length} maddenin ${dusen} tanesi düştü` : `\nhepsi geçti (${sira.length} madde)`);
await br.close(); srv.close();
process.exit(fail ? 1 : 0);
