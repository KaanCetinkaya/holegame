// Yeni oyuncunun ilk 60 saniyesi.
//
//   node build-www.mjs && node scratchpad/holefirst.mjs
//
// TikTok'tan gelecek herkes sıfırdan başlayacak, ve 2.34 saniyede kaydırılan
// bir videodan gelen insan sabırlı değil. Oyunun 44. bölümü ne kadar iyi
// olursa olsun oraya kimse varamazsa anlamı yok.
//
// Bu dosya bir kontrol listesi değil, bir ölçüm: temiz bir profille oyunu
// açıyor, oynanabilir hâle gelene kadar geçen süreyi, karşılaşılan ekranları
// ve her ekranda ne yazdığını kaydediyor. Sonra bakılacak şey şu — ilk
// dokunuşa kadar kaç saniye ve kaç dokunuş var, ve o sırada oyuncuya ne
// anlatılmış.
//
// Zaman gerçek zaman: burada sahte saat kullanmıyoruz, çünkü ölçtüğümüz şey
// oyunun kendi temposu. Kare hızı yavaş olduğu için süreler cihazdakinden
// uzun çıkabilir; o yüzden süreler mutlak değil, birbirine göre okunmalı.

import { chromium } from '/opt/node22/lib/node_modules/playwright/index.mjs';
import { createServer } from 'http';
import { readFileSync, mkdirSync } from 'fs';

const PORT = 8237;
const srv = createServer((q, r) => {
  const p = q.url === '/' ? '/index.html' : q.url.split('?')[0];
  try {
    const b = readFileSync('/home/user/holegame/www-fruithole' + p);
    r.writeHead(200, { 'content-type': p.endsWith('.js') ? 'text/javascript' : 'text/html' });
    r.end(b);
  } catch { r.writeHead(404); r.end('no'); }
}).listen(PORT);

const br = await chromium.launch({
  executablePath: '/opt/pw-browsers/chromium',
  args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'],
});

const OUT = '/tmp/first';
mkdirSync(OUT, { recursive: true });

const pg = await br.newPage({ viewport: { width: 412, height: 915 } });
const hatalar = [];
pg.on('pageerror', e => hatalar.push(String(e)));

// Temiz profil: hiçbir şey hatırlanmıyor, ilk açılış.
await pg.addInitScript(() => localStorage.clear());

const t0 = Date.now();
const sn = () => ((Date.now() - t0) / 1000).toFixed(1);
const gunluk = [];
const not = (ne, ek) => { gunluk.push(`${sn().padStart(6)}s  ${ne}${ek ? '  — ' + ek : ''}`); };

await pg.goto('http://localhost:8237/', { waitUntil: 'domcontentloaded' });
not('sayfa açıldı');

// Oyun kodu ne zaman hazır?
await pg.waitForFunction(() => window.fruitHoleWhere, null, { timeout: 60000 });
not('oyun kodu hazır');

// Ekranda ilk ne görünüyor? Her yarım saniyede bir bak, değişince yaz.
const gorunen = async () => await pg.evaluate(() => {
  const acik = [...document.querySelectorAll('.screen')]
    .filter(e => e.classList.contains('show')).map(e => e.id);
  const gorulur = sel => {
    const e = document.querySelector(sel);
    if (!e) return null;
    const b = e.getBoundingClientRect();
    const s = getComputedStyle(e);
    if (!b.width || !b.height || s.display === 'none' || s.visibility === 'hidden') return null;
    return (e.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 80);
  };
  return {
    ekranlar: acik,
    play: gorulur('#playBtn'),
    daily: gorulur('#dailyBtn'),
    hint: gorulur('#hint'),
    h1: gorulur('#menu h1'),
    alt: gorulur('#menuSub'),
  };
});

let onceki = '';
const izle = async (saniye, etiket) => {
  const bitis = Date.now() + saniye * 1000;
  while (Date.now() < bitis) {
    const g = await gorunen();
    const anahtar = JSON.stringify(g);
    if (anahtar !== onceki) {
      onceki = anahtar;
      not(`[${etiket}] ekran: ${g.ekranlar.join(',') || '-'}`,
        [g.h1 && `başlık "${g.h1}"`, g.daily && `günlük "${g.daily}"`,
         g.play && `oyna "${g.play}"`, g.hint && `ipucu "${g.hint}"`]
          .filter(Boolean).join(' · ') || 'metin yok');
    }
    await pg.waitForTimeout(400);
  }
};

await izle(6, 'açılış');
await pg.screenshot({ path: `${OUT}/1-acilis.png` });

// Açılış ekranı neyle karşılıyor?
//
// Yeni oyuncunun gördüğü ilk şey, oyunun ne olduğunu söylemeli. Kilitli bir
// şey ise, oyunun söylediği ilk şey "bu sende yok" oluyor. Sayılıyor, çünkü
// gözle bakınca "biraz fazla" diye geçiliyor.
const karsilama = await pg.evaluate(() => {
  const gorunur = (e) => {
    const b = e.getBoundingClientRect();
    const st = getComputedStyle(e);
    return b.width > 0 && b.height > 0 && st.display !== 'none' &&
           st.visibility !== 'hidden' && +st.opacity > 0.05 && b.top < innerHeight;
  };
  const hepsi = [...document.querySelectorAll('#menu *')].filter(gorunur);
  const metin = hepsi.map(e => (e.textContent || '')).join(' ');
  const kilitli = hepsi.filter(e =>
    /🔒|unlocks at|Lvl \d/i.test((e.textContent || '')) && e.children.length === 0);
  // Ekranın üst yarısında ne var: oyuncunun gözü oraya düşüyor.
  const ust = hepsi.filter(e => e.getBoundingClientRect().top < innerHeight * 0.45
    && e.children.length === 0 && (e.textContent || '').trim());
  return {
    kilitliSayi: kilitli.length,
    kilitliMetin: [...new Set(kilitli.map(e => (e.textContent || '').trim()))].slice(0, 8),
    ustYariMetin: [...new Set(ust.map(e => (e.textContent || '').trim()))].slice(0, 12),
    sifirSayac: (metin.match(/(^|\s)0(\s|$)/g) || []).length,
  };
});
not('açılış ekranı',
  `kilitli öğe ${karsilama.kilitliSayi} · üst yarıda: ${karsilama.ustYariMetin.join(' | ')}`);
if (karsilama.kilitliMetin.length) not('kilitliler', karsilama.kilitliMetin.join(' | '));

// Oyuncunun ilk dokunuşu: ekranda ne varsa ona basar. Günlük ekranı
// çıkıyorsa önce o, sonra Play.
let dokunus = 0;
if (await pg.isVisible('#dailyBtn')) {
  await pg.click('#dailyBtn'); dokunus++;
  not(`DOKUNUŞ ${dokunus}: günlük ekranındaki düğme`);
  await izle(3, 'günlükten sonra');
  await pg.screenshot({ path: `${OUT}/2-menu.png` });
}

// İlk bölüm kendiliğinden başlıyor; Play'e yalnızca menü çıkarsa basılıyor.
if (await pg.isVisible('#playBtn')) {
  await pg.click('#playBtn'); dokunus++;
  not(`DOKUNUŞ ${dokunus}: Play`);
}

// Oyun gerçekten oynanabilir hâle ne zaman geliyor? Tarla düşerken delik
// parmağa cevap vermiyor; oyuncunun ilk hamlesini yapabildiği an bu.
const oynanirT = Date.now();
await pg.waitForFunction(() => {
  const w = window.fruitHoleWhere();
  return w && w.state === 'playing' && w.timeLeft > 0;
}, null, { timeout: 30000 });
await pg.waitForTimeout(1900);   // düşüş
not('oynanabilir', `beklemeden ${((Date.now() - oynanirT) / 1000).toFixed(1)}s sonra`);
await pg.screenshot({ path: `${OUT}/3-oyun.png` });

const ilk = await pg.evaluate(() => window.fruitHoleWhere());
not('tarla', `${ilk.total} meyve · ${ilk.timeLeft}s süre · delik r=${ilk.r}`);
const oyunT = Date.now();

// İlk 30 saniyeyi oyna ve ne kadar ilerlediğini ölç. İyi bir oyuncu gibi
// değil, yeni bir oyuncu gibi: en yakına git, ama her zaman değil.
// Bölümün ne zaman bittiği, bu dosyanın en önemli tek sayısı.
//
// İlk bölüm çok uzun olursa oyuncu bitirmeden bırakıyor; çok kısa olursa
// oyunun ne olduğunu göremeden bitiyor. İkisi de ölçülmeden ayarlanamaz, ve
// ölçülmediği için bir kez on saniyeye düştü.
let bittiT = null;
const oyna = async (saniye) => {
  const bitis = Date.now() + saniye * 1000;
  while (Date.now() < bitis) {
    const durum = await pg.evaluate(() => {
      const w = window.fruitHoleWhere();
      const n = window.fruitHoleNearest();
      if (n) {
        const dx = n.x - w.x, dz = n.z - w.z;
        const d = Math.hypot(dx, dz) || 1;
        window.fruitHoleSteer(dx / d, dz / d);
      }
      return w.state;
    });
    if (durum !== 'playing' && bittiT === null) {
      bittiT = Date.now();
      not('BÖLÜM BİTTİ', `oyun başladıktan ${((bittiT - oyunT) / 1000).toFixed(1)}s sonra`);
    }
    await pg.waitForTimeout(120);
  }
};
// İlk saniyeler ayrı ayrı örnekleniyor.
//
// "30 saniyede %46 yendi" iyi bir sayı gibi duruyor ama ilk **iki**
// saniyede ne olduğunu söylemiyor — ve bırakma kararı orada veriliyor.
// TikTok panelindeki "çoğu izleyici 0:01'de bıraktı" tam olarak o aralık.
const ornek = [];
for (const [sure, etiket] of [[2, '2s'], [3, '5s'], [5, '10s'], [10, '20s'], [10, '30s']]) {
  await oyna(sure);
  const w = await pg.evaluate(() => ({ ...window.fruitHoleWhere(),
    boy: window.fruitHoleGrow ? window.fruitHoleGrow().frac : null,
    boyut: +(document.getElementById('sizeN') || {}).textContent || 1 }));
  ornek.push({ etiket, ...w });
  // Rozetin kademesi de yazılıyor: oyuncunun **gördüğü** sayı bu. Yarıçapın
  // 0.744'ten 0.805'e çıkması ekranda hiçbir şey demiyor; "Size 1"in "Size 2"
  // olması her şey demek.
  not(`${etiket}`, `yenen ${w.eaten}/${w.total} (%${Math.round(w.eaten / w.total * 100)}) · ` +
    `delik r=${w.r} · rozet Size ${w.boyut} · büyüme %${Math.round((w.boy || 0) * 100)}`);
}
const otuz = ornek[ornek.length - 1];
await pg.screenshot({ path: `${OUT}/4-otuzsaniye.png` });

// İpucu yazısı hâlâ ekranda mı? Otuz saniye sonra hâlâ duruyorsa oyuncu onu
// okumuş ve geçmiş demektir, yer kaplıyor.
const ipucu = await pg.evaluate(() => {
  const e = document.getElementById('hint');
  if (!e) return 'yok';
  const s = getComputedStyle(e);
  return `opacity ${s.opacity} · "${(e.textContent || '').trim()}"`;
});
not('ipucu', ipucu);

// --- ilk on lokma: rozet dönüyor mu ---
//
// Bu bölüm **ayrı bir sayfada** ve kendi ölçüsü kare hızına bağlı değil.
//
// Yukarıdaki örnekler saniyeye göre alınıyor ve o doğru: oyuncunun yaşadığı
// şey saniye. Ama bir **kapı** için saniye kullanılamaz — konteynerde bir
// kare 300-450 ms, yani "beşinci saniyede rozet döndü" cümlesi burada
// cihazdaki anlamını taşımıyor. Deponun kuralı da bunu söylüyor: ölçüm
// zamanlamaya bağlı yazılmaz.
//
// O yüzden ölçü **lokma** cinsinden: ilk on meyveden sonra delik bir rozet
// kademesi (0.2 yarıçap) büyümüş olmalı. `EARLY_CAP` tam bunu veriyor ve
// README'nin "oyuncu her bölümde tam bir rozet kademesi hediye alıyor —
// büyük tahtada dokuz meyvede, küçükte dörtte" satırının kapısı bu.
//
// Neden önemli: ölçülmüş hâli şuydu — yeni oyuncu on saniyede tahtanın
// %6'sını yiyor, delik %4 büyüyor, rozet hâlâ "Size 1" diyor. Bırakma
// kararının verildiği yer tam orası, ve o hâl üç kez yanlış ayarlandı.
const ctx2 = await br.newContext({ viewport: { width: 412, height: 915 } });
const pg2 = await ctx2.newPage();
// Sahte saat: kareyi elle ilerletmek için. Yukarıdaki bölüm gerçek zamanda
// koşuyor çünkü ölçtüğü şey oyunun temposu; buradaki ölçü lokma cinsinden,
// yani kareyi kendimiz sayabiliriz ve sayfanın kendi hızına bağlı kalmayız.
await pg2.addInitScript(() => {
  let t = 0; const q = [];
  window.requestAnimationFrame = cb => { q.push(cb); return q.length; };
  window.cancelAnimationFrame = () => {};
  try { Object.defineProperty(window.performance, 'now', { configurable: true, value: () => t }); }
  catch (e) { window.performance.now = () => t; }
  window.__step = ms => { t += ms; for (const cb of q.splice(0, q.length)) { try { cb(t); } catch (e) {} } };
});
await pg2.goto(`http://localhost:${PORT}/`, { waitUntil: 'load' });
await pg2.waitForFunction(() => typeof window.fruitHoleProbe === 'function', null, { timeout: 60000 });
// Çizim kapalı: bu ölçü lokma başına, saniye başına değil.
await pg2.evaluate(() => window.fruitHoleDrawOff(true));
const onLokma = await pg2.evaluate(() => {
  window.fruitHoleProbe(1);
  window.fruitHoleStartLevel();
  for (let i = 0; i < 60; i++) window.__step(1000 / 30);   // tarla düşerken oynanmıyor
  const bas = window.fruitHoleWhere();
  const basBoyut = +(document.getElementById('sizeN') || {}).textContent || 1;
  let guard = 0;
  while (window.fruitHoleWhere().eaten < 10 && guard++ < 4000) {
    const w = window.fruitHoleWhere();
    const n = window.fruitHoleNearest();
    if (n) {
      const dx = n.x - w.x, dz = n.z - w.z, d = Math.hypot(dx, dz) || 1;
      window.fruitHoleSteer(dx / d, dz / d);
    }
    window.__step(1000 / 30);
  }
  const son = window.fruitHoleWhere();
  return { basR: bas.r, sonR: son.r, yenen: son.eaten, guard,
           basBoyut, sonBoyut: +(document.getElementById('sizeN') || {}).textContent || 1,
           kademe: window.fruitHoleGrow().kademe ?? null };
});
await ctx2.close();

const fails = [];
const check = (ok, ne, ek = '') => {
  console.log(`  ${ok ? 'OK  ' : 'FAIL'} ${ne}${ek ? '   ' + ek : ''}`);
  if (!ok) fails.push(`${ne} ${ek}`);
};

console.log('\n=== YENİ OYUNCUNUN İLK DAKİKASI ===\n');
console.log(gunluk.join('\n'));
console.log(`\ntoplam dokunuş (oynamaya başlamak için): ${dokunus}`);
console.log(hatalar.length ? `\nSAYFA HATALARI:\n${hatalar.join('\n')}` : '\nsayfa hatası yok');
console.log(`\ngörüntüler: ${OUT}/`);

console.log('\nkapılar');
// 1) İlk ekran "bu sende yok" demiyor. Altı kilitli öğe vardı: bir kilit
//    rozeti, "Time booster unlocks at level 4" yazısı ve dört gri raf
//    yuvası. Yeni oyuncunun gördüğü ilk ekran oyunun ne olmadığını
//    anlatıyordu; düzeltildi, ve bu satır onu koruyor.
check(karsilama.kilitliMetin.length === 0, 'ilk ekranda kilitli öğe yok',
  karsilama.kilitliMetin.join(' | ') || '0 öğe');
// 2) Oynamaya başlamak için hiç dokunuş istenmiyor: menü de günlük ödül de
//    ilk bölümden önce çıkmıyor. 2.34 saniyede kaydırılan bir videodan gelen
//    insan düğme aramıyor.
check(dokunus === 0, 'oynamak için dokunuş gerekmiyor', `${dokunus} dokunuş`);
// 3) İlk on lokmada delik bir rozet kademesi büyüyor.
const buyume = +(onLokma.sonR - onLokma.basR).toFixed(3);
console.log(`     ilk on lokma: r ${onLokma.basR} -> ${onLokma.sonR} (+${buyume}) · ` +
  `rozet Size ${onLokma.basBoyut} -> ${onLokma.sonBoyut} · ${onLokma.yenen} meyve`);
check(onLokma.yenen >= 10, 'on lokma ölçülebildi', `${onLokma.yenen} meyve`);
check(buyume >= 0.2, 'ilk on lokmada delik bir rozet kademesi büyüyor',
  `+${buyume} yarıçap (kademe 0.2)`);
check(onLokma.sonBoyut > onLokma.basBoyut, 'rozetin yazdığı sayı ilk on lokmada değişiyor',
  `Size ${onLokma.basBoyut} -> ${onLokma.sonBoyut}`);

if (hatalar.length) fails.push('sayfa hatası: ' + hatalar[0]);
console.log(fails.length ? `\n${fails.length} HATA:\n  ` + fails.join('\n  ') : '\nhepsi geçti');
process.exitCode = fails.length ? 1 : 0;

await pg.close();
await br.close();
srv.close();
