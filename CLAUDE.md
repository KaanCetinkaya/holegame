# holegame

## Kaan'a komut verirken

**Her komut bloğu `cd C:\Users\HP\holegame` ile başlar.** Kaan komutları
kopyalayıp yapıştırıyor ve terminali çoğu zaman başka bir klasörde açık
oluyor; `cd`'siz bir blok ya yanlış yerde çalışıyor ya da "nerdeyim" diye
geri dönüp bir tur kaybettiriyor. Tek satırlık komutlarda da geçerli.

```
cd C:\Users\HP\holegame
npm run release:fruithole
```

Makinesi Windows, kabuk PowerShell. JDK:
`C:\Program Files\Eclipse Adoptium\jdk-21.0.12.8-hotspot`.

**`&&` kullanma, her komut ayrı satır.** Kaan'ın PowerShell'i 5.1 ve `&&`
orada bir ayraç değil: komut hiç çalışmıyor, yerine
*"The token '&&' is not a valid statement separator in this version"* diyor.
Üç komutu tek satıra dizmek, üçünün de çalışmaması demek.

```
cd C:\Users\HP\holegame
git add -A
git commit -m "mesaj"
git push
```

## Derleme

Uygulama başına ayrı komut var ve `node build-aab.mjs` tek başına **Hole**'u
derler, Fruit Hole'u değil. Doğrusu:

```
cd C:\Users\HP\holegame
npm run release:fruithole  # Play'e gidecek paket: GERÇEK reklamlar
npm run aab:fruithole      # aynısı ama TEST reklamlarıyla, yalnızca deneme için
```

**Play'e yüklenecek paket her zaman `release:<uygulama>` ile derlenir.**
`aab:` de imzalı, yüklenebilir bir .aab üretiyor ve Play onu itirazsız kabul
ediyor — ama içinde test reklamları var: oyuncu "Test Ad" görür, gelir sıfır.
Fark yalnızca derleme çıktısının ilk satırında: `REKLAMLAR GERÇEK` mi,
`reklamlar test` mi. 13 Aralık'ta Fruit Hole 56 `aab:` ile derlenip üretime
taslak olarak yüklendi; incelemeye gitmeden fark edildi ve 57 ile
değiştirildi. Bu dosya o gün `aab:` diyordu.

`release:` sonrası `node build-www.mjs` çalıştır: `www-fruithole` gerçek
reklamlı kalırsa tarayıcıda denerken kendi reklamına tıklamak hesabı
kapattırır.

`git pull` sonrası **`npm install`**. Capacitor eklentileri `node_modules`'tan
okunuyor, `package.json`'dan değil — kurulmamış bir eklenti sessizce
derlemenin dışında kalır ve derleme yine başarılı olur. (`build-aab.mjs` artık
bunu önden yakalıyor; sebebi README'de, "🏆 neden çıkmıyordu".)

**Analitik için depo kökünde `google-services.json` olmalı** (git'e
girmez, Firebase'den indiriliyor). Yoksa `release:`/`aab:` bilerek duruyor:
eklenti dosyasız da derleniyor ama hiçbir olay gitmiyor. Kurulum ve olay
listesi `ANALITIK.md`'de; bilerek analitiksiz derlemek için önce
`$env:ANALITIKSIZ=1`.

Her yükleme yeni bir `versionCode` ister: `app-version.json`'ı artır. Bir
sürüm koduna, hiç gönderilmemiş bir taslağa yüklense bile, bir daha
dokunulamaz.

**Bulut kayıt** `play-games.json`'dan açılıyor ve kapalı geliyor: Play
Console'da "Kayıtlı oyunlar" açılmadan `bulutKayit: true` yapılmaz. Üç oyunun
ortak kodu `bulut/bulut.js`, adımlar ve kurallar `BULUT.md`'de. Yeni bir
kayıt anahtarı oyunun önekini taşıyorsa kendiliğinden buluta gidiyor;
telefona ait bir şeyse (izin, dil, ses) `BULUT_HARIC`'e yazılmalı.

## Testler

```
cd C:\Users\HP\holegame
npm test
```

Bu, geliştirilen iki oyunu koşturuyor: Motor Works (51 ölçüm, 5 dakika) ve
Slice Rush (38, 19 dakika), toplam **89 ölçüm, ~25 dakika**. Tek tek:
`npm run test:tycoon`,
`npm run test:slicer`. İkisinden önce `bulut` da koşuyor (üç oyunun bulut
kaydı, ~1.5 dakika; tek başına `npm run test:bulut`). Fruit Hole ayrı, çünkü 94 ölçümü var:
`npm run test:fruithole` yükleme öncesi bakılacak **31 ölçüm, ~45 dakika
(Kaan'ın makinesinde ~48)**,
`npm run test:fruithole:tam` hepsi (saatler). Hepsi birden:
`npm run test:all`.

Listeye `holeboss` eklendi (2 dakika, ölçüldü). Gerekçesi: yükleme öncesi
takımın işi, **oyuncunun göreceği bir şeyin sessizce kaybolmasını**
yakalamak — ve tam bu oldu. Bir turun finali (Cup Night + kupa) 55
bölümde bir geliyor ve o bölüm bulmaca/görev tahtasına denk gelirse o
turda hiç olmuyordu; 56-110 turu böyleydi, yani 90'ın üstündeki bir
oyuncu oyunun "FINAL" dediği şeyi bir kez bile görmüyordu. Aylarca
yüklendi, çünkü hiçbir yükleme öncesi ölçüm ona bakmıyordu. Şimdi
bakıyor: 120 bölümde iki Cup Night, ikisi de ızgara tahtası, ikisinde de
kolos kupa ve tahtanın öbür ucunda.

Listeye `holediag` de eklendi (35 saniye, ölçüldü) ve gerekçesi
`holeboss`unkiyle aynı sınıftan: 18 Ekim'de teşhis ekranının **oyun
bozukken hiç açılmadığı** bulundu — `showDiag` tek parça bir metin
üreticisi çağırıyordu, okuduğu bir şey patlayınca ekran hiç açılmıyordu.
Yani ekran tam ihtiyaç duyulan anda çalışmıyordu ve bu hiçbir yerde
görünmüyordu: "teşhis ekranı var" sanıldığı için oraya bakılmıyordu bile.
Oyuncunun normalde görmediği bir ekran, ama bozuk bir kurulumda elimizdeki
tek kanal — ve 35 saniye, yirmi sekiz dakikalık takımın yanında bedava.

Listeye `holeekran` da eklendi (9 Aralık) ve gerekçesi yine aynı sınıftan:
ilk turun 55 bölümündeki ızgara tahtalarının **oyuncunun ekranında** bir
şekil gösterip göstermediğini ölçüyor — kamera penceresinde en az üç
meyve, hiçbir meyve %60'ı, hiçbir yükseklik %75'i geçmiyor. 9 Aralık'ta
dört tur boyunca 30 bölüm yeni motiflere geçirildi ve dokuzu bu eşikleri
düşürdü; hiçbiri fark edilmedi, çünkü ölçüm listede değildi. Ekranda tek
renk bir kütle ya da düz bir halı, oyuncunun hemen göreceği şey.

Listeye `holekartsaat` da eklendi (21 Aralık, ~8.5 dakika). Saat
1.6'ya indikten sonra bütün kartlı bölümler (194) yolundaki her şeyi yiyen
botla tarandı ve üçünde bot saatin %100'ünden fazlasını kullanıyordu —
yani oyuncu kaybedebilirdi. Kararı ölçen `holesaat` yalnızca tam takımda
koşuyor ve her üç bölümden birine bakıyor, o üçü aradan kaçmıştı. Betik
iki kapı kuruyor: hiçbir bölüm %90'ı geçmiyor (tabanla %84) ve ortanca
%35'in altına düşmüyor, yani saat 2.8'in bolluğuna dönmüyor (%29).

Listeye `holeok` da eklendi (26 Aralık, ~1 dakika). Öteki bütün botlar
tahtanın tamamını biliyor; bu bot **yalnızca kadrajı** görüyor, oyuncu gibi.
İlk koşuda çıkan: 5. bölümde 127 saniyenin 92'sinde ekranda hedef yoktu ve
bölüm kaybediliyordu. Yol gösteren ok o gün bütün bölümlere açıldı.
Aynı botun yavaşı 6, 16 ve 56'da okla da kaybediyordu; o üç tahta ek süre aldı.
Oyuncunun ne yaşadığını soran bir ölçüm yazarken bu botu kullan.

Listeye `holesevgi` de eklendi (29 Aralık, ~1 dakika): Sevgililer Günü
etkinliği 1 Şubat'ta kendiliğinden açılıyor ve o güne kadar oyunda görünmüyor,
yani bozulursa bunu ilk gören oyuncu olurdu. Takvimi tarayıcının saatini
değiştirerek ölçüyor. `--kare` ile `/tmp/sevgi` altına ekran görüntüsü alıyor.
31 Aralık'tan beri bahar etkinliğini de (Çiçek Günleri, 20 Mart – 4 Nisan)
aynı kapılardan geçiriyor; yeni bir etkinlik betiğin başındaki tabloya bir satır.

Listeye `holenotif` de eklendi (29 Aralık, ~1 dakika), aynı sebeple: 1 Şubat
haberi telefona haftalar önceden kuruluyor ve yanlış kurulursa bunu o gün
oyuncu görür. Kural günde **bir** bildirim; betik yedi ayrı günde sahte saatle
eklentiye ne gönderildiğine bakıyor.

Listeye `holedonus` da eklendi (1 Ocak, ~1.5 dakika), `holenotif` ile aynı
sebeple: günlerce gelmeyen oyuncunun 3. ve 7. gün haberi telefona önceden
kuruluyor, ve haberin dediği hediye o gün gerçekten orada olmalı.

Listeye `holehata` da eklendi (31 Aralık, ~1 dakika): hata avında bulunan on
dört akış hatası (menüye dönüş, reklam yüklenirken basılan düğme, gün
değişimi, duraklama). Reklamı ve Play'i betiğin yönettiği tek ölçüm o; akışa
dair yeni bir hata bulununca `VAKA`ya bir madde yaz.

Takımın süresinin neredeyse tamamı tek betikte: `holeboot` ~1000 saniye,
kalan on sekizi toplam ~720. Sebebi ölçtüğü şey değil, **çizim**: altmış
bölümü altmışar kare oynatıyor ve bu konteynerde bir kare 300-450 ms.
Bayrağı açmıyor ve açmamalı: aradığı şey "bu bölüm oynanırken bir yer
patlıyor mu" ve çizim o yolun yarısı — `renderer.render` atlanırsa orada
patlayan bir satır ölçümün hiç uğramadığı yerde kalır. Pahalı ama
ölçtüğü şeyin parçası.

Sayılar ölçülerek yazıldı ve bir gecede değişti: çizim kapatılınca Fruit
Hole'un yükleme öncesi takımı 37 dakikadan 24'e indi, ve hiçbir şey iddia
etmeyen 22 betik takımdan çıkarıldı (ayrıntısı `scratchpad/kosu.mjs`
içindeki `URETEN` listesinde). Onlar silinmedi, elle koşturuluyor:
`holesheet` bütün düzenleri tek sayfaya diziyor, `tycoon`…`tycoon6` denge
denemelerinin ham çıktısı.

Önce `build-www.mjs` çalışıyor, sonra betikler sırayla; sonunda tek bir
özet, hangisi kaç saniye sürdü ve düşen varsa onun FAIL satırları.

Hepsi Playwright + gerçek sayfa. Konteynerde GPU yok, SwiftShader'la
çiziliyor ve bir kare 300-450 ms sürüyor.

**Aynı komutlar Kaan'ın Windows makinesinde de çalışıyor.** Betikler
konteyner yollarıyla yazılı (`/opt/node22/...playwright`,
`/opt/pw-browsers/chromium`, `/home/user/holegame`, `/tmp`) ve Windows'ta
hiçbiri yok. `kosu.mjs` konteynerde olmadığını görünce her betiğin yolları
çevrilmiş bir kopyasını geçici klasöre yazıp onu koşturuyor: playwright
deponun `node_modules`'undan, tarayıcı makinedeki Chrome (`channel:
'chrome'`), dil İngilizce (Türkçe Windows'ta oyun Türkçe açılıyor ve
İngilizce metin bekleyen kapılar düşüyordu). Yeni betik yazarken bu
yolları aynı biçimde yaz ki çeviri onları bulsun; göreli import kullanma,
kopya başka klasörde koşuyor. Eskiden bunu ayrı bir `kosu-win.mjs`
yapıyordu ve betik listesini kendisi tutuyordu — takıma eklenen bir betik
Windows'ta koşmuyordu. Kaldırıldı.

**Takımı kısaltmanın yolu `--esanli=3`** (27 Aralık): `node
scratchpad/kosu.mjs sl slice --esanli=3` betikleri yan yana koşturuyor. Aynı
portu dinleyenler üst üste gelmiyor, kare süresi ölçenler ve `holeboot`
sonda tek başına koşuyor. Varsayılan 1; bayraksız komutlar eskisi gibi
sırayla.

**İki takım aynı anda koşturulmaz.** `kosu.mjs` başlarken
`scratchpad/ciktilar`'ı siliyor, yani ikinci koşu birincinin bütün
çıktılarını götürüyor — ve kötü ihtimalde birincinin yazmaya
çalıştığı dosyanın altından klasörü çekiyor. Özet hafızadan basıldığı
için ekranda doğru görünüyor; kaybolan şey, düşen bir betiğe geri
bakma imkânı. (Bir kez oldu: Slice Rush takımı koşarken Motor Works
takımı başlatıldı.)

Düşen bir betiğin **tam çıktısı** `scratchpad/ciktilar/<ad>.txt` dosyasında
duruyor. Özet yalnızca FAIL satırlarını gösteriyor ve bir tabloya geri
bakmak gerektiğinde yirmi dakikalık betiği baştan koşturmak, o arada kod
değiştiyse başka bir şeyi ölçmek demek.

**Bot oynatan ölçümler çizimi kapatıyor** (`fruitHoleDrawOff`,
`sliceDrawOff`, `jeDrawOff`). Kareyi tek tek ilerleten bir betik GPU'suz
saatler sürüyordu — `holemayin` toplu koşuda 3483 saniye — ve ölçtüğü şeyin
(botun nereye gittiği, ne yediği, saatin ne kadarını kullandığı) çizimle
ilgisi yok. Bayrak yalnızca `renderer.render`ı atlıyor; fizik, çarpışma,
saat ve büyüme aynen işliyor, ve bu kullanılmadan önce ölçüldü: aynı
tohumlu tahta, 600 kare, çizimli ve çizimsiz — sonuç birebir aynı, süre 366
saniyeden 1.1 saniyeye indi.

Ekrana bakan ölçümler bunu **açmıyor**: görüntü alan, piksel sayan, kare
süresi ölçen bir betik için çizim ölçtüğü şeyin kendisi. Oyun bayrağı hiç
açmıyor.

Uzun bir ölçüm koşuyu **tek sayfada** yapmasın: SwiftShader'ın WebGL
bağlamı altıncı koşudan sonra düşüyor, oyun saati durduruyor (doğru
davranış) ve ölçüm bunu "oyuncu kaybetti" diye okuyor. `holemayin` tam bunu
yaptı ve "12 koşunun 5'i kazandı" dedi; ölçülebilen beş koşunun beşi de
kazanmıştı. Her koşu kendi sayfasında, ve bağlamı düşen koşu "ölçüm
yapılamadı" diye ayrı sayılıyor (`fruitHoleGl().logged`).

**Testler zamanlamaya bağlı yazılmamalı**, ve bu kural kendi eşiklerini de
kapsıyor. Bir günde dördü birden çıktı:

- `holeboot`'un bölüm başına 25 saniyelik sınırı, altmış karelik bir
  döngünün ~24 saniye sürdüğü yerde duruyordu: koşudan koşuya başka
  bölümler düşüyordu. Sınırın işi hızı ölçmek değil asılı kalmayı
  yakalamaktı; doksan saniyeye çıktı.
- `slicewall` bölüm başına beş tahta kurup iki pencereyi oranlıyordu ve
  oran beş koşuda ×1.69 ile ×3.27 arasında geziniyordu. Örneklem yirmi
  dörde çıkınca sabitlendi.
- `slegri` kuyrukta **göreli** düşüşe bakıyordu: oran %20'ye inmişken
  %23'ten %11'e düşmek "−%53" yazıyor. Puan farkına çevrildi.
- `holecatapult` elle yazılmış bir eşiği ölçüyordu ve o eşik oyunun
  verdiği sözden iki kat büyüktü. Artık eşiği oyundan okuyor.

Ve bir gün sonra beşincisi, 213 yerde birden: `waitForFunction(fn,
options)` yazılmıştı. Playwright'ta ikinci parametre sayfaya geçirilen
**argüman**, seçenek değil — yani yazılan zaman aşımı bir argümana
dönüşüyor ve gerçek sınır sessizce varsayılan otuz saniyede kalıyor.
Doksan altısı 40-120 saniye istiyordu, yani istediğinin üçte birini
alıyordu. Bedeli: `slice` toplu koşuda "sayfa otuz saniyede açılmadı"
diye düştü, tek başına sorunsuz geçti. Doğrusu `waitForFunction(fn,
null, options)`, ve `slbelge` artık buna kapı kuruyor — depodaki 182
betiğin hepsini tarıyor, çünkü hata oyuna değil araca ait.

Kural: eşik **seçilmez, ölçülür**. Aynı yapımı üç kez koşturup gürültüyü
gör, eşiği onun üstüne koy. Ve ölçümü bir kere de **hatayı geri koyarak**
çalıştır — geçmesi gereken yerde geçmek yetmez, düşmesi gereken yerde
düşmeli.

**Ölçümden önce okunacak yer boşaltılır.** 18 Ekim'de teşhis perdesine
yazılan kapı "beş bölümün beşi de yazılıyor" diyordu ve hatayı geri
koyunca — perde hiç açılmazken — yine OK yazdı: perdenin gövdesinde bir
önceki açılışın metni duruyordu ve kapı onu okuyordu. Yani kapı
ölçtüğünü sandığı şeyi değil, kendi bıraktığı artığı ölçüyordu. Artık
her denemeden önce gövde boşaltılıyor. Aynı gün ikinci bir çeşidi:
"aynı hata iki kez yazılmıyor, sayılıyor" kapısı, tekrarlanan mesajı
yedi yeni hatanın **önünde** atıyordu, mesaj kutudan düşüyor ve kapı
"kutuda yok" deyip geçiyordu — hiçbir zaman düşemeyecek bir kapı. Sıra
ters çevrildi.

Ve bir eşik bulunamıyorsa **uydurulmaz**. `holedagilim` için üç istatistik
denendi, üçü de ölçüldü ve üçü de bırakıldı (dosyanın başında yazılı):
sonuncusu dağılımı güzel topluyordu ama sahte bir yığınla denenince kırk
dokuz tahtanın otuz birinde kör çıktı. Dosya artık kapı kurmadığı şeyi
**tabloya** yazıyor ve tek bir dar iddiayı kapı yapıyor. Her zaman geçen
bir kapıdan da, her zaman düşen bir kapıdan da bu iyi.

Düşen bir ölçüm iki şeyden biri olabilir ve ikisi aynı satır gibi görünür:
**bozulmuş bir oyun**, ya da **verilmemiş bir karar**. `holesaat` aylarca
kırmızı durdu çünkü saat yapması gereken işin 3.6 katıydı ve onu kısmak
canlı bir oyunu herkes için zorlaştırmak demekti — kararın sahibi Kaan'dı,
ve betik bunu çıktısında kendi söylüyordu. Böyle bir kırmızıyı sessiz
bırakmak, onu görmezden gelinecek bir satıra çevirir. 21 Aralık'ta Kaan
bir deneme tablosuna (her kat sayısında bot kaç yıldız alıyor, kaç bölüm
kaybediyor) bakıp **1.6**'yı seçti; kapı artık o kararı koruyor. Yani
kararı istemenin yolu: kırmızıyı bırakmak değil, seçeneklerin bedelini
ölçüp tabloyla sormak.

## Dil

Kaan'la Türkçe konuşuluyor. Kod yorumları ve belgeler de Türkçe; commit
mesajları İngilizce.
