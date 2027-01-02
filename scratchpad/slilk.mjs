// Yeni oyuncunun ilk yarım dakikası.
//
//   node build-www.mjs && node scratchpad/slilk.mjs
//
// ## Neden var
//
// Kapalı teste yabancılar geliyor ve gelen kişi oyunu bir kez açıp
// bırakırsa hiçbir şey ölçülmemiş oluyor — üretim başvurusu "testçiler
// gerçekten oynadı mı" diye soruyor. Fruit Hole'un bu sorusu var
// (`holefirst`, "yeni oyuncunun ilk 60 saniyesi"); Slice Rush'ta yoktu,
// ve testçi alacak iki oyundan biri o.
//
// `slice` oyunu açıp bir tur oynatıyor ama **yolu** ölçmüyor: kaç
// dokunuşla oynanır hâle geliniyor, ilk ekranda oyuncuya kapalı bir şey
// gösteriliyor mu, ve ilk kesim ne kadar sonra geliyor. Bu üçü bu
// dosyanın işi.
//
// ## Ölçülen
//
//   1. **Kaç dokunuş.** Hiç: bölüm geçmemiş oyuncuda oyun 1. bölümle açılıyor.
//   2. **İlk kesim ne kadar sonra.** Parkur bilerek dört meyveyle açılıyor.
//   3. **Ders.** Kaydırmayan oyuncu bölümü geçemiyor, kaybetmiyor da: parkur
//      ilk yüksek sıranın önünde bekliyor. Gerçek bir sürükleme onu açıyor.
//   4. **İlk çarpma.** Devam etmek ilk üç bölümde reklamsız, sonra reklamlı.
//   5. **Günlük ödül.** Menüye uğramayan oyuncuya 2. bölümden sonra çıkıyor.
//   6. **Eski oyuncu.** İlk ekranı değişmedi: menü.
import { chromium } from '/opt/node22/lib/node_modules/playwright/index.mjs';
import { createServer } from 'http';
import { readFileSync } from 'fs';

const srv = createServer((q, r) => {
  const p = q.url === '/' ? '/index.html' : q.url.split('?')[0];
  let b = null;
  try { b = readFileSync('/home/user/holegame/www-slicer' + p); } catch {}
  if (b) {
    r.writeHead(200, { 'content-type': p.endsWith('.js') ? 'text/javascript' : 'text/html' });
    r.end(b);
  } else { r.writeHead(404); r.end('no'); }
}).listen(8627);

const br = await chromium.launch({
  executablePath: '/opt/pw-browsers/chromium',
  args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'],
});
const pg = await br.newPage({ viewport: { width: 412, height: 915 } });
const hata = [];
pg.on('pageerror', e => hata.push(String(e).split('\n')[0]));
// Tertemiz profil: ölçülen şey **yeni** oyuncunun gördüğü.
await pg.addInitScript(() => localStorage.clear());
await pg.goto('http://localhost:8627/', { waitUntil: 'load' });
await pg.waitForFunction(() => typeof window.sliceProbe === 'function', null, { timeout: 30000 });
await pg.waitForTimeout(600);
// Taze tarayıcıda yazılım ekran kartı bir kez düşüp dönebiliyor; oyun o
// saniyede duruyor ve kendisi sürmeli. Sürmezse ilk kapı düşüyor.
await pg.waitForFunction(() => window.sliceProbe().state === 'playing', null, { timeout: 10000 }).catch(() => {});

const ekranlar = () => pg.evaluate(() =>
  [...document.querySelectorAll('.screen.show')].map(e => e.id).join(','));
const acilis = { ekran: await ekranlar(), durum: await pg.evaluate(() => window.sliceProbe().state) };

// --- Gerçek zamanda ders: bekliyor mu, sürükleyince açılıyor mu ------
await pg.waitForFunction(() => window.sliceIlk().parmak, null, { timeout: 60000 });
// Kareler burada yavaş; durağa yerleşmesi adımla hızlandırılıyor.
const bekle = await pg.evaluate(() => {
  window.sliceDrawOff(true);
  for (let i = 0; i < 600; i++) window.sliceStep(1 / 60);
  return { ...window.sliceIlk(), dist: window.sliceProbe().dist, durum: window.sliceProbe().state,
           ipucu: window.sliceIpucu().gorunur };
});
// Yanlış yöne kaydırmak dersi bitirmiyor; doğru yöne kaydırmak bitiriyor.
await pg.mouse.move(200, 450); await pg.mouse.down();
await pg.mouse.move(200, 520, { steps: 3 });
await pg.waitForTimeout(100);
const asagi = await pg.evaluate(() => window.sliceIlk().ders);
await pg.mouse.move(200, 230, { steps: 6 }); await pg.mouse.up();
const kaydi = await pg.evaluate(() => {
  for (let i = 0; i < 60; i++) window.sliceStep(1 / 60);
  return { ...window.sliceIlk(), dist: window.sliceProbe().dist, cut: window.sliceProbe().cut };
});

// --- 3. İlk kesim ne kadar sonra -----------------------------------
// Yirmi tahta kuruluyor ve ölçülen şey beklenenden daha ilginç çıktı:
// **yirmisi de aynı sayıyı veriyor.** Parkur rastgele ama açılışı değil
// — `buildCourse` her tahtayı dört meyveyle açıyor ve bıçak hep şeridin
// ortasından başlıyor, yani ilk kesime kadar geçen süre tasarımla
// sabit. Üç koşuda da 0.78 saniye, yirmi tahtanın yirmisinde.
//
// O yüzden burada iki ayrı kapı var: biri oyuncuya verilen söz (ilk
// kesim hemen geliyor), öteki o sözün **nasıl** tutulduğu (açılış
// sabit). İkincisi olmadan, açılış bir gün rastgeleleşirse ortalama
// yine iyi görünür ve kötü tahtaya düşen oyuncu kimsenin ölçmediği
// yerde kaybolur.
const ilkKesim = await pg.evaluate(() => {
  const out = [];
  for (let k = 0; k < 20; k++) {
    window.sliceStart(1);
    let adim = 0;
    while (adim < 1200) {
      window.sliceStep(1 / 60);
      adim++;
      const p = window.sliceProbe();
      if (p.cut >= 1) break;
      if (p.state !== 'playing') { adim = -1; break; }
    }
    out.push(adim);
  }
  return out;
});
const saniye = ilkKesim.map(a => a < 0 ? Infinity : a / 60);
const enKotu = Math.max(...saniye);
const ort = saniye.filter(Number.isFinite).reduce((a, b) => a + b, 0) / saniye.length;
console.log(`  ilk kesim : ortalama ${ort.toFixed(2)} sn · en kötü ${enKotu.toFixed(2)} sn ` +
  `(20 tahta)`);

const fails = [];
const check = (ok, ne, ek = '') => {
  console.log(`  ${ok ? 'OK  ' : 'FAIL'} ${ne}${ek ? '   ' + ek : ''}`);
  if (!ok) fails.push(`${ne} ${ek}`);
};
console.log('');

check(acilis.ekran === '' && acilis.durum === 'playing', 'yeni oyuncu dokunmadan bölümde', JSON.stringify(acilis));
check(bekle.ders && bekle.parmak && bekle.ipucu && bekle.durum === 'playing' && bekle.dist < 13.6 - 1.5,
  'kaydırmayana parkur bekliyor, satır ve parmak duruyor', JSON.stringify(bekle));
check(asagi === true, 'aşağı kaydırmak dersi bitirmiyor');
check(!kaydi.ders && !kaydi.parmak && kaydi.ilkTur === 2 && kaydi.cut > 4 && kaydi.dist > bekle.dist + 4,
  'yukarı kaydırınca parkur akıyor ve kesiyor', JSON.stringify(kaydi));
// Eşik seçilmedi, ölçüldü: üç koşuda da yirmi tahtanın yirmisi 0.78
// saniye. İki saniye bunun iki katının üstünde, ve "açılış dört
// meyveyle başlar" kuralı bozulursa — ilk nesne bir demire ya da
// mayına dönerse — hemen altına düşüyor.
check(enKotu <= 2, 'ilk kesim iki saniyenin içinde', `en kötü ${enKotu.toFixed(2)} sn`);
// Açılışın sabit olduğu ayrı bir iddia ve ayrı kapı. Ortalama iyi
// görünürken yirmide biri kötü olabilir; bu satır onu yakalıyor.
const ayniMi = new Set(saniye.map(v => v.toFixed(2))).size === 1;
check(ayniMi, 'açılış her tahtada aynı — ilk kesim tasarımla sabit',
  `${new Set(saniye.map(v => v.toFixed(2))).size} ayrı değer: ` +
  [...new Set(saniye.map(v => v.toFixed(2)))].slice(0, 5).join(', '));
const ders = await pg.evaluate(() => {
  const oyna = () => { let p; for (let i = 0; i < 6000; i++) { window.sliceAutoPlay(); p = window.sliceStep(1 / 60);
    if (p.state !== 'playing') break; } return p.state; };
  // Durmadan kaydıran oyuncu hiç beklemiyor.
  window.sliceStart(1);
  let durdu = 0;
  for (let i = 0; i < 6000 && window.sliceProbe().state === 'playing'; i++) {
    window.sliceAutoPlay(); window.sliceStep(1 / 60);
    if (window.sliceIlk().akis < 0.3) durdu++;
  }
  const demir = [];
  for (let k = 0; k < 20; k++) { window.sliceStart(2); demir.push(window.sliceBars().length); }
  return { bitti: window.sliceProbe().maxLevel, durdu, demir: [...new Set(demir)] };
});
check(ders.bitti === 2 && ders.durdu < 30, 'kaydıran oyuncu 1. bölümü bitiriyor, durakta oyalanmıyor',
  `${ders.durdu} kare`);
check(ders.demir.length === 1 && ders.demir[0] === 1, '2. bölümde tek demir', ders.demir.join(', '));

// --- 2. bölüm: demir satırı, ilk çarpma, reklamsız devam -------------
const olay = ad => pg.evaluate(a => window.__fa.filter(e => e[0] === a), ad);
const carp = n => pg.evaluate(n => {
  window.sliceStart(n);
  const ipucu = window.sliceIpucu();
  for (let i = 0; i < 6000 && window.sliceProbe().state === 'playing'; i++) window.sliceStep(1 / 60);
  return { ipucu: ipucu.gorunur && ipucu.yazi, durum: window.sliceProbe().state,
           dugme: document.getElementById('reviveBtn').textContent };
}, n);
const c2 = await carp(2);
check(/bar/i.test(c2.ipucu || ''), '2. bölümde satır demiri söylüyor', c2.ipucu || '—');
check(c2.durum === 'over' && !/📺/.test(c2.dugme), 'ilk çarpmada devam reklamsız', c2.dugme);
await pg.click('#reviveBtn');
await pg.waitForTimeout(100);
check(await pg.evaluate(() => window.sliceMeta().revived) && !(await olay('ad_rewarded')).length,
  'devam etti, reklam istenmedi');

// --- 2. bölümden sonra günlük ödül, TOPLA 3. bölümü açıyor -----------
await pg.evaluate(() => {
  window.sliceStart(2);
  for (let i = 0; i < 6000 && window.sliceProbe().state === 'playing'; i++) { window.sliceAutoPlay(); window.sliceStep(1 / 60); }
});
const once = await ekranlar();
await pg.click('#nextBtn');
const odul = await ekranlar();
await pg.click('#dOk');
const p3 = await pg.evaluate(() => ({ ...window.sliceProbe(), gun: window.sliceDaily().streak }));
check(once === 'clear' && odul === 'menu,daily', '2. bölümden sonra günlük ödül çıkıyor', `${once} → ${odul}`);
check(p3.state === 'playing' && p3.level === 3 && p3.gun === 1, 'ödülü alınca 3. bölüm başlıyor', `${p3.state} ${p3.level}`);
check((await olay('first_move')).length === 1, 'ilk hamle bir kez sayıldı');

// --- Yeni satır dokuz dilde 360 piksele sığıyor -----------------------
await pg.setViewportSize({ width: 360, height: 640 });
const tasan = await pg.evaluate(() => {
  const h = document.getElementById('hint'), out = [];
  for (let k = 0; k < 9; k++) {
    window.sliceStart(3); document.getElementById('langBtn').click();
    h.textContent = window.sliceT('hintBar');
    const r = document.createRange(); r.selectNodeContents(h);
    const b = r.getBoundingClientRect();
    if (b.width > 350 || b.height > 30) out.push(`${document.documentElement.lang} ${Math.round(b.width)}x${Math.round(b.height)}`);
  }
  return out;
});
check(tasan.length === 0, 'demir satırı dokuz dilde tek satır', tasan.join(', '));

// --- 4. bölüme gelmiş oyuncu: ilk ekran menü, devam reklamlı ----------
const eski = await (await br.newContext({ viewport: { width: 412, height: 915 } })).newPage();
await eski.addInitScript(() => localStorage.setItem('slicerush_level', '4'));
await eski.goto('http://localhost:8627/', { waitUntil: 'load' });
await eski.waitForFunction(() => typeof window.sliceProbe === 'function', null, { timeout: 30000 });
const e4 = await eski.evaluate(() => {
  const ekran = [...document.querySelectorAll('.screen.show')].map(e => e.id).join(',');
  window.sliceDrawOff(true);
  window.sliceStart(1); const ders = window.sliceIlk().ders;
  window.sliceStart(4);
  for (let i = 0; i < 6000 && window.sliceProbe().state === 'playing'; i++) window.sliceStep(1 / 60);
  return { ekran, ders, durum: window.sliceProbe().state, dugme: document.getElementById('reviveBtn').textContent };
});
check(e4.ekran === 'menu,daily', 'bölüm geçmiş oyuncu menüyle açılıyor', e4.ekran);
check(!e4.ders, '1. bölümü tekrar oynayan bekletilmiyor');
check(e4.durum === 'over' && /📺/.test(e4.dugme), '4. bölümden sonra devam yine reklamlı', e4.dugme);
check(hata.length === 0, 'sayfa hatası yok', hata[0] || '');

console.log(fails.length ? `\n${fails.length} HATA:\n  ` + fails.join('\n  ') : '\nhepsi geçti');
process.exitCode = fails.length ? 1 : 0;
await br.close(); srv.close();
