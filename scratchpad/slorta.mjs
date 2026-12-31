// 3-17. bölümler: insan bitirebiliyor mu, sıkılıyor mu, söylenen şey çıkıyor mu?
//
//   node build-www.mjs && node scratchpad/slorta.mjs [www klasörü]
//
// 31 Aralık 2026'da ilk üç bölümün devamı ölçüldü. Kapıların her biri o gün
// bulunan bir şeyi koruyor (sayılar README "4-15. bölümler"de):
//
//   1. **Yavaş oyuncu.** Tepkisi 0.35 sn, parmağı 4.5 birim/sn, engeli 1.5 sn
//      önceden görüyor. 14-15'te turların yarısını kaybediyordu.
//   2. **Sıradan oyuncu** (0.25 sn, 6 birim/sn, 1.8 sn). 9. bölüm 10'dan zordu.
//   3. **Parmağın durduğu süre.** 13 saniyelik bölümde 9 saniyeye çıkıyordu.
//   4. **Engelsiz geçen süre.** Aynı.
//   5. **Tanıtım satırı.** "Mayınları kesme" diyen bölümün üçte birinde mayın yoktu.
//
// Bot oyuncu değil: oranlar gerçek oyuncunun oranı diye okunmaz, yalnızca
// iki yapımı ve komşu bölümleri karşılaştırır.
import { chromium } from '/opt/node22/lib/node_modules/playwright/index.mjs';
import { createServer } from 'http';
import { readFileSync } from 'fs';
const KOK = process.argv[2] || '/home/user/holegame/www-slicer';
const srv = createServer((q, r) => {
  const p = q.url === '/' ? '/index.html' : q.url.split('?')[0];
  try {
    const b = readFileSync(KOK + p);
    r.writeHead(200, { 'content-type': p.endsWith('.js') ? 'text/javascript' : 'text/html' });
    r.end(b);
  } catch { r.writeHead(404); r.end('no'); }
}).listen(8733);
const br = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium',
  args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });
const pg = await br.newPage({ viewport: { width: 412, height: 915 }, locale: 'en-US' });
await pg.goto('http://localhost:8733/', { waitUntil: 'load', timeout: 90000 });
await pg.waitForFunction(() => typeof window.sliceProbe === 'function', null, { timeout: 90000 });
await pg.evaluate(() => {
  window.sliceDrawOff(true);
  for (const e of document.querySelectorAll('.screen')) e.classList.remove('show');
});
let fail = 0;
const ok = (c, ad, not = '') => { if (!c) fail++; console.log(`  ${c ? 'OK  ' : 'FAIL'} ${ad}   ${not}`); };

const KOSU = 24, TAHTA = 60;
const olc = n => pg.evaluate(({ n, KOSU, TAHTA }) => {
  const oyna = (GEC, HIZ, GORUS) => {
    let bitti = 0;
    for (let t = 0; t < KOSU; t++) {
      window.sliceStart(n);
      const demir = window.sliceBars(), hepsi = window.sliceAll(), kuyruk = [];
      const mayin = hepsi.filter(x => x.kind === 'mine');
      let el = window.sliceProbe().bladeY, p;
      for (let i = 0; i < 6000; i++) {
        window.sliceAutoPlay();
        const q = window.sliceProbe(), ufuk = q.dist + q.hiz * GORUS;
        const gorunen = b => b.d >= q.dist && b.d < ufuk;
        const d = demir.find(gorunen), m = mayin.filter(gorunen);
        let h = d ? d.gapY : q.hedefY;
        // Mayını da demir kadar uzaktan görüyor; sürücünün kendi 1.1
        // saniyesiyle ölçülen mayın ölümleri oyunun değil ölçümün körlüğüydü.
        if (m.length && !(d && d.d < m[0].d)) {
          const s = hepsi.find(x => x.kind === 'fruit' && x.d > m[0].d &&
            m.every(o => Math.abs(x.y - o.y) > 0.82));
          if (s) h = s.y;
        }
        kuyruk.push(h);
        const g = i >= GEC ? kuyruk[i - GEC] : el;
        el += Math.max(-HIZ / 60, Math.min(HIZ / 60, g - el));
        window.sliceSetTarget(el);
        p = window.sliceStep(1 / 60);
        if (p.state !== 'playing') break;
      }
      if (p.state === 'clear') bitti++;
    }
    return bitti;
  };
  // Parmağın durabildiği en uzun süre: meyveler 0.8 birimlik bir bandın içinde.
  let sabit = 0, engelsiz = 0;
  for (let t = 0; t < TAHTA; t++) {
    window.sliceStart(n);
    const { hiz, courseEnd } = window.sliceProbe(), it = window.sliceAll();
    let bas = 0, lo = 9, hi = -9, en = 0, son = 0, bos = 0;
    for (const x of it) {
      if (x.kind !== 'fruit') { bos = Math.max(bos, x.d - son); son = x.d; }
      if (x.kind === 'mine') { bas = x.d; lo = 9; hi = -9; }
      if (x.kind !== 'fruit') continue;
      lo = Math.min(lo, x.y); hi = Math.max(hi, x.y);
      if (hi - lo > 0.8) { bas = x.d; lo = hi = x.y; }
      en = Math.max(en, x.d - bas);
    }
    sabit = Math.max(sabit, en / hiz);
    engelsiz = Math.max(engelsiz, Math.max(bos, courseEnd - son) / hiz);
  }
  return { orta: oyna(15, 6, 1.8), yavas: oyna(21, 4.5, 1.5), sabit, engelsiz };
}, { n, KOSU, TAHTA });

const s = [];
for (let n = 4; n <= 17; n++) {
  const o = { n, ...await olc(n) }; s.push(o);
  console.log(`     ${String(n).padStart(2)}   sıradan ${o.orta}/${KOSU}   yavaş ${o.yavas}/${KOSU}` +
    `   parmak en çok ${o.sabit.toFixed(1)} sn duruyor   en uzun engelsiz ${o.engelsiz.toFixed(1)} sn`);
}
const pay = (l, ad) => l.reduce((t, x) => t + x[ad], 0) / (l.length * KOSU);
const y = v => `%${Math.round(v * 100)}`;
const enAz = s.reduce((a, b) => b.orta < a.orta ? b : a);
ok(enAz.orta >= KOSU * 0.9, 'sıradan oyuncuyu hiçbir bölüm durdurmuyor', `en az ${enAz.orta}/${KOSU} @ ${enAz.n}`);
const erken = pay(s.filter(x => x.n <= 13), 'yavas'), gec = pay(s.filter(x => x.n >= 14 && x.n <= 15), 'yavas');
ok(erken >= 0.95, '4-13 yavaş oyuncuya da açık', y(erken));
ok(gec >= 0.78, '14-15 yavaş oyuncuya duvar değil', y(gec));
const enS = Math.max(...s.map(x => x.sabit)), enE = Math.max(...s.map(x => x.engelsiz));
ok(enS <= 7, 'parmak uzun süre durmuyor', `${enS.toFixed(1)} sn`);
ok(enE <= 7.5, 'uzun engelsiz koşu yok', `${enE.toFixed(1)} sn`);

// Tanıtım satırı olan her parça, satırın çıktığı bölümde tahtada.
const yok = await pg.evaluate(T => window.slicePieces()
  .filter(p => p.engel && p.minLevel > 3).map(p => {
    let k = 0;
    for (let t = 0; t < T; t++) {
      window.sliceStart(p.minLevel);
      if (!window.sliceParcalar().some(x => x.id === p.id && x.demir + x.mayin > 0)) k++;
    }
    return `${p.id} ${p.minLevel}: ${k}`;
  }), TAHTA);
ok(yok.length >= 6 && yok.every(x => x.endsWith(': 0')), 'yeni parça kendi bölümünde her tahtada',
  `çıkmadığı tahta (${TAHTA}'ta) ${yok.join(' · ')}`);
console.log(fail ? `\n${fail} kontrol düştü` : '\nhepsi geçti');
await br.close(); srv.close(); process.exit(fail ? 1 : 0);
