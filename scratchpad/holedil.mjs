// Fruit Hole Türkçe konuşuyor mu, ve her yerde mi?
//
//   node build-www.mjs && node scratchpad/holedil.mjs
//
// ## Neden var
//
// Oyun İngilizce yazıldı, hedef kitle ABD/Avrupa seçilmişti. 19 Ekim'de
// Play Console'a bakıldı: oyunu yüklü tutan kullanıcıların neredeyse
// tamamı **Türkiye**. Yani oyuncular oyunu kendi dillerinde görmüyordu ve bunu
// söyleyen hiçbir ölçüm yoktu.
//
// Çeviri eklendi. Bu dosya onun **bütün** olup olmadığını ölçüyor,
// çünkü yarım çeviri iki yerden bozulur ve ikisi de sessiz:
//
//   1. Tabloda eksik/boş bir karşılık — `T()` İngilizceye düşüyor ve
//      hiçbir şey patlamıyor.
//   2. Ekranda tablodan gelmeyen bir yazı — `innerHTML` ile elle
//      kurulmuş bir satır, tablo kontrolünün hiç görmediği yerde.
//
// İkincisi Motor Works'te dört yerde çıktı ve en sinsisi bir reklam
// düğmesiydi: `data-t`'si doğruydu, açılışta Türkçeydi, **bir kere
// reklam izleyince** İngilizceye dönüyordu. O yüzden burada da asıl
// kapı tabloya değil **ekrana** bakıyor: her ekran iki dilde açılıyor
// ve iki dilde aynı kalan her yazı şüpheli.
import { chromium } from '/opt/node22/lib/node_modules/playwright/index.mjs';
import { createServer } from 'http';
import { readFileSync } from 'fs';

const srv = createServer((q, r) => {
  const p = q.url === '/' ? '/index.html' : q.url.split('?')[0];
  try {
    const b = readFileSync('/home/user/holegame/www-fruithole' + p);
    r.writeHead(200, { 'content-type': p.endsWith('.js') ? 'text/javascript' : 'text/html' });
    r.end(b);
  } catch { r.writeHead(404); r.end('no'); }
}).listen(8669);

let fail = 0;
const ok = (c, ad, not = '') => { if (!c) fail++; console.log(`  ${c ? 'OK  ' : 'FAIL'} ${ad}   ${not}`); };

const br = await chromium.launch({
  executablePath: '/opt/pw-browsers/chromium',
  args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'],
});
// Yerel sabit: oyun ilk açılışta dili telefonun dilinden seçiyor, ve kapı
// İngilizceden başlayıp düğmeyle Türkçeye geçtiğini varsayıyor. Türkçe bir
// Windows'ta koşunca düğme tersine, İngilizceye çeviriyordu.
const pg = await br.newPage({ viewport: { width: 412, height: 915 }, locale: 'en-US' });
const hata = [];
pg.on('pageerror', e => hata.push(String(e).split('\n')[0]));
// Depo yalnızca **ilk** yüklemede siliniyor. `addInitScript` her
// yüklemede koşuyor ve ilk hâlinde yenilemede de siliyordu: ölçüm
// "seçim kalıcı değil" diye düşüyordu, oysa kaydı silen ölçümün
// kendisiydi. Oyunun hatasıyla ölçümün hatası aynı satır gibi görünür.
await pg.addInitScript(() => {
  try {
    if (!sessionStorage.getItem('olcumTemiz')) {
      localStorage.clear();
      sessionStorage.setItem('olcumTemiz', '1');
    }
  } catch (e) {}
});
await pg.goto('http://localhost:8669/', { waitUntil: 'load' });
await pg.waitForFunction(() => typeof window.fruitHoleDil === 'function', null, { timeout: 60000 });
await pg.waitForTimeout(1200);
// Günlük ödül perdesi menünün önünü kapatıyor.
await pg.evaluate(() => document.getElementById('dailyBtn')?.click());
await pg.waitForTimeout(300);

console.log('\n1) Çeviri tablosu');
const t = await pg.evaluate(() => window.fruitHoleDil());
const bos = Object.entries(t.tablo).filter(([, v]) =>
  !Array.isArray(v) || v.length < 2 || !String(v[0]).trim() || !String(v[1]).trim());
console.log(`     ${t.anahtar.length} anahtar · boş karşılık ${bos.length}`);
ok(t.anahtar.length > 60, 'tablo dolu', `${t.anahtar.length} anahtar`);
ok(bos.length === 0, 'her anahtarın iki karşılığı da dolu', bos.map(b => b[0]).join(', '));

// İki karşılığı **aynı** olan anahtar, çevrilmeyi unutulmuş olabilir.
// Kasıtlı aynı olanlar beyaz listede ve hepsinin bir sebebi var.
const AYNI_SERBEST = new Set([]);
const ayni = Object.entries(t.tablo)
  .filter(([k, v]) => v[0] === v[1] && !AYNI_SERBEST.has(k)).map(([k]) => k);
console.log(`     iki dilde aynı yazan: ${ayni.length ? ayni.join(', ') : '(yok)'}`);
ok(ayni.length === 0, 'çevrilmeyi unutulmuş anahtar yok', ayni.join(', '));

console.log('\n2) Ekrandaki her işaret tabloda var');
// `data-t="yanlisAd"` sessizce anahtarın kendisini yazdırıyor: ekranda
// "notUpg" görünür ve kimse fark etmez.
const eksik = [...new Set(t.isaretli)].filter(k => !t.anahtar.includes(k));
console.log(`     ${t.isaretli.length} işaretli öğe · tabloda olmayan ${eksik.length}`);
ok(t.isaretli.length > 25, 'ekranda işaretli yazı var', `${t.isaretli.length}`);
ok(eksik.length === 0, 'her data-t tabloda karşılığını buluyor', eksik.join(', '));

console.log('\n3) Ekranlar iki dilde');
// Her ekran ve onu açan düğme. Hepsinin **dolu** olması gerekiyor: boş
// bir ekran hiçbir şey ölçmüyor ve kapı sessizce geçer.
const EKRANLAR = [
  ['menu', null],
  ['goals', 'goalsBtn'],
  ['levels', 'levelsBtn'],
  ['upgrades', 'upgBtn'],
  ['shop', 'shopBtn'],
  ['collection', 'collBtn'],
];
const topla = () => pg.evaluate(ekranlar => {
  const out = {};
  // Yalnızca **görünen** yaprak yazı: gizlenmiş bir düğme eski metnini
  // üstünde taşıyor ve onu okumak olmayan bir hata uydurmak olurdu.
  const yaprak = kok => [...kok.querySelectorAll('*')]
    .filter(el => el.children.length === 0 && el.textContent.trim()
                  && el.getClientRects().length > 0)
    .map(el => el.textContent.trim());
  for (const [id, btn] of ekranlar) {
    for (const s of document.querySelectorAll('.screen')) s.classList.remove('show');
    const el = document.getElementById(id);
    if (btn) { const b = document.getElementById(btn); if (b) b.click(); }
    el.classList.add('show');
    out[id] = yaprak(el);
  }
  for (const s of document.querySelectorAll('.screen')) s.classList.remove('show');
  document.getElementById('menu').classList.add('show');
  return out;
}, EKRANLAR);

const en = await topla();
for (const [id] of EKRANLAR) console.log(`     ${id.padEnd(11)} ${en[id].length} yazı`);
ok(Object.values(en).every(v => v.length > 2), 'her ekranda ölçülecek yazı var',
  Object.entries(en).filter(([, v]) => v.length <= 2).map(([k]) => k).join(', '));

await pg.evaluate(() => document.getElementById('menuLang').click());
await pg.waitForTimeout(300);
const tr = await topla();
const dilNo = await pg.evaluate(() => window.fruitHoleDil().dil);
ok(dilNo === 1, 'dil Türkçeye döndü', `${dilNo}`);

console.log('\n4) Türkçede İngilizce kalan yazı');
// Beyaz liste: çevrilmesi **gerekmeyen** şeyler. Marka adı marka,
// rakam dilsiz, kaplama/meyve simgesi zaten resim.
const SERBEST = [
  /^[\d.,:%×+\-/\s]*[KMBT]?[\s%×]*$/,          // sayı, yüzde, çarpan
  /^[^A-Za-zĞÜŞİÖÇğüşıöç]+$/,                   // yalnız simge/emoji
  /^(Peelo|Fruit Hole)$/,                        // marka
  /^(EN|TR)$/,                                   // dil düğmesinin kendisi
  /^(dev|v[\d.]+ \(\d+\))$/,                     // derleme numarası
  // Tarla ve düzen **adları** iki dilde de aynı kalıyor, ve bu bir
  // eksik değil bir tercih: "Valley of Kings" bir yer adı, "Dial" bir
  // düzenin adı. Motor Works'te müdür adları da çevrilmiyor. Oyuncu
  // bunları ad olarak okuyor; çevirmek yirmi dört tema ve yirmi dört
  // düzeni yeniden adlandırmak olurdu ve kazancı belirsiz.
  //
  // Beyaz listeye alınan şey ad; **ada eşlik eden cümle** değil:
  // "Not played yet", "No upgrades — same hole for everyone" ve
  // "N cleared · M stars" çevrildi.
  //
  // Adlar bir kalıpla değil **oyundan okunarak** geçiliyor. İlk
  // hâlinde "en çok üç kelime, büyük harfle başlayan" diye bir kalıp
  // vardı ve o kalıp "Remove ads"i de yutuyordu: yani mağaza
  // başlıklarının çevirisi kalksa kapı yine geçerdi. Liste aşağıda
  // tablodan dolduruluyor, yani yeni bir tema eklenince kendiliğinden
  // kapsanıyor ve çevrilmemiş bir **cümle** asla kapsanmıyor.
];
// Tarla ve düzen adları oyundan okunuyor.
const adlar = await pg.evaluate(() => {
  const t = window.fruitHoleThemeTable();
  const set = new Set();
  for (const th of t.themes) {
    if (th.name) set.add(th.name);
    for (const d of th.patterns || []) set.add(d);
  }
  return [...set];
});
console.log(`     ad beyaz listesi: ${adlar.length} tarla/düzen adı oyundan okundu`);
ok(adlar.length > 20, 'ad listesi oyundan geldi', `${adlar.length}`);
// Bir yaprak yazı emoji + ad biçiminde olabiliyor ("🔴 📀 Dial").
const adIcerir = s => {
  const sade = s.replace(/[^A-Za-zĞÜŞİÖÇğüşıöç' ]/g, ' ').replace(/\s+/g, ' ').trim();
  return adlar.some(a => sade === a);
};
const serbest = s => SERBEST.some(r => r.test(s)) || adIcerir(s);
let supheli = 0;
for (const [id] of EKRANLAR) {
  const b = new Set(tr[id]);
  for (const yazi of new Set(en[id])) {
    if (!b.has(yazi) || serbest(yazi)) continue;
    supheli++;
    console.log(`     ${id.padEnd(11)} "${yazi.slice(0, 56)}"`);
  }
}
if (!supheli) console.log('     (yok)');
ok(supheli === 0, 'Türkçede İngilizce kalan yazı yok', `${supheli} tane`);

// Parçalı kaçak: İngilizce bir cümle **Türkçe bir satırın içine**
// karışırsa yukarıdaki karşılaştırma onu göremiyor — satırın tamamı iki
// dilde farklı olduğu için şüpheli saymıyor. Hata geri konarak görüldü:
// `bits.join(' · ')` ile kurulan satırda bir parça İngilizce bırakıldı
// ve kapı geçti.
//
// Bu satır tabloyu tersten kullanıyor: bir anahtarın **İngilizce**
// karşılığı Türkçe ekranda görünüyorsa, o yer çevrilmemiş demek.
console.log('\n4b) Türkçe satırın içinde kalan İngilizce parça');
const parcali = [];
for (const [k, v] of Object.entries(t.tablo)) {
  const ing = String(v[0]).replace(/\{\d\}/g, '').trim();
  // Kısa ve biçimsel karşılıklar ("EN", "MAX") yanlış alarm üretir.
  if (v[0] === v[1] || ing.length < 12) continue;
  for (const [id] of EKRANLAR) {
    for (const yazi of new Set(tr[id])) {
      if (yazi.includes(ing)) { parcali.push(`${id} · ${k} · "${ing.slice(0, 44)}"`); break; }
    }
  }
}
if (!parcali.length) console.log('     (yok)');
for (const x of parcali) console.log(`     ${x}`);
ok(parcali.length === 0, 'Türkçe satırın içinde İngilizce parça yok',
  `${parcali.length} tane`);

// Oyunun içi ve bitiş perdesi. 6 Aralık'a kadar bu kapı yalnızca altı
// menü ekranını açıyordu ve oyuncunun **her bölümde** gördüğü yazılar
// hiç ölçülmüyordu: "LEVEL 5", "Level Complete!", "Time's Up!", "Retry",
// görev kuralları — Türkçe oyunda hepsi İngilizceydi ve kapı geçiyordu.
// Bu bölüm Türkçede bir sipariş bölümü açıp süreyi bitiriyor, sonra
// 1. bölümü bitiriyor, ve görünen her satırda tablonun **İngilizce**
// karşılığını arıyor (4b ile aynı yöntem).
console.log('\n4c) Oyun içi ve bitiş perdesi Türkçe');
const oyunIci = await pg.evaluate(async () => {
  const bekle = ms => new Promise(r => setTimeout(r, ms));
  // Okunacak yerler her denemeden önce boşaltılıyor: perdede bir önceki
  // açılışın metni kalırsa kapı onu okur ve hiç açılmayan bir perde için
  // de "Türkçe" der.
  const ALAN = ['levelBadge', 'patternTag', 'hint', 'overlayTitle', 'overlaySub',
                'actionBtn', 'overlayStats'];
  const bosalt = () => { for (const id of ALAN) { const e = document.getElementById(id); if (e) e.textContent = ''; } };
  const oku = () => ALAN.map(id => ({ id, yazi: (document.getElementById(id)?.innerText || '').trim() }))
    .filter(x => x.yazi);
  const out = {};
  bosalt();
  window.fruitHoleSetLevel(5); window.fruitHoleStartLevel(); await bekle(2000);
  window.fruitHoleTimeUp(); await bekle(600);
  out.kayip = oku();
  bosalt();
  window.fruitHoleSetLevel(1); window.fruitHoleStartLevel(); await bekle(2000);
  window.fruitHoleClear(); await bekle(3500);
  out.kazanc = oku();
  return out;
});
for (const [ad, satir] of Object.entries(oyunIci)) console.log(`     ${ad.padEnd(7)} ${satir.map(x => x.yazi).join(' | ').slice(0, 150)}`);
ok(oyunIci.kayip.length >= 5 && oyunIci.kazanc.length >= 5, 'bitiş perdeleri açıldı ve okundu',
  `${oyunIci.kayip.length} / ${oyunIci.kazanc.length} satır`);
const ingIc = [];
for (const [k, v] of Object.entries(t.tablo)) {
  if (v[0] === v[1]) continue;
  // Sabit kısımlar ayrı ayrı aranıyor: "{0} left" kalıbının sabiti
  // "left". Uzun parça satırın içinde, kısa olan ("LEVEL", "Retry") tam
  // kelime olarak. Düzen etiketinde kısa kelime aranmıyor: orada yer
  // adları duruyor ve "Gadget Shop" tablodaki "Shop" ile çakışır.
  const parca = String(v[0]).split(/\{\d\}/).map(x => x.trim()).filter(x => x.length >= 4);
  const kelime = (p, y) => (' ' + y.replace(/[^A-Za-z']/g, ' ') + ' ').includes(' ' + p + ' ');
  for (const { id, yazi } of [...oyunIci.kayip, ...oyunIci.kazanc]) {
    const bul = parca.some(p => p.length >= 8 ? yazi.includes(p)
      : id !== 'patternTag' && /^[A-Za-z']+$/.test(p) && kelime(p, yazi));
    if (bul) { ingIc.push(`${k}: "${yazi.slice(0, 50)}"`); break; }
  }
}
for (const x of ingIc) console.log(`     ${x}`);
ok(ingIc.length === 0, 'oyun içinde ve perdede İngilizce yok', `${ingIc.length} tane`);

console.log('\n5) Seçim kalıcı');
// Bir kere Türkçeye alan oyuncu, oyunu kapatıp açınca İngilizce
// bulmamalı — ve telefonunu İngilizceye çevirince de.
await pg.reload({ waitUntil: 'load' });
await pg.waitForFunction(() => typeof window.fruitHoleDil === 'function', null, { timeout: 60000 });
await pg.waitForTimeout(800);
const sonra = await pg.evaluate(() => ({
  dil: window.fruitHoleDil().dil,
  oyna: document.getElementById('playBtn').textContent.trim(),
}));
console.log(`     yenilemeden sonra dil ${sonra.dil} · Play düğmesi "${sonra.oyna}"`);
ok(sonra.dil === 1, 'seçim yenilemeden sonra duruyor', `${sonra.dil}`);
ok(sonra.oyna === 'Oyna', 'ekran da Türkçe açıldı', sonra.oyna);

console.log('\n6) İşaret kapanış etiketinde değil, ses düğmesi dili tutuyor');
// 8 Aralık'ta bulundu: yedi yerde `</span data-t="sound">Sound` yazılmıştı.
// Tarayıcı kapanış etiketindeki özniteliği sessizce atıyor, yani yazı hiç
// işaretlenmiyor ve 1. bölümdeki karşılaştırma onu hiç görmüyor —
// duraklatma ekranı ve menü başlıkları Türkçe oyunda İngilizceydi.
// Bu yüzden kaynağın kendisine bakılıyor: kapanış etiketinde öznitelik
// geçerli HTML'de hiçbir yerde olamaz.
const kaynak = readFileSync('/home/user/holegame/www-fruithole/index.html', 'utf8');
const kapanis = [...kaynak.matchAll(/<\/[a-z][\w-]*\s+[^>]*>/gi)].map(m => m[0]);
for (const x of kapanis.slice(0, 8)) console.log(`     ${x}`);
ok(kapanis.length === 0, 'kapanış etiketinde öznitelik yok', `${kapanis.length} tane`);
// Ses düğmesi her basışta yeniden yazılıyor ve eskiden `textContent =
// '🔊 Sound'` ile hem simgeyi siliyor hem İngilizceye dönüyordu.
const ses = await pg.evaluate(() => {
  const b = document.getElementById('pauseMute');
  const oku = () => ({ yazi: b.textContent.trim(), simge: !!b.querySelector('.bIco') });
  b.click(); const bir = oku(); b.click(); const iki = oku();
  return { bir, iki };
});
console.log(`     ses düğmesi: "${ses.bir.yazi}" (simge ${ses.bir.simge}) → "${ses.iki.yazi}" (simge ${ses.iki.simge})`);
ok(ses.bir.yazi === 'Ses' && ses.iki.yazi === 'Ses', 'ses düğmesi basınca da Türkçe', ses.bir.yazi);
ok(ses.bir.simge && ses.iki.simge, 'ses düğmesi basınca simgesini kaybetmiyor');

// Grafik şeridi. Yalnızca WebGL bağlamı düşünce açılıyor, yani yukarıdaki
// taramalar onu hiç görmüyor — ve 10 Aralık'a kadar metni elle yazılmış
// İngilizceydi: Türkçe oyunda "Graphics restarting…" (Kaan'ın ekran
// görüntüsü). Bağlam bilerek düşürülüyor. Okumadan önce yazı boşaltılıyor:
// şeridin HTML'deki ilk metni zaten çevrilmiş olabilir, ve ölçüm kendi
// bıraktığı artığı okumamalı.
console.log('\n5) Grafik şeridi Türkçe oyunda');
const gl = await pg.evaluate(async () => {
  document.getElementById('glBarText').textContent = '';
  const dustu = window.fruitHoleLoseGl();
  for (let i = 0; i < 40; i++) {
    await new Promise(r => setTimeout(r, 100));
    const b = document.getElementById('glBar');
    if (b && !b.hidden) break;
  }
  return { dustu, acik: !document.getElementById('glBar').hidden,
           yazi: document.getElementById('glBarText').textContent.trim(),
           beklenen: window.fruitHoleDil().tablo.glRestart };
});
console.log(`     bağlam düştü: ${gl.dustu} · şerit açık: ${gl.acik} · "${gl.yazi}"`);
ok(gl.dustu && gl.acik, 'grafik şeridi açıldı', JSON.stringify(gl));
ok(gl.yazi === gl.beklenen[1] || gl.yazi === 'Görüntü yeniden başlatılamadı.',
   'grafik şeridi Türkçe', gl.yazi);

// --- 7) Öteki yedi dil -------------------------------------------------
//
// 13 Aralık'ta mağaza sayfası yedi dilde daha yayına girdi ve oyun hâlâ
// yalnızca İngilizce/Türkçe konuşuyordu; 14 Aralık'ta `CEVIRI` eklendi. Bu
// bölüm onun bütün olduğunu ölçüyor, Türkçe için yukarıda yapılanın aynısı:
// tablo dolu mu, ve **ekranda** İngilizce kalan yazı var mı.
//
// Bir fark: bu dillerde bazı kelimeler İngilizceyle aynı yazılıyor ve
// bu doğru — Almancada "Level", "Shop", Fransızcada "Collection". Onlar
// tablodan okunuyor: çevirisi İngilizcesiyle **bilerek aynı** yazılmış
// anahtarlar serbest, gerisi şüpheli. Elle bir liste yazılsaydı, unutulmuş
// bir çeviri de o listeye girip geçebilirdi.
console.log('\n7) Öteki yedi dil');
const yedi = await pg.evaluate(() => {
  const t = window.fruitHoleDil();
  return { tablo: t.tablo, ceviri: t.ceviri, diller: t.diller };
});
const yerTutucu = x => (String(x).match(/\{\d\}/g) || []).sort().join();
const tabloSorun = [];
for (const k of Object.keys(yedi.tablo)) {
  const c = yedi.ceviri[k];
  if (!c || c.length !== yedi.diller.length - 2) { tabloSorun.push(k + ' (yok/eksik)'); continue; }
  c.forEach((x, i) => {
    if (!x || !String(x).trim()) tabloSorun.push(`${k} ${yedi.diller[i + 2]} boş`);
    else if (yerTutucu(x) !== yerTutucu(yedi.tablo[k][0])) tabloSorun.push(`${k} ${yedi.diller[i + 2]} yer tutucu`);
  });
}
console.log(`     ${Object.keys(yedi.ceviri).length} anahtar × ${yedi.diller.length - 2} dil · sorun ${tabloSorun.length}`);
ok(tabloSorun.length === 0, 'her anahtarın yedi karşılığı da dolu ve yer tutucuları aynı', tabloSorun.slice(0, 5).join(', '));

// Düğme sırayla geziyor: şu an Türkçe (1), yedi basış es…fr.
const kacak = {};
for (let i = 2; i < yedi.diller.length; i++) {
  await pg.evaluate(() => document.getElementById('menuLang').click());
  await pg.waitForTimeout(300);
  const d = await pg.evaluate(() => window.fruitHoleDil().dil);
  const kod = yedi.diller[i];
  ok(d === i, `dil düğmesi ${kod}'ye geçti`, `${d}`);
  const ekran = await topla();
  // Bu dilde İngilizcesiyle bilerek aynı yazılmış metinler, sayılar
  // yerine herhangi bir şey gelebilecek biçimde.
  const bilerek = Object.keys(yedi.tablo)
    .filter(k => yedi.ceviri[k][i - 2] === yedi.tablo[k][0])
    .map(k => new RegExp('^' + yedi.tablo[k][0].replace(/[.*+?^$()|[\]\\]/g, '\\$&').replace(/\{\d\}/g, '.+') + '$'));
  const liste = [];
  for (const [id] of EKRANLAR) {
    const b = new Set(ekran[id]);
    for (const yazi of new Set(en[id])) {
      if (!b.has(yazi) || serbest(yazi) || bilerek.some(r => r.test(yazi))) continue;
      liste.push(`${id}: "${yazi.slice(0, 40)}"`);
    }
  }
  kacak[kod] = liste;
  console.log(`     ${kod}  İngilizce kalan: ${liste.length ? liste.join(' · ') : '(yok)'}`);
}
const kacakSay = Object.values(kacak).reduce((a, l) => a + l.length, 0);
ok(kacakSay === 0, 'yedi dilin hiçbirinde İngilizce kalan yazı yok', `${kacakSay} tane`);

// Telefonun dili: Almanca bir telefonda oyun ilk açılışta Almanca.
{
  const p2 = await br.newPage({ viewport: { width: 412, height: 915 }, locale: 'de-DE' });
  await p2.goto('http://localhost:8669/', { waitUntil: 'load' });
  await p2.waitForFunction(() => typeof window.fruitHoleDil === 'function', null, { timeout: 60000 });
  const r = await p2.evaluate(() => ({ dil: window.fruitHoleDil().dil, kayitli: localStorage.getItem('fruithole_lang'),
    oyna: document.getElementById('playBtn').textContent.trim() }));
  // Bu sayfa ölçümün kendi kaydını paylaşıyor (aynı köken): kayıtta bir
  // seçim varsa cihaz dili okunmaz, ve doğrusu da bu.
  if (r.kayitli == null) {
    ok(r.dil === yedi.diller.indexOf('de'), 'Almanca telefonda Almanca açılıyor', `${r.dil} · "${r.oyna}"`);
  } else {
    console.log(`     (kayıtta seçim var: ${r.kayitli} — cihaz dili ayrı sayfada ölçülemedi)`);
  }
  await p2.close();
}

ok(hata.length === 0, 'sayfa hatası yok', hata[0] || '');
console.log(fail ? `\n${fail} kontrol düştü` : '\nhepsi geçti');
process.exitCode = fail ? 1 : 0;
await br.close(); srv.close();
