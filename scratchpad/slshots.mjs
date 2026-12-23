// Slice Rush'ın mağaza görselleri, gerçek oynanıştan.
//
//   node build-www.mjs && node scratchpad/slshots.mjs
import { chromium } from '/opt/node22/lib/node_modules/playwright/index.mjs';
import { createServer } from 'http';
import { readFileSync, mkdirSync } from 'fs';
import { spawnSync } from 'child_process';

const ROOT = '/home/user/holegame';
const OUT = `${ROOT}/slicer/store`;
mkdirSync(OUT, { recursive: true });
mkdirSync(`${OUT}/tablet`, { recursive: true });

const srv = createServer((req, res) => {
  const p = req.url === '/' ? '/index.html' : req.url.split('?')[0];
  try {
    const b = readFileSync(ROOT + '/www-slicer' + p);
    res.writeHead(200, { 'content-type': p.endsWith('.js') ? 'text/javascript' : 'text/html' });
    res.end(b);
  } catch { res.writeHead(404); res.end('no'); }
}).listen(8145);

const browser = await chromium.launch({
  executablePath: '/opt/pw-browsers/chromium', args: ['--use-gl=swiftshader'] });

// Duraklatmak yarımları durdurmuyor: savrulmaya devam edip kareden
// çıkıyorlar. `__don` doluyken oyun hep aynı anı alıyor, yani dt sıfır.
const saat = () => {
  const asil = window.requestAnimationFrame.bind(window);
  window.requestAnimationFrame = f => asil(t => { window.__an = window.__don ?? t; f(window.__an); });
};

// Autopilot'u belli bir koşula kadar sür, sonra turu dondur.
//
// Kare beklemeden adımlanıyor (`sliceStep`): konteynerde bir kare yarım
// saniyeye yaklaşıyor ve gerçek zamanda sürmek koşulu kaçırıyordu. Donmazsa
// yazı eklenirken oyun akmaya devam ediyor ve kare başka bir anı gösteriyor.
//
// Koşulun okudukları: `onde` ve `arka` en yakın demirin önde ve arkada kaç
// birim olduğu, `taze` son kesimden beri geçen adım, `son` kesilenin
// adı (ilk karede karpuz: içi en okunan o). `arka` şart: kamera
// bıçağın gerisinde ve yeni geçilen demir merceği kaplıyor (ilk çekimde iki
// kare düz kırmızı duvar çıktı). Tahta rastgele; koşul tutmazsa yeniden kuruluyor.
const drive = (pg, kosul, max = 4000) => pg.evaluate(async ([k, max]) => {
  const f = new Function('p', 'onde', 'arka', 'taze', 'son', 'return ' + k);
  window.sliceDrawOff(true);
  let p = window.sliceProbe(), oldu = false;
  const lvl = p.level;
  for (let t = 0; t < 60 && !oldu; t++) {
    if (t) { if (k === 'false') break; window.sliceStart(lvl); p = window.sliceProbe(); }
    let taze = 999;
    for (let i = 0; i < max && p.state === 'playing'; i++) {
      const kes = p.cut;
      window.sliceAutoPlay();
      p = window.sliceStep(1 / 60);
      taze = p.cut > kes ? 0 : taze + 1;
      const son = taze === 7 ? window.sliceAll().filter(x => x.cut).pop()?.ad : '';
      const fark = window.sliceBars().map(b => b.d - p.dist);
      const onde = Math.min(999, ...fark.filter(x => x > 0));
      const arka = Math.min(999, ...fark.filter(x => x <= 0).map(x => -x));
      if (f(p, onde, arka, taze, son)) { oldu = true; break; }
    }
  }
  if (!oldu && k !== 'false') throw new Error('kare koşulu tutmadı: ' + k);
  document.getElementById('hint').classList.remove('show');
  if (p.state === 'playing') {
    document.getElementById('pauseBtn').click();
    document.getElementById('pause').classList.remove('show');
    document.getElementById('hud').classList.add('show');
    document.getElementById('barWrap').classList.add('show');
  }
  window.__don = window.__an;
  window.sliceDrawOff(false);
  return p;
}, [kosul, max]);

const SHOTS = [
  { name: '1-cut', lvl: 4, cap: 'Cut it clean in half',
    run: pg => drive(pg, 'p.cut >= 3 && son === "melon" && taze === 7 && onde > 18 && arka > 14') },
  { name: '2-combo', lvl: 6, look: 'katana', cap: 'Cut without missing, grow the combo',
    run: async pg => {
      const p = await drive(pg, 'p.streak >= 9 && taze === 7 && onde > 18 && arka > 14');
      // kombo yazısı görünürken yakala
      await pg.evaluate(() => {
        const el = document.getElementById('combo');
        el.textContent = 'x' + window.sliceProbe().streak;
        el.style.opacity = '1';
        el.style.transform = 'translate(-50%,-50%) scale(1.1)';
      });
      return p;
    } },
  // Demire yapışık bir kare kırmızı bir duvardan ibaret. Bir engelin
  // ilerisini, aradaki boşluk görünürken yakala.
  // Koşul "34 birim ilerle"ydi ve bıçağın demirin yüzüne yapışıp
  // yapışmadığına bakmıyordu: çekilen kare ekranın alt yarısı düz kırmızı
  // bir duvar oldu, ve altında "kırmızı demirlere çarpma" yazıyordu.
  // Demir **görünmeli** ama merceği kaplamamalı — en yakın demir sekiz ile
  // yirmi birim arasındayken yakalanıyor.
  { name: '3-bars', lvl: 9, cap: 'Do not hit the red bars',
    run: pg => drive(pg, 'p.dist > 30 && onde >= 8 && onde <= 14 && arka > 14') },
  // drive() oyun bittiği anda dönüyor — 'clear' beklemek yetmiyor, çarpınca
  // da dönüyor ve kare "üç yıldız al" başlığıyla çarpma ekranını gösteriyordu.
  // Bitene kadar tekrar dene.
  { name: '4-clear', lvl: 2, cap: 'Cut everything, take three stars',
    run: async pg => {
      for (let k = 0; k < 6; k++) {
        const p = await drive(pg, 'false');
        if (p.state === 'clear') { await pg.waitForTimeout(400); return p; }
        await pg.evaluate(() => window.sliceStart(2));
        await pg.waitForTimeout(300);
        await pg.evaluate(() => document.getElementById('hint').classList.remove('show'));
      }
      return null;
    } },
  { name: '5-blades', lvl: 1, cap: 'Earn coins, buy a longer blade',
    run: async pg => {
      await pg.evaluate(() => { window.sliceGive(4000); });
      await pg.evaluate(() => document.getElementById('shopBtn').click());
      await pg.waitForTimeout(300);
      return null;
    }, menu: true },
  // Sayı yazmıyor: bölümler tükenmiyor, buildCourse(n) her n için parkur
  // üretiyor. Testler 1-15 arasını ölçtüğü için bir ara "on beş bölüm"
  // yazılmıştı — mağazada tutulmayacak bir söz olurdu.
  // Bölüm haritasının yerine geçti: Play sekiz kareden fazlasını almıyor ve
  // "yarın gel" diyen tek ekran bu. Yarısı açık bir koleksiyonla çekiliyor.
  { name: '6-looks', lvl: 1, cap: 'Daily courses, new looks to collect',
    seed: {
      slicerush_level: '14',
      slicerush_stars: JSON.stringify({ 1: 3, 2: 3, 3: 3, 4: 3, 5: 2 }),
      slicerush_chal: JSON.stringify({ sayi: 10, son: 1, gun: 1 }),
      slicerush_look: '"flame"',
      slicerush_looksSeen: JSON.stringify(['classic', 'ice', 'neon', 'cleaver', 'katana', 'flame', 'leaf']),
    },
    run: async pg => {
      await pg.evaluate(() => document.getElementById('looksBtn').click());
      await pg.waitForTimeout(400);
      return null;
    }, menu: true },
  // Hedef ekranı: mağazada "burada toplanacak bir şey var" diyen tek kare.
  // İlerleme göstermek, tür içindeki rakiplerin ayrıştığı yer (PAZAR.md).
  { name: '7-goals', lvl: 1, cap: 'Goals that pay you back',
    seed: {
      slicerush_level: '14',
      slicerush_combo: '12',
      slicerush_coins: '1450',
      slicerush_blades: JSON.stringify([0, 1]),
      slicerush_stars: JSON.stringify({ 1:3, 2:3, 3:2, 4:3, 5:2, 6:3, 7:1, 8:2, 9:3, 10:2, 11:3, 12:1, 13:2 }),
      slicerush_stats: JSON.stringify({ cuts: 412, runs: 24, cleared: 18, coins: 1450 }),
    },
    run: async pg => {
      await pg.evaluate(() => document.getElementById('goalsBtn').click());
      await pg.waitForTimeout(400);
      return null;
    }, menu: true },
  // Yeni oyuncunun menüsünde günün parkuru yok; ilerlemiş kayıtla çekiliyor.
  { name: '8-menu', lvl: 1, cap: null,
    seed: {
      slicerush_level: '9', slicerush_combo: '18', slicerush_coins: '1850',
      slicerush_stars: JSON.stringify({ 1: 3, 2: 3, 3: 2, 4: 3, 5: 2, 6: 3, 7: 1, 8: 2 }),
      slicerush_looksSeen: JSON.stringify(['classic', 'leaf']),
    }, run: async () => null, menu: true },
];

// `--only=1-cut,3-bars`: hepsini değil yalnızca adı geçenleri çek.
const yalniz = (process.argv.find(a => a.startsWith('--only=')) || '').slice(7).split(',').filter(Boolean);
async function shoot(dir, w, h, scale) {
  for (const s of SHOTS.filter(s => !yalniz.length || yalniz.includes(s.name))) {
    const pg = await browser.newPage({
      viewport: { width: w / scale, height: h / scale }, deviceScaleFactor: scale });
    const errs = [];
    pg.on('pageerror', e => errs.push(String(e)));
    // Kayıt sıfırlanıyor; bir kare ilerlemiş bir kayıt istiyorsa onu
    // `seed` ile sayfa açılmadan önce yazıyor. Sonradan localStorage'a
    // yazmak işe yaramıyor: oyun değerleri açılışta okuyup kendi
    // değişkenlerinde tutuyor.
    await pg.addInitScript(saat);
    await pg.addInitScript(seed => {
      localStorage.clear();
      // Mağaza kareleri mevsimden bağımsız: Aralık'ta çekilen kar Mart'ta
      // yalan olur.
      window.slYilbasi = false;
      for (const [k, v] of Object.entries(seed || {})) localStorage.setItem(k, v);
    }, s.seed || null);
    await pg.goto('http://localhost:8145/', { waitUntil: 'load' });
    await pg.waitForFunction(() => typeof window.sliceProbe === 'function', null, { timeout: 30000 });
    await pg.waitForTimeout(400);
    // Günlük ödül penceresi açılışta kendini gösteriyor ve her karenin
    // üstünde duruyor. Kapatılmazsa yedi görselin yedisi de oyunu değil
    // pencereyi gösteriyor.
    if (await pg.isVisible('#dOk')) { await pg.click('#dOk'); await pg.waitForTimeout(250); }
    if (!s.menu) {
      await pg.evaluate(([n, look]) => { if (look) window.sliceLook(look); window.sliceStart(n); }, [s.lvl, s.look]);
      // the hint band would be in half the frames
      await pg.evaluate(() => document.getElementById('hint').classList.remove('show'));
    }
    await s.run(pg);
    await pg.waitForTimeout(1500);
    if (s.cap) {
      await pg.evaluate(text => {
        const d = document.createElement('div');
        d.style.cssText = `position:fixed;left:0;right:0;top:0;z-index:99;
          padding:calc(env(safe-area-inset-top,0px) + 76px) 20px 26px;
          font-size:27px;font-weight:900;line-height:1.25;letter-spacing:-.4px;
          font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;
          color:#fff;text-align:center;
          text-shadow:0 3px 14px rgba(0,0,0,.9), 0 1px 0 rgba(0,0,0,.7);
          background:linear-gradient(180deg,rgba(20,12,38,.9),rgba(20,12,38,0));
          pointer-events:none;`;
        d.textContent = text;
        document.body.appendChild(d);
      }, s.cap);
      await pg.waitForTimeout(120);
    }
    await pg.screenshot({ path: `${dir}/${s.name}.png` });
    console.log(`  ${dir.split('/').pop()}/${s.name}.png`, errs.length ? 'HATA: ' + errs[0] : '');
    await pg.close();
  }
}

await Promise.all([shoot(OUT, 1080, 1920, 2), shoot(`${OUT}/tablet`, 1440, 2560, 2)]);

// --- öne çıkan grafik ---
const pg = await browser.newPage({ viewport: { width: 1024, height: 500 }, deviceScaleFactor: 2 });
await pg.addInitScript(saat);
await pg.addInitScript(() => { localStorage.clear(); window.slYilbasi = false; });
await pg.goto('http://localhost:8145/', { waitUntil: 'load' });
await pg.waitForFunction(() => typeof window.sliceProbe === 'function', null, { timeout: 30000 });
await pg.waitForTimeout(400);
if (await pg.isVisible('#dOk')) { await pg.click('#dOk'); await pg.waitForTimeout(250); }
await pg.evaluate(() => window.sliceStart(5));
await drive(pg, 'p.cut >= 3 && taze === 7 && onde > 18 && arka > 14');
await pg.waitForTimeout(1500);
await pg.evaluate(() => {
  for (const id of ['hud', 'barWrap', 'hint', 'combo']) {
    const e = document.getElementById(id);
    if (e) e.style.display = 'none';
  }
  const d = document.createElement('div');
  d.style.cssText = `position:fixed;inset:0;z-index:99;pointer-events:none;
    display:flex;align-items:center;padding-left:56px;
    background:linear-gradient(90deg,rgba(20,12,38,.93) 0%,rgba(20,12,38,.6) 40%,rgba(20,12,38,0) 62%);
    font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;`;
  d.innerHTML = `<div style="max-width:430px">
      <div style="font-size:66px;font-weight:900;line-height:.98;color:#fff;
                  letter-spacing:-2px;text-shadow:0 5px 24px rgba(0,0,0,.85)">SLICE<br>
        <span style="color:#8fe4ff">RUSH</span></div>
      <div style="margin-top:18px;font-size:21px;font-weight:800;line-height:1.4;
                  color:#cfd4e2;text-shadow:0 2px 10px rgba(0,0,0,.9)">
        One finger, one axis<br>
        <span style="color:#ffd23f">Cut everything, miss the bars</span></div>
    </div>`;
  document.body.appendChild(d);
});
await pg.waitForTimeout(200);
await pg.screenshot({ path: '/tmp/slfeature-2x.png' });
await browser.close();
srv.close();

// Pillow, yoldaki `python3`'te (3.11) değil `/usr/bin/python3`'te (3.13)
// duruyor. Yol adıyla çağrılınca `ModuleNotFoundError` veriyor, betik onu
// yazdırıp **sıfır kodla** çıkıyordu: öne çıkan grafik ve ikon hiç
// üretilmemiş oluyor ve çıktı "hazır" diyor. Aynı tuzak Motor Works'ün
// kare betiğinde de vardı.
const r = spawnSync('/usr/bin/python3', ['-c', `
from PIL import Image
Image.open('/tmp/slfeature-2x.png').convert('RGB') \\
  .resize((1024, 500), Image.LANCZOS).save('${OUT}/feature-1024x500.png')
Image.open('${ROOT}/slicer/assets/icon-only.png') \\
  .resize((512, 512), Image.LANCZOS).save('${OUT}/icon-512.png')
print('feature-1024x500.png + icon-512.png')
`], { encoding: 'utf8' });
process.stdout.write(r.stdout || '');
process.stderr.write(r.stderr || '');
// Sessiz başarısızlık burada bitiyor: ölçek adımı düşerse betik de düşsün.
if (r.status !== 0) {
  console.error('\nölçekleme başarısız — öne çıkan grafik ve ikon üretilmedi');
  process.exitCode = 1;
}
