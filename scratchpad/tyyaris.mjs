// Hafta sonu yarışı: kazanılabilir mi, bedava mı, doğru günde mi açık?
//
//   node build-www.mjs && node scratchpad/tyyaris.mjs
//
// Asıl soru rakiplerin hızı. Yalnızca bekleyen kazanıyorsa yarış bir
// geri sayım; müşteriye ve siparişe dokunan kazanamıyorsa söz yalan.
// `node scratchpad/tyyaris.mjs tablo` yalnızca bu tabloyu basar.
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
}).listen(8683);
const br = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium',
  args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });
const hata = [];
let fail = 0;
const ok = (c, ad, not = '') => { if (!c) fail++; console.log(`  ${c ? 'OK  ' : 'FAIL'} ${ad}   ${not}`); };

// Sayfanın saati istenen ana kuruluyor: 9 Ocak 2027 cumartesi.
const CMT = [2027, 0, 9, 10, 0, 0];
async function ac({ sil = true, w = 360, h = 640, ctx } = {}) {
  const pg = await (ctx || br).newPage({ ...(ctx ? {} : { viewport: { width: w, height: h }, locale: 'en-US' }) });
  pg.on('pageerror', e => hata.push(String(e)));
  await pg.addInitScript(([sil, an]) => {
    if (sil && !sessionStorage.x) { localStorage.clear(); sessionStorage.x = 1; }
    window.tyYilbasi = false;
    // Perdeler burada insan hızının çok üstünde açılıp kapanıyor ve üst üste
    // binen `history.back` sayfadan çıkarıyordu. Geri tuşunu `tygeri` ölçüyor.
    history.pushState = history.back = () => {};
    const g = Date.now.bind(Date); let kay = new Date(...an).getTime() - g();
    window.saat = (...a) => { kay = new Date(...a).getTime() - g(); };
    Date.now = () => g() + kay;
  }, [sil, CMT]);
  await pg.goto('http://localhost:8683/', { waitUntil: 'load', timeout: 90000 });
  await pg.waitForFunction(() => typeof window.jeProbe === 'function', null, { timeout: 60000 });
  await pg.evaluate(() => {
    window.jeDrawOff(true);
    window.kapat = () => document.querySelectorAll('.screen').forEach(e => e.classList.remove('show'));
    kapat();
    window.kur = (sv, mudur = 4) => {
      window.jeWipeProgress(); window.jeTutSkip(); window.jeTipSus(); kapat();
      while (window.jeMus().var) window.jeMusAdim(1);
      sv.forEach((n, i) => { window.jeSetLevel(i, n); if (i < mudur) window.jeGiveManager(i); });
      window.jeTeleport(7, 20); window.jeStep(20);
    };
    // Bir yarış, oyunun kare döngüsünün sırasıyla. bekle: hiç dokunmuyor.
    // musteri: kamyona ve arabaya dokunuyor, yükseltmiyor. oyna: ikisi de.
    window.kos = (tip, kutu = 0) => {
      window.jeYarisBasla();
      const satir = [...document.querySelectorAll('.st')];
      let t = 0;
      for (; t < 3000 && window.jeYaris().kosu; t++) {
        if (tip === 'oyna' && t % 3 === 0) {
          window.jeRefresh();
          window.jeBuy(satir.findIndex(e => e.classList.contains('neck')), 'max');
        }
        window.jeStep(1); window.jeMusAdim(1, 0.25); window.jeSipAdim(1);
        if (tip !== 'bekle' && window.jeMus().hal === 'bekle') window.jeMusDokun(0, 0);
      }
      const y = window.jeYaris();
      return { t, yer: y.yer, rakip: y.rakip.map(Math.round) };
    };
  });
  return pg;
}

console.log('\n1) Kim kazanıyor');
const TIP = ['bekle', 'musteri', 'oyna'], ASAMA = [[10, 10, 10, 10], [50, 50, 50, 50], [120, 118, 125, 121], [320, 310, 330, 300]];
const tablo = Object.fromEntries(TIP.map(t => [t, []]));
await Promise.all(ASAMA.map(async a => {
  const pg = await ac();
  for (const tip of TIP) for (let i = 0; i < (tip === 'bekle' ? 1 : 6); i++)
    tablo[tip].push({ a, ...await pg.evaluate(([a, tip]) => { kur(a); return kos(tip); }, [a, tip]) });
  await pg.close();
}));
for (const tip of TIP) {
  const s = tablo[tip], sn = s.map(x => x.t);
  console.log(`     ${tip.padEnd(8)} ${s.length} yarış · süre ${Math.min(...sn)}-${Math.max(...sn)} sn · sıralar ${[1, 2, 3, 4].map(k => s.filter(x => x.yer === k).length).join('/')}`);
}
if (process.argv[2] === 'tablo') { await br.close(); srv.close(); process.exit(0); }
ok(tablo.bekle.every(x => x.yer === 2), 'yalnızca bekleyen ikinci oluyor, kazanamıyor');
ok(tablo.oyna.every(x => x.yer === 1), 'müşteriye dokunup yükselten her aşamada kazanıyor');

const pg = await ac();
console.log('\n2) Ne zaman açık');
const gun = await pg.evaluate(() => {
  kur([50, 50, 50, 50]);
  const bak = (...a) => { saat(...a); const y = window.jeYarisCiz(); return [y.acik, y.dugme, y.hafta0]; };
  const o = { cumaGece: bak(2027, 0, 8, 23, 59), cmtSabah: bak(2027, 0, 9, 0, 1), pazarGece: bak(2027, 0, 10, 23, 58), pzt: bak(2027, 0, 11, 0, 1) };
  saat(2027, 0, 13, 12); o.haftaIci = !!window.jeYarisBasla().kosu;
  saat(2027, 0, 9, 10); kur([50, 50, 50, 50], 2); o.mudursuz = window.jeYarisCiz().dugme || !!window.jeYarisBasla().kosu;
  kur([50, 50, 50, 50], 3); o.uc = window.jeYarisCiz().dugme;
  return o;
});
ok(!gun.cumaGece[0] && gun.cmtSabah[0] && gun.pazarGece[0] && !gun.pzt[0], 'cumartesi 00:00 ile pazar gecesi arasında açık');
ok(!gun.cumaGece[1] && gun.cmtSabah[1] && !gun.pzt[1], '🏁 düğmesi de öyle');
ok(gun.cmtSabah[2] === gun.pazarGece[2] && gun.cumaGece[2] === gun.cmtSabah[2] - 1, 'iki gün aynı hafta sayılıyor');
ok(!gun.haftaIci, 'hafta içi başlatılamıyor');
ok(!gun.mudursuz && gun.uc, 'hat kendi dönmeden yok, üçüncü müdürle var');

console.log('\n3) Ödül');
const od = await pg.evaluate(() => {
  kur([50, 50, 50, 50]); window.jeSetLifetime(1e12);
  // Bitişe bir adım kala: t rakiplerin yerini belirliyor.
  const bitir = t => { window.jeYarisBasla(); window.jeYarisKur({ m: 1199.99, t });
    const a = window.jeProbe(), e = window.jeProbe().income; window.jeRun(0.2); const b = window.jeProbe();
    window.jeYarisCiz(); const y = window.jeYaris(); document.getElementById('yarKapat').click();
    return { yer: y.yer, sn: Math.round((b.cash - a.cash) / e), top: Math.round((b.total - a.total) / e), garaj: y.garaj, sahne: y.sahnede, kosu: y.kosu, perde: y.perde }; };
  window.__fa.length = 0;
  const o = { uc: bitir(1400), iki: bitir(1150), uc2: bitir(1400), bir: bitir(900) };
  o.olay = window.__fa.filter(x => /^race/.test(x[0]));
  o.yine = !!window.jeYarisBasla().kosu; o.dugme = window.jeYarisCiz().dugme;
  saat(2027, 0, 16, 9); o.gelecek = bitir(900);
  for (const g of [23, 30]) { saat(2027, 0, g, 9); o['h' + g] = bitir(900); }
  saat(2027, 1, 6, 9); o.hepsi = bitir(900);
  saat(2027, 0, 9, 10);
  return o;
});
console.log('     ' + JSON.stringify(od));
ok(od.uc.yer === 3 && od.uc.sn === 300 && !od.uc.garaj.length, 'üçüncü 300 saniyelik para alıyor, araba yok');
ok(od.iki.yer === 2 && od.iki.sn === 300, 'yeniden yarışıp ikinci olan yalnızca farkı alıyor');
ok(od.uc2.sn === 0, 'aynı sıra iki kez ödenmiyor');
ok(od.bir.yer === 1 && od.bir.sn === 1200 && od.bir.garaj.join() === 'klasik' && od.bir.sahne === 1, 'birinci arabayı alıyor ve araba önlükte');
ok([od.uc, od.bir].every(x => x.top === 0 && x.perde), 'para toplam kazanca yazılmıyor, sonuç ekranı açılıyor');
ok(!od.yine && !od.dugme, 'kazanan o hafta sonu bir daha yarışmıyor');
ok(od.gelecek.garaj.length === 2 && od.gelecek.sn === 1800, 'gelecek hafta sonu yeni bir araba var');
ok(od.h30.garaj.length === 4 && od.hepsi.garaj.length === 4 && od.hepsi.sn === 1800, 'dört arabadan sonra ödül yalnızca para');
ok(JSON.stringify(od.olay.at(-1)) === '["race_end",{"ok":1,"place":"1","branch":1}]' && od.olay[0][0] === 'race_start', 'analitik olayları', JSON.stringify(od.olay.at(-1)));

console.log('\n4) Metreler');
const me = await pg.evaluate(async () => {
  const hiz = sn => { const a = window.jeYaris(); window.jeStep(sn); const b = window.jeYaris(); return (b.m - a.m) / sn; };
  kur([50, 50, 50, 50]); window.jeYarisBasla(); window.jeStep(60);
  const o = { sade: hiz(60) };
  await window.jeBoost(); window.jeStep(10); o.kutu = hiz(60); window.jeBoostBitir();
  window.jeStep(30); for (let i = 0; i < 4; i++) window.jeSetLevel(i, 200); window.jeStep(60); o.buyuk = hiz(60);
  const m0 = window.jeYaris().m, t0 = window.jeYaris().t;
  window.jeMusBelir(false); window.jeMusAdim(2); window.jeMusDokun(0, 0); o.mus = window.jeYaris().m - m0; window.jeMusAdim(3);
  window.jeOffline(7200); kapat(); o.yokluk = [window.jeYaris().m - m0 - o.mus, window.jeYaris().t - t0];
  window.jeYarisKur({ m: 10, t: 10 }); window.jeSetEarned(1e12); window.jePrestige(); kapat();
  o.devir = window.jeYaris().kosu; window.jeStep(90); o.devirHiz = hiz(60);
  return o;
});
console.log('     ' + JSON.stringify(me));
ok(Math.abs(me.sade - 1) < 0.03 && Math.abs(me.buyuk - 1) < 0.03, 'dengeli hat saniyede 1 m, fabrika büyüyünce de');
ok(Math.abs(me.kutu - 3) < 0.1, '×3 kutusu 3 m');
ok(Math.abs(me.mus - 30) < 1e-6, 'müşteri 30 m');
ok(me.yokluk[0] === 0 && me.yokluk[1] === 0, 'iki saat yokluk ne seni ne rakipleri oynatıyor');
ok(me.devir && me.devirHiz > 0.9 && me.devirHiz < 1.3, 'yeni şubede yarış sürüyor, hız aynı ölçüde', me.devirHiz.toFixed(2));

console.log('\n5) Kayıt');
{
  const c = await br.newContext({ viewport: { width: 360, height: 640 }, locale: 'en-US' });
  const a = await ac({ ctx: c });
  await a.evaluate(() => { kur([50, 50, 50, 50]); window.jeYarisGarajKur(['klasik']); window.jeYarisBasla(); window.jeStep(100); window.jeSave(); });
  const once = await a.evaluate(() => window.jeYaris());
  // pazartesi açılıyor: başlamış yarış silinmiyor
  await a.addInitScript(() => window.saat(2027, 0, 11, 9));
  await a.reload(); await a.waitForFunction(() => typeof window.jeYaris === 'function');
  const s = await a.evaluate(() => { document.querySelectorAll('.screen').forEach(e => e.classList.remove('show')); return window.jeYarisCiz(); });
  ok(s.kosu && Math.abs(s.m - once.m) < 15 && s.dugme, 'yarış kapanıp açılınca, hafta sonu bitse de sürüyor', `${once.m.toFixed(0)} → ${s.m.toFixed(0)} m`);
  ok(s.sahnede === 1, 'kazanılan araba açılışta önlükte');
  await a.evaluate(() => { const k = JSON.parse(window.jeKayit()); k.yaris = { m: 'x' }; k.garaj = null; window.jeKayitDur(); localStorage.setItem('motorworks_save', JSON.stringify(k)); });
  await a.reload(); await a.waitForFunction(() => typeof window.jeYaris === 'function');
  const b = await a.evaluate(() => { window.jeStep(2); return window.jeYaris(); });
  ok(!b.kosu && !b.garaj.length, 'bozuk yarış alanı oyunu düşürmüyor');
  await c.close();
}

console.log('\n6) Bildirim');
const no = await pg.evaluate(() => {
  const o = [], bak = (...a) => { saat(...a); const p = window.jeYarisNotif(); return p && new Date(p.at).toString().slice(0, 21); };
  kur([50, 50, 50, 50], 1); o.push(bak(2027, 0, 6, 9));
  kur([50, 50, 50, 50]); o.push(bak(2027, 0, 6, 9), bak(2027, 0, 9, 9), bak(2027, 0, 10, 20), bak(2027, 0, 8, 23));
  window.jeYarisGarajKur(['klasik', 'alev', 'canavar', 'roket']); o.push(bak(2027, 0, 6, 9));
  saat(2027, 0, 9, 10); return o;
});
ok(JSON.stringify(no) === JSON.stringify([null, 'Sat Jan 09 2027 11:00', 'Sat Jan 16 2027 11:00', 'Sat Jan 16 2027 11:00', 'Sat Jan 09 2027 11:00', null]),
   'gelecek cumartesi 11:00; katılamayana ve bütün arabaları olana yok', no.join(' · '));

console.log('\n7) Ekran dokuz dilde 360×640');
const ek = [];
for (let k = 0; k < 9; k++) ek.push(await pg.evaluate(() => {
  document.getElementById('langBtn').click(); document.getElementById('menu').classList.remove('show');
  kur([50, 50, 50, 50]); const p = document.getElementById('yaris'), kap = () => document.getElementById('yarKapat').click();
  const say = (ad, r) => { const son = document.getElementById('yarKapat').getBoundingClientRect();
    r.push({ ad, alt: 640 - son.bottom, ust: p.querySelector('h2').getBoundingClientRect().top, bos: /\{|undefined|NaN/.test(p.textContent),
      yan: [...p.querySelectorAll('.btn, .card, h2, p')].some(e => e.scrollWidth > e.clientWidth + 1) }); };
  const r = [];
  window.jeDevirKur({ sure: 0 }); window.jeYarisCiz(); const ipucu = document.getElementById('tut').textContent;
  window.jeYarisAc(); say('hazır', r); kap();
  window.jeYarisBasla(); window.jeStep(30); window.jeYarisAc(); say('koşu', r); kap();
  window.jeYarisKur({ m: 1199, t: 1150 }); window.jeStep(3); window.jeYarisCiz(); say('ikinci', r); kap();
  window.jeYarisBasla(); window.jeYarisKur({ m: 1199, t: 900 }); window.jeStep(3); window.jeYarisCiz(); say('birinci', r); kap();
  window.jeYarisBasla(); window.jeYarisKur({ kosu: true, m: 10, t: 90 }); window.jeYarisCiz();
  const b = document.getElementById('yarisBtn').getBoundingClientRect(), h = document.getElementById('boostBtn').getBoundingClientRect();
  return { dil: document.documentElement.lang, r, ipucu, dugme: [b.top - h.bottom, document.getElementById('panel').getBoundingClientRect().top - b.bottom] };
}));
const hep = ek.flatMap(e => e.r.map(x => ({ dil: e.dil, ...x })));
ok(hep.every(x => !x.bos && !x.yan), 'boş yer tutucu ya da yana taşma yok', hep.filter(x => x.bos || x.yan).map(x => x.dil + ' ' + x.ad).join(' | '));
ok(hep.every(x => x.alt >= 0 && x.ust >= 0), 'başlıktan KAPAT düğmesine kaydırmadan sığıyor',
   hep.filter(x => x.alt < 0 || x.ust < 0).map(x => `${x.dil} ${x.ad} ${x.alt.toFixed(0)}/${x.ust.toFixed(0)}`).join(' | '));
ok(ek.every(e => e.ipucu && !/\{/.test(e.ipucu)) && ek.every(e => e.dugme.every(x => x >= 0)), 'ipucu çıkıyor; 🏁 hız kutusuna ve panele değmiyor');
const parca = await pg.evaluate(() => window.jeYarisGarajKur(['klasik', 'alev', 'canavar', 'roket']).parca);
ok(parca === 4, 'her araba tek cisim, yani tek çizim çağrısı', String(parca));
ok(!hata.length, 'sayfada hata yok', hata[0] || '');

console.log(fail ? `\n${fail} kontrol düştü` : '\nhepsi geçti');
await br.close(); srv.close(); process.exit(fail ? 1 : 0);
