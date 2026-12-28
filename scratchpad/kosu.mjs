// Bütün ölçümleri sırayla koştur ve tek bir özet yaz.
//
//   node scratchpad/kosu.mjs            # hepsi
//   node scratchpad/kosu.mjs ty         # yalnızca Motor Works
//   node scratchpad/kosu.mjs sl slice   # Slice Rush
//   node scratchpad/kosu.mjs ty --esanli=3   # üç betik yan yana
//
// Neden var: takımı koşturmanın tek yolu elle yazılan bir kabuk
// döngüsüydü, ve o döngü Kaan'ın makinesinde çalışmıyor — orası
// PowerShell, `for f in ...; do` orada bir şey ifade etmiyor. Yani
// ölçümleri yazan kişi onları koşturabiliyordu, oyunu derleyen kişi
// koşturamıyordu.
//
// Görsel üreten betikler listede yok: ölçüm değiller, dosya yazıyorlar.
import { readdirSync, mkdirSync, writeFileSync, readFileSync, rmSync, existsSync } from 'fs';
import { spawn } from 'child_process';
import { dirname, join, sep } from 'path';
import { tmpdir } from 'os';
import { fileURLToPath } from 'url';

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, '..');
// Her betiğin tam çıktısı bir dosyaya yazılıyor.
//
// Özet yalnızca FAIL satırlarını tutuyordu ve bir ölçüm düştüğünde geriye
// bakılacak hiçbir şey kalmıyordu: `holemayin` bir toplu koşuda düştü,
// tablosu gitti, ve neden düştüğünü anlamak için yirmi dakikalık betiği
// baştan koşturmak gerekti — düşen hâliyle değil, aradan geçen
// değişikliklerle birlikte, yani ölçtüğü şey artık aynı değildi.
//
// Klasör her koşuda sıfırlanıyor: eski bir koşunun çıktısı yeni koşunun
// çıktısı sanılırsa, saklamak hiç saklamamaktan kötü.
const CIKTI = join(HERE, 'ciktilar');
try { rmSync(CIKTI, { recursive: true, force: true }); } catch {}
mkdirSync(CIKTI, { recursive: true });

// Ölçüm değil, üretim: mağaza görselleri, klipler, ve **bakılan** testler.
// Çalıştırılırsa dakikalar harcayıp dosya yazıyorlar ve hiçbir şey
// ölçmüyorlar.
//
// Bu liste sonradan büyüdü ve sebebi tek satırla: adı geçenlerde bir
// `check` yok. (`holefirst` bir süre buradaydı ve çıkarıldı — ona üç kapı
// yazıldı: ilk ekranda kilitli öğe yok, oynamak için en çok iki dokunuş,
// ve ilk on lokmada delik bir rozet kademesi büyüyor.) Yani takımda "OK" yazıyorlar ve o OK bir şey
// söylemiyor — sayfa açıldı, görüntü alındı, çıkış kodu sıfır. Bir şey
// iddia etmeyen bir satırın geçmesi, geçmek değil.
//
// İkinci bedeli süre: `holesheet` otuz dört kareyi tek tek açıp ffmpeg ile
// diziyor ve toplu koşuda yarım saati geçti; `holekare` ile `holefirst`
// ekran görüntüsü alıyor. Tam takımın koşturulabilir olması, içinde ölçüm
// olmayan şeyin bulunmamasına bağlı.
//
// Hâlâ elle koşturuluyorlar ve işleri o: `node scratchpad/holesheet.mjs`
// bütün düzenleri tek sayfaya diziyor, Kaan "şu bölüm yamuk duruyor"
// dediğinde bakılan şey o.
// `tycoon` … `tycoon6`: Motor Works'ün denge **denemeleri**. README'nin
// "Denge — üç deneme" bölümünün ham çıktısı, ve altısında tek bir iddia
// yok: tablo basıp çıkış kodu sıfır dönüyorlar. Takımda "OK" yazdıkları
// sürece korudukları bir şey varmış gibi görünüyorlardı — oysa maliyet
// eğrisi bozulsa altısı da yine OK yazardı. O iddiayı `tydenge.mjs`
// kapıya çevirdi; bunlar elle koşturulacak denemeler olarak duruyor
// (`tycoon2` tek başına 57 saniye).
const URETEN = ['tyshots', 'tyfeature', 'slshots', 'slframe', 'slblade',
                'holeshot', 'kosu',
                'holesheet', 'holekare', 'holesecim', 'holediagbtn',
                // Bakılan raporlar: şerit haritaları gözle okunur,
                // `holeyogun` klibe uygun tahtaları sıralıyor, `holetemasay`
                // ise `holetheme`in zaten kapı yaptığı şeyi ikinci kez
                // yazıyor ("her tema ilk turda çıkıyor").
                'holeserit', 'holeyogun', 'holetemasay',
                // Taban raporları: kendi metinleri öyle diyor. `holeinstance`
                // "o işten önceki **taban**" (çizim çağrısı ve üçgen sayısı),
                // `holegrow` deliğin büyüme tablosu — ikisi de bir sayı
                // veriyor, bir iddia vermiyor, ve `holegrow` tek başına 318
                // saniye. Doğru değerin ne olduğu ölçümle gelmeli; eşik
                // seçerek kapı kurmak bu deponun yasakladığı şey.
                'holeinstance', 'holegrow',
                'tycoon', 'tycoon2', 'tycoon3', 'tycoon4', 'tycoon5', 'tycoon6',
                // Ödülün okuduğu teorik hızı kasaya girenle yan yana koyan tablo;
                // bir karar için veri, iddia değil (tycoon/store/listing.md).
                'tyodulhiz'];

// Önek verilmezse **yalnızca geliştirilen iki oyun**: Motor Works ve
// Slice Rush, yaklaşık yirmi dakika. Fruit Hole'un doksan üç betiği
// ayrı bir komutta (`npm run test:fruithole`) ve saatler sürüyor —
// `npm test` yazan birinin beklediği şey o değil.
const VARSAYILAN = ['bulut', 'ty', 'sl', 'slice'];
const arg = process.argv.slice(2).filter(a => !a.startsWith('-'));
const onek = arg.length ? arg : VARSAYILAN;
const hepsi = readdirSync(HERE)
  .filter(f => f.endsWith('.mjs'))
  .map(f => f.replace(/\.mjs$/, ''))
  .filter(n => !URETEN.includes(n))
  .filter(n => onek.some(p => n.startsWith(p)))
  .sort();

if (!hepsi.length) {
  console.error('eşleşen betik yok:', onek.join(' '));
  process.exit(1);
}

console.log(`${hepsi.length} ölçüm\n`);
// Kaan'ın makinesinde (Windows) aynı betikler.
//
// Betikler Linux konteyneri için yazıldı: playwright `/opt/node22`
// altından, chromium `/opt/pw-browsers`ten, depo `/home/user/holegame`.
// Windows'ta bu yolların hiçbiri yok ve `npm run test:fruithole` ilk
// betikte düşüyordu. Bunun için `kosu-win.mjs` yazılmıştı, ama ne
// package.json'da ne CLAUDE.md'de geçiyordu ve betik listesini ayrıca elle
// tutuyordu — yani takıma eklenen bir betik Windows'ta koşmuyordu. Çeviri
// buraya alındı: komut tek, liste tek.
//
// Betiklerin kendisi değiştirilmedi: konteyner koşusu onlara bağlı. Her
// betiğin yolları çevrilmiş bir kopyası geçici klasöre yazılıp o
// koşturuluyor (test betiklerinin hiçbiri göreli import kullanmıyor).
const KONTEYNER = existsSync('/opt/node22/lib/node_modules/playwright/index.mjs');
const KOK = ROOT.split(sep).join('/');
const GECICI = join(tmpdir(), 'holegame-kosu');
if (!KONTEYNER) {
  mkdirSync(join(GECICI, 'tmp'), { recursive: true });
  console.log('Windows: yolları çevrilmiş kopyalar, makinedeki Chrome\n');
}
function betik(ad) {
  const asil = join(HERE, ad + '.mjs');
  if (KONTEYNER) return asil;
  const tmp = join(GECICI, 'tmp').split(sep).join('/');
  const s = readFileSync(asil, 'utf8')
    .split('/opt/node22/lib/node_modules/playwright/index.mjs').join(`file:///${KOK}/node_modules/playwright/index.mjs`)
    .split("executablePath: '/opt/pw-browsers/chromium'").join("channel: 'chrome'")
    .split("executablePath:'/opt/pw-browsers/chromium'").join("channel: 'chrome'")
    .split('/home/user/holegame').join(KOK)
    .split('/tmp/').join(tmp + '/')
    // Betikler İngilizce bir konteynerde yazıldı; Türkçe Windows'ta oyun
    // ilk açılışta Türkçe geliyor ve "Free" bekleyen kapı "Bedava" görüyor.
    .split('newPage({').join("newPage({ locale: 'en-US', ")
    .split('newContext({').join("newContext({ locale: 'en-US', ")
    .split('newPage()').join("newPage({ locale: 'en-US' })")
    .split('newContext()').join("newContext({ locale: 'en-US' })")
    .split('args: [').join("args: ['--lang=en-US', ")
    .split('args:[').join("args:['--lang=en-US', ");
  const kopya = join(GECICI, ad + '.mjs');
  writeFileSync(kopya, s);
  return kopya;
}

// Yan yana koşturma (`--esanli=3`). Varsayılan 1, yani eskisi gibi sırayla.
//
// İki kural: aynı portu dinleyen iki betik üst üste gelmiyor, ve kare
// süresi ya da gerçek zaman ölçenler (`TEK`) ötekiler bitince tek başına
// koşuyor — yanında Chrome çalışırken ölçülen kare süresi o betiğin değil.
const ESANLI = Math.max(1, +(process.argv.find(a => a.startsWith('--esanli=')) || '=1').split('=')[1] || 1);
const TEK = ['holeperf', 'typerf', 'tymuzik', 'slframe', 'holeboot'];
const portlar = ad => [...readFileSync(join(HERE, ad + '.mjs'), 'utf8')
  .matchAll(/listen\((\d+)|(?:PORT|port)\s*=\s*(\d+)/g)].map(m => m[1] || m[2]);
const calistir = ad => new Promise(bitti => {
  const c = spawn(process.execPath, [betik(ad)], { cwd: ROOT });
  const r = { stdout: '', stderr: '', status: null };
  c.stdout.setEncoding('utf8').on('data', d => { r.stdout += d; });
  c.stderr.setEncoding('utf8').on('data', d => { r.stderr += d; });
  c.on('error', e => { r.stderr += e; });
  c.on('close', kod => { r.status = kod; bitti(r); });
});

const dusen = [];
const bas = Date.now();
async function kos(ad) {
  const t = Date.now();
  const r = await calistir(ad);
  const sn = ((Date.now() - t) / 1000).toFixed(0);
  // Betikler "geçti"yi farklı söylüyor; tek doğru ölçü çıkış kodu.
  // Son satırı yalnızca okunur bir özet olsun diye yazıyoruz.
  const son = (r.stdout || '').trimEnd().split('\n').pop() || '';
  const iyi = r.status === 0;
  if (!iyi) dusen.push(ad);
  writeFileSync(join(CIKTI, ad + '.txt'),
    `# ${ad} · ${sn}sn · çıkış ${r.status}\n\n${r.stdout || ''}` +
    (r.stderr && r.stderr.trim() ? `\n--- stderr ---\n${r.stderr}` : ''));
  console.log(`  ${iyi ? 'OK  ' : 'DÜŞTÜ'} ${ad.padEnd(14)} ${sn.padStart(4)}sn  ${son.trim().slice(0, 52)}`);
  if (!iyi) {
    // Düşen betiğin çıktısı lazım, yoksa özet "bir şey bozuk" demekten
    // ibaret kalıyor.
    const satir = (r.stdout || '').trimEnd().split('\n');
    for (const l of satir.filter(l => /FAIL|HATA|Error/.test(l)).slice(0, 6))
      console.log(`        ${l.trim().slice(0, 90)}`);
    if (r.stderr && r.stderr.trim())
      console.log(`        ${r.stderr.trim().split('\n')[0].slice(0, 90)}`);
  }
}
const sira = ESANLI > 1 ? hepsi.filter(a => !TEK.includes(a)) : [...hepsi];
const sonda = ESANLI > 1 ? hepsi.filter(a => TEK.includes(a)) : [];
const dolu = new Set(), suren = new Set();
while (sira.length || suren.size) {
  const i = suren.size < ESANLI ? sira.findIndex(a => !portlar(a).some(p => dolu.has(p))) : -1;
  if (i < 0) { await Promise.race(suren); continue; }
  const [ad] = sira.splice(i, 1), pl = portlar(ad);
  pl.forEach(p => dolu.add(p));
  const is = kos(ad).then(() => { pl.forEach(p => dolu.delete(p)); suren.delete(is); });
  suren.add(is);
}
for (const ad of sonda) await kos(ad);
const toplam = ((Date.now() - bas) / 1000 / 60).toFixed(1);
console.log(`\n${hepsi.length - dusen.length}/${hepsi.length} geçti · ${toplam} dakika`);
if (dusen.length) console.log('düşen: ' + dusen.join(', '));
console.log(`her betiğin tam çıktısı: scratchpad/ciktilar/<ad>.txt`);
process.exitCode = dusen.length ? 1 : 0;
