// Fruit Hole'un mağaza ekran görüntüleri, gerçek oynanıştan.
//
//   node build-www.mjs && node fruithole/make-shots.mjs
//   -> fruithole/store/*.png ve fruithole/store/tablet/*.png
//   node fruithole/make-shots.mjs --sevgi
//   -> aynısı Sevgililer Günü bölümlerinden, fruithole/store/sevgi/ altına
//   node fruithole/make-shots.mjs --dil=tr    (ya da es, pt)
//   -> sıradan set o dilde, fruithole/store/dil/<dil>/ altına. Oyun da o dilde
//      açılıyor, yani yalnızca alttaki yazı değil ekranın içi de çevrili.
//
// Elde çekilmiş bir set vardı ve meyveler voxel olunca hepsi bir anda oyunu
// göstermez oldu. Bunun bir betik olmasının sebebi bu: görünüm her
// değiştiğinde yedi kareyi yeniden çekmek bir komut olmalı.
//
// Kareler oyunun kendisinden alınıyor, çizilmiyor. Delik büyütülmüş kare
// için de gerçekten oynanıyor — parmak sürükleniyor, tarlada bir yol
// açılıyor — çünkü "büyümüş delik" temiz zemin demek ve temiz zemini ancak
// oynayarak elde edersin.

import { chromium } from '/opt/node22/lib/node_modules/playwright/index.mjs';
import { createServer } from 'http';
import { readFileSync, mkdirSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, '..');
const WWW = join(ROOT, 'www-fruithole');
// Etkinlik kareleri ayrı klasöre: şubat bitince mağazaya sıradan set döner.
const SEVGI = process.argv.includes('--sevgi');
// Tarayıcının dili her çekimde açıkça veriliyor: oyun onu okuyor, ve Türkçe
// bir makinede İngilizce set Türkçe çıkıyordu.
const DIL = (process.argv.find(a => a.startsWith('--dil=')) || '--dil=en').slice(6);
const YEREL = { en: 'en-US', tr: 'tr-TR', es: 'es-ES', pt: 'pt-BR' }[DIL];
if (!YEREL) throw new Error(`--dil: bilinmeyen dil "${DIL}"`);
if (SEVGI && DIL !== 'en') throw new Error('--sevgi yalnızca İngilizce çekiliyor');
const OUT = SEVGI ? join(HERE, 'store', 'sevgi')
  : DIL === 'en' ? join(HERE, 'store') : join(HERE, 'store', 'dil', DIL);
const PORT = Number((process.argv.find(a => a.startsWith('--port=')) || '--port=8185').slice(7));

mkdirSync(OUT, { recursive: true });
mkdirSync(join(OUT, 'tablet'), { recursive: true });

const srv = createServer((req, res) => {
  const p = req.url === '/' ? '/index.html' : req.url.split('?')[0];
  try {
    const b = readFileSync(join(WWW, p));
    res.writeHead(200, { 'content-type': p.endsWith('.js') ? 'text/javascript' : 'text/html' });
    res.end(b);
  } catch { res.writeHead(404); res.end('no'); }
}).listen(PORT);

const browser = await chromium.launch({
  executablePath: '/opt/pw-browsers/chromium',
  args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'],
});

// Parmağı bir yöne bas ve tut. Oyun sanal joystick kullanıyor: basılan nokta
// merkez, sürüklenen nokta yön. Yani tek bir move yetmiyor, basılı kalması
// gerekiyor.
async function sweep(pg, w, h, legs) {
  await pg.mouse.move(w / 2, h / 2);
  await pg.mouse.down();
  for (const [dx, dy, ms] of legs) {
    await pg.mouse.move(w / 2 + dx, h / 2 + dy);
    await pg.waitForTimeout(ms);
  }
  await pg.mouse.up();
}

// Sıra önemli: Play arama sonucunda ilk iki-üç görseli gösteriyor, ve
// indirme kararını çoğunlukla onlar veriyor. Bir süre ilk sırada menü
// duruyordu — başlık, bir "10. bölümde açılır" uyarısı ve bir Play düğmesi.
// Yani en değerli slot oyunun ne olduğunu hiç göstermiyordu. Oynanış öne
// alındı, menü aşağı indi.
// Oynanış görselleri bölümü **düzenin adıyla** istiyor, numarasıyla değil.
//
// Numaralar bir kez kaydı: beş yeni düzen eklenince 8. bölüm Snow Day
// olmaktan çıktı, 9. bölüm de voxel tahtası olmaktan. Dosya yine çalışıyor,
// yine sekiz resim üretiyordu — sadece "3-snow.png" artık karı göstermiyordu
// ve bunu ancak resme bakan biri fark edebilirdi. Adla arandığında düzen
// nereye taşınırsa taşınsın doğru tahta bulunuyor, bulunamazsa gürültüyle
// duruyor.
//
// Öteki dillerin yazıları (`store/listing-oneri-diller.md`). `#` yerine
// İngilizcedeki gibi oyundan okunan sayı geliyor.
const CEVIRI = {
  tr: { '1-play': 'Meyveleri yut. Büyü.', '2-picture': 'Tek resim, # parça',
        '3-place': 'Her bölüm yeni bir yer', '4-grown': 'Minik başla. Dev bitir.',
        '5-rival': 'Rakip deliği yen', '8-collection': 'Bulunacak # nesne' },
  es: { '1-play': 'Traga frutas. Crece.', '2-picture': 'Una imagen, # piezas',
        '3-place': 'Cada nivel, otro lugar', '4-grown': 'Empieza mini. Acaba enorme.',
        '5-rival': 'Vence al agujero rival', '8-collection': '# objetos por encontrar' },
  pt: { '1-play': 'Engula frutas. Cresça.', '2-picture': 'Uma imagem, # peças',
        '3-place': 'Cada fase, um novo lugar', '4-grown': 'Comece mini. Termine enorme.',
        '5-rival': 'Vença o buraco rival', '8-collection': '# objetos para encontrar' },
};
const SIRADAN = [
  // İlk kare **büyümüş** bir delik ve kalabalık bir tahta. 29 Aralık'a kadar
  // burada Pyramid vardı: ekranın alt yarısı meyvenin rengindeki boş kum,
  // delik de "Size 1", yani arama sonucundaki küçük resimde görünmüyordu.
  // Cubes'un yeşil zemininde dört meyvenin dördü de ayrılıyor.
  { name: '1-play', pattern: 'Cubes', cap: 'Swallow fruit. Grow bigger.',
    play: async (pg, w, h) => {
      await pg.evaluate(() => window.fruitHoleSetSize(0.6));
      await sweep(pg, w, h, [[0, -260, 4000], [80, -120, 900]]);
    } },
  // Resim tahtası, ve ikinci sırada.
  //
  // Sekiz görselin sekizi de ızgara düzeniydi. Oyunun en ayırt edici şeyi —
  // 1440 ile 1848 parça arasında, meyveyle çizilmiş bir resim — mağazada
  // hiç görünmüyordu. Play aramada ilk iki-üç kareyi gösteriyor ve kurulum
  // kararının çoğu orada veriliyor; rakiplerin ilk karesinde mısır koçanı,
  // oyuncak ayı, Eyfel Kulesi var, bizimkilerde meyve ızgarası.
  //
  // Mantar (3. bölüm, kumsal) seçildi, üç resim denendikten sonra. Dondurma
  // da okunuyor ama zemini kahverengi toprak; mantarın kumsalında üstte ve
  // altta turkuaz deniz şeritleri var ve onlar kadrajın boşluğunu
  // dolduruyor. Kamera ortografik ve ekran dar: resim genişlikten sınırlı,
  // yani dikeyde her hâlükârda yer artıyor — o yerin ne olduğu önemli.
  //
  // 3. bölüm olması ayrıca dürüst: bu kare "ilerde bir yerde" değil, oyunun
  // ilk beş dakikasında görülen bir şey.
  { name: '2-picture', level: 3, kind: 'resim', fit: true,
    cap: async pg => {
      const n = await pg.evaluate(() => window.fruitHoleWhere().total);
      return `One picture, ${n.toLocaleString('en-US')} pieces`;
    } },
  // Adı da değişti: `3-snow` kar demekti ve kare artık karda değil. Yanlış
  // adlandırılmış bir dosya, bir sonraki bakanı yanıltacak tek şey.
  //
  // Condor (Nazca) idi: kahverengi zemin, koyu kare, ve kuşun şekli bu
  // yakınlıktan okunmuyordu. Lale tarlasının şeritleri tek bakışta bir yer.
  { name: '3-place', pattern: 'Comb', cap: 'Every level, a new place',
    play: async (pg, w, h) => {
      await pg.evaluate(() => window.fruitHoleSetSize(0.35));
      await sweep(pg, w, h, [[0, -140, 2500]]);
    } },
  // Patches idi; düzen sırası değişince 43. bölüme, yani bir resim tahtasına
  // düştü ve araç durdu. Star (Fiesta) açık renk çini zeminde: dört meyve de
  // ayrılıyor ve ilk karenin yeşiline benzemiyor.
  { name: '4-grown', pattern: 'Star', cap: 'Start tiny. End huge.',
    play: async (pg, w, h) => {
      await pg.evaluate(() => window.fruitHoleSetSize(0.75));
      await sweep(pg, w, h, [[0, -120, 900], [110, -60, 900], [0, 120, 700]]);
    } },
  // Rakip delik. Yerinde sipariş görevi vardı: koyu asfaltta altı kule, ve
  // kural yalnızca köşedeki sayaçta yazıyordu. Rakip ise tek karede
  // anlaşılıyor ve benzer oyunların sayfalarında öne çıkarılmıyor. Rakip
  // dolaşıyor: kadraja girene kadar çizimsiz ona doğru sürülüyor (çizimliyken
  // kovalamaca bir dakika sürüyor ve tahta boşalıyordu), girmezse çekim düşüyor.
  // 52 (Cross, 459 parça): rakibin ilk bölümü 31'de kadrajın ortası boş kalıyordu.
  { name: '5-rival', level: 52, kind: 'ızgara', cap: 'Beat the rival hole',
    play: async (pg, w, h) => {
      await pg.evaluate(() => { window.fruitHoleSetSize(0.2); window.fruitHoleDrawOff(true); });
      await pg.mouse.move(w / 2, h / 2);
      await pg.mouse.down();
      let d = Infinity;
      for (let i = 0; i < 150 && d > 4.5; i++) {
        const y = await pg.evaluate(() => {
          const v = window.fruitHoleRival(), me = window.fruitHoleWhere();
          return v.var ? { x: v.x - me.x, z: v.z - me.z } : null;
        });
        if (!y) throw new Error('5-rival: tahtada rakip yok');
        d = Math.hypot(y.x, y.z);
        await pg.mouse.move(w / 2 + y.x / d * 200, h / 2 + y.z / d * 200);
        await pg.waitForTimeout(120);
      }
      await pg.mouse.up();
      await pg.evaluate(() => window.fruitHoleDrawOff(false));
      if (d > 4.5) throw new Error(`5-rival: rakip kadraja girmedi (${d.toFixed(1)})`);
    } },
  // Menü, boş bir cüzdanla değil. localStorage temizlendiği için sayaçlar
  // sıfır çıkıyordu ve mağaza görselinde sıfır, oyunun bitmemiş olduğunu
  // ima ediyor — oysa orada görülmesi gereken şey birkaç bölüm oynamış bir
  // oyuncunun gördüğü ekran.
  // Alt yazı yok: menüde ekranın altı Play düğmesi ve gezinme çubuğu, ve
  // yazı şeridi tam onların üstüne biniyordu. Menünün zaten kendi yazısı var.
  //
  // Yıldızlar da tohumlanıyor. Sadece bölüm 12 verilince menüdeki şerit
  // "0 stars collected — everything unlocked" diyordu: 12. bölümdeki bir
  // oyuncunun sıfır yıldızı olamaz, ve kendi içinde çelişen bir cümle
  // mağaza görselinde oyunun bozuk olduğunu düşündürür.
  { name: '6-menu', level: 12, menu: true,
    purse: { berry: 4820, lychee: 3960, banana: 5140, melon: 2730 },
    stars: Object.fromEntries(Array.from({ length: 11 }, (_, i) => [i + 1, i < 6 ? 3 : 2])) },
  { name: '7-skins', level: 12, screen: 'upgBtn' },
  // Koleksiyon, ilk turu bitirmiş bir oyuncununki (60. bölüm): her yerden
  // geçmiş, her üç nesneden ikisini bulmuş. 12. bölümün koleksiyonuydu ve
  // ekran neredeyse tamamen siluetti: "bulunacak çok şey var" yerine "boş".
  // Kimlikler oyundan okunuyor, elle yazılmış bir liste değil.
  { name: '8-collection', level: 60, screen: 'goalsBtn', found: 'ucte-iki',
    cap: async pg => `${await pg.evaluate(() => window.fruitHoleCollection().total)} things to find`,
    after: async pg => {
      await pg.click('#collBtn');
      // Küçük resimler tek geçişte üretiliyor; GPU'suz konteynerde bu
      // birkaç saniye sürüyor ve erken çekilen görsel boş kutular oluyor.
      await pg.waitForFunction(() => window.fruitHoleCollection().thumbs > 0, null, { timeout: 90000 });
      await pg.waitForTimeout(600);
    } },
];

// Sevgililer Günü kareleri. Sıradan setin **ilk üçünün** yerine geçmek için:
// arama sonucunda görünen onlar. Yazılarda tarih ve "sınırlı süre" yok; Play
// mağaza görsellerinde süreye bağlı çağrı istemiyor.
const SEVGI_KARELER = [
  { name: '1-heart', level: 3, kind: 'resim', fit: true, cap: 'Swallow a whole heart' },
  // Yazı tek tek nesne adı vermiyor: hangisinin kadraja geleceği rastgele,
  // ilk çekimde "Love letters?" diyen karede tek mektup yoktu.
  // 27. bölüm (Cubes): kalpli ızgaraların en kalabalığı, 474 parça.
  { name: '2-field', level: 27, kind: 'ızgara', cap: 'A field of hearts, one hungry hole',
    play: async (pg, w, h) => {
      await pg.evaluate(() => window.fruitHoleSetSize(0.45));
      await sweep(pg, w, h, [[0, -260, 5000], [80, -120, 900]]);
    } },
  { name: '3-skin', level: 11, kind: 'ızgara', skin: 'love', cap: 'Win 5 heart levels, keep this hole',
    play: async (pg, w, h) => {
      await pg.evaluate(() => window.fruitHoleSetSize(0.75));
      await sweep(pg, w, h, [[0, -200, 4000]]);
    } },
];
// `--only=2-field` ya da `--only=1-play,4-grown`: birkaç kareyi yeniden çekmek
// için. `--port` ile iki çekim yan yana koşabiliyor.
const TEK = (process.argv.find(a => a.startsWith('--only=')) || '').slice(7);
const SHOTS = (SEVGI ? SEVGI_KARELER : SIRADAN).filter(s => !TEK || TEK.split(',').includes(s.name));
if (!SHOTS.length) throw new Error(`--only: bilinmeyen kare "${TEK}"`);

// Düzen adı -> bölüm numarası. Oyunun kendi sırasından okunuyor.
async function levelIndex() {
  const pg = await browser.newPage({ viewport: { width: 412, height: 915 } });
  await pg.goto(`http://localhost:${PORT}/`, { waitUntil: 'load' });
  await pg.waitForFunction(() => typeof window.fruitHoleThemeTable === 'function', null,
    { timeout: 25000 });
  const order = await pg.evaluate(() => window.fruitHoleThemeTable().order);
  // Çözülen bölümün tahtası gerçekten o düzen mi?
  //
  // Düzen adıyla istemek bölüm numarasının eskimesini çözüyor ama ikinci bir
  // eskime var: resim, şerit ve bulmaca tahtaları tahtayı **desenden değil
  // bölüm numarasından** alıyor. Bir düzen o yuvalardan birine kayarsa görsel
  // yine üretiliyor — ama içinde istenen düzen yok.
  //
  // Tam olarak oldu: bölüm sırası kırk sekiz düzene göre yeniden kurulduğunda
  // `Walls` 48'e (bulmaca) düştü ve `3-snow.png` bir bulmaca tahtası
  // gösterecekti, altındaki yazı "Every level is a shape — and a place"
  // derken. `make-clips.mjs` aynı güvenceyi taşıyor; ikisi de mağazaya giden
  // dosya üretiyor.
  const tahta = await pg.evaluate(o => o.map((_, i) => window.fruitHoleProbe(i + 1).kind), order);
  await pg.close();
  const map = {};
  order.forEach((name, i) => { if (!(name in map)) map[name] = i + 1; });
  for (const s of SHOTS) {
    if (s.pattern && !map[s.pattern]) {
      throw new Error(`düzen bulunamadı: ${s.pattern} — oyundakiler: ${order.join(', ')}`);
    }
    if (s.pattern && tahta[map[s.pattern] - 1] !== 'ızgara') {
      throw new Error(`${s.name}: ${s.pattern} düzeni ${map[s.pattern]}. bölümde ve o bölüm ` +
        `bir ${tahta[map[s.pattern] - 1]} tahtası — düzen görselde hiç görünmüyor.`);
    }
  }
  return map;
}
const LEVEL_OF = await levelIndex();
// `found: 'ucte-iki'`: her yerin nesnelerinden üçte ikisi, oyunun listesinden.
{
  const pg = await browser.newPage();
  await pg.goto(`http://localhost:${PORT}/`, { waitUntil: 'load' });
  await pg.waitForFunction(() => window.fruitHoleCollection, null, { timeout: 30000 });
  const gr = await pg.evaluate(() => window.fruitHoleCollection().groups);
  await pg.close();
  for (const s of SHOTS) if (s.found === 'ucte-iki') s.found = gr.flatMap(g => g.ids.filter((_, i) => i % 3 !== 1));
}

async function shoot(dir, width, height, scale) {
  const w = width / scale, h = height / scale;
  for (const s of SHOTS) {
    if (s.pattern) s.level = LEVEL_OF[s.pattern];
    const pg = await browser.newPage({
      viewport: { width: w, height: h }, deviceScaleFactor: scale, locale: YEREL });
    const errs = [];
    pg.on('pageerror', e => errs.push(String(e)));
    await pg.addInitScript(a => {
      localStorage.clear();
      localStorage.setItem('fruithole_level', a.level);
      if (a.purse) localStorage.setItem('fruithole_currency', JSON.stringify(a.purse));
      if (a.stars) localStorage.setItem('fruithole_stars', JSON.stringify(a.stars));
      if (a.skin) localStorage.setItem('fruithole_skins', JSON.stringify({ active: a.skin, owned: ['classic', a.skin] }));
      window.fhSevgi = a.sevgi; window.fhYilbasi = false; window.fhBahar = false;
      if (a.found) localStorage.setItem('fruithole_found', JSON.stringify(a.found));
    }, { level: String(s.level || 1), purse: s.purse || null, stars: s.stars || null,
         found: s.found || null, skin: s.skin || null, sevgi: SEVGI });
    await pg.goto(`http://localhost:${PORT}/`, { waitUntil: 'load' });
    await pg.waitForFunction(() => typeof window.fruitHoleProbe === 'function', null, { timeout: 30000 });
    const acik = await pg.evaluate(() => document.documentElement.lang);
    if (!acik.startsWith(DIL)) throw new Error(`oyun "${acik}" dilinde açıldı, "${DIL}" bekleniyordu`);
    // Günlük ödül penceresi ilk açılışta her şeyin önüne geliyor.
    await pg.waitForSelector('#dailyBtn', { state: 'visible', timeout: 8000 }).catch(() => {});
    await pg.evaluate(() => { const d = document.getElementById('dailyBtn'); if (d) d.click(); });
    await pg.waitForSelector('#playBtn', { state: 'visible', timeout: 20000 });
    // Sürüm yazısı geliştirici için var ("güncelleme indi mi"). Mağaza
    // görselinde işi yok: gürültü, ve çekildiği andaki numarayı sonsuza
    // kadar taşıyor — 1-menu.png aylarca "v1.8 (20)" diye durdu.
    await pg.evaluate(() => {
      const v = document.getElementById('verTag');
      if (v) v.style.display = 'none';
    });
    await pg.waitForTimeout(400);

    if (s.screen) {
      await pg.click('#' + s.screen);
      await pg.waitForTimeout(500);
      if (s.name === '7-skins') {
        // Görünümler yükseltmeler ekranının dibinde.
        await pg.evaluate(() => {
          const el = document.getElementById('skinShop');
          // Başlıktan başlasın: ortalayınca üstte yarım bir güçlendirici kalıyordu.
          const bas = el && el.previousElementSibling;
          if (el) (bas || el).scrollIntoView({ block: 'start' });
        });
        await pg.waitForTimeout(300);
      }
      if (s.after) await s.after(pg);
    } else if (!s.menu) {
      await pg.click('#playBtn');
      await pg.waitForTimeout(1400);
      await pg.evaluate(() => {
        const hint = document.getElementById('hint');
        if (hint) hint.style.opacity = '0';
        // Peelo'nun durak balonu bazı bölümlerin ilk saniyelerinde tahtayı örtüyor.
        const p = document.getElementById('peeloSay');
        if (p) p.style.display = 'none';
      });
      // Bölüm numarasıyla istenen kareler için tahta türü güvencesi.
      //
      // Düzen adıyla istenenler `levelIndex` içinde kontrol ediliyor, ama
      // numarayla istenenlerin böyle bir koruması yoktu: `isPictureLevel`
      // bugün `n % 10 === 3` diyor ve bu kural bir gün değişirse `2-picture`
      // sessizce sıradan bir ızgara çeker — mağazadaki en değerli ikinci
      // slotta, "bir resim" diyen bir yazının altında.
      if (s.kind) {
        const gercek = await pg.evaluate(l => window.fruitHoleProbe(l).kind, s.level);
        if (gercek !== s.kind) {
          throw new Error(`${s.name}: ${s.level}. bölüm ${s.kind} olmalıydı, ${gercek} çıktı.`);
        }
      }
      // Tahtanın tamamını kadraja al.
      //
      // Resimde şart: yarısı görünen bir çizim, çizim değil gürültü. Kamera
      // ortografik ve yarı genişlikten kuruluyor; yükseklik en-boy oranından
      // türüyor, yani ikisinden hangisi daha çok yer istiyorsa o belirliyor.
      // %6 pay, kenardaki meyvenin kadrajı tam teğet geçmemesi için.
      if (s.fit) {
        await pg.evaluate(oran => {
          const o = window.fruitHoleWhere();
          window.fruitHoleZoom(Math.max(o.halfX, o.halfZ * oran) * 1.06);
        }, w / h);
        await pg.waitForTimeout(400);
      }
      if (s.play) await s.play(pg, w, h);
      await pg.waitForTimeout(300);
    }

    // Yazı bir işlev olabiliyor: içindeki sayı oyundan okunsun diye.
    //
    // Elle yazılan sayı çürüyor ve bu depoda birkaç kez çürüdü. "1.800
    // parçayla çizilmiş" cümlesi, resim bir gün büyüyüp küçüldüğünde
    // sessizce yalan olurdu — üstelik aynı karede oyunun kendi sayacı doğru
    // sayıyı gösterirken.
    let yazi = typeof s.cap === 'function' ? await s.cap(pg) : s.cap;
    if (yazi && DIL !== 'en') {
      const c = CEVIRI[DIL][s.name];
      if (!c) throw new Error(`${s.name}: ${DIL} yazısı yok`);
      // Rakamla başlamalı: "One picture, 1,848" içindeki ilk virgül "0 parça" yazdırıyordu.
      const n = Number((yazi.match(/\d[\d,]*/) || ['0'])[0].replace(/,/g, ''));
      if (c.includes('#') && !n) throw new Error(`${s.name}: yazıda sayı bulunamadı`);
      yazi = c.replace('#', n.toLocaleString(YEREL));
    }
    if (yazi) {
      await pg.evaluate(text => {
        const d = document.createElement('div');
        d.style.cssText = `position:fixed;left:0;right:0;bottom:0;z-index:99;
          padding:64px 14px calc(env(safe-area-inset-bottom,0px) + 122px);
          font-size:${Math.round(innerWidth * .078)}px;font-weight:900;line-height:1.15;letter-spacing:-.8px;text-wrap:balance;
          font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;
          color:#fff;text-align:center;
          text-shadow:0 3px 14px rgba(0,0,0,.9), 0 1px 0 rgba(0,0,0,.7);
          background:linear-gradient(0deg,rgba(12,20,32,.88),rgba(12,20,32,0));
          pointer-events:none;`;
        d.textContent = text;
        document.body.appendChild(d);
      }, yazi);
      await pg.waitForTimeout(120);
    }

    // Çeviri setleri JPEG: üç dil PNG olarak 70 MB tutuyordu.
    const ad = DIL === 'en' ? `${s.name}.png` : `${s.name}.jpg`;
    await pg.screenshot({ path: join(dir, ad), ...(DIL === 'en' ? {} : { type: 'jpeg', quality: 92 }) });
    console.log(`  ${ad}`, errs.length ? 'HATA: ' + errs[0] : '');
    await pg.close();
  }
}

console.log(`telefon 1080x1920 -> ${OUT}`);
await shoot(OUT, 1080, 1920, 2);
console.log(`tablet 1440x2560 -> ${OUT}/tablet`);
await shoot(join(OUT, 'tablet'), 1440, 2560, 2);

await browser.close();
srv.close();
