// Yol gösteren ok: hedef ekranda değilken oyuncu boş tahtada dolanmıyor.
//
//   node build-www.mjs && node scratchpad/holeok.mjs      (~1 dakika)
//
// **26 Aralık.** Oyunun bütün botları tahtanın tamamını biliyor; oyuncu
// yalnızca kadrajı görüyor. Buradaki bot da öyle: 0.2 saniyede bir, ekranda
// görünen ve yutabildiği en yakın hedefe gidiyor. Ekranda hedef yoksa oka
// uyuyor, ok da yoksa tahtayı yukarı aşağı geziyor. Ok yalnızca devler
// görevindeyken 1-60 arasında ölçülen:
//
//   5 (sipariş) 127 sn, 92'si ekranda hedef yokken; saat 51 → KAYIP
//   6 (şerit)   145 sn, saat 126 → KAYIP
//   16 (şerit)  182 sn, saat 165 → KAYIP
//   1 (kart)    48 sn, 17'si hedefsiz; 59 (kart) 103 sn, 59'u hedefsiz
//
// Kapılar:
//   1. Bot en kötü bölümleri verilen saatte bitiriyor.
//   2. Ekranda hedef görünmeyen en uzun kesintisiz süre kısa.
//   3. Ok yalnızca ekranda yenebilir hedef yokken var, gösterdiği parça
//      gerçekten hedef, ve kendisi ekranın içinde.
//   4. Çubuğu %70 iten yavaş bot dar şerit tahtalarını saatinde bitiriyor.
//   5. Bulmacada ok yok (sırayı söylerdi).
//   6. Çubuğu %55 iten bot 6. bölümü saatin %90'ında ve 110 saniyede bitiriyor.
//
// Bot elini kusursuz tutmuyor: çubuğu %85 itiyor (yavaş koşuda %70). Çizim kapalı.
import { chromium } from '/opt/node22/lib/node_modules/playwright/index.mjs';
import { createServer } from 'http';
import { readFileSync } from 'fs';

const srv = createServer((q, r) => {
  const p = q.url === '/' ? '/index.html' : q.url.split('?')[0];
  let b = null;
  try { b = readFileSync('/home/user/holegame/www-fruithole' + p); } catch {}
  if (b) {
    r.writeHead(200, { 'content-type': p.endsWith('.js') ? 'text/javascript' : 'text/html' });
    r.end(b);
  } else { r.writeHead(404); r.end('no'); }
}).listen(8641);

const FAKE = () => {
  let t = 0; const q = [];
  window.requestAnimationFrame = cb => { q.push(cb); return q.length; };
  window.cancelAnimationFrame = () => {};
  Object.defineProperty(window.performance, 'now', { configurable: true, value: () => t });
  window.__yutulan = 0;
  window.__step = ms => { t += ms; for (const cb of q.splice(0, q.length)) { try { cb(t); } catch (e) { window.__yutulan++; } } };
};

const W = 412, H = 915;
const br = await chromium.launch({
  executablePath: '/opt/pw-browsers/chromium',
  args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'],
});

async function oyna(lv, tohum, hiz = .85) {
  // Her koşu kendi sayfasında: bağlam uzun sayfada düşebiliyor (CLAUDE.md).
  const pg = await br.newPage({ viewport: { width: W, height: H } });
  await pg.addInitScript(FAKE);
  await pg.goto('http://localhost:8641/', { waitUntil: 'load' });
  await pg.waitForFunction(() => typeof window.fruitHoleHedefler === 'function', null, { timeout: 60000 });
  const o = await pg.evaluate(([l, t, W, H, hiz]) => {
    const F = 30;
    window.fruitHoleDrawOff(true);
    window.fruitHoleSeedField(t + l);
    const pr = window.fruitHoleProbe(l);
    window.fruitHoleStartLevel();
    for (let i = 0; i < 60; i++) window.__step(1000 / F);
    const w0 = window.fruitHoleWhere(), dal = window.fruitHoleClock().dal;
    window.fruitHoleGiveTime(2000);
    const yol = [];
    for (const x of [0, -.6, .6]) for (const z of [-.85, .85]) yol.push([x * w0.halfX, z * w0.halfZ]);
    let kor = 0, enk = 0, kb = 0, yer = null, kac = 0, yan = 1, h = null, k = 0, dev = 0;
    let okVar = 0, gereksiz = 0, yanlis = 0, disarda = 0;
    const sinir = pr.kind === 'bulmaca' ? 20 : 240;
    for (; k < F * sinir; k++) {
      const w = window.fruitHoleWhere();
      if (w.state !== 'playing') break;
      if (k % 6 === 0) {
        const hs = window.fruitHoleHedefler();
        const g = hs.filter(q => q.gorunur && q.yenir);
        const ok = window.fruitHoleGiantArrow();
        if (ok.gorunur) {
          okVar++;
          if (!ok.hedef || !hs.some(q => Math.hypot(q.x - ok.hedef.x, q.z - ok.hedef.z) < .5)) yanlis++;
          if (ok.x < 0 || ok.x > W || ok.y < 0 || ok.y > H) disarda++;
          // Seçim 0.1 saniyede bir ve üst/alt şerit kapalı sayılıyor; ok
          // ancak ekranın ortasında yenebilir bir hedef varken gereksiz.
          if (dal !== 'giants' && g.some(q => Math.hypot(q.x - w.x, q.z - w.z) < 3)) gereksiz++;
        }
        if (!hs.some(q => q.gorunur)) { kor += .2; kb += .2; enk = Math.max(enk, kb); } else kb = 0;
        if (g.length) {
          let bd = 1e9;
          for (const q of g) { const d = Math.hypot(q.x - w.x, q.z - w.z); if (d < bd) { bd = d; h = q; } }
        } else if (ok.hedef && !ok.kucuk) h = ok.hedef;
        // Yutamadığı hedefe gitmiyor, büyümeye bakıyor.
        else if (hs.some(q => q.gorunur || ok.hedef) && window.fruitHoleNearest()) h = window.fruitHoleNearest();
        else {
          const y = yol[dev % yol.length];
          if (Math.hypot(y[0] - w.x, y[1] - w.z) < 1.5) dev++;
          h = { x: y[0], z: y[1] };
        }
      }
      let dx = h.x - w.x, dz = h.z - w.z;
      const d = Math.hypot(dx, dz) || 1; dx /= d; dz /= d;
      if (k % F === 0) {
        if (yer && Math.hypot(w.x - yer.x, w.z - yer.z) < .05 && !kac) { kac = 45; yan = -yan; dev++; }
        yer = w;
      }
      if (kac > 0) {
        kac--;
        const ex = dx, ez = dz;
        dx = -ez * yan + ex * .2; dz = ex * yan + ez * .2;
        const n = Math.hypot(dx, dz); dx /= n; dz /= n;
      }
      window.fruitHoleSteer(dx * hiz, dz * hiz);
      window.__step(1000 / F);
    }
    return { lv: l, dal, tur: pr.kind, saat: w0.timeLeft, bot: +(k / F).toFixed(1),
      bitti: window.fruitHoleWhere().state === 'won', kor: +kor.toFixed(1), enk: +enk.toFixed(1),
      okVar, gereksiz, yanlis, disarda, yutulan: window.__yutulan, gl: window.fruitHoleGl().logged };
  }, [lv, tohum, W, H, hiz]);
  await pg.close();
  return o;
}

// En kötü bölümler (yukarıdaki tablo) ve bir bulmaca. İki tohum.
const is = [];
const TOHUM = (process.env.TOHUM || '4242,9000').split(',').map(Number);
for (const t of TOHUM) for (const l of [1, 5, 6, 15, 16, 37, 52, 55, 59]) is.push([l, t]);
is.push([18, 4242]);
// Yavaş oyuncu: çubuğu %70 itiyor, dar şerit tahtalarında (`SERIT_EK`).
// Altı şeklin altısı da var; 206 aynı şeklin en sıkışık turu.
const YAVAS = [6, 16, 56, 66, 76, 86, 96, 206];
for (const l of YAVAS) is.push([l, 4242, .7]);
is.push([6, 4242, .55]);
const sonuc = [], dusen = [];
// Üç sayfa ilk anda birden açılınca tarayıcının WebGL bağlamı düşüyor, oyun
// da (doğru davranarak) duraklıyor. Isınma sayfası onu önlüyor; yine de
// düşen koşu ölçüm değil, en çok iki kez daha deneniyor.
await oyna(1, 1);
await Promise.all([0, 1, 2].map(async () => {
  while (is.length) {
    const [l, t, hiz] = is.shift();
    let o = null;
    for (let i = 0; i < 3 && (!o || o.gl); i++) o = await oyna(l, t, hiz);
    if (o.gl) dusen.push(`${l}/${t}`); else sonuc.push({ t, hiz, ...o });
  }
}));
await br.close(); srv.close();
sonuc.sort((a, b) => a.lv - b.lv || a.t - b.t);

const fails = [];
const check = (ok, ne, ek = '') => {
  console.log(`  ${ok ? 'OK  ' : 'FAIL'} ${ne}${ek ? '   ' + ek : ''}`);
  if (!ok) fails.push(ne);
};
for (const r of sonuc) console.log(`  ${String(r.lv).padStart(3)} ${r.dal.padEnd(8)}${r.hiz ? ' yavaş' : ''} saat ${String(r.saat).padStart(6)} · bot ${String(r.bot).padStart(5)}` +
  `${r.bitti ? '' : ' bitmedi'} · hedefsiz ${r.kor} (en uzun ${r.enk}) · ok ${r.okVar} kez`);
const bulmaca = sonuc.filter(r => r.tur === 'bulmaca'), oyun = sonuc.filter(r => r.tur !== 'bulmaca' && !r.hiz), yavas = sonuc.filter(r => r.hiz === .7), agir = sonuc.filter(r => r.hiz === .55);
const ad = rs => rs.map(r => `${r.lv}/${r.t}`).join(' ');
check(!dusen.length, 'her koşu ölçülebildi', dusen.join(' '));
const gec = oyun.filter(r => !r.bitti || r.bot > r.saat);
check(!gec.length, 'kadrajı bilen bot her bölümü saatinde bitiriyor', ad(gec));
// Ek süreden önce %95-126, ek süreyle %65-79. Koşu tohumlu, gürültüsüz.
check(yavas.length === YAVAS.length && yavas.every(r => r.bitti && r.bot <= r.saat * .9), 'yavaş oyuncu dar şeritleri saatin %90\'ında bitiriyor',
  yavas.map(r => `${r.lv}:%${Math.round(100 * r.bot / r.saat)}`).join(' '));
// 26 sıralık tahtada 163 sn ve %96, 14 sırada 87 sn ve %80 (31 Aralık).
check(agir.length === 1 && agir[0].bitti && agir[0].bot <= agir[0].saat * .9 && agir[0].bot <= 110,
  'en yavaş oyuncu 6. bölümü rahat ve kısa sürede bitiriyor', agir.map(r => `${r.bot} sn, %${Math.round(100 * r.bot / r.saat)}`).join(' '));
// Devler görevi dışarıda: orada bot devi yutacak kadar büyümek için başka
// meyve yiyor, yani hedefin ekranda olmaması aramak demek değil.
// Ölçülen (dört tohum) en çok 9.6; ok kapatılınca 62.
const enk = Math.max(...oyun.filter(r => r.dal !== 'giants').map(r => r.enk));
check(enk <= 14, 'ekranda hedef görünmeyen en uzun süre ≤ 14 sn', `${enk}`);
check(oyun.some(r => r.okVar), 'ok çıkıyor');
check(!oyun.some(r => r.yanlis), 'ok gerçek bir hedefi gösteriyor', ad(oyun.filter(r => r.yanlis)));
check(!oyun.some(r => r.disarda), 'ok ekranın içinde', ad(oyun.filter(r => r.disarda)));
check(!oyun.some(r => r.gereksiz), 'yanı başında hedef varken ok yok',
  oyun.filter(r => r.gereksiz).map(r => `${r.lv}/${r.t}:${r.gereksiz}`).join(' '));
check(bulmaca.length === 1 && !bulmaca[0].okVar, 'bulmacada ok yok');
check(!sonuc.some(r => r.yutulan), 'kare içinde hata atılmıyor', ad(sonuc.filter(r => r.yutulan)));
console.log(fails.length ? `\n${fails.length} kapı düştü` : '\nhepsi geçti');
process.exit(fails.length ? 1 : 0);
