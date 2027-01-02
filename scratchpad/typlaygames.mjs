// Skor tablosu: eklenti yokken sessiz mi, varken doğru çalışıyor mu?
//
// Fruit Hole'da bu katmanın her sessiz hatası günler aldı (yanlış eklenti
// adı, büyük D'li `leaderboardID`, eksik proje kimliği) ve hepsinin
// belirtisi aynıydı: hiçbir şey olmuyor. Burada iki durum ölçülüyor:
// eklenti yokken (tarayıcı) düğme görünmüyor ve oyun etkilenmiyor; sahte
// eklentiyle skor gidiyor ve tablo açılıyor. Gerçek giriş ancak cihazda
// denenebilir.
import { chromium } from '/opt/node22/lib/node_modules/playwright/index.mjs';
import { createServer } from 'http';
import { readFileSync } from 'fs';

const srv = createServer((q, r) => {
  const p = q.url === '/' ? '/index.html' : q.url.split('?')[0];
  let b = null;
  try { b = readFileSync('/home/user/holegame/www-tycoon' + p); } catch {}
  if (b) { r.writeHead(200, { 'content-type': p.endsWith('.js') ? 'text/javascript' : 'text/html' }); r.end(b); }
  else { r.writeHead(404); r.end('no'); }
}).listen(8582);

const br = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium',
  args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });
const pg = await br.newPage({ viewport: { width: 412, height: 915 } });
pg.on('pageerror', e => console.log('HATA ' + e));
await pg.addInitScript(() => localStorage.clear());
await pg.goto('http://localhost:8582/', { waitUntil: 'load', timeout: 90000 });
await pg.waitForFunction(() => typeof window.jeProbe === 'function', null, { timeout: 60000 });

let fail = 0;
const ok = (c, ad, not = '') => { if (!c) fail++; console.log(`  ${c ? 'OK  ' : 'FAIL'} ${ad}   ${not}`); };

console.log('\n1) Eklenti yokken');
const g = await pg.evaluate(() => { document.getElementById('menuBtn').click(); return window.jeGames(); });
console.log(`     eklenti: ${g.eklenti} · kimlik: "${g.kimlik}" · hazır: ${g.hazir}`);
ok(!g.hazir, 'hazır değil');
ok(!g.dugmeGorunur, '🏆 düğmesi görünmüyor');

console.log('\n2) Oyuna hiçbir şey bulaşmıyor');
// Katmanın sessiz olması, oyunun çalışmaya devam etmesi demek. Kurulmamış
// bir eklentinin atacağı bir istisna, kare döngüsünü durdurabilirdi.
const akis = await pg.evaluate(() => {
  window.jeWipeProgress();
  window.jeGive(1e6);
  for (let i = 0; i < 4; i++) { window.jeSetLevel(i, 20); window.jeGiveManager(i); }
  const once = window.jeProbe().cash;
  for (let i = 0; i < 100; i++) window.jeStep(0.1);
  return { kazanc: window.jeProbe().cash - once, hata: window.jeGames().hata };
});
console.log(`     10 saniyede kazanılan: ${akis.kazanc.toFixed(0)} · katmanın hatası: "${akis.hata}"`);
ok(akis.kazanc > 0, 'fabrika çalışıyor');

console.log('\n3) Prestij skoru taşmıyor');
// Üstel bir ekonomi 64 bit tam sayıyı aşabilir ve taşan bir skor tabloyu
// kalıcı olarak bozar. Sınır kodda var; burada ölçülüyor.
const tasma = await pg.evaluate(() => {
  window.jeWipeProgress();
  window.jeSetEarned(1e30);
  return window.jeGames().skor;
});
console.log(`     1e30 kazançta gönderilecek skor: ${tasma}`);
ok(tasma <= 9.0e18, 'skor 64 bit sınırının altında', `${tasma}`);
ok(Number.isFinite(tasma), 'skor sayı');

console.log('\n4) Kurulum tamam');
const kimlik = g.kimlik;
const proje = JSON.parse(readFileSync('/home/user/holegame/play-games.json', 'utf8')).tycoon.gamesId;
ok(/^CgkI[\w-]{10,}$/.test(kimlik), 'tablo kimliği Play biçiminde', `"${kimlik}"`);
// Tablo kimliği, içinde proje kimliğini taşıyan bir protobuf: yanlış oyunun
// tablosu yapıştırılırsa cihazda yalnızca "açılmıyor" görünürdü.
const bayt = Buffer.from(kimlik, 'base64url');
let sayi = 0n, kay = 0n;
for (let i = 3; i < bayt.length; i++) {
  sayi |= BigInt(bayt[i] & 127) << kay; kay += 7n;
  if (!(bayt[i] & 128)) break;
}
ok(sayi === BigInt(proje), 'tablo bu oyunun projesine ait', `${sayi} / ${proje}`);

console.log('\n5) Eklenti varken (sahte köprü)');
// Köprü gerçeği gibi davranıyor: Capacitor 8'in getDouble'ı Integer ve
// Double tanıyor, `Long` tanımıyor. Yani int32'yi aşan tam sayı reddediliyor.
const pg2 = await br.newPage({ viewport: { width: 412, height: 915 } });
pg2.on('pageerror', e => { fail++; console.log('HATA ' + e); });
await pg2.addInitScript(() => {
  localStorage.clear();
  window.__pg = [];
  window.Capacitor = { isNativePlatform: () => true, Plugins: { PlayGames: {
    async signIn(o) { window.__pg.push({ ad: 'signIn', ...o }); return { signedIn: !!o && o.silent === false }; },
    async submitScore(o) {
      if (Number.isInteger(o.score) && Math.abs(o.score) > 2147483647) throw new Error('missing score');
      window.__pg.push({ ad: 'submitScore', ...o, yazilan: Math.trunc(o.score) });
    },
    async showLeaderboard(o) { window.__pg.push({ ad: 'showLeaderboard', ...o }); },
  } } };
});
await pg2.goto('http://localhost:8582/', { waitUntil: 'load', timeout: 90000 });
await pg2.waitForFunction(() => typeof window.jeProbe === 'function', null, { timeout: 60000 });
await pg2.waitForTimeout(500);
const acilis = await pg2.evaluate(() => window.__pg.slice());
ok(acilis.some(c => c.ad === 'signIn') && !acilis.some(c => c.silent === false),
   'açılışta giriş ekranı zorlanmıyor');
for (const kazanc of [5000, 5e9, 1e30]) {
  const r = await pg2.evaluate(async k => {
    window.jeWipeProgress(); window.jeSetEarned(k); window.__pg.length = 0;
    document.getElementById('menuBtn').click();
    const gorunur = window.jeGames().dugmeGorunur;
    document.getElementById('boardBtn').click();
    await new Promise(r => setTimeout(r, 300));
    return { gorunur, cagri: window.__pg.slice(), durum: window.jeGames() };
  }, kazanc);
  const gon = r.cagri.find(c => c.ad === 'submitScore');
  const ac = r.cagri.find(c => c.ad === 'showLeaderboard');
  ok(r.gorunur, `${kazanc}: 🏆 düğmesi görünüyor`);
  // Oyun ölçüm sırasında da kazanıyor, o yüzden "en az".
  ok(!!gon && gon.leaderboardId === kimlik && gon.yazilan >= Math.min(kazanc, 2 ** 52 - 1)
     && gon.yazilan <= 2 ** 52, `${kazanc}: skor gitti`, gon ? `${gon.yazilan}` : `gitmedi: ${r.durum.hata}`);
  ok(!!ac && ac.leaderboardId === kimlik, `${kazanc}: tablo doğru kimlikle açıldı`);
}

console.log(fail ? `\n${fail} kontrol düştü` : '\nhepsi geçti');
process.exitCode = fail ? 1 : 0;
await br.close(); srv.close();
