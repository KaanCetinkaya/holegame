// Slice Rush'ta para alındıktan sonra doğru şey yapılıyor mu?
//
//   node build-www.mjs && node scratchpad/sliap.mjs
//
// Fruit Hole'daki `holeiap` ile aynı yöntem: Play eklentisinin yerine sahtesi
// konuyor, çağrılar ve sırası kaydediliyor. Gerçek satın almayı ölçmüyor, o
// ancak telefonda görülür.
//
// Sahte eklenti gerçeğinin bir huyunu taklit ediyor: `restorePurchases`
// Android'de bütün alımları **onaylıyor**. Oyun onu çağırırsa yarıda kalmış
// alımın "teslim edilmedi" işareti siliniyor ve altın hiç verilmiyor; 3.
// bölüm o zaman düşüyor.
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
}).listen(8659);
const br = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium',
  args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });

let fail = 0;
const ok = (c, ad, not = '') => { if (!c) fail++; console.log(`  ${c ? 'OK  ' : 'FAIL'} ${ad}   ${not}`); };
const hatalar = [];

// Tarayıcıda çalışıyor; `o` ile hangi kaza kurulacağı seçiliyor.
const sahte = o => {
  if (!sessionStorage.getItem('temiz')) {
    sessionStorage.setItem('temiz', '1');
    localStorage.clear();
    for (const [k, v] of Object.entries(o.kayit || {})) localStorage.setItem(k, v);
  }
  if (o.tarayici) return;
  const s = window.__iap = { cagri: [], sahip: o.sahip || [] };
  const yaz = (ad, x) => s.cagri.push({ ad, ...x, altin: +(localStorage.getItem('slicerush_coins') || 0) });
  const Plugins = {
    AdMob: {
      initialize: async () => {}, addListener: async () => ({ remove() {} }),
      prepareRewardVideoAd: async () => { yaz('reklam'); throw new Error('reklam yok'); },
    },
  };
  if (!o.eklentisiz) Plugins.NativePurchases = {
    async getProducts({ productIdentifiers }) {
      yaz('getProducts');
      if (o.urunsuz) return { products: [] };
      return { products: productIdentifiers.map((id, i) => ({ identifier: id, priceString: `₺${i + 1}19,99` })) };
    },
    async purchaseProduct(a) {
      yaz('purchaseProduct', a);
      if (o.iptal) throw new Error('iptal');
      const oto = a.autoAcknowledgePurchases !== false;
      s.sahip.push({ productIdentifier: a.productIdentifier, purchaseToken: 'tok1', purchaseState: '1', isAcknowledged: oto });
      return { productIdentifier: a.productIdentifier, purchaseToken: 'tok1', purchaseState: '1', isAcknowledged: oto };
    },
    async acknowledgePurchase({ purchaseToken }) {
      yaz('acknowledgePurchase', { purchaseToken });
      if (o.onayDuser) throw new Error('ağ yok');
      for (const x of s.sahip) if (x.purchaseToken === purchaseToken) x.isAcknowledged = true;
    },
    async restorePurchases() { yaz('restorePurchases'); for (const x of s.sahip) x.isAcknowledged = true; },
    async getPurchases() {
      yaz('getPurchases');
      if (o.cevrimdisi) throw new Error('ağ yok');
      return { purchases: s.sahip.map(x => ({ ...x })) };
    },
  };
  window.Capacitor = { isNativePlatform: () => true, Plugins };
};

async function ac(o = {}, boy = { width: 412, height: 915 }) {
  const ctx = await br.newContext({ viewport: boy });
  const pg = await ctx.newPage();
  pg.on('pageerror', e => hatalar.push(String(e).split('\n')[0]));
  await pg.addInitScript(sahte, o);
  await yukle(pg);
  return pg;
}
async function yukle(pg, yeniden) {
  if (yeniden) await pg.reload({ waitUntil: 'load', timeout: 90000 });
  else await pg.goto('http://localhost:8659/', { waitUntil: 'load', timeout: 90000 });
  await pg.waitForFunction(() => typeof window.sliceProbe === 'function', null, { timeout: 60000 });
  await pg.evaluate(() => window.sliceDrawOff(true));
  // Açılıştaki eşitleme bitsin: sahte eklenti hemen cevap veriyor, yani
  // birkaç görev turu yetiyor.
  await pg.evaluate(async () => { for (let i = 0; i < 20; i++) await new Promise(r => setTimeout(r, 0)); });
}
const kapat = pg => pg.context().close();
const dukkan = pg => pg.evaluate(() => document.getElementById('shopBtn').click());
const al = (pg, key) => pg.evaluate(async k => {
  document.querySelector(`[data-paket="${k}"]`).click();
  for (let i = 0; i < 20; i++) await new Promise(r => setTimeout(r, 0));
}, key);
const bak = pg => pg.evaluate(() => ({
  altin: window.sliceMeta().coins,
  iap: JSON.parse(localStorage.getItem('slicerush_iap') || '{}'),
  cagri: window.__iap ? window.__iap.cagri : [],
  satir: [...document.querySelectorAll('.paket')].map(b => ({
    key: b.dataset.paket, fiyat: b.querySelector('.pv').textContent, yazi: b.textContent, kapali: b.disabled })),
  not: document.getElementById('paketNot').textContent,
}));
const say = (d, ad) => d.cagri.filter(c => c.ad === ad).length;
const TOK = (id, ek = {}) => ({ productIdentifier: id, purchaseToken: 'eski', purchaseState: '1', isAcknowledged: true, ...ek });

console.log('\n1) Başlangıç paketi');
{
  const pg = await ac();
  await dukkan(pg);
  let d = await bak(pg);
  ok(d.satir.length === 2 && d.satir.every(s => s.fiyat.startsWith('₺') && !s.kapali),
     'iki paket de Play fiyatıyla satılıyor', d.satir.map(s => s.fiyat).join(' '));
  const once = d.altin;
  await al(pg, 'starter');
  d = await bak(pg);
  const verilen = d.altin - once;
  ok(verilen > 0 && d.satir.some(s => s.key === 'starter' && s.yazi.includes(verilen.toLocaleString('en-US'))),
     'satırda yazan altın, verilen altın', String(verilen));
  ok(d.iap.remove_ads === true && d.iap.starter === true, 'reklamsızlık da geldi', JSON.stringify(d.iap));
  const onay = d.cagri.find(c => c.ad === 'acknowledgePurchase');
  ok(onay && onay.purchaseToken === 'tok1', 'alım onaylandı (yoksa Google üç günde iade ediyor)');
  ok(onay && onay.altin === once + verilen, 'altın onaydan önce yazıldı');
  ok(d.satir.every(s => s.kapali), 'ikisi de artık satılmıyor', d.satir.map(s => s.fiyat).join(' '));
  await kapat(pg);
}

console.log('\n2) Reklamları kaldır');
{
  const pg = await ac({ kayit: { slicerush_level: '10' } });
  await dukkan(pg);
  await al(pg, 'remove_ads');
  let d = await bak(pg);
  ok(d.iap.remove_ads && !d.iap.starter && d.altin === 0, 'yalnızca reklamsızlık verildi', JSON.stringify(d.iap));
  ok(d.satir.length === 1, 'başlangıç paketi artık gösterilmiyor');
  const r = await pg.evaluate(async () => {
    const bekle = async () => { for (let i = 0; i < 20; i++) await new Promise(r => setTimeout(r, 0)); };
    const dugme = id => document.getElementById(id).textContent;
    // Demire sür, çarp.
    window.sliceStart(6);
    for (let i = 0; i < 6000 && window.sliceProbe().state === 'playing'; i++) {
      const p = window.sliceProbe();
      const b = window.sliceBars().filter(x => x.d > p.dist)[0];
      if (b) window.sliceSetTarget(b.y);
      window.sliceStep(1 / 60);
    }
    const out = { carpti: window.sliceProbe().state, devamYazi: dugme('reviveBtn') };
    window.sliceRevive(); await bekle();
    out.devam = window.sliceProbe().state;
    window.sliceStart(1); window.sliceRun();
    out.bitti = window.sliceProbe().state;
    out.ikiYazi = dugme('dblBtn');
    const once = window.sliceMeta();
    window.sliceDouble(); await bekle();
    out.kazanc = window.sliceMeta().coins - once.coins; out.tur = once.runCoins;
    out.olay = window.__fa.map(e => e[0]);
    return out;
  });
  d = await bak(pg);
  ok(r.carpti === 'over' && r.bitti === 'clear', 'tur çarptı ve bitti (ölçümün ön şartı)', `${r.carpti} ${r.bitti}`);
  ok(r.devam === 'playing', 'devam et videosuz çalıştı', r.devam);
  ok(r.tur > 0 && r.kazanc === r.tur * 2, '×2 videosuz çalıştı', `${r.tur} → ${r.kazanc}`);
  ok(say(d, 'reklam') === 0, 'hiç reklam istenmedi');
  ok(!/📺/.test(r.devamYazi + r.ikiYazi), 'düğmeler reklamdan söz etmiyor', `${r.devamYazi} · ${r.ikiYazi}`);
  ok(r.olay.filter(o => o === 'ad_free').length === 2 && !r.olay.includes('ad_rewarded'),
     'analitikte izlenmiş reklam sayılmadı');
  await kapat(pg);
}

console.log('\n3) Para alındı, altın verilmeden uygulama kapandı');
{
  const pg = await ac({ sahip: [TOK('slicerush_starter', { isAcknowledged: false })] });
  let d = await bak(pg);
  const verilen = d.altin;
  ok(verilen > 0, 'altın açılışta verildi', String(verilen));
  ok(say(d, 'acknowledgePurchase') === 1, 've onaylandı');
  await kapat(pg);
  // Onay da düşerse alım her açılışta "teslim edilmemiş" görünüyor.
  const p2 = await ac({ sahip: [TOK('slicerush_starter', { isAcknowledged: false })], onayDuser: true });
  await yukle(p2, true);
  d = await bak(p2);
  ok(d.altin === verilen, 'onay düşse de altın ikinci açılışta yeniden verilmiyor', String(d.altin));
  ok(say(d, 'acknowledgePurchase') === 1, 'onay yeniden deneniyor');
  await kapat(p2);
}

console.log('\n4) Yeniden kurulum');
{
  const pg = await ac({ sahip: [TOK('slicerush_starter')] });
  const d = await bak(pg);
  ok(d.iap.remove_ads === true, 'reklamsızlık geri geldi');
  ok(d.altin === 0, 'altın ikinci kez verilmedi', String(d.altin));
  await kapat(pg);
}

console.log('\n5) Hiçbir şey verilmemesi gereken yerler');
for (const [ad, o, dene] of [
  ['vazgeçilen alım', { iptal: true }, true],
  ['bekleyen ödeme', { sahip: [TOK('slicerush_starter', { purchaseState: '0', isAcknowledged: false })] }, false],
  ['Play ürünü tanımıyor', { urunsuz: true }, true],
  ['eklenti derlemede yok', { eklentisiz: true }, true],
]) {
  const pg = await ac(o);
  await dukkan(pg);
  if (dene) await al(pg, 'starter');
  const d = await bak(pg);
  ok(d.altin === 0 && !d.iap.remove_ads, ad, `altın ${d.altin} ${JSON.stringify(d.iap)}`);
  if (o.urunsuz || o.eklentisiz) {
    ok(d.satir.every(s => s.kapali && s.fiyat === '—') && d.not, `${ad}: satırlar kapalı, sebebi yazıyor`,
       d.satir.map(s => s.fiyat).join(' '));
  }
  await kapat(pg);
}

console.log('\n6) Çevrimdışı ve bulut');
{
  const pg = await ac({ cevrimdisi: true, urunsuz: true, kayit: { slicerush_iap: '{"remove_ads":true}' } });
  await dukkan(pg);
  const d = await bak(pg);
  ok(d.iap.remove_ads === true && d.satir[0].fiyat !== '—', 'internetsiz açılışta alınan şey duruyor', d.satir[0].fiyat);
  await kapat(pg);
  const kaynak = readFileSync('/home/user/holegame/slicer/index.html', 'utf8');
  ok(/BULUT_HARIC = \[[^\]]*'slicerush_iap'/.test(kaynak), 'satın alma kaydı buluta gitmiyor');
}

console.log('\n7) Dokuz dilde küçük ekran');
{
  for (let d = 0; d < 9; d++) {
    const pg = await ac({ tarayici: true, kayit: { slicerush_lang: String(d) } }, { width: 360, height: 568 });
    await dukkan(pg);
    const r = await pg.evaluate(() => {
      const k = document.getElementById('shop'), tasan = [];
      for (const e of k.querySelectorAll('.paket, .paket span, .btn'))
        if (e.scrollWidth > e.clientWidth + 2 && getComputedStyle(e).display !== 'inline') tasan.push(e.textContent.trim().slice(0, 20));
      const son = document.getElementById('restoreBtn');
      son.scrollIntoView();
      const b = son.getBoundingClientRect();
      return { dil: document.documentElement.lang, tasan, yan: k.scrollWidth > k.clientWidth + 1,
               erisilir: b.top >= 0 && b.bottom <= innerHeight + 1 && b.height >= 44 };
    });
    ok(!r.tasan.length && !r.yan && r.erisilir, `${r.dil}: taşma yok, son düğmeye ulaşılıyor`, r.tasan.join(' | '));
    if (process.env.OUT && d < 2) {
      await pg.setViewportSize({ width: 412, height: 915 });
      await pg.evaluate(() => { document.getElementById('dOk').click(); document.getElementById('shop').scrollTop = 0; });
      await pg.screenshot({ path: `${process.env.OUT}/iap-${r.dil}.png` });
    }
    await kapat(pg);
  }
}

ok(hatalar.length === 0, 'sayfa hatası yok', hatalar.slice(0, 3).join(' | '));
console.log(fail ? `\n${fail} kontrol düştü` : '\nhepsi geçti');
process.exitCode = fail ? 1 : 0;
await br.close(); srv.close();
