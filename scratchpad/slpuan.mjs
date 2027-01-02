// Play puan kartı doğru anda mı isteniyor?
//
//   node build-www.mjs && node scratchpad/slpuan.mjs
//
// Kartı Google çiziyor ve çıkıp çıkmadığını söylemiyor, yani burada ölçülen
// tek şey oyunun **ne zaman istediği**. Yanlış an iki yönde de sessiz: hiç
// istenmezse kimse fark etmez, sık istenirse kota dolar ve kart çıkmaz.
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
}).listen(8717);

const br = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium',
  args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });

let fail = 0;
const ok = (c, ad, not = '') => { if (!c) fail++; console.log(`  ${c ? 'OK  ' : 'FAIL'} ${ad}   ${not}`); };
const hatalar = [];
const GUN = 86400000;

// Her vaka kendi sayfasında. `kip`: eklentinin cevabı (tamam / red / asili).
async function ac({ bitis = 10, puan = null, kip = 'tamam', native = true, izin = true, reklamsiz = false } = {}) {
  const pg = await br.newPage({ viewport: { width: 412, height: 915 } });
  pg.on('pageerror', e => hatalar.push(String(e).split('\n')[0]));
  await pg.addInitScript(o => {
    localStorage.clear();
    localStorage.setItem('slicerush_level', '3');
    localStorage.setItem('slicerush_stats', JSON.stringify({ cuts: 0, runs: o.bitis, cleared: o.bitis, coins: 0 }));
    if (o.izin) localStorage.setItem('slicerush_notifAsked', 'true');
    if (o.puan !== null) localStorage.setItem('slicerush_rate', typeof o.puan === 'string' ? o.puan : JSON.stringify(o.puan));
    if (o.reklamsiz) localStorage.setItem('slicerush_iap', '{"remove_ads":true}');
    window.__istek = 0; window.__izin = 0;
    if (!o.native) return;
    // Üstüne yazılabilir: devam reklamı vakası ödülü buradan veriyor.
    const bos = new Proxy({}, { get: (t, k) => t[k] || (k === 'addListener'
      ? async () => ({ remove() {} }) : async () => ({})) });
    window.Capacitor = { isNativePlatform: () => true, getPlatform: () => 'android', Plugins: {
      AdMob: bos,
      LocalNotifications: { async cancel() {}, async schedule() {},
        async checkPermissions() { return { display: 'denied' }; },
        async requestPermissions() { window.__izin++; return { display: 'denied' }; } },
      PlayGames: { signIn: o => o && o.silent === false ? new Promise(() => {}) : Promise.resolve({ signedIn: false }) },
      InAppReview: { requestReview() {
        window.__istek++;
        return o.kip === 'red' ? Promise.reject(new Error('Request review failed'))
          : o.kip === 'asili' ? new Promise(r => { window.__kapat = r; }) : Promise.resolve();
      } } } };
  }, { bitis, puan, kip, native, izin, reklamsiz });
  await pg.goto('http://localhost:8717/', { waitUntil: 'load', timeout: 90000 });
  await pg.waitForFunction(() => typeof window.slicePuan === 'function', null, { timeout: 60000 });
  if (await pg.isVisible('#dOk')) await pg.click('#dOk');
  await pg.evaluate(() => window.sliceDrawOff(true));
  return pg;
}
// Birinci bölümü bitir. Dönüş: durum ve alınan yıldız.
const bitir = pg => pg.evaluate(() => {
  window.sliceStart(1);
  const r = window.sliceRun();
  return { durum: r.state, yildiz: document.querySelectorAll('#clearStars span:not(.off)').length };
});
// Sayfanın kendi saatiyle, isteğin bekleme süresinin üstünden bir kat fazlası.
const bekle = pg => pg.evaluate(() => new Promise(r => setTimeout(r, window.slicePuan().bekle * 2)));
const oku = pg => pg.evaluate(() => ({ istek: window.__istek, izin: window.__izin, ...window.slicePuan(),
  kayit: JSON.parse(localStorage.getItem('slicerush_rate') || 'null'),
  olay: window.__fa.filter(([n]) => n === 'rate_ask').map(([, p]) => p) }));

async function vaka(ad, secenek, beklenen, ek) {
  const pg = await ac(secenek);
  const t = await bitir(pg);
  ok(t.durum === 'clear' && t.yildiz === 3, `${ad}: tur üç yıldızla bitti (ön şart)`, JSON.stringify(t));
  if (ek) await ek(pg);
  await bekle(pg);
  const d = await oku(pg);
  ok(d.istek === beklenen, `${ad}: ${beklenen} istek`, `gelen ${d.istek}`);
  return { pg, d };
}

// Vakalar birbirinden bağımsız sayfalar, üçü yan yana koşuyor.
const isler = [];

// 1) İstenmesi gereken an
isler.push(async () => {
  const { pg, d } = await vaka('onuncu bitiş', {}, 1);
  ok(d.kayit && d.kayit.sayi === 1 && d.kayit.son > 0, 'istek kayda yazıldı', JSON.stringify(d.kayit));
  ok(d.olay.length === 1 && d.olay[0].count === 1 && d.olay[0].mode === 'story', 'rate_ask bir kez gitti', JSON.stringify(d.olay));
  await bitir(pg); await bekle(pg);
  ok((await oku(pg)).istek === 1, 'hemen sonraki üç yıldızda yeniden istenmiyor');
  await pg.close();
});
for (const [ad, s, n] of [
  ['31 gün sonra', { puan: { son: Date.now() - 31 * GUN, sayi: 1 } }, 1],
  ['bozuk kayıt', { puan: '{"son":"muz","sayi":-4}' }, 1],
  ['saati geri alınmış telefon', { puan: { son: Date.now() + 400 * GUN, sayi: 1 } }, 1],
]) isler.push(async () => { await (await vaka(ad, s, n)).pg.close(); });

isler.push(async () => {
  await (await vaka('reklamları kaldıran oyuncu ×2 aldı', { reklamsiz: true }, 1,
    pg => pg.evaluate(() => window.sliceDouble()))).pg.close();
});

// 2) İstenmemesi gereken an
for (const [ad, s, ek] of [
  ['ikinci bitiş', { bitis: 1 }],
  ['29 gün sonra', { puan: { son: Date.now() - 29 * GUN, sayi: 1 } }],
  ['oyuncu hemen sıradakine geçti', {}, pg => pg.evaluate(() => document.getElementById('nextBtn').click())],
  ['oyuncu menüye döndü', {}, pg => pg.evaluate(() => document.getElementById('clearQuitBtn').click())],
  ['×2 reklamına basıldı', {}, pg => pg.evaluate(() => window.sliceDouble())],
  ['liderlik tablosu açılıyor', {}, pg => pg.evaluate(() => document.getElementById('boardBtn').click())],
  ['tarayıcı', { native: false }],
]) isler.push(async () => {
  const { pg, d } = await vaka(ad, s, 0, ek);
  ok((d.kayit ? d.kayit.sayi : 0) === (s.puan ? 1 : 0), `${ad}: hak yanmadı`, JSON.stringify(d.kayit));
  await pg.close();
});
isler.push(async () => {
  const { pg, d } = await vaka('bildirim izni soruluyor', { izin: false }, 0);
  ok(d.izin === 1, 'aynı ekranda yalnızca izin soruldu', `izin ${d.izin}`);
  await bitir(pg); await bekle(pg);
  ok((await oku(pg)).istek === 1, 'puan bir sonraki tura kaldı');
  await pg.close();
});
isler.push(async () => {
  // Devam reklamıyla biten tur: üç yıldız olsa da iyi an sayılmıyor.
  const pg = await ac();
  const t = await pg.evaluate(async () => {
    window.sliceStart(2);
    for (let i = 0; i < 6000 && window.sliceProbe().state === 'playing'; i++) {
      const p = window.sliceProbe();
      // İkinci bölümde tek demir var ve başa yakın: ona çarpıp devam eden
      // sürücü kalanı kesip yine üç yıldız alıyor. Sonraki bölümlerde
      // alamıyor ve kapı yanlış sebepten geçiyordu.
      window.sliceAutoPlay();
      const demir = window.sliceBars().find(b => b.d > p.dist - 1 && b.d - p.dist < 5);
      if (demir) window.sliceSetTarget(demir.y);
      window.sliceStep(1 / 60);
    }
    return window.sliceProbe().state;
  });
  ok(t === 'over', 'bıçak çarptı (ön şart)', t);
  // Taklit reklam ödül vermiyor; `revived` tek başına kapıyı kapatmalı,
  // o yüzden ödül olayını burada veriyoruz.
  const son = await pg.evaluate(async () => {
    const A = window.Capacitor.Plugins, dinle = {};
    const gercek = { addListener: async (n, f) => { dinle[n] = f; return { remove() {} }; },
      prepareRewardVideoAd: async () => {}, showRewardVideoAd: async () => {
        dinle.onRewardedVideoAdReward(); dinle.onRewardedVideoAdDismissed(); } };
    Object.assign(A.AdMob, gercek);
    window.sliceRevive();
    await new Promise(r => setTimeout(r, 200));
    const revived = window.sliceMeta().revived, durum = window.sliceRun().state;
    return { revived, durum, yildiz: document.querySelectorAll('#clearStars span:not(.off)').length };
  });
  console.log('     ' + JSON.stringify(son));
  await bekle(pg);
  ok(son.revived && son.durum === 'clear' && son.yildiz === 3, 'devam edip üç yıldızla bitirdi (ön şart)');
  ok((await oku(pg)).istek === 0, 'devam reklamıyla biten turda istek yok');
  await pg.close();
});

// 3) Kart açılamazsa, geç açılırsa
isler.push(async () => {
  const { pg, d } = await vaka('internet yok', { kip: 'red' }, 1);
  ok(d.kayit.sayi === 0 && d.kayit.son === 0, 'otuz gün yanmadı', JSON.stringify(d.kayit));
  ok(/failed/.test(d.hata), 'sebep teşhis perdesine kaldı', d.hata);
  await pg.close();
});
isler.push(async () => {
  const { pg } = await vaka('kart geç geliyor', { kip: 'asili' }, 1);
  const r = await pg.evaluate(async () => {
    const S = () => window.sliceProbe().state;
    window.sliceStart(1);
    const once = S();
    window.dispatchEvent(new Event('blur'));
    const kartla = S();
    window.__kapat();
    await new Promise(r => setTimeout(r, 50));
    document.getElementById('resumeBtn').click();
    window.dispatchEvent(new Event('blur'));
    return { once, kartla, sonra: S() };
  });
  ok(r.once === 'playing' && r.kartla === 'paused', 'kart turun üstüne açılınca tur duruyor', JSON.stringify(r));
  ok(r.sonra === 'playing', 'kart kapandıktan sonra odak kaybı turu durdurmuyor');
  await pg.close();
});

const kuyruk = [...isler];
await Promise.all([1, 2, 3].map(async () => { while (kuyruk.length) await kuyruk.shift()(); }));

ok(hatalar.length === 0, 'sayfa hatası yok', hatalar.slice(0, 3).join(' | '));
console.log(fail ? `\n${fail} FAIL` : '\nhepsi geçti');
await br.close(); srv.close();
process.exit(fail ? 1 : 0);
