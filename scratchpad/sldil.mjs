// Slice Rush dokuz dilde doğru mu açılıyor?
//
// İngilizce ve Türkçe `METIN`de, öteki yedisi (İspanyolca, Portekizce,
// Endonezce, Rusça, Hintçe, Almanca, Fransızca) `CEVIRI`de. Fruit Hole'daki
// `holedil`in yedinci bölümüyle aynı kapılar.
//
// Ölçülen:
//   1. Tablo tam: her anahtarın yedi karşılığı var ve {0} gibi yer
//      tutucular İngilizcedekiyle aynı
//   2. Ekranda İngilizce kalmıyor: her dilde bütün ekranlar açılıp
//      `data-t` yazıları okunuyor; İngilizcesiyle aynı olan, bilerek aynı
//      yazılmış bir kelime değilse düşüyor (ör. Almancada "Level")
//   3. Taşma yok: her dilde her ekranda yazısı kutusundan taşan öğe yok
//   4. Cihazın dili seçiliyor: Fransızca telefonda Fransızca, tabloda
//      olmayan bir dilde İngilizce
//   5. Dil düğmesi dokuz dili sırayla geziyor ve seçim kayda yazılıyor
import { chromium } from '/opt/node22/lib/node_modules/playwright/index.mjs';
import { createServer } from 'http';
import { readFileSync } from 'fs';

const srv = createServer((q, r) => {
  const p = q.url === '/' ? '/index.html' : q.url.split('?')[0];
  let b = null;
  try { b = readFileSync('/home/user/holegame/www-slicer' + p); } catch {}
  if (b) { r.writeHead(200, { 'content-type': p.endsWith('.js') ? 'text/javascript' : 'text/html' }); r.end(b); }
  else { r.writeHead(404); r.end('no'); }
}).listen(8693);

const br = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium',
  args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });

let fail = 0;
const ok = (c, ad, not = '') => { if (!c) fail++; console.log(`  ${c ? 'OK  ' : 'FAIL'} ${ad}   ${not}`); };
const hatalar = [];

async function ac(locale, kayit) {
  const ctx = await br.newContext({ viewport: { width: 360, height: 740 }, locale });
  const pg = await ctx.newPage();
  pg.on('pageerror', e => hatalar.push(String(e)));
  await pg.addInitScript(k => {
    localStorage.clear();
    if (k !== null) localStorage.setItem('slicerush_lang', k);
  }, kayit);
  await pg.goto('http://localhost:8693/', { waitUntil: 'load', timeout: 90000 });
  await pg.waitForFunction(() => typeof window.sliceDil === 'function', null, { timeout: 90000 });
  return { ctx, pg };
}

// Bilerek İngilizcesiyle aynı yazılan karşılıklar: dilin kendisi o
// kelimeyi kullanıyor. Liste dar tutuldu — buraya giren her satır bir
// kapının kör noktası.
const AYNI = new Set([
  'mLevel:id', 'mLevel:de', 'levelsBtn:id', 'levelsBtn:de', 'levelsH:id', 'levelsH:de',
  'levelTag:id', 'levelTag:de', 'b4:de', 'b5:id', 'b5:de',
  'puan:fr', 'looksBtn:de', 'l_neon:id', 'l_neon:de', 'l_dragon:fr',
  'l_katana:es', 'l_katana:pt', 'l_katana:id', 'l_katana:de', 'l_katana:fr',
]);

console.log('\n1) Tablo');
const { ctx: c0, pg: p0 } = await ac('en-US', null);
const tablo = await p0.evaluate(() => {
  const d = window.sliceDil();
  return { diller: d.diller, metin: d.metin, ceviri: d.ceviri };
});
const DIL = tablo.diller;
const anahtar = Object.keys(tablo.metin);
const eksik = anahtar.filter(k => !tablo.ceviri[k] || tablo.ceviri[k].length !== 7 ||
  tablo.ceviri[k].some(x => typeof x !== 'string' || !x.trim()));
const yer = (s) => (s.match(/\{\d\}/g) || []).sort().join();
const yanlisYer = [];
for (const k of anahtar) (tablo.ceviri[k] || []).forEach((x, i) => {
  if (yer(x) !== yer(tablo.metin[k][0])) yanlisYer.push(`${k}:${DIL[i + 2]}`);
});
const ayni = [];
for (const k of anahtar) (tablo.ceviri[k] || []).forEach((x, i) => {
  if (x === tablo.metin[k][0] && !AYNI.has(`${k}:${DIL[i + 2]}`)) ayni.push(`${k}:${DIL[i + 2]}`);
});
console.log(`     ${anahtar.length} anahtar × 7 dil · eksik ${eksik.length} · yer tutucusu farklı ${yanlisYer.length} · İngilizceyle aynı ${ayni.length}`);
ok(DIL.length === 9 && DIL[0] === 'en' && DIL[1] === 'tr', 'dokuz dil, ilk ikisi İngilizce ve Türkçe', DIL.join(' '));
ok(eksik.length === 0, 'her anahtarın yedi karşılığı var', eksik.slice(0, 8).join(' '));
ok(yanlisYer.length === 0, 'yer tutucular İngilizcedekiyle aynı', yanlisYer.slice(0, 8).join(' '));
ok(ayni.length === 0, 'tabloda İngilizce kalmamış', ayni.slice(0, 8).join(' '));
await c0.close();

console.log('\n2-3) Her dilde ekranlar');
// Ekranlar sırayla görünür yapılıp okunuyor: düğmelerle gezmek, bölüm
// bitirmeyi ve ölmeyi gerektirirdi, oysa ölçülen şey yalnızca yazı.
const ekranlar = ['menu', 'map', 'shop', 'pause', 'over', 'clear', 'goals', 'chal', 'lookbook'];
for (let d = 2; d < DIL.length; d++) {
  const { ctx, pg } = await ac('en-US', String(d));
  const r = await pg.evaluate(({ ekranlar, metin }) => {
    const out = { dil: window.sliceDil().dil, lang: document.documentElement.lang, ingilizce: [], tasan: [] };
    for (const ad of ekranlar) {
      const el = document.getElementById(ad);
      if (!el) continue;
      const hepsi = [...document.querySelectorAll('.screen, [id]')].filter(e => e.classList.contains('show'));
      hepsi.forEach(e => e.classList.remove('show'));
      el.classList.add('show');
      for (const t of el.querySelectorAll('[data-t]')) {
        const k = t.dataset.t;
        const ing = metin[k] ? metin[k][0].replace(/<br>/g, '') : null;
        if (ing && t.textContent.trim() === ing.trim()) out.ingilizce.push(`${ad}:${k}`);
      }
      for (const t of el.querySelectorAll('*')) {
        if (!t.offsetParent || !t.textContent.trim() || t.children.length) continue;
        if (t.scrollWidth > t.clientWidth + 2) out.tasan.push(`${ad}:${t.id || t.dataset.t || t.className}`);
      }
      el.classList.remove('show');
    }
    out.dilBtn = document.getElementById('langBtn').textContent;
    return out;
  }, { ekranlar, metin: tablo.metin });
  const izin = r.ingilizce.filter(x => !AYNI.has(`${x.split(':')[1]}:${DIL[d]}`));
  console.log(`     ${DIL[d]} · html lang ${r.lang} · düğme "${r.dilBtn}" · İngilizce kalan ${izin.length} · taşan ${r.tasan.length}`);
  ok(r.dil === d && r.lang === DIL[d], `${DIL[d]}: kayıttaki dil açıldı`, `${r.dil} ${r.lang}`);
  ok(izin.length === 0, `${DIL[d]}: ekranda İngilizce kalmadı`, izin.slice(0, 6).join(' '));
  ok(r.tasan.length === 0, `${DIL[d]}: taşan yazı yok`, r.tasan.slice(0, 6).join(' '));
  await ctx.close();
}

console.log('\n4) Cihazın dili');
for (const [loc, bek] of [['fr-FR', 'fr'], ['de-DE', 'de'], ['pt-BR', 'pt'], ['ja-JP', 'en'], ['tr-TR', 'tr']]) {
  const { ctx, pg } = await ac(loc, null);
  const d = await pg.evaluate(() => window.sliceDil().dil);
  ok(DIL[d] === bek, `${loc} telefonda ${bek}`, DIL[d]);
  await ctx.close();
}

console.log('\n5) Dil düğmesi');
{
  const { ctx, pg } = await ac('en-US', null);
  const tur = await pg.evaluate(() => {
    const out = [];
    for (let i = 0; i < 9; i++) {
      document.getElementById('langBtn').click();
      out.push([window.sliceDil().dil, localStorage.getItem('slicerush_lang')]);
    }
    return out;
  });
  console.log(`     ${tur.map(t => t[0]).join(' → ')}`);
  ok(tur.map(t => t[0]).join() === '1,2,3,4,5,6,7,8,0', 'dokuz dili sırayla geziyor');
  ok(tur.every(t => String(t[0]) === String(JSON.parse(t[1]))), 'seçim kayda yazılıyor');
  await ctx.close();
}

ok(hatalar.length === 0, 'sayfa hatası yok', hatalar.slice(0, 3).join(' | '));
console.log(fail ? `\n${fail} kontrol düştü` : '\nhepsi geçti');
process.exitCode = fail ? 1 : 0;
await br.close(); srv.close();
