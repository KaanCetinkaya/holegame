// Yüzen yazılar ekranın içinde kalıyor mu?
//
//   node build-www.mjs && node scratchpad/tytasma.mjs
//
// "DÖKÜM: KROM DONANIM" sağdan kesiliyordu: yer yazının genişliğine
// bakılmadan seçiliyordu. Yer rastgele, yani ekrana bir kez bakmak bir şey
// söylemiyor; burada zarın iki ucu da dayatılıyor. Yazı en büyük olduğu
// anda (animasyonun %18'i, 1.1 kat) durdurulup ölçülüyor.
import { chromium } from '/opt/node22/lib/node_modules/playwright/index.mjs';
import { createServer } from 'http';
import { readFileSync } from 'fs';

const srv = createServer((q, r) => {
  const p = q.url === '/' ? '/index.html' : q.url.split('?')[0];
  try {
    const b = readFileSync('/home/user/holegame/www-tycoon' + p);
    r.writeHead(200, { 'content-type': p.endsWith('.js') ? 'text/javascript' : 'text/html' });
    r.end(b);
  } catch { r.writeHead(404); r.end('no'); }
}).listen(8637);

const br = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium',
  args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });
let fail = 0;
const ok = (c, ad, not = '') => { if (!c) fail++; console.log(`  ${c ? 'OK  ' : 'FAIL'} ${ad}   ${not}`); };

const DILLER = ['en-US', 'tr-TR', 'es-ES', 'pt-BR', 'id-ID', 'ru-RU', 'hi-IN', 'de-DE', 'fr-FR'];
const gorulen = new Set();
async function dil(locale) {
  const cx = await br.newContext({ viewport: { width: 360, height: 740 }, locale });
  const pg = await cx.newPage();
  await pg.goto('http://localhost:8637/', { waitUntil: 'load', timeout: 90000 });
  await pg.waitForFunction(() => typeof window.jeYuzen === 'function', null, { timeout: 60000 });
  await pg.evaluate(() => window.jeDrawOff(true));
  gorulen.add(await pg.evaluate(() => window.jeDil().dil));
  for (const w of [320, 360, 393]) {
    await pg.setViewportSize({ width: w, height: 740 });
    const r = await pg.evaluate(() => {
      const zar = Math.random, out = [];
      for (const metin of [...window.jeYuzenler(), '+409T'])
        for (const z of [0, 0.999]) {
          Math.random = () => z;
          const d = window.jeYuzen(metin);
          Math.random = zar;
          const a = d.getAnimations()[0];
          a.pause(); a.currentTime = 198;
          const b = d.getBoundingClientRect();
          // Sığmayan sözcük kutuyu büyütmeden dışarı akar; o da taşma.
          out.push({ metin, l: b.left, r: b.right + (d.scrollWidth - d.clientWidth) * 1.1, w: b.width });
          d.remove();
        }
      return { out, win: innerWidth };
    });
    const tasan = r.out.filter(x => x.l < 0 || x.r > r.win);
    const uzun = r.out.reduce((a, b) => b.w > a.w ? b : a);
    ok(r.out.length > 30 && uzun.w > 100 && !tasan.length,
      `${locale} ${w}px: ${r.out.length} yazı ekranın içinde`,
      tasan.length ? `${tasan.length} taşan, ör. "${tasan[0].metin}" ${Math.round(tasan[0].l)}..${Math.round(tasan[0].r)}`
        : `en geniş ${Math.round(uzun.w)}px`);
  }
  await cx.close();
}
// Üç dil bir arada: sırayla dokuz açılış boşuna bekletiyor.
for (let i = 0; i < DILLER.length; i += 3) await Promise.all(DILLER.slice(i, i + 3).map(dil));
ok(gorulen.size === DILLER.length, 'dokuz dilin dokuzu da ölçüldü', [...gorulen].join(' '));

console.log(fail ? `\n${fail} DÜŞTÜ` : '\nhepsi geçti');
await br.close(); srv.close();
process.exit(fail ? 1 : 0);
