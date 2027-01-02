// Gözü ve parmağı olan bir oyuncu nerede takılıyor?
//
//   node build-www.mjs && node scratchpad/slyavas.mjs        (eski: payı kapatır, eski30: son payı 0.1)
//
// Öteki ölçümler kusursuz sürücüyle oynuyor: gördüğü karede tepki veriyor
// ve hedefe ışınlanıyor. O sürücü 40. bölüme kadar demire hiç çarpmıyordu.
// Buradaki oyuncu çeyrek saniye geç tepki veriyor, parmağı saniyede altı
// birimden hızlı gitmiyor ve demirleri 1.8 saniye önceden görüyor.
//
// Görüş mesafesi önemli: sürücünün kendi 1.1 saniyelik bakışıyla
// denenince 3. bölüm duvar gibi göründü (16 koşunun 3'ü). O oyunun değil
// ölçümün körlüğüydü; demiri uzaktan gören oyuncu orada 16'da 16.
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
}).listen(8699);
const br = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium',
  args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });
const pg = await br.newPage({ viewport: { width: 412, height: 915 }, locale: 'en-US' });
await pg.goto('http://localhost:8699/', { waitUntil: 'load', timeout: 90000 });
await pg.waitForFunction(() => typeof window.sliceProbe === 'function', null, { timeout: 90000 });
await pg.evaluate(eski => {
  window.sliceDrawOff(true);
  for (const e of document.querySelectorAll('.screen')) e.classList.remove('show');
  if (eski) window.slicePayAyar(eski);
}, { eski: { bas: 0, son: 0 }, eski30: { son: 0.1 } }[process.argv[2]] || null);

let fail = 0;
const ok = (c, ad, not = '') => { if (!c) fail++; console.log(`  ${c ? 'OK  ' : 'FAIL'} ${ad}   ${not}`); };
const oyna = (n, KOSU) => pg.evaluate(({ n, KOSU }) => {
  const GEC = 15, HIZ = 6 / 60, GORUS = 1.8;      // kare, birim/kare, saniye
  let bitti = 0;
  for (let t = 0; t < KOSU; t++) {
    window.sliceStart(n);
    const demir = window.sliceBars(), kuyruk = [];
    let el = window.sliceProbe().bladeY, p;
    for (let i = 0; i < 6000; i++) {
      window.sliceAutoPlay();
      const q = window.sliceProbe();
      const d = demir.find(b => b.d >= q.dist && b.d < q.dist + q.hiz * GORUS);
      kuyruk.push(d && !d.salinim ? d.gapY : q.hedefY);
      const h = i >= GEC ? kuyruk[i - GEC] : el;
      el += Math.max(-HIZ, Math.min(HIZ, h - el));
      window.sliceSetTarget(el);
      p = window.sliceStep(1 / 60);
      if (p.state !== 'playing') break;
    }
    if (p.state === 'clear') bitti++;
  }
  return bitti;
}, { n, KOSU });
const grup = async (ad, liste, KOSU = 16) => {
  let b = 0; const s = [];
  for (const n of liste) { const x = await oyna(n, KOSU); b += x; s.push(`${n}: ${x}/${KOSU}`); }
  const o = b / (liste.length * KOSU);
  console.log(`     ${ad.padEnd(6)} %${Math.round(o * 100)}   ${s.join(' · ')}`);
  return o;
};
const ilk = await grup('ilk', [3, 4]), orta = await grup('orta', [18, 20, 26]), duvar = await grup('30-33', [30, 31, 32, 33], 48), gec = await grup('geç', [36, 40], 64);
ok(ilk >= 0.85, 'ilk demirli bölümler insanı durdurmuyor', `%${Math.round(ilk * 100)}`);
// Ölçülen: payla %90, paysız %38.
ok(orta >= 0.7, '18-26 arasında uçurum yok', `%${Math.round(orta * 100)}`);
// Kapan 28'de geliyor, pay 30'da dibe iniyor: ikisi birleşince duvardı.
ok(duvar >= 0.6, '30-33 arasında duvar yok', `%${Math.round(duvar * 100)}`);
// 64 koşu: 16 ile kapı gürültüden düşüyordu (31 Aralık: %94; 512 koşuda gerçek oran %75).
ok(gec <= 0.9, 'geç bölümler hâlâ zor', `%${Math.round(gec * 100)}`);
console.log(fail ? `\n${fail} kontrol düştü` : '\nhepsi geçti');
await br.close(); srv.close(); process.exit(fail ? 1 : 0);
