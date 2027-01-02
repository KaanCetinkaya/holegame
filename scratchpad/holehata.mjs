// 31 Aralık hata avında bulunanlar bir daha gelmesin.
//
// Oyunun akışı baştan sona okundu; buradaki her madde o gün oyunda
// **gerçekten** yanlıştı (betik eski kodda koşturuldu, on dört başlık da düştü).
//
// Eklentiler sahte (`window.Capacitor`): reklamı ve Play'i betik yönetiyor.
// Eski kodu ölçmek için: HATA_WWW=/baska/klasor node scratchpad/holehata.mjs
import { chromium } from '/opt/node22/lib/node_modules/playwright/index.mjs';
import { createServer } from 'http';
import { readFileSync } from 'fs';

const WWW = process.env.HATA_WWW || '/home/user/holegame/www-fruithole';
const srv = createServer((q, r) => {
  const p = q.url === '/' ? '/index.html' : q.url.split('?')[0];
  let b = null;
  if (p === '/bos') b = Buffer.from('<p>bos');
  else try { b = readFileSync(WWW + p); } catch {}
  if (b) { r.writeHead(200, { 'content-type': p.endsWith('.js') ? 'text/javascript' : 'text/html' }); r.end(b); }
  else { r.writeHead(404); r.end('no'); }
}).listen(8794);
const KOK = 'http://localhost:8794';
const br = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium',
  args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });
const uyu = ms => new Promise(r => setTimeout(r, ms));

// `kayit`: fruithole_* anahtarları. Günlük ödül alınmış geliyor.
async function ac(kayit = {}, { native = false, satin = [], saat = null, inter = true, dil = 'en-US' } = {}) {
  const ctx = await br.newContext({ viewport: { width: 412, height: 915 }, locale: dil });
  await ctx.addInitScript(({ native, satin, saat, inter }) => {
    const Asil = Date;
    window.__kay = saat ? new Asil(saat).getTime() - Asil.now() : 0;
    window.Date = class extends Asil {
      constructor(...a) { if (a.length) super(...a); else super(Asil.now() + window.__kay); }
      static now() { return Asil.now() + window.__kay; }
    };
    window.kaydir = sn => { window.__kay += sn * 1000; };
    window.gizle = g => {
      Object.defineProperty(document, 'hidden', { configurable: true, get: () => g });
      document.dispatchEvent(new Event('visibilitychange', { bubbles: true }));
    };
    if (!native) return;
    const d = {}, R = window.__reklam = { hazirla: 0, goster: 0, ara: 0, araVar: inter, yuklendi: null,
      olay: ad => (d[ad] || []).slice().forEach(f => f({})) };
    window.Capacitor = { isNativePlatform: () => true, Plugins: {
      AdMob: {
        initialize: async () => {}, showBanner: async () => {}, hideBanner: async () => {},
        addListener: async (ad, f) => { (d[ad] ||= []).push(f); return { remove: () => { d[ad] = d[ad].filter(x => x !== f); } }; },
        prepareInterstitial: async () => { R.ara++; if (!R.araVar) throw new Error('ag yok'); },
        showInterstitial: async () => { R.olay('interstitialAdShowed'); },
        prepareRewardVideoAd: () => { R.hazirla++; return new Promise(r => { R.yuklendi = r; }); },
        showRewardVideoAd: () => { R.goster++; return new Promise(() => {}); },
      },
      InAppReview: { requestReview: async () => {} },
      NativePurchases: {
        getProducts: async () => ({ products: [] }), getPurchases: async () => ({ purchases: satin }),
        acknowledgePurchase: async () => {}, consumePurchase: async () => {},
      },
    } };
  }, { native, satin, saat, inter });
  const pg = await ctx.newPage();
  pg.setDefaultTimeout(60000);
  pg.hata = [];
  pg.on('pageerror', e => pg.hata.push(String(e).split('\n')[0]));
  await pg.goto(KOK + '/bos');
  await pg.evaluate(k => {
    const n = new Date(), gun = `${n.getFullYear()}-${n.getMonth() + 1}-${n.getDate()}`;
    const hepsi = { level: 40, durak: 99, stats: { fruits: 500, levels: 39, stars: 90, bestCombo: 5, bestStreak: 20 },
      daily: { date: gun, streak: 3, fruits: 0, levels: 0, stars: 0, bestCombo: 0, missions: [], rewardClaimed: true,
               freeBoosters: {}, loot: { type: 'berry', amount: 150 } },
      tchest: { at: Date.now() + 3600e3, n: 0 }, boosters: { time: 5, grow: 5, magnet: 5, twister: 5 },
      currency: { berry: 50000, banana: 50000, lychee: 50000, melon: 50000 }, ...k };
    for (const [a, v] of Object.entries(hepsi)) localStorage.setItem('fruithole_' + a, typeof v === 'object' ? JSON.stringify(v) : String(v));
  }, kayit);
  await pg.goto(KOK + '/', { waitUntil: 'load' });
  await pg.waitForFunction(() => typeof window.fruitHoleProbe === 'function' && document.getElementById('loading').style.display === 'none');
  await pg.evaluate(() => window.fruitHoleDrawOff(true));
  pg.tur = () => pg.evaluate(() => window.fruitHoleTur());
  pg.tik = id => pg.evaluate(id => document.getElementById(id).click(), id);
  pg.acik = id => pg.evaluate(id => document.getElementById(id).classList.contains('show'), id);
  pg.bolum = n => pg.evaluate(n => { window.fruitHoleSetLevel(n); window.fruitHoleStartLevel(); }, n);
  pg.indi = () => pg.waitForFunction(() => !window.fruitHoleWhere().settling);
  return pg;
}
const izle = pg => pg.evaluate(async () => {
  window.__reklam.yuklendi?.({});
  await new Promise(r => setTimeout(r, 150));
  window.__reklam.olay('onRewardedVideoAdReward'); window.__reklam.olay('onRewardedVideoAdDismissed');
  await new Promise(r => setTimeout(r, 150));
});

const VAKA = {
  async 'eski bölümü yarıda bırakan kendi bölümüne dönüyor'(ok) {
    const pg = await ac();
    await pg.bolum(3); await pg.tik('pauseBtn'); await pg.tik('pauseMenu');
    ok((await pg.tur()).level === 40, 'menüde bölüm 40', `${(await pg.tur()).level}`);
    await pg.tik('levelsBtn');
    const kilit = await pg.evaluate(() => [...document.querySelectorAll('.lvBtn')].filter(b => b.classList.contains('locked')).length);
    ok(kilit === 8, 'haritada yalnızca sıradaki sekizi kilitli', `${kilit}`);
    return pg;
  },
  async 'günlük koşudan sonra yükseltmeler yerinde'(ok) {
    const pg = await ac({ upgrades: { speed: 5, size: 3, time: 2, magnet: 1 } });
    await pg.evaluate(() => window.fruitHoleStartDaily()); await pg.tik('pauseBtn'); await pg.tik('pauseMenu');
    await pg.tik('upgBtn');
    const dolu = await pg.evaluate(() => document.querySelectorAll('#upgList .pip.on').length);
    ok(dolu === 11, 'mağaza 11 basamağı dolu gösteriyor', `${dolu}`);
    await pg.evaluate(() => document.querySelector('#upgList .buy').click());
    ok((await pg.tur()).upg.speed === 5, 'dolmuş yükseltme bir daha satılmıyor', `${(await pg.tur()).upg.speed}`);
    return pg;
  },
  async 'son meyve: süre biterse de duraklatılırsa da bölüm kazanılıyor'(ok) {
    const pg = await ac();
    // Ekran kartı olmayan tarayıcıda WebGL bağlamı açılıştan ~3 saniye sonra bir
    // kez düşüyor ve oyun kendini durduruyor (doğru davranış). Duran oyunda
    // ölçülecek bir şey yok: hamle yalnızca oyun oynanırken yapılıyor.
    let a = 'hiç oynanamadı';
    for (let i = 0; i < 5; i++) {
      await pg.waitForFunction(() => !window.fruitHoleGl().lost);
      await pg.bolum(9);
      const r = await pg.evaluate(() => { if (window.fruitHoleTur().state !== 'playing') return null;
        window.fruitHoleYut(); window.fruitHoleTimeUp(); return window.fruitHoleTur().state; });
      if (r) { a = r; break; }
    }
    ok(a === 'won', 'yutulurken saat bitti', a);
    await pg.bolum(18);
    await pg.evaluate(() => { window.fruitHoleYut(); document.getElementById('pauseBtn').click(); });
    await uyu(2500);
    await pg.tik('resumeBtn'); await uyu(300);
    const b = (await pg.tur()).state;
    ok(b === 'won', 'yutulurken duraklatıldı (bulmaca)', b);
    return pg;
  },
  async 'devam reklamı yüklenirken Tekrar ya da Menü'(ok) {
    const pg = await ac({}, { native: true });
    await pg.bolum(9); await pg.evaluate(() => window.fruitHoleTimeUp());
    await pg.tik('reviveBtn'); await uyu(100);
    ok(await pg.textContent('#reviveBtn') === '…', 'düğme beklediğini gösteriyor');
    await pg.tik('actionBtn'); await pg.indi();
    await izle(pg);
    const t = await pg.evaluate(() => window.fruitHoleWhere().timeLeft);
    ok(t > 16, 'yeni turun saati 15e inmiyor', `${t}`);
    ok(await pg.evaluate(() => window.__reklam.goster) === 0, 'reklam oyunun üstüne açılmıyor');
    await pg.evaluate(() => window.fruitHoleTimeUp());
    await pg.tik('reviveBtn'); await uyu(100); await pg.tik('toMenuBtn');
    await izle(pg);
    ok((await pg.tur()).state === 'menu', 'menüde kalıyor', (await pg.tur()).state);
    // Doğru yol da çalışıyor.
    await pg.bolum(9); await pg.evaluate(() => window.fruitHoleTimeUp());
    await pg.tik('reviveBtn'); await uyu(100); await izle(pg);
    ok((await pg.tur()).state === 'playing', 'bekleyen oyuncu devam ediyor', (await pg.tur()).state);
    return pg;
  },
  async 'iki katı düğmesi: reklam yüklenirken teki alan üç kat almıyor'(ok) {
    const pg = await ac({ tchest: {} }, { native: true });
    const para = () => pg.evaluate(() => Object.values(window.fruitHoleWallet()).reduce((a, b) => a + b, 0));
    let p = await para();
    await pg.evaluate(() => window.fruitHoleShowDaily());
    await pg.tik('daily2x'); await uyu(100); await pg.tik('dailyBtn');
    await pg.tik('playBtn'); await izle(pg);
    ok(await para() - p === 150, 'günlük ödül bir kez', `${await para() - p}`);
    ok((await pg.tur()).state === 'playing', 'başlayan tur bozulmuyor', (await pg.tur()).state);
    await pg.tik('pauseBtn'); await pg.tik('pauseMenu');
    await pg.tik('tchestBtn'); await pg.tik('tchest2x'); await uyu(100); await pg.tik('tchestTake'); await izle(pg);
    const n = await pg.evaluate(() => window.fruitHoleChest().n);
    ok(n === 1, 'sandık bir kez', `${n}`);
    return pg;
  },
  async 'ara reklam: ilk yükleme düşerse yeniden deneniyor, açılınca oyun duruyor'(ok) {
    const pg = await ac({}, { native: true, inter: false });
    await uyu(200);
    const a = await pg.evaluate(() => window.__reklam.ara);
    await pg.bolum(9); await pg.evaluate(() => { window.__reklam.araVar = true; window.fruitHoleClear(); }); await pg.tik('actionBtn'); await uyu(200);
    const b = await pg.evaluate(() => window.__reklam.ara);
    ok(b > a, 'yeniden yükleniyor', `${a} → ${b}`);
    await pg.evaluate(() => window.fruitHoleClear()); await pg.tik('actionBtn'); await uyu(100);
    await pg.evaluate(() => window.__reklam.olay('interstitialAdShowed'));
    ok((await pg.tur()).state === 'paused', 'reklam sürerken saat duruyor', (await pg.tur()).state);
    return pg;
  },
  async 'oyunu kapatmayan oyuncuya ertesi gün ödül geliyor, seri sürüyor'(ok) {
    const pg = await ac({}, { saat: '2027-01-12T22:00:00' });
    await pg.evaluate(() => { window.gizle(true); window.kaydir(12 * 3600); window.gizle(false); });
    ok(await pg.acik('daily'), 'günlük ödül açıldı');
    const s = await pg.evaluate(() => window.fruitHoleDaily().streak);
    ok(s === 4, 'seri 3 → 4', `${s}`);
    return pg;
  },
  async 'yaz saatinin bittiği gece seri kırılmıyor'(ok) {
    // Oyunun kendi hesabı: 25 saatlik günde "24 saat önce" yine bugün.
    const ctx = await br.newContext({ timezoneId: 'America/New_York' });
    const pg0 = await ctx.newPage(); await pg0.goto(KOK + '/bos');
    await pg0.evaluate(() => { localStorage.clear(); localStorage.setItem('fruithole_level', '5');
      localStorage.setItem('fruithole_daily', JSON.stringify({ date: '2026-10-31', streak: 6, missions: [], loot: { type: 'berry', amount: 1 } })); });
    await pg0.addInitScript(() => { const A = Date, k = new A('2026-11-01T23:30:00-05:00').getTime() - A.now();
      window.Date = class extends A { constructor(...a) { if (a.length) super(...a); else super(A.now() + k); } static now() { return A.now() + k; } }; });
    await pg0.goto(KOK + '/'); await pg0.waitForFunction(() => typeof window.fruitHoleDaily === 'function');
    const s = await pg0.evaluate(() => window.fruitHoleDaily().streak);
    ok(s === 7, 'seri 6 → 7', `${s}`);
    await ctx.close();
  },
  async 'gece yarısını geçen günlük koşu başladığı güne yazılıyor'(ok) {
    const pg = await ac({}, { saat: '2027-01-12T23:59:00' });
    await pg.evaluate(() => { window.fruitHoleStartDaily(); window.kaydir(300); window.fruitHoleTimeUp(); });
    const c = await pg.evaluate(() => JSON.parse(localStorage.getItem('fruithole_chall')));
    ok(c.lastPlayed === '2027-1-12', 'oynanan gün', `${c.lastPlayed}`);
    ok(!(c.day === '2027-1-13' && c.plays), 'yeni günün hakkı ve skoru boş', `${c.day}: ${c.plays}`);
    return pg;
  },
  async 'kaybedilen turun meyveleri görevlere yazılıyor'(ok) {
    const pg = await ac();
    await pg.bolum(41); await pg.indi();
    await pg.evaluate(() => { window.fruitHoleSetSize(1); window.fruitHoleUseBooster('twister'); window.fruitHoleTimeUp(); });
    const [y, k] = await pg.evaluate(() => [window.fruitHoleTur().yemis, JSON.parse(localStorage.getItem('fruithole_stats')).fruits]);
    ok(y > 500 && k === y, 'kayıtta', `oyunda ${y}, kayıtta ${k}`);
    return pg;
  },
  async 'güçlendiriciler: boşa harcanmıyor, duraklama yemiyor, kendi dilinde'(ok) {
    const pg = await ac({}, { dil: 'tr-TR' });
    await pg.bolum(18); await pg.indi();
    await pg.evaluate(() => { window.fruitHoleUseBooster('time'); window.fruitHoleSteer(0, 0); window.fruitHoleUseBooster('twister'); });
    let b = await pg.evaluate(() => window.fruitHoleBoosters());
    ok(b.time === 5, 'saatsiz bulmacada süre harcanmıyor', `${b.time}`);
    await pg.bolum(41); await pg.indi();
    await pg.evaluate(() => { window.fruitHoleUseBooster('magnet'); });
    ok(/8 saniye güçlü çekim/.test(await pg.textContent('#combo')), 'yazı Türkçe', await pg.textContent('#combo'));
    await pg.tik('pauseBtn'); await uyu(9000); await pg.tik('resumeBtn'); await uyu(700);
    ok(await pg.evaluate(() => window.fruitHoleMagnet().visible), 'dokuz saniyelik duraklamadan sonra mıknatıs sürüyor');
    const t = (await pg.tur()).oynanan;
    ok(t < 6, 'bitiş ekranının saniyesi duraklamayı saymıyor', `${t.toFixed(1)}`);
    return pg;
  },
  async 'puan sorusu ve Peelo kartı başka ekranın üstüne açılmıyor'(ok) {
    const pg = await ac({ durak: 0 }, { native: true });
    await pg.bolum(9); await pg.tik('pauseBtn'); await pg.tik('pauseMenu'); await uyu(1500);
    ok(!await pg.acik('durakKart'), 'kart menüde kalmıyor');
    await pg.bolum(9); await pg.evaluate(() => { window.fruitHoleGiveTime(500); window.fruitHoleClear(); });
    await pg.tik('actionBtn'); await uyu(3200);
    const istek = () => pg.evaluate(() => window.fruitHoleRate().asks);
    ok(await istek() === 0, 'puan kartı yeni bölümün üstüne istenmiyor');
    await pg.evaluate(() => { window.fruitHoleGiveTime(500); window.fruitHoleClear(); }); await uyu(3200);
    ok(await istek() === 1, 'bekleyen oyuncuya isteniyor');
    return pg;
  },
  async 'satın alımları geri yükle cevabını gösteriyor'(ok) {
    const pg = await ac({}, { native: true });
    await pg.tik('shopBtn'); await pg.tik('restoreBtn'); await uyu(300);
    const y = await pg.textContent('#shopNote');
    ok(y === 'Nothing to restore.', 'ürün yok', y);
    const p2 = await ac({}, { native: true, satin: [{ productIdentifier: 'fruithole_remove_ads', purchaseToken: 't', purchaseState: '1', isAcknowledged: true }] });
    await p2.tik('shopBtn'); await p2.tik('restoreBtn'); await uyu(300);
    const z = await p2.textContent('#shopNote');
    ok(z === 'Purchases restored.', 'ürün var', z);
    await p2.context().close();
    return pg;
  },
  async 'tahta: önceki bölümden bağımsız, merdane yerinde, kadraj doğru'(ok) {
    const pg = await ac();
    const r = await pg.evaluate(() => {
      const say = [];
      for (let t = 1; t < 7; t++) for (const n of [21, 41]) {
        const kur = () => { window.fruitHoleSeedField(t * 97); const k = window.fruitHoleProbe(n).fruit; window.fruitHoleUnseedField(); return k; };
        window.fruitHoleProbe(1); const a = kur();
        window.fruitHoleProbe(1); window.fruitHoleSetSize(2.75); const b = kur();
        say.push([a, b]);
      }
      return say;
    });
    const fark = r.filter(([a, b]) => a !== b).length;
    ok(!fark, 'aynı tohum aynı tahta', `${fark}/${r.length} tahta farklı`);
    await pg.bolum(18); await uyu(2500);
    const t = await pg.tur();
    ok(Math.abs(t.kadraj - t.halfX - 0.5) < 0.05, 'bulmacada bütün en görünüyor', `${t.kadraj.toFixed(2)}`);
    await pg.tik('pauseBtn'); await pg.tik('pauseMenu');
    const m = await pg.tur();
    ok(Math.abs(m.kadraj - 5.2) < 0.05, 'menü kendi kadrajında', `${m.kadraj.toFixed(2)}`);
    return pg;
  },
};

let fail = 0;
const sec = process.argv.slice(2).filter(a => !a.startsWith('--'));
const isler = Object.entries(VAKA).filter(([ad]) => !sec.length || sec.some(s => ad.includes(s)));
const cikti = {};
const kosan = async () => {
  for (let i; (i = isler.shift());) {
    const [ad, f] = i, y = cikti[ad] = [];
    const ok = (c, m, not = '') => { if (!c) fail++; y.push(`  ${c ? 'OK  ' : 'FAIL'} ${m}   ${not}`); };
    try {
      const pg = await f(ok);
      if (pg) { ok(!pg.hata.length, 'sayfa hatası yok', pg.hata.join(' | ')); await pg.context().close(); }
    } catch (e) { ok(false, 'betik düştü', String(e).split('\n')[0]); }
  }
};
await Promise.all([kosan(), kosan(), kosan()]);
for (const [ad, y] of Object.entries(cikti)) console.log(`\n${ad}\n${y.join('\n')}`);
console.log(fail ? `\n${fail} FAIL` : '\nhepsi geçti');
await br.close(); srv.close();
process.exit(fail ? 1 : 0);
