// 31 Aralık hata avında bulunanlar bir daha gelmesin.
//
// Oyun baştan sona okundu; buradaki her madde o gün oyunda **gerçekten**
// yanlıştı (betik eski kodda koşturuldu, hepsi düştü). Çoğu telefonda
// görünen türden: reklam yüklenirken ikinci dokunuş, reklam sürerken
// arka plana geçen oyun, ödenmemiş bir satın alma, geri tuşu.
//
// Eklentiler sahte (`window.Capacitor`): reklamı ve Play'i betik yönetiyor.
import { chromium } from '/opt/node22/lib/node_modules/playwright/index.mjs';
import { createServer } from 'http';
import { readFileSync } from 'fs';

const srv = createServer((q, r) => {
  const p = q.url === '/' ? '/index.html' : q.url.split('?')[0];
  let b = null;
  if (p === '/bos') b = Buffer.from('<p>bos');
  else try { b = readFileSync('/home/user/holegame/www-tycoon' + p); } catch {}
  if (b) { r.writeHead(200, { 'content-type': p.endsWith('.js') ? 'text/javascript' : 'text/html' }); r.end(b); }
  else { r.writeHead(404); r.end('no'); }
}).listen(8791);
const KOK = 'http://localhost:8791';

const br = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium',
  args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });

let fail = 0;
const YUZ = { tut: 6, tutV: 2, tipMgr: 1, tipNez: 1, tipDevir: 1, tipSip: 1, tipYaris: 1 };
// Dört müdürlü, kendi kendine dönen bir fabrika.
const FABRIKA = { ...YUZ, cash: 5e6, totalEarned: 5e7, lifetime: 0, branches: 0, lvl: [60, 60, 60, 60],
  mgr: [true, true, true, true], buf: [0, 0, 0], pile: [0, 0, 0] };

// Çizim kapalı, saat kaydırılabilir, eklentiler sahte.
async function ac(kayit, { native = false, satin = [], bugun = true } = {}) {
  const ctx = await br.newContext({ viewport: { width: 412, height: 915 }, locale: 'en-US' });
  await ctx.addInitScript(({ native, satin }) => {
    const asil = Date.now.bind(Date);
    window.__kay = +(sessionStorage.getItem('kay') || 0);
    Date.now = () => asil() + window.__kay;
    window.kaydir = sn => { window.__kay += sn * 1000; sessionStorage.setItem('kay', window.__kay); };
    window.gizle = g => {
      Object.defineProperty(document, 'hidden', { configurable: true, get: () => g });
      document.dispatchEvent(new Event('visibilitychange', { bubbles: true }));
    };
    if (!native) return;
    const d = {}, R = window.__reklam = { hazirla: 0, goster: 0, yuklendi: null,
      olay: ad => (d[ad] || []).slice().forEach(f => f({})) };
    const bulut = window.__bulut = { data: null };
    window.Capacitor = { isNativePlatform: () => true, Plugins: {
      AdMob: {
        initialize: async () => {},
        addListener: async (ad, f) => { (d[ad] ||= []).push(f); return { remove: () => { d[ad] = d[ad].filter(x => x !== f); } }; },
        prepareRewardVideoAd: () => { R.hazirla++; return new Promise(r => { R.yuklendi = r; }); },
        showRewardVideoAd: () => { R.goster++; return new Promise(() => {}); },
      },
      NativePurchases: {
        restorePurchases: async () => {}, getProducts: async () => ({ products: [] }),
        getPurchases: async () => ({ purchases: satin }),
        acknowledgePurchase: async () => {}, consumePurchase: async () => {},
      },
      PlayGames: {
        signIn: async () => ({ signedIn: true }), isSignedIn: async () => ({ signedIn: true }),
        getPlayer: async () => ({ playerId: 'p1' }), addListener: async () => ({}), submitScore: async () => {},
        loadSnapshot: async () => ({ snapshot: bulut.data ? { data: bulut.data } : null }),
        saveSnapshot: async ({ data }) => { bulut.data = data; },
      },
    } };
  }, { native, satin });
  const pg = await ctx.newPage();
  pg.setDefaultTimeout(60000);
  const hata = [];
  pg.on('pageerror', e => hata.push(String(e).split('\n')[0]));
  await pg.goto(KOK + '/bos');
  await pg.evaluate(({ k, bugun }) => {
    if (!k) return;
    const gun = Math.floor((Date.now() - new Date().getTimezoneOffset() * 60000) / 86400000);
    localStorage.setItem('motorworks_save', JSON.stringify({ seen: Date.now(), dayLast: bugun ? gun : gun - 1, dayStreak: 3, ...k }));
  }, { k: kayit, bugun });
  pg.oyun = async () => {
    await pg.goto(KOK + '/', { waitUntil: 'load' });
    await pg.waitForFunction(() => typeof window.jeProbe === 'function' && window.jeDrawOff());
  };
  await pg.oyun();
  pg.bitti = async () => { const h = hata[0]; await ctx.close(); return h; };
  return pg;
}
const uyu = ms => new Promise(r => setTimeout(r, ms));

const VAKA = {
  async 'reklam: yüklenirken ikinci dokunuş ikinci reklam açmıyor, düğme beklediğini gösteriyor'(ok) {
    const pg = await ac(FABRIKA, { native: true });
    await pg.click('#boostBtn'); await uyu(500);
    const yazi = await pg.textContent('#boostTxt');
    await pg.click('#boostBtn'); await uyu(200);
    const n = await pg.evaluate(() => window.__reklam.hazirla);
    ok(n === 1, 'tek reklam istendi', `${n}`);
    ok(yazi === '…', 'düğme "…" yazıyor', yazi);
    // (Dönüş ekranının düğmesi bu hâlde sonsuza kadar kilitli kalıyordu.)
    // Yüklendi ama gösterilemedi: eklenti yalnızca bu olayı yolluyor.
    await pg.evaluate(() => window.__reklam.yuklendi({})); await uyu(150);
    await pg.evaluate(() => window.__reklam.olay('onRewardedVideoAdFailedToShow')); await uyu(400);
    ok(await pg.textContent('#boostTxt') === '×3', 'gösterilemeyen reklamdan sonra düğme geri geldi');
    await pg.click('#boostBtn'); await uyu(150);
    ok(await pg.evaluate(() => window.__reklam.hazirla) === 2, 'yeniden denenebiliyor');
    await pg.evaluate(() => window.__reklam.yuklendi({})); await uyu(150);
    await pg.evaluate(() => { window.__reklam.olay('onRewardedVideoAdReward'); window.__reklam.olay('onRewardedVideoAdDismissed'); });
    await uyu(300);
    ok(await pg.evaluate(() => window.jeProbe().boost) > 100, 'izlenince hız başladı');
    return pg;
  },
  async 'dönüş ×2: uzun reklam ve AL düğmesi hakkı yakmıyor'(ok) {
    const pg = await ac(FABRIKA, { native: true });
    const r = await pg.evaluate(() => {
      window.jeOffline(4 * 3600);
      const hak = window.jeDonus().bekleyen;
      document.getElementById('wDouble').click();
      window.gizle(true); window.kaydir(90); window.gizle(false);     // 90 saniyelik reklam
      return { hak, sonra: window.jeDonus().bekleyen };
    });
    ok(r.sonra >= r.hak, 'reklamdan dönünce dört saatlik hak duruyor', `${Math.round(r.hak)} → ${Math.round(r.sonra)}`);
    await uyu(100);
    await pg.evaluate(() => { document.getElementById('wOk').click(); window.__reklam.yuklendi({}); }); await uyu(150);
    const k = await pg.evaluate(async () => {
      const a = window.jeProbe().total;
      window.__reklam.olay('onRewardedVideoAdReward'); window.__reklam.olay('onRewardedVideoAdDismissed');
      await new Promise(r => setTimeout(r, 200));
      return window.jeProbe().total - a;
    });
    // 1 pay: iki büyük toplamın farkında kayan nokta artığı kalıyor.
    ok(k >= r.hak - 1, 'yüklenirken AL\'a basan da izlediği reklamın karşılığını aldı', `${Math.round(k)}`);
    return pg;
  },
  async 'hız kutusu: oyunu kapatıp açınca kalan süre duruyor'(ok) {
    const pg = await ac(FABRIKA);
    await pg.evaluate(async () => { await window.jeBoost(); });
    const a = await pg.evaluate(() => window.jeProbe().boost);
    await pg.oyun();
    const b = await pg.evaluate(() => window.jeProbe().boost);
    ok(a > 100 && b > a - 60, 'kutu sürüyor', `${a} → ${b} sn`);
    return pg;
  },
  async 'mağaza: ödenmemiş (bekleyen) satın alma verilmiyor, ödenmiş veriliyor'(ok) {
    for (const [durum, bek] of [['2', false], ['1', true]]) {
      const pg = await ac(FABRIKA, { native: true, satin: [{ productIdentifier: 'motorworks_double', purchaseToken: 't', purchaseState: durum }] });
      await uyu(500);
      const v = await pg.evaluate(() => window.jeShop().urunler[0].sahip);
      ok(v === bek, `purchaseState ${durum}`, `sahip: ${v}`);
      await pg.evaluate(() => document.getElementById('restoreBtn').click()); await uyu(300);
      const y = await pg.textContent('#restoreBtn');
      ok((y === 'RESTORED') === bek, 'geri yükleme doğrusunu söylüyor', y);
      if (bek) return pg;
      await pg.bitti();
    }
  },
  async 'devir: eski fabrikanın malı, eli ve müşterisi yeni şubeye geçmiyor'(ok) {
    const pg = await ac({ ...FABRIKA, mgr: [true, false, true, true], pile: [3e6, 3e6, 3e6] });
    const r = await pg.evaluate(() => {
      window.jeWalk(1); window.jeStep(0.1);
      const elde = window.jeProbe().carry;
      window.jeMusBelir(false); window.jeMusAdim(2);
      const mus = window.jeMus().var;
      window.jePrestige();
      const p = window.jeProbe();
      return { elde, mus, sube: p.branches, pile: p.pile, carry: p.carry, musSonra: window.jeMus().var };
    });
    ok(r.sube === 1 && r.elde > 100 && r.mus, 'kurulum: dolu el, müşteri, devir', JSON.stringify(r));
    ok(Math.max(...r.pile) < 100, 'yığın boş', `${r.pile}`);
    ok(r.carry === 0, 'el boş', `${r.carry}`);
    ok(!r.musSonra, 'eski ödüllü müşteri gitti');
    return pg;
  },
  async 'günlük görev: hız kutusu hedefi şişirmiyor'(ok) {
    const pg = await ac(FABRIKA);
    const r = await pg.evaluate(async () => {
      // Hedef rastgele üç görevden: ikisi de listeye girene kadar gün geç.
      const bul = () => { const h = {}; for (let i = 0; i < 40; i++) { window.jeGunGec();
        Object.assign(h, JSON.parse(window.jeKayit()).gun.hedef); } return h; };
      const a = bul(); await window.jeBoost(); const b = bul();
      return { a, b };
    });
    for (const k of ['sevk', 'kazan']) ok(r.b[k] <= r.a[k] * 1.3, `${k} hedefi aynı`, `${r.a[k]} → ${r.b[k]}`);
    return pg;
  },
  async 'günlük ödül: arka plandan dönünce de geliyor, alınmadan kapanırsa yanmıyor'(ok) {
    const pg = await ac(FABRIKA);
    const r = await pg.evaluate(() => {
      window.gizle(true); window.kaydir(86400); window.gizle(false);
      return { acik: document.getElementById('daily').classList.contains('show'), seri: window.jeDaily().streak };
    });
    ok(r.acik && r.seri === 4, 'ertesi gün dönünce ödül çıktı, seri sürdü', JSON.stringify(r));
    await pg.oyun();                                   // almadan kapattı
    const s = await pg.evaluate(() => ({ acik: document.getElementById('daily').classList.contains('show'), seri: window.jeDaily().streak }));
    ok(s.acik && s.seri === 4, 'yeniden açınca ödül bekliyor, seri aynı', JSON.stringify(s));
    await pg.evaluate(() => document.getElementById('dOk').click());
    await pg.oyun();
    ok(!await pg.evaluate(() => document.getElementById('daily').classList.contains('show')), 'alınınca bir daha çıkmıyor');
    return pg;
  },
  async 'geri tuşu: üstteki pencereyi kapatıyor'(ok) {
    const pg = await ac({ ...FABRIKA, seen: Date.now() - 7200e3 }, { bugun: false });
    await uyu(300);
    const say = () => pg.evaluate(() => ['daily', 'welcome', 'menu'].filter(i => document.getElementById(i).classList.contains('show')).join());
    ok(await say() === 'daily,welcome', 'ikisi birden açık', await say());
    await pg.goBack({ waitUntil: 'commit' }).catch(() => {}); await uyu(300);
    ok(await say() === 'welcome', 'önce günlük ödül kapandı, ×2 hakkı duruyor', await say());
    const ust = await pg.evaluate(() => {
      document.getElementById('wOk').click(); document.getElementById('menuBtn').click();
      window.jeOffline(3600);
      const e = document.elementFromPoint(206, 457);
      return e && e.closest('.screen')?.id;
    });
    ok(ust === 'welcome', 'dönüş ekranı açık menünün altında kalmıyor', `${ust}`);
    // Biri kapanırken öteki açılıyor (yarışın sonucu kendiliğinden böyle geliyor).
    await pg.evaluate(() => document.getElementById('wOk').click()); await uyu(300);
    await pg.evaluate(async () => { document.getElementById('closeMenu').click(); await null;
      document.getElementById('menuBtn').click(); });
    await uyu(300);
    await pg.goBack({ waitUntil: 'commit' }).catch(() => {}); await uyu(300);
    const son = await pg.evaluate(() => document.getElementById('menu')?.classList.contains('show'));
    ok(son === false, 'peş peşe açılan pencereyi de geri tuşu kapatıyor, oyundan çıkmıyor', `menü açık: ${son}`);
    return pg;
  },
  async 'panel: parası yetmeyen oyuncuya MAX fiyatı yazıyor'(ok) {
    const pg = await ac({ ...FABRIKA, cash: 0, mgr: [false, false, false, false] });
    await pg.click('#bulk button[data-n=max]');
    const t = await pg.evaluate(() => document.querySelector('.st .buy').textContent);
    ok(!/∞/.test(t), 'fiyat sonsuz değil', t);
    return pg;
  },
  async 'ipucu: açık pencerenin altında harcanmıyor'(ok) {
    const pg = await ac({ ...FABRIKA, cash: 0, mgr: [false, false, false, false], tipMgr: 0 });
    await pg.evaluate(() => { document.getElementById('goalsBtn').click(); window.jeGive(1e5); }); await uyu(600);
    const tip = () => pg.evaluate(() => ({ g: document.getElementById('tut').classList.contains('show'), t: JSON.parse(window.jeSave() && window.jeKayit()).tipMgr }));
    const a = await tip();
    ok(!a.g && !a.t, 'pencere açıkken bekliyor', JSON.stringify(a));
    await pg.evaluate(() => document.getElementById('goals').classList.remove('show')); await uyu(600);
    const b = await tip();
    ok(b.g && b.t === 1, 'kapanınca çıkıyor', JSON.stringify(b));
    return pg;
  },
  async 'müdürsüz fabrika: kısa bir ara banttaki malı silmiyor'(ok) {
    const pg = await ac({ ...FABRIKA, lvl: [1, 1, 1, 1], mgr: [false, false, false, false], buf: [40, 40, 40] });
    const r = await pg.evaluate(() => { const a = window.jeProbe().buf; window.jeOffline(120); return { a, b: window.jeProbe().buf }; });
    ok(r.b[2] > 0 && r.b[2] >= r.a[2] * 0.9, 'tampon duruyor', `${r.a} → ${r.b}`);
    return pg;
  },
  async 'bulut: arka planda internet gelince yokluk süresi silinmiyor'(ok) {
    const pg = await ac(FABRIKA, { native: true });
    await pg.waitForFunction(() => window.Bulut.durum().durum === 'tamam');
    const r = await pg.evaluate(async () => {
      window.gizle(true); window.kaydir(3 * 3600);
      window.dispatchEvent(new Event('online'));
      await new Promise(r => setTimeout(r, 600));
      window.kaydir(3600);
      window.gizle(false);
      return document.getElementById('wTime').textContent;
    });
    ok(/^4h/.test(r), 'dört saatin dördü de sayıldı', r);
    await pg.evaluate(() => { document.getElementById('wOk').click(); document.getElementById('menuBtn').click(); document.getElementById('langBtn').click(); });
    ok(/Bulut/.test(await pg.textContent('#bulutBtn')), 'dil değişince bulut düğmesi de değişiyor', await pg.textContent('#bulutBtn'));
    return pg;
  },
  async 'sipariş: kaçırılan müşteri de sayılıyor'(ok) {
    const pg = await ac(FABRIKA);
    const s = await pg.evaluate(() => {
      let s = '';
      for (let i = 0; i < 4; i++) {
        window.jeMusBelir(null); window.jeMusAdim(2); const sip = window.jeMus().sip; s += sip ? 'S' : 'm';
        if (sip) { window.jeMusDokun(); window.jeSipAdim(1e4); } else window.jeMusAdim(20);
      }
      return s;
    });
    ok(s === 'SmmS', 'iki müşteri kaçınca sipariş yine geliyor', s);
    return pg;
  },
};

const sec = process.argv[2];
const isler = Object.entries(VAKA).filter(([ad]) => !sec || ad.includes(sec));
const kos = async () => {
  for (let v; (v = isler.shift());) {
    const [ad, f] = v, satir = [];
    const ok = (c, t, not = '') => { if (!c) fail++; satir.push(`  ${c ? 'OK  ' : 'FAIL'} ${t}   ${not}`); };
    try { const pg = await f(ok); const h = await pg.bitti(); ok(!h, 'sayfa hatası yok', h || ''); }
    catch (e) { ok(false, 'betik düştü', String(e).split('\n')[0]); }
    console.log(`\n${ad}\n${satir.join('\n')}`);
  }
};
await Promise.all([kos(), kos(), kos()]);
console.log(fail ? `\n${fail} kontrol düştü` : '\nhepsi geçti');
process.exitCode = fail ? 1 : 0;
await br.close(); srv.close();
