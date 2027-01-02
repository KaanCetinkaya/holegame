// Slice Rush'ın tanıtım klipleri, gerçek oynanıştan.
//
//   node build-www.mjs
//   node slicer/make-clips.mjs                 # hepsi
//   node slicer/make-clips.mjs --only=kesim    # tek klip
//   node slicer/make-clips.mjs --bak           # kurguyu ara, çizme
//   node slicer/make-clips.mjs --ornek=20      # her 20 kareden biri, video yok
//
// Üç kural:
//
//   1. **Sahte saat.** Konteynerde GPU yok, bir kare yüzlerce milisaniye
//      sürüyor. Oyunun saati, `setTimeout`u ve CSS animasyonları kare
//      başına tam bir adım ilerliyor.
//   2. **Zar tohumlu.** `Math.random` tohumdan geliyor, yani aynı tur
//      istendiği kadar yeniden oynanabiliyor. Kurgu önce çizmeden aranıyor
//      (tur başına ~yarım saniye), sonra yalnızca seçilen tur çiziliyor;
//      kareler dört sayfaya bölünebiliyor, çünkü hepsi aynı turu oynuyor.
//   3. **Sert ret.** Klip anlatacağı şeyi anlatmıyorsa dosya yazılmıyor.
//
// Bu dosyanın ilk hâli oyunu kare başına **iki kez** ilerletiyordu
// (`sliceStep` ile `tick` arka arkaya), yani dört klip de oyunun iki katı
// hızındaydı. Şimdi oyunu ilerleten tek şey `tick`.
import { chromium } from '/opt/node22/lib/node_modules/playwright/index.mjs';
import { createServer } from 'http';
import { readFileSync, existsSync, mkdirSync, rmSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';
import { spawnSync } from 'child_process';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const WWW = join(ROOT, 'www-slicer');
const OUT = join(ROOT, 'slicer/store/clips');
const TMP = '/tmp/slicer-clips';

const secili = process.argv.find(a => a.startsWith('--only='))?.slice(7).split(',');
const yalnizBak = process.argv.includes('--bak');

const ornek = Number(process.argv.find(a => a.startsWith('--ornek='))?.slice(8) || 1);

const FPS = 60;
const SAYFA = 4;                       // aynı anda çizen sayfa
const W = 540, H = 960, KAT = 2;       // çıktı 1080x1920

// ---------------------------------------------------------------------
// Sayfanın içi
// ---------------------------------------------------------------------
const ON_YUKLEME = () => {
  localStorage.clear();
  localStorage.setItem('slicerush_level', '40');     // ders yazıları çıkmasın
  window.slYilbasi = false;                          // klip mevsimden sonra atılacak
  let t = 0, no = 0;
  let kuyruk = [], zaman = [];
  window.requestAnimationFrame = cb => { kuyruk.push(cb); return ++no; };
  window.cancelAnimationFrame = () => {};
  window.setTimeout = (f, ms = 0, ...a) => { zaman.push({ id: ++no, an: t + ms, f, a }); return no; };
  window.clearTimeout = id => { zaman = zaman.filter(z => z.id !== id); };
  Object.defineProperty(performance, 'now', { configurable: true, value: () => t });

  let zar = 1;
  Math.random = () => {
    zar = (zar + 0x6D2B79F5) >>> 0;
    let x = Math.imul(zar ^ (zar >>> 15), zar | 1);
    x ^= x + Math.imul(x ^ (x >>> 7), x | 61);
    return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
  };

  // CSS animasyonları gerçek saatle akıyor; her biri durdurulup sahte
  // saatle ilerletiliyor.
  const dogum = new WeakMap();
  const css = () => {
    for (const a of document.getAnimations()) {
      if (!dogum.has(a)) { dogum.set(a, t); a.pause(); }
      const son = a.effect.getComputedTiming().endTime;
      if (t - dogum.get(a) >= son) a.finish(); else a.currentTime = t - dogum.get(a);
    }
  };

  // Sürücü. Oyunun kendi sürücüsü (`sliceAutoPlay`) demir menzile girince
  // meyveyi bırakıyor; klipte iyi bir oyuncu görünmeli. Sıradaki şeye
  // sürüyor, arkasındaki demire yetişemeyecekse meyveden vazgeçiyor.
  const TAKIP = 7.13;                  // bıçağın hedefe yaklaşma hızı (1/sn)
  const sur = () => {
    const p = window.sliceProbe();
    const demir = window.sliceBars().filter(b => b.d > p.dist);
    const mayin = window.sliceMines().filter(m => m.d > p.dist);
    const meyve = window.sliceAll().find(i => i.kind === 'fruit' && !i.cut && i.d > p.dist);
    const bosluk = b => b.salinim ? window.__bosluk(b, (b.d - p.dist) / p.hiz) : b.gapY;
    const b = demir[0], m = mayin[0];
    let y = meyve ? meyve.y : p.hedefY;
    if (b && (!meyve || b.d <= meyve.d)) y = bosluk(b);
    else if (b) {
      // Meyveyi kestikten sonra kalan sürede boşluğa ne kadar yaklaşılır?
      const sure = (b.d - meyve.d) / p.hiz;
      if (Math.abs(bosluk(b) - meyve.y) * Math.exp(-TAKIP * sure) > 0.22) y = bosluk(b);
    }
    if (m && m.d - p.dist < p.hiz * 0.5 && Math.abs(y - m.y) < m.r + 0.75)
      y = m.y > 2.8 ? m.y - m.r - 0.8 : m.y + m.r + 0.8;
    window.sliceSetTarget(y);
  };

  // Salınan boşluğun `sn` saniye sonraki yeri. Faz dışarı açık değil, o
  // yüzden son iki ölçümden okunuyor — oyuncunun gözüyle yaptığı gibi.
  const onceki = new Map();
  window.__bosluk = (b, sn) => {
    const s = b.salinim, k = b.d + '/' + b.fromTop;
    const eski = onceki.get(k);
    const a = Math.asin(Math.max(-1, Math.min(1, (b.gapY - s.gapY0) / s.genlik)));
    const yukari = eski == null || b.gapY >= eski.y;
    if (!eski || eski.t !== t) onceki.set(k, { y: b.gapY, t });
    return s.gapY0 + s.genlik * Math.sin((yukari ? a : Math.PI - a) + sn * s.hiz);
  };

  const adimAt = ms => {
    t += ms;
    const z = zaman.filter(x => x.an <= t);
    zaman = zaman.filter(x => x.an > t);
    for (const x of z) x.f(...x.a);
    const parti = kuyruk; kuyruk = [];
    for (const cb of parti) cb(t);
  };
  window.__adim = adimAt;

  // Bir sahneyi baştan kur: aynı tohum, aynı tur.
  let once = null, sahne = null, f = 0;
  window.__kur = s => {
    zaman = []; onceki.clear();
    document.querySelectorAll('.cutpop').forEach(e => e.remove());
    document.getElementById('combo').classList.remove('pop');
    window.sliceDrawOff(true);
    window.sliceLook(s.gorunum || 'classic');
    window.sliceStart(s.bolum);        // yeni temanın göğü zar atıyor; tohumdan önce bitsin
    zar = s.tohum;
    window.sliceStart(s.bolum);
    sahne = s; f = 0; once = window.sliceProbe();
  };
  // Tek kare. `hiz` oyunun akışı: 1 normal, 0.2 ağır çekim.
  window.__kare = (hiz, ciz, cssYap) => {
    const p0 = window.sliceProbe();
    if (p0.state === 'playing') sur();
    window.sliceDrawOff(!ciz);
    // 1/1024'ün katı: toplamlar yuvarlanmıyor, yani tur hangi anda başlarsa
    // başlasın dt birebir aynı ve sayfalar birbirinden ayrılmıyor.
    adimAt(Math.round(1000 / 60 * hiz * 1024) / 1024);
    if (cssYap) css();
    f++;
    const p = window.sliceProbe();
    const goz = p.bladeY * 0.34 + 3.05, z = p.dist - 8;
    let yeni = null;
    if (p.cut > p0.cut) yeni = window.sliceAll().filter(i => i.cut).pop();
    return {
      state: p.state, dist: p.dist, y: p.bladeY, cut: p.cut, seri: p.streak, toplam: p.total,
      parca: p.shards, kesilen: yeni && yeni.ad,
      kacan: window.sliceAll().filter(i => i.kind === 'fruit' && !i.cut && i.d < p.dist - 1.2).length,
      // Geçilen bir demir kamerayla bıçağın arasında: bıçak görünmüyor,
      // ekran düz kırmızı.
      duvar: window.sliceBars().some(b => {
        const u = b.d - z;
        return u > -0.2 && u < 8 && Math.abs(goz + (p.bladeY - goz) * Math.max(0, u) / 8 - b.y) < b.half;
      }),
    };
  };
};

// ---------------------------------------------------------------------
// Klipler
// ---------------------------------------------------------------------
// `ara` bir kurgu döndürüyor: sahne listesi. Sahne = tohum, bölüm,
// görünüm, kaçıncı kareden başladığı ve her karesinin hızı.
const tur = (pg, s) => pg.evaluate(s => {
  window.__kur(s);
  const iz = [];
  for (let i = 0; i < 1500; i++) {
    const k = window.__kare(1, false, false);
    iz.push(k);
    if (k.state !== 'playing') break;
  }
  return iz;
}, s);
// Kurguyu çizmeden, gerçek hızlarıyla oynat.
const prova = (pg, s) => pg.evaluate(s => {
  window.__kur(s);
  for (let i = 0; i < s.bas; i++) window.__kare(1, false, false);
  return s.hizlar.map(h => window.__kare(h, false, false));
}, s);

// Ağır çekimden normale yumuşak geçiş.
const rampa = (a, b, n) => Array.from({ length: n }, (_, i) => {
  const x = (i + 1) / n; return a + (b - a) * x * x * (3 - 2 * x);
});
const sabit = (h, n) => Array(n).fill(h);

const KLIPLER = [
  {
    id: 'kesim',
    ad: 'Tek kaçırmadan, baştan sona',
    // İlk karede bıçak karpuza değmek üzere; ağır çekimde ikiye ayrılıyor,
    // sonra oyun kendi hızına açılıyor. Son karpuz yine ağır çekimde.
    async ara(pg) {
      let enIyi = null;
      for (let tohum = 1; tohum <= 300; tohum++) {
        const s = { tohum, bolum: 1 };
        const iz = await tur(pg, s);
        const son = iz.at(-1);
        if (son.state !== 'clear' || son.cut < son.toplam) continue;
        // Kasanın kesik yüzünün köşeleri siyah; ağır çekimde göze batıyor.
        const kasasiz = i => !iz.slice(Math.max(0, i - 60), i + 14).some(k => k.kesilen === 'crate');
        const karpuz = iz.flatMap((k, i) => k.kesilen === 'melon' && kasasiz(i) ? [i] : []);
        for (const a of karpuz) for (const b of karpuz) {
          const acilis = [...sabit(0.25, 46), ...rampa(0.25, 1, 24)];
          const onden = 3;                               // kesimden kaç kare önce
          const ilerleme = acilis.reduce((x, y) => x + y, 0);
          const ara = Math.round(b - a + onden - ilerleme) - 3;
          const kapanis = [...rampa(1, 0.3, 8), ...sabit(0.3, 64)];
          const kare = acilis.length + ara + kapanis.length;
          if (a < 40 || kare < 7.5 * FPS || kare > 9.5 * FPS) continue;
          const sahne = { ...s, bas: a - onden, hizlar: [...acilis, ...sabit(1, ara), ...kapanis] };
          const o = await prova(pg, sahne);
          const agir = o.findIndex((k, i) => i > kare - 68 && k.kesilen === 'melon');
          if (!o.slice(0, 40).some(k => k.kesilen === 'melon') || agir < 0 || agir > kare - 54) continue;
          // İki kesim arasındaki en uzun boşluk: orada klip duruyor gibi.
          let bos = 0, su = 0;
          for (const k of o) { su = k.kesilen ? 0 : su + 1; bos = Math.max(bos, su); }
          const kesim = o.filter(k => k.kesilen).length, puan = kesim - bos / 20;
          if (!enIyi || puan > enIyi.puan) enIyi = { puan, sahne };
        }
      }
      return enIyi && [enIyi.sahne];
    },
    kanit(o) {
      const son = o.at(-1), kesim = o.filter(k => k.kesilen).length;
      return { ok: kesim >= 15 && son.kacan === 0 && !o.some(k => k.duvar),
        yazi: `${kesim} kesim, seri ${son.seri}, kaçan ${son.kacan}; en çok ${Math.max(...o.map(k => k.parca))} yarım havada` };
    },
  },
  {
    id: 'demir',
    ad: 'Kapılar yerinde durmuyor',
    // Pencerenin aşağı yukarı kaydığı bölüm; turun son saniyeleri.
    async ara(pg) {
      let enIyi = null;
      for (let tohum = 1; tohum <= 500; tohum++) {
        const s = { tohum, bolum: 36 };
        const iz = await tur(pg, s);
        const son = iz.at(-1);
        if (son.state !== 'clear') continue;
        // Bitiş ekranı klipte yok: orada "reklam izle" düğmesi duruyor.
        const n = Math.min(iz.length - 20, 8.5 * FPS | 0);
        const bas = iz.length - 1 - n;
        const bilgi = await pg.evaluate(() => window.sliceBars().map(b => ({ d: b.d, s: !!b.salinim })));
        const penc = iz.slice(bas);
        const gorulen = bilgi.filter(b => b.d > penc[0].dist);
        const kayan = new Set(gorulen.filter(b => b.s).map(b => b.d)).size;
        const kapi = new Set(gorulen.map(b => b.d)).size;
        // Alçak bir boşluktan geçince kamera demirin arkasında kalıyor ve
        // ekran yarım saniye düz kırmızı. İlk saniyede hiç olmamalı.
        const duvar = penc.filter(k => k.duvar).length;
        if (penc.slice(0, 90).some(k => k.duvar)) continue;
        const oran = son.cut / son.toplam;
        if (kayan < 2 || kapi < 5 || oran < 0.8) continue;
        const puan = kayan * 3 + kapi + oran * 10 - duvar * 0.5;
        if (!enIyi || puan > enIyi.puan)
          enIyi = { puan, sahne: { ...s, bas, hizlar: sabit(1, n), kapi, kayan } };
      }
      return enIyi && [enIyi.sahne];
    },
    kanit(o, sahneler) {
      const son = o.at(-1), [s] = sahneler;
      const gezdi = Math.max(...o.map(k => k.y)) - Math.min(...o.map(k => k.y));
      return { ok: son.state === 'playing' && s.kayan >= 2 && gezdi > 2,
        yazi: `${s.kapi} kapı (${s.kayan} kayan) geçildi, bıçak ${gezdi.toFixed(1)} birim gezdi, ` +
              `${son.cut}/${son.toplam} kesim, çarpmadı, ${o.filter(k => k.duvar).length} karede bıçak demirin arkasında` };
    },
  },
  {
    id: 'bicak',
    ad: 'On iki bıçak',
    // Görünüm tur içinde değişmiyor; klip on iki ayrı turdan kesiliyor.
    async ara(pg) {
      const gor = ['classic', 'ice', 'leaf', 'neon', 'candy', 'katana', 'cleaver', 'saw', 'night', 'flame', 'royal', 'rainbow'];
      const bolum = [2, 6, 10, 14, 18, 22];              // altı yer, sırayla
      const sahneler = [];
      let tohum = 1;
      for (const [i, gorunum] of gor.entries()) {
        for (;; tohum++) {
          if (tohum > 2000) return null;
          const s = { tohum, bolum: bolum[i % 6], gorunum };
          const iz = await tur(pg, s);
          const n = i === gor.length - 1 ? 72 : 44;
          const a = iz.findIndex((k, j) => j > 50 && ['melon', 'orange', 'apple'][i % 3] === k.kesilen &&
            j + n < iz.length && k.seri >= 3 &&
            !iz.slice(j - 6, j + n).some(x => x.duvar) &&
            iz.slice(j, j + n).filter(x => x.kesilen).length >= 2);
          if (a < 0) continue;
          sahneler.push({ ...s, bas: a - 4, hizlar: sabit(1, n) });
          tohum++;
          break;
        }
      }
      return sahneler;
    },
    kanit(o, sahneler) {
      const gor = new Set(sahneler.map(s => s.gorunum)).size;
      return { ok: gor === 12 && !o.some(k => k.duvar) && o.every(k => k.state === 'playing'),
        yazi: `${gor} bıçak, ${o.filter(k => k.kesilen).length} kesim, altı yer` };
    },
  },
];

// ---------------------------------------------------------------------
const liste = secili ? KLIPLER.filter(k => secili.includes(k.id)) : KLIPLER;
if (!liste.length) { console.error('olanlar: ' + KLIPLER.map(c => c.id).join(', ')); process.exit(1); }
if (!existsSync(join(WWW, 'index.html'))) { console.error('Önce: node build-www.mjs'); process.exit(1); }

const srv = createServer((q, r) => {
  const p = q.url === '/' ? '/index.html' : q.url.split('?')[0];
  try {
    const b = readFileSync(join(WWW, p));
    r.writeHead(200, { 'content-type': p.endsWith('.js') ? 'text/javascript' : 'text/html' });
    r.end(b);
  } catch { r.writeHead(404); r.end('no'); }
});
await new Promise(r => srv.listen(0, r));
const browser = await chromium.launch({
  executablePath: '/opt/pw-browsers/chromium',
  args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--hide-scrollbars'],
});
const hatalar = [];
async function sayfaAc() {
  const ctx = await browser.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: KAT, locale: 'en-US' });
  const pg = await ctx.newPage();
  pg.on('pageerror', e => hatalar.push(String(e)));
  await pg.addInitScript(ON_YUKLEME);
  await pg.goto(`http://localhost:${srv.address().port}/`, { waitUntil: 'load', timeout: 90000 });
  await pg.waitForFunction(() => typeof window.sliceProbe === 'function', null, { polling: 200, timeout: 60000 });
  // Doluluk çubuğunun geçişi her karede baştan başlıyor ve geri zıplıyor.
  await pg.addStyleTag({ content: '#bar { transition: none !important }' });
  await pg.evaluate(() => {
    document.getElementById('dOk')?.click();
    for (const s of document.querySelectorAll('.screen')) s.classList.remove('show');
  });
  return pg;
}

let dusen = 0;
const sayfalar = [await sayfaAc()];
for (const klip of liste) {
  console.log(`\n${klip.id} — ${klip.ad}`);
  const bas = Date.now();
  const sahneler = await klip.ara(sayfalar[0]);
  if (!sahneler) { console.log('  DÜŞTÜ — uygun tur bulunamadı'); dusen++; continue; }
  const olcum = [];
  for (const s of sahneler) olcum.push(...await prova(sayfalar[0], s));
  const k = klip.kanit(olcum, sahneler);
  console.log(`  tohum ${sahneler.map(s => s.tohum)} · ${k.yazi} · ${(olcum.length / FPS).toFixed(1)} sn · arama ${(Date.now() - bas) / 1000 | 0} sn`);
  if (!k.ok || hatalar.length) { console.log('  DÜŞTÜ ' + (hatalar[0] || '')); dusen++; continue; }
  if (yalnizBak) continue;

  const dizin = join(TMP, klip.id);
  rmSync(dizin, { recursive: true, force: true });
  mkdirSync(dizin, { recursive: true });
  // İşler: sahne başına en çok 40 karelik dilimler; boşa çıkan sayfa sıradakini alıyor.
  const isler = [];
  let ofset = 0;
  for (const s of sahneler) {
    for (let a = 0; a < s.hizlar.length; a += 40) isler.push({ s, a, b: Math.min(a + 40, s.hizlar.length), ofset });
    ofset += s.hizlar.length;
  }
  while (sayfalar.length < SAYFA) sayfalar.push(await sayfaAc());
  await Promise.all(sayfalar.map(async pg => {
    for (let is; (is = isler.shift());) {
      await pg.evaluate(({ s, a }) => {
        window.__kur(s);
        const n = s.bas + a;
        for (let i = 0; i < n; i++) window.__kare(i < s.bas ? 1 : s.hizlar[i - s.bas], false, n - i < 180);
      }, is);
      for (let i = is.a; i < is.b; i++) {
        const ciz = (is.ofset + i) % ornek === 0;
        const k = await pg.evaluate(([h, ciz]) => window.__kare(h, ciz, true), [is.s.hizlar[i], ciz]);
        const beklenen = olcum[is.ofset + i];
        // Saat başka bir andan başladığı için son hane oynayabiliyor.
        if (Math.abs(k.dist - beklenen.dist) > 0.03 || Math.abs(k.y - beklenen.y) > 0.03 || Math.abs(k.cut - beklenen.cut) > 1)
          hatalar.push(`kare ${is.ofset + i} provadan ayrıldı`);
        if (ciz) await pg.screenshot({ path: join(dizin, String(is.ofset + i).padStart(5, '0') + '.jpg'), type: 'jpeg', quality: 95 });
      }
    }
  }));
  if (hatalar.length) { console.log('  DÜŞTÜ ' + hatalar[0]); dusen++; continue; }
  if (ornek > 1) { console.log(`  örnek kareler: ${dizin}`); continue; }

  mkdirSync(OUT, { recursive: true });
  const mp4 = join(OUT, `${klip.id}.mp4`);
  const r = spawnSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', String(FPS), '-i', join(dizin, '%05d.jpg'),
    '-vf', 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709',
    '-c:v', 'libx264', '-preset', 'slow', '-crf', '20', '-movflags', '+faststart', '-an', mp4], { encoding: 'utf8' });
  if (r.status !== 0) { console.log('  ffmpeg düştü:\n' + r.stderr); dusen++; continue; }
  console.log(`  klip çıktı: ${mp4} · ${(Date.now() - bas) / 1000 | 0} sn sürdü`);
}
await browser.close();
srv.close();
process.exitCode = dusen ? 1 : 0;
