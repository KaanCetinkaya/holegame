// 16. bölüm ve sonrası: zorluk kademeli mi, yoksa tek basamak mı?
//
//   node build-www.mjs && node scratchpad/slgec.mjs [www klasörü]
//
// `slorta` 4-17'ye bakıyor. 31 Aralık 2026'da devamı ölçüldü ve her kapı o gün
// bulunan bir şeyi koruyor (sayılar README "16. bölüm ve sonrası"nda):
//
//   1. **Basamak.** Yavaş oyuncu 15'i hep bitiriyor, 16'yı yarı yarıya
//      kaybediyordu, ve 16'dan 80'e kadar hep aynı yerde kalıyordu.
//   2. **Salınım.** 18. bölümün "sırayla üç kapı"sı her seferinde tek kapıydı.
//   3. **Sıradan oyuncu** geç bölümlerde de duvara çarpmıyor.
//   4. **Parmağın durduğu süre** 18'den sonra 8.8 saniyeye çıkabiliyordu.
//
// Botlar `slorta`dakilerle aynı; oyuncu değiller, oranlar gerçek oyuncunun
// oranı diye okunmaz.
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
}).listen(8735);
const br = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium',
  args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });
let fail = 0;
const ok = (c, ad, not = '') => { if (!c) fail++; console.log(`  ${c ? 'OK  ' : 'FAIL'} ${ad}   ${not}`); };

const KOSU = 32, TAHTA = 40;
const olc = (pg, n) => pg.evaluate(({ n, KOSU, TAHTA }) => {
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
        // Salınan pencerede yer değil an önemli: orada oyunun kendi sürücüsü
        // varış anını hesaplıyor, bot da ona bakıyor.
        let h = d && !d.salinim ? d.gapY : q.hedefY;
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
  let sabit = 0, uc = 0, salinim = 0;
  for (let t = 0; t < TAHTA; t++) {
    window.sliceStart(n);
    for (const p of window.sliceParcalar()) if (p.id === 'sweep' && p.demir) { salinim++; if (p.demir === 3) uc++; }
    const { hiz } = window.sliceProbe();
    let bas = 0, lo = 9, hi = -9, en = 0;
    for (const x of window.sliceAll()) {
      if (x.kind === 'mine') { bas = x.d; lo = 9; hi = -9; }
      if (x.kind !== 'fruit') continue;
      lo = Math.min(lo, x.y); hi = Math.max(hi, x.y);
      if (hi - lo > 0.8) { bas = x.d; lo = hi = x.y; }
      en = Math.max(en, x.d - bas);
    }
    sabit += en / hiz / TAHTA;
  }
  return { orta: oyna(15, 6, 1.8), yavas: oyna(21, 4.5, 1.5), sabit, uc, salinim };
}, { n, KOSU, TAHTA });

const BOLUM = [15, 16, 17, 18, 19, 20, 22, 24, 26, 28, 30, 32, 36, 40, 44, 48];
const is = [...BOLUM], s = [];
await Promise.all([1, 2, 3].map(async () => {
  const pg = await br.newPage({ viewport: { width: 412, height: 915 }, locale: 'en-US' });
  await pg.goto('http://localhost:8735/', { waitUntil: 'load', timeout: 90000 });
  await pg.waitForFunction(() => typeof window.sliceProbe === 'function', null, { timeout: 90000 });
  await pg.evaluate(() => {
    window.sliceDrawOff(true);
    for (const e of document.querySelectorAll('.screen')) e.classList.remove('show');
  });
  while (is.length) { const n = is.shift(); s.push({ n, ...await olc(pg, n) }); }
}));
s.sort((a, b) => a.n - b.n);
for (const o of s)
  console.log(`     ${o.n}   sıradan ${o.orta}/${KOSU}   yavaş ${o.yavas}/${KOSU}   parmak ortalama ${o.sabit.toFixed(1)} sn duruyor`);
const pay = (a, b, ad) => { const l = s.filter(x => x.n >= a && x.n <= b); return l.reduce((t, x) => t + x[ad], 0) / (l.length * KOSU); };
const y = v => `%${Math.round(v * 100)}`;
const ilk = pay(16, 20, 'yavas'), ara = pay(22, 28, 'yavas'), gec = pay(36, 48, 'yavas');
ok(ilk >= 0.85, '16-20 yavaş oyuncuya duvar değil', y(ilk));
ok(ilk > ara && ara > gec, 'zorluk kademeli artıyor', `16-20 ${y(ilk)} → 22-28 ${y(ara)} → 36-48 ${y(gec)}`);
ok(gec >= 0.35 && gec <= 0.8, 'geç bölümler zor ama kapalı değil', y(gec));
const enAz = s.reduce((a, b) => b.orta < a.orta ? b : a);
ok(enAz.orta >= KOSU * 0.75, 'sıradan oyuncuyu hiçbir bölüm durdurmuyor', `en az ${enAz.orta}/${KOSU} @ ${enAz.n}`);
const uc = s.reduce((t, x) => t + x.uc, 0), sal = s.reduce((t, x) => t + x.salinim, 0);
ok(uc >= sal * 0.55, 'salınım üç kapı kuruyor', `${uc}/${sal}`);
const dur = s.filter(x => x.n >= 18 && x.n <= 32), enS = dur.reduce((t, x) => t + x.sabit, 0) / dur.length;
ok(enS <= 2.45, '18-32 arasında parmak uzun durmuyor', `tahta başına en uzun, ortalama ${enS.toFixed(2)} sn`);
console.log(fail ? `\n${fail} kontrol düştü` : '\nhepsi geçti');
await br.close(); srv.close(); process.exit(fail ? 1 : 0);
