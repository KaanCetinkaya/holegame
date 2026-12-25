// Hedef ödülleri ne kadar ödüyor, ve ne zaman aldığın fark ediyor mu?
//
// Kaan beş dakikada 177 paradan 109M'e çıktı. Sebep hedefler: her hedef
// "şu anki hızınla kaç saniye kazanırdın" olarak ödüyor
// (`goalPay = g.pay * chain().income`), ve `chain().income` zincirin
// **teorik** hızı — fabrikanın gerçekten kazandığı değil.
//
// Buradan iki şüphe çıkıyor ve ikisi de ölçülüyor:
//
//   1. Ölü fabrika ödeniyor mu? Müdürü olmayan bir fabrikanın geliri
//      sıfır. Teorik hız yine de yüksek, yani ödül de yüksek olmalı.
//      Olması gereken bu mu, ayrı mesele — önce gerçekten öyle mi.
//
//   2. Sıra fark ediyor mu? Ödül anlık hıza bağlı. Bir hedefi almak parayı
//      büyütüyor, para seviyeyi, seviye hızı, hız da **sıradaki hedefin
//      ödülünü**. Hemen almakla biriktirip sonra almak arasında kaç kat
//      fark var?
//
// Ölçüm, iki oyuncuyu aynı yolda yürütüp topladıkları ödülü karşılaştırıyor.
import { chromium } from '/opt/node22/lib/node_modules/playwright/index.mjs';
import { createServer } from 'http';
import { readFileSync } from 'fs';

const srv = createServer((q, r) => {
  const p = q.url === '/' ? '/index.html' : q.url.split('?')[0];
  let b = null;
  try { b = readFileSync('/home/user/holegame/www-tycoon' + p); } catch {}
  if (b) { r.writeHead(200, { 'content-type': p.endsWith('.js') ? 'text/javascript' : 'text/html' }); r.end(b); }
  else { r.writeHead(404); r.end('no'); }
}).listen(8576);

const br = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium',
  args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });
const pg = await br.newPage({ viewport: { width: 412, height: 915 } });
pg.on('pageerror', e => console.log('HATA ' + e));
await pg.addInitScript(() => localStorage.clear());
await pg.goto('http://localhost:8576/', { waitUntil: 'load', timeout: 90000 });
await pg.waitForFunction(() => typeof window.jeProbe === 'function', null, { timeout: 60000 });

let fail = 0;
const ok = (c, ad, not = '') => { if (!c) fail++; console.log(`  ${c ? 'OK  ' : 'FAIL'} ${ad}   ${not}`); };
const fmt = n => n >= 1e9 ? (n / 1e9).toFixed(2) + 'B'
  : n >= 1e6 ? (n / 1e6).toFixed(2) + 'M'
  : n >= 1e3 ? (n / 1e3).toFixed(1) + 'K' : n.toFixed(0);

console.log('\n1) Hiçbir şey kazanmayan fabrika ödeniyor mu?');
const olu = await pg.evaluate(() => {
  window.jeWipeProgress();
  // Seviyeleri yüksek, müdür yok, işçi avluda: gerçek gelir sıfır.
  for (let i = 0; i < 4; i++) window.jeSetLevel(i, 60);
  window.jeTeleport(0, 8);
  window.jeMove(0, 0);
  const once = window.jeProbe().cash;
  for (let i = 0; i < 200; i++) window.jeStep(0.05);     // 10 saniye
  const p = window.jeProbe();
  const hedefler = window.jeGoals().filter(g => g.done && !g.taken);
  return { gercekKazanc: p.cash - once, teorik: p.income, gosterilen: p.gosterilen,
           hazir: hedefler.map(g => ({ id: g.id, pay: g.pay })) };
});
console.log(`     10 saniyede kasaya giren: ${olu.gercekKazanc.toFixed(2)}`);
console.log(`     teorik hız ${fmt(olu.teorik)}/s · ekranda ${fmt(olu.gosterilen)}/s`);
console.log(`     alınmaya hazır hedefler: ${olu.hazir.map(g => `${g.id} ${fmt(g.pay)}`).join(' · ') || 'yok'}`);
const toplamHazir = olu.hazir.reduce((a, g) => a + g.pay, 0);
ok(Math.abs(olu.gercekKazanc) < 1, 'fabrika gerçekten hiçbir şey kazanmıyor');
console.log(`     ${olu.hazir.length} hedef toplam ${fmt(toplamHazir)} ödüyor — ` +
  `fabrikanın ${fmt(toplamHazir / Math.max(1e-9, olu.gercekKazanc || 1e-9))} katı`);

// --- iki oyuncu, aynı yol ---
//
// Yol: seviyeyi kademe kademe yükselt. Tek fark hedefin ne zaman alındığı.
const YOL = [10, 20, 30, 50, 60, 80, 100, 120, 150, 200];

const kos = async (hemenAl) => pg.evaluate(({ YOL, hemenAl }) => {
  window.jeWipeProgress();
  window.jeGive(1e30);
  for (let i = 0; i < 4; i++) window.jeGiveManager(i);
  let toplam = 0;
  const alinan = [];
  for (const lv of YOL) {
    for (let i = 0; i < 4; i++) window.jeSetLevel(i, lv);
    for (let k = 0; k < 20; k++) window.jeStep(0.05);
    if (hemenAl) {
      for (const g of window.jeGoals()) {
        if (g.done && !g.taken) {
          const p = window.jeClaimGoal(g.id);
          toplam += p; alinan.push(`${g.id}@lv${lv} ${p.toFixed(0)}`);
        }
      }
    }
  }
  if (!hemenAl) {
    // Biriktiren oyuncu: en sonda, hepsini birden.
    for (const g of window.jeGoals()) {
      if (g.done && !g.taken) {
        const p = window.jeClaimGoal(g.id);
        toplam += p; alinan.push(`${g.id}@son ${p.toFixed(0)}`);
      }
    }
  }
  return { toplam, sayi: alinan.length };
}, { YOL, hemenAl });

console.log('\n2) Aynı yol, iki oyuncu');
const hemen = await kos(true);
const biriktiren = await kos(false);
console.log(`     hemen alan:      ${hemen.sayi} hedef · toplam ${fmt(hemen.toplam)}`);
console.log(`     biriktiren:      ${biriktiren.sayi} hedef · toplam ${fmt(biriktiren.toplam)}`);
const kat = biriktiren.toplam / Math.max(1, hemen.toplam);
console.log(`     biriktirmenin getirisi: ${kat.toFixed(1)} kat`);

// Eşik: ödülün ne zaman alındığına göre değişmesi kaçınılmaz (hız büyüyor),
// ama **oynama biçimini belirleyecek** kadar büyük olmamalı. Üç kat, bir
// oyuncunun "hedefleri biriktireyim" diye oynamasını gerektirmeyecek sınır.
ok(kat < 3, 'biriktirmek oyunu kırmıyor', `${kat.toFixed(1)} kat`);

// --- 3) Ödül, kendisini ölçen sayıyı besliyor mu? ---
//
// `G.totalEarned` iki şeyi besliyor: "toplam şu kadar kazan" hedeflerini ve
// prestij puanını (`pointsFor(lifetime + totalEarned)`). Hedef ödülü de o
// sayıya ekleniyor. Yani ödül, kendisini ölçen sayıyı büyütüyor.
//
// Kaan'da gözlenen tam buydu: 00:08'de menü "prestij için 2.06M daha
// kazan" diyordu, hedefleri aldıktan altı dakika sonra oyun "+1.15K puan"
// teklif ediyordu. Aradaki fark fabrikanın ürettiği bir şey değildi.
console.log('\n3) Ödül kendi ölçüsünü besliyor mu?');
const halka = await pg.evaluate(() => {
  window.jeWipeProgress();
  // Fabrika çalışmıyor: müdür yok, işçi avluda. Üretilen hiçbir şey yok.
  for (let i = 0; i < 4; i++) window.jeSetLevel(i, 60);
  window.jeTeleport(0, 8);
  window.jeMove(0, 0);
  for (let i = 0; i < 20; i++) window.jeStep(0.05);
  const once = window.jeProbe();
  let odul = 0, kez = 0;
  // Ödül yeni hedef açıyorsa döngü kendi kendine dönecek.
  for (let tur = 0; tur < 10; tur++) {
    const hazir = window.jeGoals().filter(g => g.done && !g.taken);
    if (!hazir.length) break;
    for (const g of hazir) { odul += window.jeClaimGoal(g.id); kez++; }
  }
  const sonra = window.jeProbe();
  return { oncePuan: once.points + once.pending, sonraPuan: sonra.points + sonra.pending,
           onceToplam: once.total, sonraToplam: sonra.total, odul, kez };
});
console.log(`     üretilen: 0 · alınan hedef: ${halka.kez} · ödül: ${fmt(halka.odul)}`);
console.log(`     toplam kazanç  ${fmt(halka.onceToplam)} → ${fmt(halka.sonraToplam)}`);
console.log(`     prestij puanı  ${halka.oncePuan.toFixed(0)} → ${halka.sonraPuan.toFixed(0)}`);
ok(halka.kez <= 1, 'ödül yeni hedef açmıyor', `${halka.kez} hedef alındı`);
ok(halka.sonraPuan - halka.oncePuan < 1, 'ödül prestij puanı üretmiyor',
   `+${(halka.sonraPuan - halka.oncePuan).toFixed(0)} puan`);

// --- 4) Ödül oyunu atlatıyor mu? ---
//
// Hedefler "kendi gelirinin N saniyesi" ödüyor ama yolun başında o gelir
// teorik: ödüllerini alan bot ilk **dakikada** dört müdürü topluyor ve
// kazandığının 11.6 katını ödülden alıyordu (5. dakika). Tavandan
// (`ODUL_PAY`) sonra ölçülen: tek ödül kazancın en çok yarısı, dördüncü
// müdür 5.5. dakikada. Günlük görevler rastgele seçiliyor, o yüzden müdür
// eşiği ölçülenin altında: 3 dakika. Tavan kaldırılınca ikisi de düşüyor.
//
// Taze sayfada: `jeWipeProgress` önceki bölümlerin her izini silmiyor ve
// ölçüm onlarla 173-206 sn arasında geziniyordu (eşik 180, yani zar).
// Temiz sayfada elli ölçümün hepsi 287-325 sn, iki yapımda da.
console.log('\n4) Ödül oyunu atlatıyor mu?');
await pg.reload({ waitUntil: 'load', timeout: 90000 });
await pg.waitForFunction(() => typeof window.jeProbe === 'function', null, { timeout: 60000 });
const tempo = await pg.evaluate(() => {
  window.jeWipeProgress(); window.jeTutSkip(); window.jeDrawOff(true);
  window.jeAutoCarry(true); window.jeGive(18000);
  const AD = ['Foundry', 'Stamping', 'Assembly', 'Dispatch'];
  let odul = 0, enBuyuk = 0, mgr4 = null, bes = null;
  for (let sn = 1; sn <= 600; sn++) {
    window.jeRun(1);
    const al = p => {
      if (!p) return;
      odul += p;
      if (p > 2001) enBuyuk = Math.max(enBuyuk, p / window.jeProbe().total);
    };
    for (const g of window.jeGoals()) if (g.done && !g.taken) al(window.jeClaimGoal(g.id));
    for (let p; (p = window.jeClaimGorev()); ) al(p);
    for (let i = 0; i < 4; i++) if (!window.jeProbe().mgr[i]) window.jeBuyManager(i);
    window.jeBuy(AD.indexOf(window.jeProbe().neck), 'max');
    const q = window.jeProbe();
    if (mgr4 === null && q.mgr.every(Boolean)) mgr4 = sn;
    if (sn === 300) bes = odul / q.total;
  }
  window.jeAutoCarry(false); window.jeDrawOff(false);
  return { enBuyuk, mgr4, bes };
});
console.log(`     5. dakikada ödül / kazanç ${tempo.bes.toFixed(2)} · en büyük tek ödül kazancın ${tempo.enBuyuk.toFixed(2)} katı · 4. müdür ${tempo.mgr4}. sn`);
ok(tempo.enBuyuk <= 0.51, 'tek ödül kazancın yarısını geçmiyor', `${tempo.enBuyuk.toFixed(2)}`);
ok(tempo.mgr4 === null || tempo.mgr4 >= 180, 'dört müdür ilk üç dakikada toplanmıyor', `${tempo.mgr4} sn`);

console.log('\n6) Tümünü al');
// Devirden ya da uzun bir yokluktan sonra sekiz ödül birden bekliyor
// olabiliyor; sekiz düğmeye tek tek basmak ödülü angaryaya çeviriyor.
// Ölçülen: tek düğme hepsini ödüyor, **aynı** parayı ödüyor, ve iki
// kere ödemiyor.
const hepsi = await pg.evaluate(() => {
  const kur = () => {
    window.jeWipeProgress(); window.jeTutSkip();
    window.jeGive(1e9);
    for (let i = 0; i < 4; i++) { window.jeSetLevel(i, 210); window.jeGiveManager(i); }
    window.jeStep(0.1);
    document.getElementById('goalsBtn').onclick();
  };
  // a) tek tek alınca ne ödeniyor
  kur();
  const dugme = document.getElementById('goalsAll');
  const sayi = dugme.textContent;
  const gorunur = !dugme.hidden;
  let teker = 0, adet = 0;
  const once = window.jeProbe().cash;
  for (const b of [...document.querySelectorAll('#goalList .gb')])
    if (!b.disabled) { b.click(); adet++; }
  teker = window.jeProbe().cash - once;
  // b) aynı kurulumda tek düğmeyle
  kur();
  const once2 = window.jeProbe().cash;
  document.getElementById('goalsAll').click();
  const toplu = window.jeProbe().cash - once2;
  // c) ikinci basış bir şey ödememeli
  const once3 = window.jeProbe().cash;
  document.getElementById('goalsAll').click();
  const ikinci = window.jeProbe().cash - once3;
  return { sayi, gorunur, adet, teker, toplu, ikinci,
           gizli: document.getElementById('goalsAll').hidden,
           kalan: [...document.querySelectorAll('#goalList .gb')].filter(b => !b.disabled).length };
});
console.log(`     düğme "${hepsi.sayi}" · görünür ${hepsi.gorunur} · hazır ödül ${hepsi.adet}`);
console.log(`     tek tek ${hepsi.teker.toExponential(4)} · toplu ${hepsi.toplu.toExponential(4)}`);
ok(hepsi.gorunur && hepsi.adet >= 2, 'birden çok ödül beklerken düğme görünüyor', `${hepsi.adet}`);
ok(hepsi.sayi.includes(String(hepsi.adet)), 'düğme kaç tane olduğunu yazıyor', hepsi.sayi);
ok(Math.abs(hepsi.toplu - hepsi.teker) / hepsi.teker < 1e-9,
   'toplu alım tek tek almakla aynı parayı ödüyor',
   `${hepsi.toplu.toExponential(4)} / ${hepsi.teker.toExponential(4)}`);
ok(hepsi.ikinci === 0, 'ikinci basış hiçbir şey ödemiyor', `${hepsi.ikinci}`);
ok(hepsi.kalan === 0, 'alınmamış ödül kalmadı', `${hepsi.kalan}`);
ok(hepsi.gizli, 'ödül kalmayınca düğme saklanıyor');

console.log(fail ? `\n${fail} kontrol düştü` : '\nhepsi geçti');
process.exitCode = fail ? 1 : 0;
await br.close(); srv.close();
