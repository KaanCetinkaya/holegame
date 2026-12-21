// Kartlı bölümlerin saati: hiçbir bölüm sıkışmıyor, hiçbiri eski bolluğa
// dönmüyor.
//
// **21 Aralık.** Saat kat sayısı 2.8'den 1.6'ya indi (Kaan'ın kararı,
// `holesaat.mjs` "Deneme tablosu"). O karar her üç bölümden birinde,
// ilk 120 bölümde ölçülmüştü. Bütün 330 bölüm taranınca kart saatinin kör
// bir yeri çıktı: kartlar tahtanın küçük bir payını istediğinde tur kısa
// çıkıyor ama oyuncu yol üstündeki her şeyi yiyor. Yolundaki her şeyi
// yiyen bot 124'te saatin %121'ini, 172'de %116'sını, 57'de %101'ini
// kullandı — yani kaybetti. Düzeltme `CARD_SWEEP_FLOOR` (süpürme × 0.7).
//
// Bu betik 1-330 arasındaki **bütün** kartlı bölümleri (198) aynı botla
// oynatıyor ve iki şeye kapı kuruyor:
//
//   1. hiçbir bölümde bot saatin %90'ından fazlasını kullanmıyor.
//      Ölçüldü: taban yokken en çok %121, tabanla %84. Koşular tohumlu
//      ve sahte saatli, yani gürültü yok; %90 ölçülenin üstünde.
//   2. kullanımın ortancası %35'in altına düşmüyor, yani saat eski
//      bolluğuna dönmüyor. Ölçüldü: 1.6'da %43; 2.8'de saat botun işinin
//      3.6 katıydı (kullanım ~%27).
//
// Hata geri konarak denendi: `CARD_SWEEP_FLOOR = 0` → 1. kapı düşüyor
// (%121); `CARD_SLACK = 2.8` → 2. kapı düşüyor.
//
// Bot hedefe dümdüz gidiyor ve sıkışırsa yana sapıyor (`holesaat.mjs`'teki
// gerekçe). Büyümüş delik bir kaya ile bir mancınığın arasına girince
// bazen oradan da çıkamıyor (30, 32, 131, 230): bunlar bol saatte de
// bitmiyor, yani saatle ilgisi yok ve kapıya girmiyor — ayrı yazılıyor.
// Sayıları artarsa ayrıca bakılmalı.
//
// Çizim kapalı (`fruitHoleDrawOff`): ölçülen şey botun süresi.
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
}).listen(8624);

const FAKE = () => {
  let t = 0; const q = [];
  window.requestAnimationFrame = cb => { q.push(cb); return q.length; };
  window.cancelAnimationFrame = () => {};
  try { Object.defineProperty(window.performance, 'now', { configurable: true, value: () => t }); }
  catch (e) { window.performance.now = () => t; }
  window.__step = ms => { t += ms; for (const cb of q.splice(0, q.length)) { try { cb(t); } catch (e) {} } };
};

const br = await chromium.launch({
  executablePath: '/opt/pw-browsers/chromium',
  args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'],
});
const FPS = 30;
let ctx = null, pg = null;
const satir = [];
for (let lv = 1; lv <= 330; lv++) {
  // Her koşu kendi sayfasında değil ama altı bölümde bir yeni sayfa:
  // SwiftShader'ın bağlamı uzun bir sayfada düşebiliyor (CLAUDE.md).
  if (!ctx || (lv - 1) % 6 === 0) {
    if (ctx) await ctx.close();
    ctx = await br.newContext({ viewport: { width: 412, height: 915 } });
    pg = await ctx.newPage();
    await pg.addInitScript(FAKE);
    await pg.goto('http://localhost:8624/', { waitUntil: 'load' });
    await pg.waitForFunction(() => typeof window.fruitHoleProbe === 'function', null, { timeout: 60000 });
    await pg.evaluate(() => window.fruitHoleDrawOff(true));
  }
  const o = await pg.evaluate(([l, fps]) => {
    window.fruitHoleSeedField(4242 + l);
    window.fruitHoleProbe(l);
    window.fruitHoleStartLevel();
    for (let i = 0; i < 40; i++) window.__step(1000 / fps);
    const m = window.fruitHoleClock();
    if (m.dal !== 'kart') { window.fruitHoleUnseedField(); return { lv: l, dal: m.dal }; }
    const saat = window.fruitHoleWhere().timeLeft;
    // Bol saat: soru "bot kaç saniyede bitiriyor", saat dolmasın. Bütçe
    // 200 saniye: en uzun kart bölümünün saati ~200, botun en uzun
    // koşusu ~120; fazlası yalnızca sıkışan bölümde beklemek.
    window.fruitHoleGiveTime(2000);
    let k = 0, sonYer = null, kac = 0, yan = 1;
    for (; k < fps * 200; k++) {
      const w = window.fruitHoleWhere();
      if (w.state !== 'playing') break;
      const h = window.fruitHoleNearest();
      if (h) {
        let dx = h.x - w.x, dz = h.z - w.z;
        const d = Math.hypot(dx, dz) || 1;
        dx /= d; dz /= d;
        if (k % fps === 0) {
          if (sonYer && Math.hypot(w.x - sonYer.x, w.z - sonYer.z) < 0.05 && !kac) {
            kac = Math.round(fps * 1.5); yan = -yan;
          }
          sonYer = { x: w.x, z: w.z };
        }
        if (kac > 0) {
          kac--;
          const ex = dx, ez = dz;
          dx = -ez * yan + ex * 0.2; dz = ex * yan + ez * 0.2;
          const n = Math.hypot(dx, dz); dx /= n; dz /= n;
        }
        window.fruitHoleSteer(dx, dz);
      }
      window.__step(1000 / fps);
    }
    const w = window.fruitHoleWhere();
    window.fruitHoleUnseedField();
    return { lv: l, dal: 'kart', state: w.state, bot: k / fps, saat, gl: window.fruitHoleGl().logged };
  }, [lv, FPS]);
  satir.push(o);
}
await ctx.close();
await br.close(); srv.close();

const fails = [];
const check = (ok, ne, ek = '') => {
  console.log(`  ${ok ? 'OK  ' : 'FAIL'} ${ne}${ek ? '   ' + ek : ''}`);
  if (!ok) fails.push(ne);
};
const kart = satir.filter(r => r.dal === 'kart' && !r.gl);
const bitti = kart.filter(r => r.state === 'won');
const takilan = kart.filter(r => r.state !== 'won');
for (const r of bitti) r.kul = r.bot / r.saat;
const s = bitti.map(r => r.kul).sort((a, b) => a - b);
const ortanca = s[Math.floor((s.length - 1) / 2)];
const sik = bitti.filter(r => r.kul > 0.8).sort((a, b) => b.kul - a.kul);

console.log(`\n  kartlı bölüm: ${kart.length} · bitti ${bitti.length}`);
console.log(`  kullanım: ortanca %${Math.round(ortanca * 100)}, ` +
  `%90'lık %${Math.round(s[Math.floor((s.length - 1) * 0.9)] * 100)}, en çok %${Math.round(s[s.length - 1] * 100)}`);
console.log(`  %80'in üstü: ${sik.map(r => `${r.lv}:%${Math.round(r.kul * 100)}`).join(' ') || 'yok'}`);
console.log(`  bot sıkıştı (saatle ilgisiz, kapı yok): ${takilan.map(r => r.lv).join(' ') || 'yok'}\n`);

check(kart.length >= 150, 'kartlı bölüm yeterli', `${kart.length}`);
check(takilan.length <= 8, 'botun sıkıştığı bölüm az', `${takilan.length} (ölçülen 4)`);
check(s[s.length - 1] <= 0.9, 'hiçbir kartlı bölümde saat %90\'dan fazla kullanılmıyor',
  sik.slice(0, 5).map(r => `${r.lv}:%${Math.round(r.kul * 100)}`).join(' ') || `en çok %${Math.round(s[s.length - 1] * 100)}`);
check(ortanca >= 0.35, 'saat 1.6 kararında (kullanım ortancası ≥ %35)', `%${Math.round(ortanca * 100)}`);
console.log(fails.length ? `\n${fails.length} kapı düştü` : '\nhepsi geçti');
process.exit(fails.length ? 1 : 0);
