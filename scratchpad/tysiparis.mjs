// Özel sipariş: yetişilebilir mi, bedava mı, bir şeyi bozuyor mu?
//
//   node build-www.mjs && node scratchpad/tysiparis.mjs
//
// Asıl soru hedefin yeri. Yalnızca bekleyen oyuncu bitirebiliyorsa sipariş
// karar istemiyor; darboğazı yükselten bitiremiyorsa söz yalan. İlk hâli
// işçiyi darboğazın başına koyana göreydi ve gerçek oyunun dengeli hattında
// hedef bekleyenin yaptığına eşit çıkıyordu (×1.000), yani bedavaydı.
// `node scratchpad/tysiparis.mjs tablo` her aşamada her oyuncunun
// siparişin yüzde kaçını yaptığını basar.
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
}).listen(8647);
const br = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium',
  args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });
const pg = await br.newPage({ viewport: { width: 360, height: 640 }, locale: 'en-US' });
const hata = []; pg.on('pageerror', e => hata.push(String(e)));
await pg.addInitScript(() => localStorage.clear());
await pg.goto('http://localhost:8647/', { waitUntil: 'load', timeout: 90000 });
await pg.waitForFunction(() => typeof window.jeProbe === 'function', null, { timeout: 60000 });
await pg.evaluate(() => {
  window.jeDrawOff(true);
  document.getElementById('dOk').click();
  // Belirli bir aşamada kurulmuş, dört müdürlü fabrika; işçi kenarda.
  window.kur = (sv, mudur = 4) => {
    window.jeWipeProgress(); window.jeTutSkip();
    while (window.jeMus().var) window.jeMusAdim(1);
    document.querySelectorAll('.screen').forEach(e => e.classList.remove('show'));
    sv.forEach((n, i) => { window.jeSetLevel(i, n); if (i < mudur) window.jeGiveManager(i); });
    window.jeTeleport(7, 20); window.jeStep(20);
  };
  // Kamyonu getir ve dokun: sipariş oyuncunun yolundan başlıyor.
  window.siparisAl = () => {
    const g = window.jeMusBelir(true); window.jeMusAdim(2);
    window.jeMusDokun(0, 0);
    return g && window.jeSiparis().var;
  };
  // Oyuncu tipleri. Karar her üç saniyede bir.
  window.oyna = (tip, sn = 200) => {
    const satir = [...document.querySelectorAll('.st')], h = window.jeSiparis().hedef;
    let son = window.jeSiparis(), t = 0;
    for (; t < sn && window.jeSiparis().var; t++) {
      if (t % 3 === 0) {
        window.jeRefresh();
        const n = satir.findIndex(e => e.classList.contains('neck'));
        // yavaş: 15 saniyede fark ediyor, 9 saniyede bir dokunuyor
        if (tip === 'yukselt' || (tip === 'yavas' && t >= 15 && t % 9 === 0)) window.jeBuy(n, 'max');
      }
      window.jeStep(1);
      son = window.jeSiparis();
      window.jeSipAdim(1);
    }
    return { pay: son.sevk / h, sn: t, hedef: h };
  };
});
let fail = 0;
const ok = (c, ad, not = '') => { if (!c) fail++; console.log(`  ${c ? 'OK  ' : 'FAIL'} ${ad}   ${not}`); };

// Dengeli, tek darboğazlı ve büyük fabrikalar.
const ASAMA = [[10, 10, 10, 10], [24, 24, 24, 24], [30, 22, 28, 26], [50, 50, 50, 50],
  [80, 60, 75, 70], [120, 118, 125, 121], [200, 190, 205, 180], [320, 310, 330, 300]];

console.log('\n1) Hedefin yeri: bekleyen yetişemiyor, yükselten yetişiyor');
const tablo = [], kolay = [];
for (const a of ASAMA) {
  const s = { a, sn: await pg.evaluate(a => { window.kur(a); return window.jeSiparis().plan.sn; }, a) };
  for (const tip of ['bekle', 'yavas', 'yukselt'])
    s[tip] = await pg.evaluate(([a, tip]) => { window.kur(a); const v = window.siparisAl(); return { v, ...window.oyna(tip) }; }, [a, tip]);
  (s.sn === 90 ? kolay : tablo).push(s);
  console.log(`     ${a.join('/').padEnd(16)} hedef ${String(s.bekle.hedef).padEnd(9)} bekle %${(s.bekle.pay * 100).toFixed(0)} · yavaş %${(s.yavas.pay * 100).toFixed(0)} (${s.yavas.sn} sn) · yükselt %${(s.yukselt.pay * 100).toFixed(0)} (${s.yukselt.sn} sn)${s.sn === 90 ? ' · KOLAY' : ''}`);
}
if (process.argv[2] === 'tablo') { await br.close(); srv.close(); process.exit(0); }
ok(tablo.length >= 5, 'aşamaların çoğunda sipariş yükseltme istiyor', `${tablo.length}/${ASAMA.length}`);
// Yükseltmenin işe yaramadığı ileri fabrika: kamyon yine geliyor, oyunda
// kalmak yetiyor, ödül yarım. Önce hiç gelmiyordu.
ok(kolay.length > 0 && kolay.every(s => s.bekle.v && s.bekle.pay >= 1), 'ileri fabrikaya kolay sipariş geliyor, oyunda kalan bitiriyor',
   `en geç ${Math.max(...kolay.map(s => s.bekle.sn))} sn`);
ok(tablo.every(s => s.bekle.v), 'kamyona dokunmak siparişi başlattı');
ok(tablo.every(s => s.bekle.pay < 1), 'yalnızca bekleyen hiçbir aşamada bitiremiyor',
   `en çok %${(Math.max(...tablo.map(s => s.bekle.pay)) * 100).toFixed(1)}`);
ok(tablo.every(s => s.yukselt.pay >= 1), 'darboğazı yükselten her aşamada bitiriyor',
   `en geç ${Math.max(...tablo.map(s => s.yukselt.sn))} sn`);
ok(tablo.every(s => s.yavas.pay >= 1), 'geç fark edip seyrek dokunan da bitiriyor');

console.log('\n2) Süren hız kutusu siparişi bedava yapmıyor');
const hiz = await pg.evaluate(async () => {
  window.kur([50, 50, 50, 50]); await window.jeBoost();
  window.siparisAl(); const h = window.jeSiparis().hedef;
  window.kur([50, 50, 50, 50]); window.siparisAl();
  return { kutulu: h, sade: window.jeSiparis().hedef };
});
ok(hiz.kutulu > hiz.sade * 2.5, 'kutu açıkken hedef büyüyor', `${hiz.sade} → ${hiz.kutulu}`);

console.log('\n3) Ödül');
const od = await pg.evaluate(() => {
  window.kur([50, 50, 50, 50]);
  window.jeMusBelir(true); window.jeMusAdim(2);
  const soz = window.jeMus().odul, gelir = window.jeProbe().income;
  window.jeMusDokun(0, 0);
  const p0 = window.jeProbe();
  for (let i = 0; i < 4; i++) window.jeSetLevel(i, 90);       // büyümek ödülü büyütmüyor
  let o = 0; while (window.jeSiparis().sevk < window.jeSiparis().hedef && o++ < 200) window.jeRun(1);
  const p1 = window.jeProbe();
  window.jeSipAdim(1);
  const p2 = window.jeProbe();
  window.jeSipAdim(1);
  return { soz, sn: soz / gelir, dokunus: p0.cash, fark: p2.cash - p1.cash, toplam: p2.total - p1.total,
    iki: window.jeProbe().cash - p2.cash, var: window.jeSiparis().var, olay: window.__fa.filter(x => /^order/.test(x[0])).slice(-2) };
});
ok(Math.abs(od.fark - od.soz) < od.soz * 1e-6, 'söz verilen tutar kasaya giriyor', `${od.soz.toFixed(0)} · ${od.sn.toFixed(0)} sn üretim`);
ok(od.toplam === 0, 'toplam kazanca, yani şube puanına yazılmıyor');
ok(od.iki === 0 && !od.var, 'bir kez ödüyor ve kapanıyor');
ok(JSON.stringify(od.olay) === '[["order_start",{"branch":1}],["order_end",{"ok":1,"branch":1}]]', 'analitik olayları', JSON.stringify(od.olay));

console.log('\n4) Kaçırmanın bedeli yok, kalıcı bir şey bırakmıyor');
const kac = await pg.evaluate(() => {
  window.kur([50, 50, 50, 50]); window.siparisAl();
  const c0 = window.jeProbe().cash, m0 = window.jeMus().sayac;
  window.jeMusAdim(30); const m1 = window.jeMus().sayac;
  const surer = window.jeMusBelir() || window.jeMusBelir(true);
  window.jeSipAdim(window.jeSiparis().sure + 1);
  const s = window.jeSiparis();
  return { fark: window.jeProbe().cash - c0, var: s.var, surer, durdu: m0 === m1, gizli: document.getElementById('siparis').hidden };
});
ok(kac.fark === 0 && !kac.var && kac.gizli, 'süre dolunca kapanıyor, kasa aynı');
ok(!kac.surer && kac.durdu, 'sipariş sürerken yeni müşteri gelmiyor');

console.log('\n5) Ne zaman geliyor');
const ne = await pg.evaluate(() => {
  const gel = () => { window.jeMusBelir(null); const s = window.jeMus().sip; window.jeMusAdim(2); window.jeMusDokun(0, 0); window.jeMusAdim(4); return s; };
  window.kur([20, 20, 20, 20], 3); window.jeTakeManager(1); const elle = gel();
  window.kur([20, 20, 20, 20]); const sira = [];
  for (let i = 0; i < 7; i++) { const s = gel(); sira.push(s ? 'S' : 'm'); if (s) window.jeSipAdim(999); }
  // dokunulmadan giden kamyon hakkını yitirmiyor
  window.kur([20, 20, 20, 20]); window.jeMusBelir(null); window.jeMusAdim(40); window.jeMusBelir(null); const yine = window.jeMus().sip;
  return { elle, sira: sira.join(''), yine };
});
ok(!ne.elle, 'elle taşıyan oyuncuya sipariş gelmiyor');
ok(ne.sira === 'SmmSmmS', 'iki sipariş arasında iki sıradan müşteri', ne.sira);
ok(ne.yine, 'kaçırılan kamyon bir sonraki sırada yine geliyor');

console.log('\n6) Kayıt, yokluk ve şube');
const kay = await pg.evaluate(() => {
  window.kur([50, 50, 50, 50]); window.siparisAl(); window.jeStep(5); window.jeSipAdim(5); window.jeSave?.();
  const k = JSON.parse(window.jeKayit()).siparis, s0 = window.jeSiparis();
  window.jeOffline(3600);
  document.querySelectorAll('.screen').forEach(e => e.classList.remove('show'));
  const s1 = window.jeSiparis();
  window.jePrestige();
  return { k, sevk: s1.sevk - s0.sevk, kalan: s1.kalan - s0.kalan, sube: window.jeSiparis().var };
});
ok(kay.k && kay.k.hedef > 0, 'süren sipariş kayda giriyor');
ok(kay.sevk === 0 && kay.kalan === 0, 'bir saat yokluk ne süreyi ne sayacı oynatıyor');
ok(!kay.sube, 'yeni şubede eski sipariş kalmıyor');

console.log('\n7) Kart dokuz dilde 360×640\'a sığıyor');
await pg.evaluate(() => { document.querySelectorAll('.screen').forEach(e => e.classList.remove('show')); window.kur([320, 310, 330, 300]); window.siparisAl(); });
const kart = [];
for (let k = 0; k < 9; k++) kart.push(await pg.evaluate(() => {
  document.getElementById('langBtn').click(); document.getElementById('menu').classList.remove('show');
  window.kur([320, 310, 330, 300]); window.jeDevirKur({ sure: 0 }); window.siparisAl();
  const tut = document.getElementById('tut'), ipucu = tut.classList.contains('show') ? tut.getBoundingClientRect() : null;
  const e = document.getElementById('siparis'), r = e.getBoundingClientRect(), b = document.getElementById('boostBtn').getBoundingClientRect();
  const ust = Math.max(...[...document.querySelectorAll('#top > *')].map(x => x.getBoundingClientRect().bottom));
  const p = document.getElementById('panel').getBoundingClientRect().top;
  const spn = [...e.querySelectorAll('span')];
  return { dil: document.documentElement.lang, ust: r.top - ust, sag: b.left - r.right, alt: p - r.bottom, ipucu: ipucu ? ipucu.top - r.bottom : -999, ipucuMetin: tut.textContent, r: [r.top, r.bottom],
    kirpik: spn.filter(s => s.scrollWidth > s.clientWidth + 1).map(s => s.textContent), bos: /\{|undefined|NaN/.test(e.textContent), metin: e.textContent.replace(/\s+/g, ' ') };
}));
ok(kart.every(k => k.ust >= 0 && k.sag >= 0 && k.alt >= 0 && !k.bos), 'üst şeride, hız kutusuna ve panele değmiyor',
   `üstte en az ${Math.min(...kart.map(k => k.ust)).toFixed(0)}, sağda ${Math.min(...kart.map(k => k.sag)).toFixed(0)}, altta ${Math.min(...kart.map(k => k.alt)).toFixed(0)} px`);
ok(kart.every(k => !k.kirpik.length), 'hiçbir yazı kırpılmıyor', kart.flatMap(k => k.kirpik.map(x => k.dil + ': ' + x)).join(' | '));
ok(kart.every(k => k.ipucu >= 0 && !/\{/.test(k.ipucuMetin)), 'ilk siparişin ipucu çıkıyor ve kartı örtmüyor',
   `arada en az ${Math.min(...kart.map(k => k.ipucu)).toFixed(0)} px`);
ok(!hata.length, 'sayfada hata yok', hata[0] || '');

console.log(fail ? `\n${fail} kontrol düştü` : '\nhepsi geçti');
await br.close(); srv.close(); process.exit(fail ? 1 : 0);
