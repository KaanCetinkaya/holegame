// Oyun kendi kendine bitiyor mu?
//
//   node build-www.mjs && node scratchpad/slsabit.mjs
//
// 25 Aralık 2026'da telefonda 4. bölüm, parmak neredeyse hiç oynamadan
// bitti. Parkurun parçaları zarla seçiliyor ve kimse "en az bir demir var
// mı" diye sormuyordu. Üç tembel oyuncu ölçülüyor: hiç dokunmayan, parmağı
// hep dipte tutan, hep tepede tutan. Düzeltmeden önce 3. bölüm sırasıyla
// %20, %55, %45 oranında böyle bitiyordu. Garanti 3-17. bölümlerde;
// sonrasında zor parçalar kendiliğinden sık (20. bölümde %5 altı).
//
// Eşik tahta tahta değil toplamda: bir kapı yer bulamayıp düşebilir
// (`bar()` geçilemez yere demir koymuyor). Eski yapımda toplam %20'ydi (319/1620), sonra 2/1620.
// 1. ve 2. bölüm ders, bilerek dışarıda.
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
}).listen(8641);
const br = await chromium.launch({
  executablePath: '/opt/pw-browsers/chromium',
  args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'],
});
const pg = await br.newPage({ viewport: { width: 412, height: 915 } });
await pg.goto('http://localhost:8641/', { waitUntil: 'load', timeout: 90000 });
await pg.waitForFunction(() => typeof window.sliceProbe === 'function', null, { timeout: 60000 });
await pg.evaluate(() => window.sliceDrawOff(true));
const N = 60;
let biten = 0, hepsi = 0;
for (const n of [1, 2, 3, 4, 5, 6, 8, 10, 12, 15, 20]) {
  const o = await pg.evaluate(({ n, N }) => {
    const kos = yon => {
      window.sliceStart(n); const demir = window.sliceBars().length;
      if (yon != null) window.sliceSetTarget(yon);
      let i = 0; for (; i < 6000 && window.sliceProbe().state === 'playing'; i++) window.sliceStep(1 / 60);
      const p = window.sliceProbe();
      return { gec: p.state === 'clear', oran: p.cut / p.total, demir };
    };
    const al = y => { const a = Array.from({ length: N }, () => kos(y)); const g = a.filter(x => x.gec);
      return { gec: g.length / N, oran: g.length ? g.reduce((s, x) => s + x.oran, 0) / g.length : 0, demirsiz: a.filter(x => !x.demir).length / N }; };
    return { orta: al(null), alt: al(-99), ust: al(99) };
  }, { n, N });
  if (n >= 3) { biten += (o.orta.gec + o.alt.gec + o.ust.gec) * N; hepsi += 3 * N; }
  const y = v => `${(v * 100).toFixed(0)}%`.padStart(5);
  console.log(`bölüm ${String(n).padStart(2)}  dokunmadan geçen ${y(o.orta.gec)} (kesim ${y(o.orta.oran)}, demirsiz tahta ${y(o.orta.demirsiz)})  hep dipte ${y(o.alt.gec)}  hep tepede ${y(o.ust.gec)}`);
}
const pay = biten / hepsi, ok = pay <= 0.02;
console.log(`  ${ok ? 'OK  ' : 'FAIL'} 3. bölümden sonra tembel oyuncu bitiremiyor   ${Math.round(biten)}/${hepsi} koşu`);
await br.close(); srv.close(); process.exit(ok ? 0 : 1);
