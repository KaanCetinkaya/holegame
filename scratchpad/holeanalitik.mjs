// Fruit Hole'un analitik olayları gerçekten gidiyor mu?
//
//   node build-www.mjs && node scratchpad/holeanalitik.mjs
//
// Analitiğin bozulması oyuncuya hiçbir şey göstermez: olay gitmez, oyun
// aynen oynanır, ve bunu ancak haftalar sonra Firebase panelinde sıfır
// görerek anlarsın. Burada bölümün her çıkışı (geçti, süre bitti,
// sıkıştı, canlandı), günlük meydan okuma ve ödüllü reklamın iki sonucu
// tek tek kuruluyor ve `window.__fa`'ya doğru olayın doğru parametreyle
// düştüğüne bakılıyor. Sonra cihaz taklidinde aynı olayın eklentinin
// `logEvent`ine ulaştığına, ve teşhis perdesinin analitiği gösterdiğine.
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
}).listen(8644);

const br = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium',
  args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });

let fail = 0;
const ok = (c, ad, not = '') => { if (!c) fail++; console.log(`  ${c ? 'OK  ' : 'FAIL'} ${ad}   ${not}`); };
const hatalar = [];

async function ac(init) {
  const pg = await br.newPage({ viewport: { width: 412, height: 915 } });
  pg.on('pageerror', e => hatalar.push(String(e).split('\n')[0]));
  if (init) await pg.addInitScript(init);
  await pg.goto('http://localhost:8644/', { waitUntil: 'load', timeout: 90000 });
  await pg.waitForFunction(() => window.fruitHoleDiag && window.fruitHoleStartLevel, null, { timeout: 60000 });
  // Windows'taki Chrome'da ilk sayfanın WebGL bağlamı açılışta bir kez
  // düşüp geri geliyor. Düştüğü anda kurulan bölüm doğru olarak duraklıyor
  // (`glLost` → `pauseGame`), ve duraklamış bölümde `fruitHoleClear()`
  // hiçbir şey yapmıyor: "bölüm geçildi" olayı gitmiyor ve ölçüm bunu
  // "analitik bozuk" diye okuyordu. Konteynerde hiç olmuyordu. Bağlamın
  // geri gelmesini beklemek ölçtüğü şeyi değiştirmiyor.
  await pg.waitForFunction(() => !window.fruitHoleGl().lost, null, { timeout: 30000 }).catch(() => {});
  await pg.evaluate(() => window.fruitHoleDrawOff(true));
  return pg;
}
const olaylar = pg => pg.evaluate(() => window.__fa.map(([n, p]) => ({ n, p })));
const bul = (l, n, f = () => true) => l.filter(e => e.n === n && f(e.p));
const temizle = pg => pg.evaluate(() => { window.__fa.length = 0; });

const pg = await ac();

console.log('\n1) Bölüm geçilince');
{
  await temizle(pg);
  await pg.evaluate(() => { window.fruitHoleSetLevel(3); window.fruitHoleStartLevel(); window.fruitHoleClear(); });
  const l = await olaylar(pg);
  console.log('     ' + l.map(e => e.n).join(', '));
  ok(bul(l, 'level_start', p => p.level === 3 && p.mode === 'story').length === 1, 'level_start level=3 story');
  ok(bul(l, 'level_end', p => p.level === 3 && p.success === 1 && p.stars >= 0 && p.revived === 0).length === 1,
     'level_end success=1, yıldızla', JSON.stringify(bul(l, 'level_end').map(e => e.p)));
}

console.log('\n1b) Saat alanları: bölüm sonu saatin ne kadarının kullanıldığını taşıyor');
// `holesaat` "saat gereğinin 3.3 katı" diyor; süreyi kısma kararı gerçek
// oyuncuların saatin ne kadarını kullandığına bakılarak verilecek. O sayı
// `level_end`'in `time_used`/`time_pct` alanından geliyor. Burada saat gerçekten
// işliyor (birkaç saniye bekleniyor) ve kullanılan süre, HUD'daki kalan saatle
// karşılaştırılıyor: `time_given - kalan` ≈ `time_used`. Hatayı geri koyunca
// (saat sayacı artmıyor) time_used 0 kalıyor ve bu kapı düşüyor.
{
  await temizle(pg);
  await pg.evaluate(() => { window.fruitHoleSetLevel(5); window.fruitHoleStartLevel(); });
  await pg.waitForTimeout(7000);
  const kalan = await pg.evaluate(() => { const k = window.fruitHoleWhere().timeLeft; window.fruitHoleClear(); return k; });
  const e = bul(await olaylar(pg), 'level_end')[0];
  const p = e ? e.p : {};
  console.log('     kalan saat ' + kalan + ' sn, olay ' + JSON.stringify(p));
  ok(p.time_given > 0, 'time_given verilen saat (sn)');
  ok(p.time_used >= 2, 'time_used: saat işledi (en az 2 sn)', 'time_used=' + p.time_used);
  ok(Math.abs(p.time_used - (p.time_given - kalan)) <= 1.5, 'time_used = verilen - kalan (±1.5 sn)',
     `${p.time_used} vs ${(p.time_given - kalan).toFixed(1)}`);
  ok(Math.abs(p.time_pct - 100 * p.time_used / p.time_given) <= 2, 'time_pct = kullanılan / verilen');

  // Hemen bitirilen bölüm sıfır saniye yazar: sayaç bölümler arasında taşınmıyor.
  await temizle(pg);
  await pg.evaluate(() => { window.fruitHoleSetLevel(3); window.fruitHoleStartLevel(); window.fruitHoleClear(); });
  const e2 = bul(await olaylar(pg), 'level_end')[0];
  ok(e2 && e2.p.time_used === 0, 'yeni bölümde sayaç sıfırdan başlıyor', JSON.stringify(e2 && e2.p));
}

console.log('\n2) Süre bitince, canlanınca, yine bitince');
{
  await temizle(pg);
  await pg.evaluate(() => { window.fruitHoleSetLevel(4); window.fruitHoleStartLevel(); window.fruitHoleTimeUp(); });
  let l = await olaylar(pg);
  ok(bul(l, 'level_end', p => p.level === 4 && p.success === 0 && p.reason === 'time' && p.revived === 0).length === 1,
     'level_end success=0 reason=time', JSON.stringify(bul(l, 'level_end').map(e => e.p)));

  await temizle(pg);
  await pg.evaluate(() => document.getElementById('reviveBtn').click());
  await pg.waitForFunction(() => window.__fa.length > 0, null, { timeout: 10000 }).catch(() => {});
  l = await olaylar(pg);
  ok(bul(l, 'ad_rewarded', p => p.where === 'revive' && p.ok === 1 && p.level === 4).length === 1, 'ad_rewarded revive ok=1');

  await temizle(pg);
  await pg.evaluate(() => window.fruitHoleTimeUp());
  l = await olaylar(pg);
  ok(bul(l, 'level_end', p => p.success === 0 && p.revived === 1).length === 1, 'ikinci bitiş revived=1');

  // Reklam açılmazsa ödül yok, olay yine gidiyor: "kaç kez denendi ve
  // kaçında ödül verildi" sorusunun yarısı bu.
  await temizle(pg);
  await pg.evaluate(async () => {
    window.fruitHoleAdSim(false);
    window.fruitHoleStartLevel(); window.fruitHoleTimeUp();
    document.getElementById('reviveBtn').click();
    await new Promise(r => setTimeout(r, 200));
    window.fruitHoleAdSim(null);
  });
  l = await olaylar(pg);
  ok(bul(l, 'ad_rewarded', p => p.where === 'revive' && p.ok === 0).length === 1, 'ad_rewarded ok=0 (reklam açılmadı)');
}

console.log('\n3) Günlük meydan okuma');
{
  await temizle(pg);
  await pg.evaluate(() => { window.fruitHoleStartDaily(); window.fruitHoleTimeUp(); });
  const l = await olaylar(pg);
  console.log('     ' + l.map(e => e.n + JSON.stringify(e.p)).join(', '));
  ok(bul(l, 'level_start', p => p.mode === 'daily').length === 1, 'level_start mode=daily');
  ok(bul(l, 'level_end', p => p.mode === 'daily' && p.success === 0 && typeof p.score === 'number').length === 1,
     'level_end mode=daily, skorla');
  ok(bul(l, 'level_end', p => p.mode === 'story').length === 0, 'günlük bitiş hikâye bölümü sayılmıyor');
}
await pg.close();

console.log('\n4) Cihaz taklidi: logEvent eklentiye ulaşıyor');
{
  const pg = await ac(() => {
    window.__faNative = [];
    const bos = new Proxy({}, { get: (_, k) => k === 'addListener'
      ? async () => ({ remove() {} }) : async () => ({}) });
    window.Capacitor = { isNativePlatform: () => true, getPlatform: () => 'android',
      Plugins: { AdMob: bos,
        FirebaseAnalytics: { async logEvent(o) { window.__faNative.push(o); } } } };
  });
  const r = await pg.evaluate(async () => {
    window.__faNative.length = 0;
    window.fruitHoleSetLevel(2); window.fruitHoleStartLevel(); window.fruitHoleClear();
    await new Promise(r => setTimeout(r, 100));
    return window.__faNative;
  });
  const s = r.find(o => o.name === 'level_end');
  // GA4 uygulamadan gelen sayıyı özel boyuta almıyor: boyutlar metin, metrikler sayı.
  ok(!!s && s.params && s.params.level === '2' && s.params.success === '1', 'level_end logEvent\'e geldi, boyutlar metin', JSON.stringify(s));
  ok(!!s && typeof s.params.time_pct === 'number' && typeof s.params.time_used === 'number', 'metrikler sayı kaldı');
  const kotu = r.filter(o => Object.values(o.params || {}).some(v => typeof v !== 'number' && typeof v !== 'string'));
  ok(kotu.length === 0, 'parametrelerin hepsi sayı ya da metin', JSON.stringify(kotu));
  const metin = await pg.evaluate(() => window.fruitHoleDiag.text());
  ok(/ANALİTİK/.test(metin) && /Firebase/.test(metin), 'teşhis perdesinde ANALİTİK bölümü');
  await pg.close();
}

ok(hatalar.length === 0, 'sayfa hatası yok', hatalar.slice(0, 3).join(' | '));
console.log(fail ? `\n${fail} FAIL` : '\nhepsi geçti');
await br.close(); srv.close();
process.exit(fail ? 1 : 0);
