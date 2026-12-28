// Oyun şube devrini doğru anda söylüyor mu?
//
//   node build-www.mjs && node scratchpad/tydevir.mjs
//
// Devir düğmesi menünün içindeydi ve oyun ondan hiç söz etmiyordu. Pickup
// 5-7. dakikada geliyor, devretmeyen oyuncu Sports'u 38-41. dakikada
// görüyordu (27 Aralık 2026). Üstelik devreden oyuncunun puanları
// harcanmadan bekliyordu: harcama ekranı da menünün içindeydi.
//
// `node scratchpad/tydevir.mjs tablo` eşiğin seçildiği tabloyu basar.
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
}).listen(8644);
const br = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium',
  args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });
const pg = await br.newPage({ viewport: { width: 360, height: 740 }, locale: 'en-US' });
await pg.addInitScript(() => localStorage.clear());
await pg.goto('http://localhost:8644/', { waitUntil: 'load', timeout: 90000 });
await pg.waitForFunction(() => typeof window.jeProbe === 'function', null, { timeout: 60000 });
await pg.evaluate(() => window.jeDrawOff(true));

let fail = 0;
const ok = (c, ad, not = '') => { if (!c) fail++; console.log(`  ${c ? 'OK  ' : 'FAIL'} ${ad}   ${not}`); };
const f = s => s ? Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0') : 'hiç';
// Yalnızca altın çerçeveyi izleyen oyuncu. kat: kaçta devrediyor
// (0 hiç, -1 oyun söyleyince).
const kosu = (dok, ara, kat, dk) => pg.evaluate(({ dok, ara, kat, dk }) => {
  window.jeWipeProgress(); window.jeTutSkip(); window.jeAutoCarry(true);
  const satir = [...document.querySelectorAll('.st')];
  const ilk = {}; let devir = 0;
  for (let sn = 1; sn <= dk * 60; sn++) {
    window.jeRun(1);
    if (sn % ara === 0) {
      for (let i = 0; i < 4; i++) window.jeBuyManager(i);
      for (let k = 0; k < dok; k++) {
        window.jeRefresh();
        window.jeBuy(satir.findIndex(e => e.classList.contains('neck')), 'max');
      }
    }
    if (sn % 60 === 0) for (const g of window.jeGoals()) window.jeClaimGoal(g.id);
    const p = window.jeProbe(), d = window.jeDevir();
    if (!ilk[p.product]) ilk[p.product] = sn;
    if (kat && (kat < 0 ? d.hazir : window.jeCanPrestige() && d.kat >= kat)) {
      devir ||= sn;
      window.jePrestige(); window.jeAutoCarry(true);
      for (let k = 0; k < 9000 && window.jeFree() >= 1; k++) window.jeResBuy('line', 1);
    }
  }
  return { ilk, devir };
}, { dok, ara, kat, dk });

if (process.argv[2] === 'tablo') {
  for (const [ad, d, a] of [['sık', 3, 5], ['seyrek', 1, 15]])
    for (const k of [0, 1.5, 2, 3, 5, 8, 12]) {
      const o = await kosu(d, a, k, 60);
      console.log(`  ${ad.padEnd(7)} ×${k}  ilk devir ${f(o.devir)} · Sports ${f(o.ilk.Sports)} · Luxury ${f(o.ilk.Luxury)}`);
    }
  await br.close(); srv.close(); process.exit(0);
}

console.log('\n1) Söylenen anda devreden oyuncu');
// Ölçülen Sports: 15:30 (sık) ve 21:00 (seyrek); devirsiz 38:35 ve 41:30.
for (const [ad, d, a, sinir] of [['sık bakan', 3, 5, 1200], ['seyrek bakan', 1, 15, 1560]]) {
  const o = await kosu(d, a, -1, 30);
  ok(o.ilk.Sports && o.ilk.Sports <= sinir, `${ad} Sports'u ${f(sinir)} içinde görüyor`,
     `ilk devir ${f(o.devir)} · Sports ${f(o.ilk.Sports)}`);
}

console.log('\n1b) Günde dört kez dörder dakika giren oyuncu');
// Boş oturum: dört dakikada en çok beş alım. Eşik hep ×3 iken 20
// oturumun 11'i boştu; şubeyle inen eşikle 1'i. Beş araçta Luxury beşinci
// girişte geliyor ve sonrası boştu; şimdi 11, 16 ve 23'te birer araç var.
const bos = await pg.evaluate(() => {
  window.jeWipeProgress(); window.jeTutSkip(); window.jeAutoCarry(true);
  const satir = [...document.querySelectorAll('.st')]; let bos = 0, devir = 0; const ilk = {};
  for (let ot = 1; ot <= 26; ot++) {
    let al = 0;
    if (ot > 1) {
      window.jeOffline(6 * 3600);
      for (const b of document.querySelectorAll('#welcome button')) if (/COLLECT|GOT/.test(b.textContent)) { b.click(); break; }
      for (const s of document.querySelectorAll('.screen')) s.classList.remove('show');
    }
    for (let sn = 3; sn <= 240; sn += 3) {
      window.jeRun(3);
      for (let i = 0; i < 4; i++) window.jeBuyManager(i);
      window.jeRefresh();
      ilk[window.jeProbe().product] ||= ot;
      const once = '' + window.jeProbe().lvl;
      window.jeBuy(satir.findIndex(e => e.classList.contains('neck')), 'max');
      if ('' + window.jeProbe().lvl !== once) al++;
      for (const g of window.jeGoals()) window.jeClaimGoal(g.id);
      if (window.jeDevir().hazir) {
        window.jePrestige(); window.jeAutoCarry(true); devir++;
        for (let k = 0; k < 200; k++) for (const id of ['price', 'cheap', 'start', 'tas', 'line']) window.jeResBuy(id, 1);
      }
    }
    if (al <= 5) bos++;
  }
  return { bos, devir, ilk };
});
ok(bos.ilk.Electric <= 14 && bos.ilk.Truck <= 20 && bos.ilk.Racer <= 26, 'yeni araçlar ilk haftaya yayılıyor',
  Object.entries(bos.ilk).map(([a, n]) => `${a} ${n}`).join(' · '));
ok(bos.ilk.Electric > bos.ilk.Luxury && bos.ilk.Racer > bos.ilk.Truck, 've aynı girişte üst üste gelmiyor');
ok(bos.bos <= 5, '26 oturumun en çok 5\'i boş geçiyor', `${bos.bos} boş · ${bos.devir} devir`);

console.log('\n2) Ne zaman ve kaç kez söylüyor');
const hal = (kat, oncekiler = {}) => pg.evaluate(({ kat, oncekiler }) => {
  window.jeWipeProgress(); window.jeTutSkip();
  const t = document.getElementById('tut'); t.classList.remove('show'); t.textContent = '';
  for (const e of document.querySelectorAll('.screen')) e.classList.remove('show');
  window.jeDevirKur({ soylendi: 0, sure: 0, sube: oncekiler.sube || 0 });
  // puan = 20·√(kazanç/1e6); kat = 1 + puan·0.02
  window.jeSetEarned(((kat - 1) / 0.02 / 20) ** 2 * 1e6 + 1e5);
  return window.jeTutDevir();
}, { kat, oncekiler });
const erken = await hal(2.4), tam = await hal(3.2);
ok(!erken.altin && !erken.serit, 'kat 3\'ün altında susuyor', `×${erken.kat}`);
ok(tam.altin && /new branch/.test(tam.serit), 'eşikte düğme altın, şerit çıkıyor', tam.serit.slice(0, 60));
ok(/×3 faster/.test(tam.serit), 'yazılan kat gerçeği aşmıyor', `×${tam.kat}`);
const menude = await pg.evaluate(() => {
  document.getElementById('menuBtn').click();
  const b = document.getElementById('prestigeBtn').classList.contains('devir');
  document.getElementById('closeMenu').click();
  return { b, serit: document.getElementById('tut').classList.contains('show') };
});
ok(menude.b && !menude.serit, 'menü açılınca şerit kalkıyor, devir düğmesi çerçeveli');
const iki = await pg.evaluate(() => {
  const t = document.getElementById('tut'); t.classList.remove('show');
  window.jeDevirKur({ sure: 0 }); return window.jeTutDevir();
});
ok(!iki.serit && iki.altin, 'şerit ikinci kez çıkmıyor, düğme altın kalıyor');
const eski = await hal(3.2, { sube: 2 });
ok(!eski.serit, 'devretmiş oyuncuya anlatmıyor');

console.log('\n3) Devirden sonra araştırma ekranı');
const son = await pg.evaluate(() => {
  document.getElementById('menuBtn').click();
  const once = window.jeFree();
  window.jePrestige();
  const a = window.jeDevir().arastirma, puan = window.jeFree();
  document.getElementById('resClose').click();
  const b = window.jeDevir();
  document.getElementById('menuBtn').click(); document.getElementById('resBtn').click();
  document.getElementById('resClose').click();
  return { a, puan: puan - once, kapandi: !b.arastirma, altin: window.jeTutDevir().altin,
           menuDon: document.getElementById('menu').classList.contains('show') };
});
ok(son.a && son.puan > 0, 'kendiliğinden açılıyor, puan harcanmaya hazır', `+${son.puan}`);
ok(son.kapandi && son.menuDon, 'kapanınca fabrikaya, menüden açılınca menüye dönüyor');
ok(!son.altin, 'devirden sonra düğme sönüyor');

console.log('\n4) Dokuz dilde 360 piksele sığıyor');
const dil = await pg.evaluate(() => {
  const t = document.getElementById('tut'), o = [];
  document.querySelectorAll('.screen').forEach(e => e.classList.remove('show'));
  for (let k = 0; k < 9; k++) {
    document.getElementById('langBtn').click();
    document.getElementById('menu').classList.remove('show');
    window.jeDevirKur({ soylendi: 0, sure: 0, sube: 0 });
    window.jeSetLifetime(0); window.jeSetEarned(4e7); window.jeTutDevir();
    const r = t.getBoundingClientRect();
    o.push({ sol: r.left, sag: r.right, alt: r.bottom, bos: /\{|undefined/.test(t.textContent), tasma: t.scrollWidth - t.clientWidth });
    t.classList.remove('show');
  }
  return { o, panel: document.getElementById('panel').getBoundingClientRect().top };
});
ok(dil.o.every(x => x.alt > 0 && x.sol >= 0 && x.sag <= 360 && x.tasma <= 1 && !x.bos && x.alt < dil.panel),
   'şerit ekranda ve panelin üstünde', `en alt ${Math.max(...dil.o.map(x => Math.round(x.alt)))} · panel ${Math.round(dil.panel)}`);

console.log(fail ? `\n${fail} kontrol düştü` : '\nhepsi geçti');
await br.close(); srv.close(); process.exit(fail ? 1 : 0);
