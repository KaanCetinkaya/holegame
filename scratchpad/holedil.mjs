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
  // Tarla, düzen ve resim adları burada **değil**. 29 Aralık'a kadar her
  // dilde İngilizce duruyorlardı ve bu dosya onları serbest geçiyordu;
  // artık `ADLAR` tablosundan çevriliyorlar. Serbest olan yalnızca o dilde
  // İngilizcesiyle bilerek aynı yazılanlar (Hollywood, Nazca), ve onlar da
  // elle değil tablodan okunuyor.
];
const adTablo = await pg.evaluate(() => {
  const d = window.fruitHoleDil();
  return { adlar: d.adlar, gereken: d.adGereken, diller: d.diller };
});
{
  const eksik = [];
  for (const ad of adTablo.gereken) {
    const c = adTablo.adlar[ad];
    if (!c || c.length !== adTablo.diller.length - 1) { eksik.push(ad); continue; }
    c.forEach((x, i) => { if (!String(x || '').trim()) eksik.push(`${ad} ${adTablo.diller[i + 1]}`); });
  }
  const fazla = Object.keys(adTablo.adlar).filter(a => !adTablo.gereken.includes(a));
  console.log(`     ${adTablo.gereken.length} yer/düzen/resim adı · Türkçesi aynı: `
    + adTablo.gereken.filter(a => adTablo.adlar[a] && adTablo.adlar[a][0] === a).join(', '));
  ok(adTablo.gereken.length > 100, 'ad listesi oyundan geldi', `${adTablo.gereken.length}`);
  ok(eksik.length === 0, 'her adın sekiz çevirisi de dolu', eksik.slice(0, 6).join(', '));
  ok(fazla.length === 0, 'tabloda oyunda olmayan ad yok', fazla.join(', '));
}
// Bir yaprak yazı emoji + ad biçiminde olabiliyor ("🔴 📀 Dial").
const adSerbest = (s, d) => {
  const sade = s.replace(/[^\p{L}'’\- ]/gu, ' ').replace(/\s+/g, ' ').trim();
  return adTablo.gereken.some(a => sade === a && adTablo.adlar[a] && adTablo.adlar[a][d - 1] === a);
};
const serbest = (s, d) => SERBEST.some(r => r.test(s)) || adSerbest(s, d);
let supheli = 0;
for (const [id] of EKRANLAR) {
  const b = new Set(tr[id]);
  for (const yazi of new Set(en[id])) {
    if (!b.has(yazi) || serbest(yazi, 1)) continue;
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
  // Koleksiyon başlıkları yaprak değil (içlerinde sayaç var), yani yukarıdaki
  // tarama onları hiç görmüyor. Başlığın kendi yazısı ayrıca okunuyor.
  const bas = await pg.evaluate(() => [...document.querySelectorAll('#collList .sect')]
    .map(e => e.firstChild.textContent.replace(/^\S+\s+/, '').trim()));
  const yad = bas.filter(b => !adTablo.gereken.some(a => adTablo.adlar[a][i - 1] === b));
  ok(bas.length > 20 && yad.length === 0, `koleksiyon başlıkları ${kod}`, `${bas.length} başlık${yad.length ? ' · ' + yad.slice(0, 3).join(', ') : ''}`);
  // Bu dilde İngilizcesiyle bilerek aynı yazılmış metinler, sayılar
  // yerine herhangi bir şey gelebilecek biçimde.
  const bilerek = Object.keys(yedi.tablo)
    .filter(k => yedi.ceviri[k][i - 2] === yedi.tablo[k][0])
    .map(k => new RegExp('^' + yedi.tablo[k][0].replace(/[.*+?^$()|[\]\\]/g, '\\$&').replace(/\{\d\}/g, '.+') + '$'));
  const liste = [];
  for (const [id] of EKRANLAR) {
    const b = new Set(ekran[id]);
    for (const yazi of new Set(en[id])) {
      if (!b.has(yazi) || serbest(yazi, i) || bilerek.some(r => r.test(yazi))) continue;
      liste.push(`${id}: "${yazi.slice(0, 40)}"`);
    }
  }
  kacak[kod] = liste;
  console.log(`     ${kod}  İngilizce kalan: ${liste.length ? liste.join(' · ') : '(yok)'}`);
}
const kacakSay = Object.values(kacak).reduce((a, l) => a + l.length, 0);
ok(kacakSay === 0, 'yedi dilin hiçbirinde İngilizce kalan yazı yok', `${kacakSay} tane`);

// Oyun içindeki etiket ("🏝️ Kumsal ⭐ Yıldız") menü ekranlarında yok, yani
// yukarıdaki tarama onu görmüyor. Burada bölümler gerçekten açılıyor ve
// etikette o dildeki ad aranıyor. Dar telefonda (360) taşma da burada:
// "Spieltag in Deutschland" İngilizcesinden uzun.
console.log('\n7b) Bölüm etiketi her dilde');
{
  const p3 = await br.newPage({ viewport: { width: 360, height: 740 }, locale: 'en-US' });
  p3.on('pageerror', e => hata.push(String(e).split('\n')[0]));
  await p3.addInitScript(() => { localStorage.clear(); window.fhSevgi = false; window.fhBahar = false; window.fhYilbasi = false; });
  await p3.goto('http://localhost:8669/', { waitUntil: 'load' });
  await p3.waitForFunction(() => typeof window.fruitHoleDil === 'function', null, { timeout: 60000 });
  await p3.waitForTimeout(800);
  await p3.evaluate(() => { window.fruitHoleDrawOff(true); document.getElementById('dailyBtn')?.click(); });
  const yanlis = [], tasan = [];
  let okunan = 0;
  for (const bolum of [1, 2, 5, 13]) {
    // Etiket önce boşaltılıyor: açılmayan bir bölüm eskisini okutmasın.
    await p3.evaluate(n => {
      document.getElementById('patternTag').textContent = '';
      window.fruitHoleSetLevel(n); window.fruitHoleStartLevel();
    }, bolum);
    await p3.waitForFunction(() => document.getElementById('patternTag').textContent.trim(), null, { timeout: 60000 });
    for (let i = 0; i < adTablo.diller.length; i++) {
      const x = await p3.evaluate(() => {
        // Kutu ekran boyu, yani kutuyu ölçmek hiçbir zaman düşmez: yazının kendisi.
        const e = document.getElementById('patternTag'), rg = document.createRange();
        rg.selectNodeContents(e);
        const k = rg.getBoundingClientRect();
        const o = { dil: window.fruitHoleDil().dil, yazi: e.textContent.trim(), sol: k.left, sag: k.right };
        document.getElementById('menuLang').click();
        return o;
      });
      okunan++;
      // Etikette geçen İngilizce ad, o dilde başka yazılıyorsa kaçaktır.
      if (x.dil > 0) for (const a of adTablo.gereken) {
        const c = adTablo.adlar[a][x.dil - 1];
        if (c !== a && !c.includes(a) && new RegExp(`(^|[^\\p{L}])${a}([^\\p{L}]|$)`, 'u').test(x.yazi)
            && !adTablo.gereken.some(b => adTablo.adlar[b][x.dil - 1].includes(a) && x.yazi.includes(adTablo.adlar[b][x.dil - 1])))
          yanlis.push(`${bolum} ${adTablo.diller[x.dil]} "${x.yazi}"`);
      }
      const varMi = adTablo.gereken.some(a => x.yazi.includes(x.dil ? adTablo.adlar[a][x.dil - 1] : a));
      if (!varMi) yanlis.push(`${bolum} ${adTablo.diller[x.dil]} ad yok "${x.yazi}"`);
      if (x.sol < 0 || x.sag > 360) tasan.push(`${bolum} ${adTablo.diller[x.dil]} ${x.sol | 0}..${x.sag | 0}`);
      if (bolum === 1) console.log(`     ${adTablo.diller[x.dil]}  ${x.yazi}`);
    }
  }
  const afis = await p3.evaluate(() => {
    // Menüdeki afiş: bütün yer adları, dokuz dilde. Taşan yazı burada ya
    // kırpılıyor ya da ikinci satıra iniyor; ikisi de yükseklik/en farkı.
    window.fruitHoleShowMenu();
    const d = window.fruitHoleDil(), bt = document.querySelector('#menu .bt');
    const out = [];
    for (const th of window.fruitHoleThemeTable().themes) {
      if (!d.adlar[th.name]) continue;
      [th.name, ...d.adlar[th.name]].forEach((ad, i) => {
        bt.textContent = ad;
        const rg = document.createRange(); rg.selectNodeContents(bt);
        const k = rg.getBoundingClientRect(), b = bt.parentElement.getBoundingClientRect();
        out.push({ dil: d.diller[i], ad, w: k.width, h: k.height, kirpik: bt.scrollWidth > bt.clientWidth + 1 || k.right > b.right });
      });
    }
    return out;
  });
  const enUzun = afis.reduce((a, b) => b.w > a.w ? b : a);
  console.log(`     menü afişi: ${afis.length} ad · en uzun "${enUzun.ad}" ${Math.round(enUzun.w)} px · satır yüksekliği ${[...new Set(afis.map(x => Math.round(x.h)))].join('/')}`);
  ok(afis.length > 400 && enUzun.w > 40, 'menü afişi ölçüldü', `${afis.length}`);
  const kirpik = afis.filter(x => x.kirpik);
  ok(kirpik.length === 0, 'menü afişinde hiçbir ad taşmıyor', kirpik.slice(0, 5).map(x => `${x.dil} ${x.ad}`).join(', '));
  await p3.evaluate(() => { window.fruitHoleSetLevel(1); window.fruitHoleStartLevel(); });
  await p3.waitForTimeout(500);
  // Uzun etiket yana taşmıyor, **ikinci satıra iniyor** — yani en ölçmek
  // hiçbir zaman düşmez. Ölçülen satır sayısı, İngilizcesine karşı.
  const en2 = await p3.evaluate(() => {
    const d = window.fruitHoleDil(), e = document.getElementById('patternTag');
    const t = window.fruitHoleThemeTable().themes, out = [];
    const olc = yazi => { e.textContent = yazi; const g = document.createRange(); g.selectNodeContents(e);
      const k = g.getBoundingClientRect(); return { w: k.width, h: k.height, sol: k.left, sag: k.right }; };
    const tek = olc('A').h;
    for (let i = 0; i < d.diller.length; i++) {
      const c = a => i ? d.adlar[a][i - 1] : a;
      let n = 0, iki = 0, en = { w: 0 };
      for (const th of t) for (const p of th.patterns || []) {
        if (!d.adlar[th.name] || !d.adlar[p]) continue;
        const yazi = `🎲 ${c(th.name)} 🎲 ${c(p)}  ⭐⭐⭐`, k = olc(yazi);
        n++; if (k.h > tek * 1.5) iki++;
        if (k.w > en.w) en = { ...k, yazi };
      }
      out.push({ dil: d.diller[i], n, iki, ...en });
    }
    return out;
  });
  for (const x of en2) {
    console.log(`     ${x.dil}  ${x.n} etiket · iki satıra inen ${x.iki} · en uzun ${Math.round(x.w)} px  ${x.yazi}`);
    if (x.iki || x.sol < 0 || x.sag > 360) tasan.push(`${x.dil} ${x.iki} etiket iki satır`);
  }
  ok(okunan === 36 && en2.every(x => x.w > 40), 'etiket dört bölümde dokuz dilde okundu', `${okunan}`);
  ok(yanlis.length === 0, 'etikette o dilin adı yazıyor', yanlis.slice(0, 4).join(' · '));
  ok(tasan.length === 0, 'etiket 360 piksellik ekranda tek satır', tasan.join(' · '));
  await p3.close();
}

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
