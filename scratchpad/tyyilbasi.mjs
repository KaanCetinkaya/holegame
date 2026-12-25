// Yılbaşı sahnesi doğru açılıp kapanıyor mu?
//
// Aralık boyunca ve 7 Ocak'a kadar şubenin zemini karla örtülüyor,
// çitin ardındaki ağaçlara ışık asılıyor, avlunun sağ kenarında süslü bir
// çam duruyor ve kar yağıyor. Oyunun hiçbir sayısına dokunmuyor.
//
// Ölçülen:
//   1. Mevsimde dördü birlikte açık: karlı zemin, her ağaçta ışık, çam, kar
//   2. Mevsim dışında hiçbiri yok ve zemin şubenin kendi rengi
//   3. Yer değişince (prestij) yılbaşı kaybolmuyor, gökyüzü yine şubenin
//   4. Yer değişimi doku biriktirmiyor — zemin dokusu her seferinde
//      yeniden çiziliyor
//   5. Sayfa hatası yok
import { chromium } from '/opt/node22/lib/node_modules/playwright/index.mjs';
import { createServer } from 'http';
import { readFileSync } from 'fs';

const srv = createServer((q, r) => {
  const p = q.url === '/' ? '/index.html' : q.url.split('?')[0];
  let b = null;
  try { b = readFileSync('/home/user/holegame/www-tycoon' + p); } catch {}
  if (b) { r.writeHead(200, { 'content-type': p.endsWith('.js') ? 'text/javascript' : 'text/html' }); r.end(b); }
  else { r.writeHead(404); r.end('no'); }
}).listen(8592);

const br = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium',
  args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });

let fail = 0;
const ok = (c, ad, not = '') => { if (!c) fail++; console.log(`  ${c ? 'OK  ' : 'FAIL'} ${ad}   ${not}`); };
const hatalar = [];

// Her mevsim kendi sayfasında: tarih sayfa açılırken okunuyor, yani
// bayrak açılıştan önce kurulmalı.
async function ac(acik) {
  const pg = await br.newPage({ viewport: { width: 412, height: 915 } });
  pg.on('pageerror', e => hatalar.push(String(e)));
  await pg.addInitScript(a => { localStorage.clear(); window.tyYilbasi = a; }, acik);
  await pg.goto('http://localhost:8592/', { waitUntil: 'load', timeout: 90000 });
  await pg.waitForFunction(() => typeof window.jeYilbasi === 'function', null, { timeout: 60000 });
  return pg;
}

console.log('\n1) Mevsimde');
const pa = await ac(true);
const a = await pa.evaluate(() => window.jeYilbasi());
console.log(`     zemin ${a.zemin} · ışıklı ağaç ${a.isik}/${a.agac} · çam ${a.cam} · kar ${a.kar}`);
ok(a.acik, 'mevsim açık');
ok(a.agac > 0 && a.isik === a.agac, 'her ağaçta ışık var', `${a.isik}/${a.agac}`);
ok(a.cam, 'süslü çam duruyor');
ok(a.kar, 'kar yağıyor');
ok(a.zemin === '#eef3f8', 'zemin karlı', a.zemin);

console.log('\n2) Mevsim dışında');
const pk = await ac(false);
const k = await pk.evaluate(() => window.jeYilbasi());
console.log(`     zemin ${k.zemin} · ışıklı ağaç ${k.isik}/${k.agac} · çam ${k.cam} · kar ${k.kar}`);
ok(!k.acik && k.isik === 0 && !k.cam && !k.kar, 'hiçbir yılbaşı izi yok');
ok(k.zemin !== a.zemin, 'zemin şubenin kendi rengi', k.zemin);
ok(k.gok === a.gok, 'gökyüzü mevsimden etkilenmiyor', `${k.gok} / ${a.gok}`);

console.log('\n3) Yer değişince');
const yer = await pa.evaluate(() => {
  const out = [];
  const n = window.jeYerler().en.length;
  for (let b = 0; b < n; b++) {
    window.jeSetBranch(b);
    const y = window.jeYilbasi();
    out.push({ b, zemin: y.zemin, isik: y.isik, cam: y.cam, kar: y.kar, gok: y.gok });
  }
  return out;
});
ok(yer.every(y => y.zemin === '#eef3f8' && y.isik === a.agac && y.cam && y.kar),
   'her şubede yılbaşı açık kalıyor', `${yer.length} yer`);
ok(new Set(yer.map(y => y.gok)).size === yer.length, 'gökyüzü yine şubenin',
   `${new Set(yer.map(y => y.gok)).size}/${yer.length}`);

console.log('\n4) Doku birikmiyor');
const doku = await pa.evaluate(() => {
  const once = window.jeYer().dokular;
  for (let i = 0; i < 30; i++) window.jeSetBranch(i % window.jeYerler().en.length);
  return { once, sonra: window.jeYer().dokular };
});
console.log(`     30 yer değişimi: ${doku.once} doku → ${doku.sonra}`);
ok(doku.sonra <= doku.once, 'doku sayısı artmıyor', `${doku.once} → ${doku.sonra}`);

console.log('\n5) Sayfa hatası');
// Kar her karede güncelleniyor: birkaç saniye çalışsın.
await pa.waitForTimeout(3000);
ok(hatalar.length === 0, 'sayfa hatası yok', hatalar.slice(0, 3).join(' | '));

console.log(fail ? `\n${fail} kontrol düştü` : '\nhepsi geçti');
process.exitCode = fail ? 1 : 0;
await br.close(); srv.close();
