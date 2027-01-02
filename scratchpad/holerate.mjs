// Play puan kartı doğru anda mı isteniyor?
//
//   node build-www.mjs && node scratchpad/holerate.mjs
//
// Kartı Google çiziyor ve çıkıp çıkmadığını söylemiyor, yani burada ölçülen
// tek şey oyunun **ne zaman istediği**. Yanlış an iki yönde de sessiz: hiç
// istenmezse kimse fark etmez, sık istenirse kota dolar ve kart çıkmaz.
//
// 70'ten önce bu dosya kendi penceremizi ölçüyordu; o pencere oyuncuyu
// mağazaya atıyordu ve kalktı.
import { chromium } from '/opt/node22/lib/node_modules/playwright/index.mjs';
import { createServer } from 'http';
import { readFileSync } from 'fs';

const srv = createServer((q, r) => {
  const p = q.url === '/' ? '/index.html' : q.url.split('?')[0];
  try {
    const b = readFileSync('/home/user/holegame/www-fruithole' + p);
    r.writeHead(200, { 'content-type': p.endsWith('.js') ? 'text/javascript' : 'text/html' });
    r.end(b);
  } catch { r.writeHead(404); r.end('no'); }
}).listen(8245);

const br = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium',
  args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });

let fail = 0;
const ok = (c, ad, not = '') => { if (!c) fail++; console.log(`  ${c ? 'OK  ' : 'FAIL'} ${ad}   ${not}`); };
const hatalar = [];
const GUN = 86400000;

// Her vaka kendi sayfasında. `kip`: eklentinin cevabı (tamam / red / asili).
async function ac({ bitis = 10, puan = null, kip = 'tamam', native = true, eklenti = true, izin = true } = {}) {
  const ctx = await br.newContext({ viewport: { width: 412, height: 915 }, locale: 'en-US' });
  const pg = await ctx.newPage();
  pg.setDefaultTimeout(60000);
  pg.on('pageerror', e => hatalar.push(String(e).split('\n')[0]));
  await pg.addInitScript(o => {
    localStorage.clear();
    const n = new Date(), gun = `${n.getFullYear()}-${n.getMonth() + 1}-${n.getDate()}`;
    const k = { level: '9', durak: '99', stats: { fruits: 500, levels: o.bitis, stars: 20 },
      daily: { date: gun, streak: 3, fruits: 0, levels: 0, stars: 0, bestCombo: 0, missions: [],
               rewardClaimed: true, freeBoosters: {}, loot: { type: 'berry', amount: 150 } } };
    if (o.izin) k.notif = { asked: true, granted: false };
    if (o.puan !== null) k.rate = o.puan;
    for (const [a, v] of Object.entries(k))
      localStorage.setItem('fruithole_' + a, typeof v === 'string' ? v : JSON.stringify(v));
    window.__istek = 0; window.__izin = 0; window.__acilan = [];
    window.open = u => { window.__acilan.push(u); return null; };
    if (!o.native) return;
    const d = {};
    window.__reklam = { yuklendi: null, olay: ad => (d[ad] || []).slice().forEach(f => f({})) };
    const P = {
      AdMob: {
        initialize: async () => {}, showBanner: async () => {}, hideBanner: async () => {},
        addListener: async (ad, f) => { (d[ad] ||= []).push(f); return { remove: () => { d[ad] = d[ad].filter(x => x !== f); } }; },
        prepareInterstitial: async () => {}, showInterstitial: async () => {},
        prepareRewardVideoAd: () => new Promise(r => { window.__reklam.yuklendi = r; }),
        showRewardVideoAd: () => new Promise(() => {}),
      },
      LocalNotifications: { async cancel() {}, async schedule() {}, async getPending() { return { notifications: [] }; },
        async checkPermissions() { return { display: 'denied' }; },
        async requestPermissions() { window.__izin++; return { display: 'denied' }; } },
    };
    if (o.eklenti) P.InAppReview = { requestReview() {
      window.__istek++;
      return o.kip === 'red' ? Promise.reject(new Error('Request review failed'))
        : o.kip === 'asili' ? new Promise(r => { window.__kapat = r; }) : Promise.resolve();
    } };
    window.Capacitor = { isNativePlatform: () => true, Plugins: P };
  }, { bitis, puan, kip, native, eklenti, izin });
  await pg.goto('http://localhost:8245/', { waitUntil: 'load', timeout: 90000 });
  await pg.waitForFunction(() => typeof window.fruitHoleRate === 'function'
    && document.getElementById('loading').style.display === 'none', null, { timeout: 90000 });
  await pg.waitForFunction(() => !window.fruitHoleGl().lost, null, { timeout: 30000 });
  await pg.evaluate(() => window.fruitHoleDrawOff(true));
  return pg;
}
// Dokuzuncu bölümü bitir. `sure`: kalan saniye; yıldızı o belirliyor.
const basla = pg => pg.evaluate(() => { window.fruitHoleSetLevel(9); window.fruitHoleStartLevel(); });
const temizle = (pg, sure = 500) => pg.evaluate(s => {
  window.fruitHoleGiveTime(s); window.fruitHoleClear();
  const son = window.__fa.filter(([n]) => n === 'level_end').pop();
  const e = son ? son[1] : {};
  return { durum: window.fruitHoleTur().state, gl: window.fruitHoleGl().lost, yildiz: e.stars, canlandi: e.revived };
}, sure);
// Sayfanın kendi saatiyle, isteğin bekleme süresinin bir buçuk katı.
const bekle = pg => pg.evaluate(() => new Promise(r => setTimeout(r, window.fruitHoleRate().bekle * 1.5)));
const oku = pg => pg.evaluate(() => ({ istek: window.__istek, izin: window.__izin, acilan: window.__acilan,
  ...window.fruitHoleRate(), kayit: JSON.parse(localStorage.getItem('fruithole_rate') || 'null'),
  olay: window.__fa.filter(([n]) => n === 'rate_ask').map(([, p]) => p) }));
const tik = (pg, id) => pg.evaluate(i => document.getElementById(i).click(), id);

async function vaka(ad, secenek, beklenen, ek) {
  const pg = await ac(secenek);
  await basla(pg);
  const t = await temizle(pg);
  ok(t.durum === 'won' && t.yildiz === 3, `${ad}: bölüm üç yıldızla bitti (ön şart)`, JSON.stringify(t));
  if (ek) await ek(pg);
  await bekle(pg);
  const d = await oku(pg);
  ok(d.istek === beklenen, `${ad}: ${beklenen} istek`, `gelen ${d.istek}`);
  return { pg, d };
}
const kapat = pg => pg.context().close();
const isler = [];

// 1) İstenmesi gereken an
// İstek yapılmayan anlar hak yakmıyor, o yüzden hepsi tek sayfada arka arkaya
// ölçülüyor ve sonunda aynı sayfada istek geliyor: sayfa açmak bir vakanın
// süresinin çoğu.
isler.push(async () => {
  const pg = await ac();
  const sus = async (ad, sart, t) => {
    ok(sart, `${ad} (ön şart)`, JSON.stringify(t));
    await bekle(pg);
    const d = await oku(pg);
    ok(d.istek === 0 && !d.asks, `${ad}: istek yok, hak yanmadı`, `gelen ${d.istek}`);
  };
  await basla(pg);
  let t = await temizle(pg, 1);
  await sus('az yıldız', t.durum === 'won' && t.yildiz < 3, t);
  await basla(pg); t = await temizle(pg); await tik(pg, 'actionBtn');
  await sus('oyuncu hemen sıradakine geçti', t.yildiz === 3, t);
  await basla(pg); t = await temizle(pg); await tik(pg, 'toMenuBtn');
  await sus('oyuncu menüye döndü', t.yildiz === 3, t);
  // Reklamla canlanan bölüm: üç yıldız olsa da iyi an sayılmıyor.
  await basla(pg);
  await pg.evaluate(async () => {
    const u = ms => new Promise(r => setTimeout(r, ms));
    window.fruitHoleTimeUp(); document.getElementById('reviveBtn').click(); await u(150);
    window.__reklam.yuklendi({}); await u(150);
    window.__reklam.olay('onRewardedVideoAdReward'); window.__reklam.olay('onRewardedVideoAdDismissed'); await u(150);
  });
  t = await temizle(pg);
  await sus('canlanılan bölüm', t.durum === 'won' && t.yildiz === 3 && t.canlandi === 1, t);

  // İki bölüm 2.6 saniyenin içinde üst üste bitiyor: yalnızca sonuncusu sorar.
  t = await pg.evaluate(() => {
    const bitir = () => { window.fruitHoleSetLevel(9); window.fruitHoleStartLevel();
      window.fruitHoleGiveTime(500); window.fruitHoleClear(); return window.fruitHoleTur().state; };
    return [bitir(), bitir()];
  });
  ok(t.join() === 'won,won', 'iki bölüm üst üste bitti (ön şart)', t.join());
  await bekle(pg);
  const d = await oku(pg);
  ok(d.istek === 1, 'üst üste iki bitişte tek istek', `gelen ${d.istek}`);
  ok(d.kayit && d.kayit.asks === 1 && Date.now() - d.kayit.last < 60000, 'istek kayda yazıldı', JSON.stringify(d.kayit));
  ok(d.olay.length === 1 && d.olay[0].count === 1 && d.olay[0].level === 9, 'rate_ask bir kez, biten bölümle gitti', JSON.stringify(d.olay));
  ok(d.acilan.length === 0, 'oyuncu mağazaya atılmıyor', JSON.stringify(d.acilan));
  ok(await pg.evaluate(() => !document.getElementById('rate')
    && [...document.querySelectorAll('.screen.show')].map(e => e.id).join() === 'overlay'),
    'karttan önce kendi sorumuz yok');
  await basla(pg); await temizle(pg); await bekle(pg);
  ok((await oku(pg)).istek === 1, 'hemen sonraki üç yıldızda yeniden istenmiyor');
  await kapat(pg);
});
for (const [ad, s] of [
  ['31 gün sonra', { puan: { last: Date.now() - 31 * GUN, asks: 1 } }],
  ['eski pencerede üç kez "Sonra" demiş', { puan: { last: Date.now() - 40 * GUN, asks: 3 } }],
  ['bozuk kayıt', { puan: '{"last":"muz","asks":-4}' }],
  ['saati geri alınmış telefon', { puan: { last: Date.now() + 400 * GUN, asks: 1 } }],
]) isler.push(async () => { await kapat((await vaka(ad, s, 1)).pg); });

// 2) İstenmemesi gereken an
for (const [ad, s, ek] of [
  ['üçüncü bitiş', { bitis: 2 }],
  ['29 gün sonra', { puan: { last: Date.now() - 29 * GUN, asks: 1 } }],
  ['eski pencerede "Rate"e basmış', { puan: { done: true, asks: 1, last: Date.now() - 90 * GUN } }],
  ['×2 reklamı yükleniyor', {}, pg => pg.evaluate(() => {
    document.getElementById('chest').click(); document.getElementById('chest2x').click(); })],
  ['eklentisiz derleme', { eklenti: false }],
  ['tarayıcı', { native: false }],
]) isler.push(async () => {
  const { pg, d } = await vaka(ad, s, 0, ek);
  ok((d.kayit ? d.kayit.asks || 0 : 0) === (s.puan ? 1 : 0), `${ad}: hak yanmadı`, JSON.stringify(d.kayit));
  await kapat(pg);
});
isler.push(async () => {
  const { pg, d } = await vaka('bildirim izni soruluyor', { izin: false }, 0);
  ok(d.izin === 1, 'aynı ekranda yalnızca izin soruldu', `izin ${d.izin}`);
  await basla(pg); await temizle(pg); await bekle(pg);
  ok((await oku(pg)).istek === 1, 'puan bir sonraki bölüme kaldı');
  await kapat(pg);
});
// 3) Kart açılamazsa, geç açılırsa
isler.push(async () => {
  const { pg, d } = await vaka('internet yok', { kip: 'red' }, 1);
  ok(d.kayit.asks === 0 && d.kayit.last === 0, 'otuz gün yanmadı', JSON.stringify(d.kayit));
  ok(/failed/.test(d.hata), 'sebep teşhis perdesine kaldı', d.hata);
  await kapat(pg);
});
isler.push(async () => {
  const { pg } = await vaka('kart geç geliyor', { kip: 'asili' }, 1);
  await basla(pg);
  const r = await pg.evaluate(async () => {
    const S = () => window.fruitHoleTur().state;
    const once = S();
    window.dispatchEvent(new Event('blur'));
    const kartla = S();
    window.__kapat();
    await new Promise(r => setTimeout(r, 50));
    document.getElementById('resumeBtn').click();
    window.dispatchEvent(new Event('blur'));
    return { once, kartla, sonra: S() };
  });
  ok(r.once === 'playing' && r.kartla === 'paused', 'kart bölümün üstüne açılınca saat duruyor', JSON.stringify(r));
  ok(r.sonra === 'playing', 'kart kapandıktan sonra odak kaybı durdurmuyor');
  await kapat(pg);
});

// İlk sayfa tek başına açılıyor: dördü birden açılınca tarayıcının ekran kartı
// süreci düşüyor, oyun (doğru olarak) duruyor ve ölçüm bunu oyunun hatası
// diye okuyordu.
const kuyruk = [...isler];
await kapat(await ac());
await Promise.all([1, 2, 3].map(async () => { while (kuyruk.length) await kuyruk.shift()(); }));

ok(hatalar.length === 0, 'sayfa hatası yok', hatalar.slice(0, 3).join(' | '));
console.log(fail ? `\n${fail} kontrol düştü` : '\nhepsi geçti');
await br.close(); srv.close();
process.exit(fail ? 1 : 0);
