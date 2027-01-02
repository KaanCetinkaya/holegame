# Motor Works

Boş zamanda kendi kendine çalışan bir oto fabrikası (idle/tycoon). Tek dosya,
Three.js, dışarıdan hiçbir görsel dosyası kullanmıyor — bütün modeller ve
dokular oyun açılırken kodla üretiliyor.

    tycoon/index.html          oyunun tamamı
    tycoon/make-assets.py      ikon ve açılış görselleri
    tycoon/assets/             üretilen görseller (build'e girer)

Tarayıcıda denemek için `tycoon/index.html`'e çift tıkla. Paketlenmiş sürüm
için `node build-www.mjs` → `www-tycoon/`.

## İşçi

Fabrikanın eksiği elde yapılacak bir şey yoktu: oyuncu darboğazı buluyor, bir
düğmeye basıyor ve izlemeye dönüyordu. `PAZAR.md`'de ölçülen **arcade idle**
hattı (My Little Universe, Homa) bu türde en iyi elde tutmayı veriyor — D1
~%50, ilk gün 25 dakika — ve aradaki tek yapısal fark malı taşıyan bir figür.

Zincirin ortası ikiye bölündü. İstasyon malını artık doğrudan bir sonrakinin
tamponuna basmıyor, **yere** basıyor (`G.pile`). Oradan banda ya işçi taşıyor
ya da o istasyonun müdürü.

Bu, müdürün zaten söylediği şeyi sahneye taşıyor: "bu istasyon artık kendi
kendine dönüyor". Oyun elle başlıyor, para biriktikçe kendiliğinden dönen bir
fabrikaya dönüşüyor — idle oyunun yayı bu.

Ekranın herhangi bir yerinden sürükleyerek yürütülüyor; fabrikada başka
dokunmatik girdi yok. Yön ekran eksenlerinden dünyaya çevriliyor, çünkü
kamera köşeden bakıyor.

### Çevrimdışı da elle çalışan bağda kopuyor

Yokken yalnızca **otomatik** zincir dönüyor (`autoChain`). Bu satır olmadan
oyun kendi kendini deliyordu: açıkken taşımak gerekiyor, kapalıyken
gerekmiyor — yani en verimli oynama biçimi uygulamayı kapatmak oluyordu.
Ölçüldü: müdürsüz bir fabrika dört saatte 144.000 kazanıyordu ve o dört
saatte tek bir külçe taşınmamıştı.

Elle çalışan bağın gerisinde mal yerde birikiyor (tavanına kadar) — döndüğünde
seni bekleyen iş o.

### Denge testleri kusursuz taşıyıcı varsayıyor

`window.jeAutoCarry(true)` — oyunda kapalı, yalnızca ölçüm için. İşçi girince
denge simülasyonları **ölü bir fabrikayı** ölçmeye başladı: taşıyan kimse yok,
hiçbir şey akmıyor, seviye 1'de kalıyor ve testler bunu fark etmeden
geçiyordu. Bayrak "oyuncu taşımaya yetişiyor" varsayımını kuruyor, yani eski
ölçümlerin ölçtüğü şeyi.

## Zincir

    DÖKÜM ──külçe──▶ PRES ──panel──▶ MONTAJ ──araba──▶ SEVKİYAT ──▶ para

Her istasyonun arkasında bir **tampon** var. Bir istasyon ancak önündeki
kadar hızlı çalışabiliyor, yani hat en yavaş halkasının hızında akıyor ve
yavaş olanın önünde mal yığılıyor.

Oyunun bütün öğretisi bu tamponlarda. Dolan çubuk oyuncuya neyi yükselteceğini
söylüyor; başka bir istasyonu yükseltmek gözle görülür şekilde hiçbir şey
yapmıyor. Eğitim ekranı, "önerilen" oku ya da açıklama metni yok.

**Ama çubuk tek başına yetmiyordu.** Oyunu telefonda oynayan ilk kişi
"kırmızı olunca ne oluyor" diye sordu — üç istasyon tıkalıydı, cevap aynı
ekranda **DARBOĞAZ** etiketiyle duruyordu ve ikisi arasındaki bağı kimse
kurmuyordu. Çubuk neyin yanlış olduğunu söylüyor, ne yapılacağını
söylemiyordu. Artık tıkalı istasyonun satırı beklediği istasyonun **adını**
yazıyor: `DOLU — Sevkiyat'ı yükselt`, çubuğun kendi kırmızısıyla.

Kilometre taşı ipucu o sırada gizleniyor: satıra sığmıyor, üstelik üzerine
basılmayacak tek bilgi o — çıkışı tıkalı bir istasyonu yükseltmek hiçbir şey
almıyor.

## Denge — üç deneme

Denge, hep darboğazı satın alan sahte bir oyuncu simüle edilerek ölçüldü
(`scratchpad/tycoon*.mjs`). Her sayı ölçümle geldi, tahminle değil.

    node scratchpad/tyworker.mjs   # işçi: alıyor, bırakıyor, müdürle gerekmiyor

**1. deneme.** Üretim hızı zincir boyunca düşüyor, maliyetler 15'ten
30.000'e çıkıyordu. Oynanamazdı: Sevkiyat daha 1. seviyeden darboğazdı ve
Döküm'ün iki yüz katı pahalıydı, dolayısıyla ilk çeyrek saatte oyuncunun
aldığı hiçbir şey geliri kımıldatmıyordu.

**2. deneme.** Maliyetler 15–4200, geç istasyonlara telafi için yüksek
üretim hızı. Seviyeler **14/5/4/2**'de bitti. Bir istasyonun belli bir
kasada ulaşacağı seviye `log(kasa / başlangıçMaliyeti)` gibi gider, yani
280 kat pahalı olan yaklaşık kırk seviye aşağıda kalır — hiçbir hız çarpanı
bu farkı kapatmıyor. Paranın yarısı, aşağısının zaten kullanamayacağı kadar
hızlı olan Döküm'e gitti.

**3. deneme (mevcut).** Maliyetler **15/22/32/45** — neredeyse aynı. Fark
artık başlangıç fiyatında değil, **fiyatın ne kadar hızlı tırmandığında**
(1.09 / 1.085 / 1.08 / 1.075). Seviyeler o gün **38/37/38/37**'de kalıyordu
ve darboğaz hat boyunca sürekli yer değiştiriyordu.

O üç haneli sayı bugün başka: elli dakikalık bir koşuda seviyeler
**137/168/168/168** (ölçüldü, `scratchpad/tydenge.mjs`). Oyun o günden sonra
prestij, araştırma ve ürün kademeleri kazandı, yani 38 sayısı eskidi —
**iddia** eskimedi: dördü birden tırmanıyor (en düşük, en yükseğin %82'si)
ve darboğaz elli dakikada 118 kez el değiştirip dört istasyonun hepsini
görüyor.

Ve artık bir kapı var. Bu bölümün sayıları `tycoon*.mjs` denemelerinden
geldi, o altı dosyada **tek bir iddia yok** (tablo basıp çıkış kodu sıfır
dönüyorlar), yani maliyet eğrilerinden biri değişse seviyeler 14/5/4/2'ye
dönebilir ve takımın hiçbir satırı bunu söylemezdi — ikinci denemenin hatası
tam buydu. `tydenge.mjs` üç şartı kapıya çeviriyor ve kendi denemesi var
(`tydenge.mjs tekyonlu`: oyuncu hep Döküm alıyor, üç şartın üçü de düşüyor). `baseRate` dördünde de 1:
maliyetler bu kadar yakınken telafi edilecek bir şey kalmıyor, sabit hız da
doğru olması gereken bir parametre eksiltiyor.

Artış oranları da başta 1.2–1.128'di, 1.09–1.075'e indirildi. Maliyet
`g^seviye` ile büyürken gelir seviyeyle doğrusal büyüyor — üstel bir eğri
düz bir çizgiye karşı, ve sonunda hep üstel kazanıyor. 1.2'de duvar 70.
seviyede, yarım saat içinde geliyordu; sonraki üç saat yalnızca on yedi
seviye alıyordu. Daha düz eğriler duvarı bir turun değeceği kadar öteye
itiyor. Duvarı **aşan** şey prestij.

## Ürün hattı

    Şehir ▸ SUV ▸ Kamyonet ▸ Spor ▸ Lüks
    ×1     ×3.2  ×10        ×34    ×115   araç başına fiyat

Fabrikanın en büyük eksiği **görünmemekti**: beşinci dakikada da üçüncü
saatte de aynı şehir arabası çıkıyordu, sadece tezgâh sayısı artıyordu.
Kademe atlayınca montaj hattındaki gövdeler, tırlardaki yük ve üçüncü
bandın kasaları o ürünün rengini alıyor, gövdeler de büyüyor — malzemeler
paylaşımlı olduğu için rengi değiştirmek yetiyor, mesh'lere dokunmuyoruz.

Kademe **zincirin en zayıf halkasına** bakıyor, en güçlüsüne değil. Tek bir
istasyonu 200. seviyeye çıkarıp yeni ürün açabilmek, oyunun bütün öğrettiği
"dengeli büyüt" fikrinin tam tersi olurdu. Ölçüldü: 201/1/1/1 hâlâ Şehir.

Eşikler en zayıf istasyonun seviyesi: **0 / 45 / 110 / 175 / 240**.

İlk hali 0/60/150/300/520'ydi ve ölçünce oyuncunun SUV'da takıldığı görüldü:
otuz dakikada 119. seviyeye geliyor, üç saatte ancak 148'e — Kamyonet için
gereken 150'nin tam dibinde. Üçüncü ürünü görüp bir türlü alamamak motive
etmiyor, sinirlendiriyor. Eşikler indirildi: ilk turda iki ürün rahat
açılıyor, üçüncüsü prestijden sonrasına kalan havuç oluyor.

| en zayıf | ürün | araç başına | gelir/sn |
|---|---|---|---|
| 1 | Şehir | 10 | 10 |
| 45 | SUV | 32 | — |
| 110 | Kamyonet | 100 | — |
| 175 | Spor | 340 | — |
| 240 | Lüks | 1.1K | — |

### Altın çerçeve yeni aracı gösteriyor

Çerçeve her zaman darboğazdaydı. Onu dinleyen oyuncu SUV'u 1:41'de,
Pickup'ı **49:47'de** görüyordu: ilk üç dakikada her şey açılıyor, sonra
kırk altı dakika yeni hiçbir şey gelmiyordu (26 Aralık 2026'da ölçüldü).
En zayıf istasyonu yükselten 3:29'da varıyordu.

Artık kapıyı tutan istasyonları eşiğe çıkarmak yirmi dakikalık gelirden
ucuzsa (`KAPI_SN`) çerçeve en zayıfına geçiyor ve satırda "YÜKSELT ▸
Kamyonet ×3.1" yazıyor. Maliyet, eşik ve çarpanların hiçbiri değişmedi.
Yalnızca çerçeveyi izleyen oyuncu, 15 dakikada bir devirle:

| sınır | Pickup | Sports | Luxury |
|---|---|---|---|
| yok (eski) | 33:33 | 49:35 | 2 saatte yok |
| 60 sn | 3:21 | 31:26 | 2 saatte yok |
| 180 sn | 3:27 | 21:15 | 1:52:33 |
| 600 sn | 4:16 | 22:09 | 59:36 |
| **1200 sn** (seçilen) | 4:17 | 22:26 | 55:25 |
| 3600 sn | 4:17 | 22:03 | 55:40 |

Kapıda tutan: `tybosluk` (çerçeveyi izleyen oyuncu) ve `tykademe` (kapı
uzakken çerçeve darboğazda, yakınken kapıda, ekranda tek altın talimat).

## Kilometre taşları

10, 25, 50, 100, 200, 350, 360, 375, 390. Her biri o istasyonun tamamını
ikiye katlıyor.

Bunlar olmadan seviye almak her seferinde aynı bir birim hız veriyordu, yani
ilk saatten sonra bütün satın almalar birbirinin aynıydı ve oyun bitiyordu.
Kilometre taşları düz tırmanışı bir dizi hedefe çeviriyor — türün cevabı bu,
ve bir idle oyunun bir akşam yerine bir hafta tutmasının sebebi.

**Dokuzunun dokuzu da vuruluyor.** Üst üçü 23 Aralık'a kadar 500, 750 ve
1000'di ve oraya kimse varmıyordu: ölçülen tavan 410'du (150 devir × 30
dakika; 20 devir × 3 saat: 403). Panelde "×2 at 500" yazıyordu, mağaza da
dokuz sayının dokuzunu sayıyordu. Kaan üst üçü ölçülen erişime çekmeye evet
dedi. Üç aday, araştırma ağacını dolduran oyuncuyla, taşın ilk vurulduğu
devir (30 dakikalık şubeler / 3 saatlik şubeler):

| üst üç taş | 7. taş | 8. taş | 9. taş |
|---|---|---|---|
| **360 / 375 / 390** (seçilen) | 18 / 4 | 31 / 6 | 34 / 7 |
| 365 / 380 / 400 | 24 / 5 | 34 / 7 | 39 / 10 |
| 375 / 400 / 425 | 33 / 6 | 55 / — | — / — |

İlk altı taş yerinde duruyor, yani 350. seviyeye kadar denge aynı.
Tablo beş araçlı oyunda ölçüldü. Sekiz araçla gelir büyüdüğü için yalnızca
hatta puan yatıran oyuncu da altına varıyor, ama 19. devirde; araştırma
ağacını dolduran 8. devirde. `tydonanim` dokuzunun da
vurulduğunu, `tylisting` de mağaza metninin her dilde aynı listeyi
yazdığını kapıda tutuyor.

## Prestij (şube devri)

Devrettiğinde fabrika sıfırlanır, karşılığında **kalıcı puan** kazanırsın:

    puan   = 20 × √(ömür boyu kazanç / 1e6)
    çarpan = 1 + puan × 0.02

**Ölçek.** Puan `/1e9` ile hesaplanırken üç saatlik bir tur beş puan (+%10)
ediyordu — koca bir fabrikayı teslim etmek için kimsenin kabul etmeyeceği bir
zam. `/1e6` ile ilk devir yüzlerce puan veriyor.

**Bir ara bileşikti, geri alındı.** Doğrusal çarpan yakınsıyor görünüyordu:
altı şube boyunca kazanç artışı %59, %10, %21, %10, %4 diye sönüyordu. Onun
üzerine `1.02^puan` yapıldı. Ama o yakınsama **tampon tavanının kendisiydi**
(bkz. Tamponlar) — erişim büyüyemediği için sadece gelir büyüyordu, gelir de
tek başına karekökten geçip düz bir çizgiye girince sabit noktaya düşüyor.

Tavan kaldırılınca erişim kendi kendine büyümeye başladı ve bileşik çarpan
çift üstel oldu: 205x → 2.9e107 → `Infinity` → kayıtta `NaN`. Doğrusala
dönüldü; artık fazlasıyla yetiyor.

Ölçülen sonuç — 30 dakikalık turlarla, altı şube, her devirde puanların
tamamı **hat hızına** konarak (bkz. Araştırma):

| şube | 30 dk sonunda | gelir/sn | çarpan |
|---|---|---|---|
| 1 | 156/157/159/160 | 499K | 1.0× |
| 2 | 191/192/194/192 | 5.24M | 8.6× |
| 3 | 215/213/217/221 | 44.6M | 32.7× |
| 4 | 237/239/238/249 | 450M | 87.3× |
| 5 | 255/255/259/258 | 1.29B | 231.8× |
| 6 | 267/266/267/273 | 2.83B | 489.0× |

Seviyeler de geliri de büyüyor — asıl istenen buydu. 6. şubede Spor (220)
açılıyor, yani ürün hattının havucu da yerini buluyor.

Bu tablo bir öncekinin iki-üç katı. Sebebi oyunun kolaylaşması değil,
**ölçümün düzelmesi**: sahte oyuncu müdür almıyordu, yani her istasyondaki
×2 hiç hesaba girmiyordu ve tablo gerçek oyunu olduğundan zayıf gösteriyordu.
Gerçek oyuncu müdürü görür görmez alıyor, çünkü ×2 her zaman kârlı.

### Oyun devri söylüyor

Devir düğmesi 30 puanda açılıyordu ama menünün içindeydi ve oyun ondan hiç
söz etmiyordu. Devretmeyen oyuncu Pickup'ı 5-7. dakikada, bir sonraki aracı
38-41. dakikada görüyordu (27 Aralık 2026). Puanlar geliri kaça katlayınca
devredilirse Sports ne zaman geliyor:

| kat | sık bakan | seyrek bakan |
|---|---|---|
| hiç | 38:35 | 41:30 |
| 1.5 | 21:45 | 33:45 |
| 2 | 15:05 | 27:45 |
| **3** (seçilen, `DEVIR_KATLAR`) | 15:30 | 21:00 |
| 5 | 15:05 | 19:00 |
| 8 | 18:25 | 22:00 |
| 12 | 30:35 | 34:30 |

×3 seçildi: ×5 ile neredeyse aynı, ama Luxury daha erken geliyor (34:30 /
44:15) ve ilk devir 6-7. dakikaya, yani boşluğun başına düşüyor. O anda
menü düğmesi altın oluyor; hiç devretmemiş oyuncuya bir kez de şerit çıkıyor.

×3 ilk üç şubenin eşiği; sonra 2, 1.5 ve 1.25'e iniyor. Banka büyüdükçe
geliri üçe katlamak günler alıyordu. Günde dört kez dörder dakika giren,
altın çerçeveyi izleyen oyuncunun 36 oturumu (boş = en çok 5 alım):

| eşik | boş oturum | devir | son çarpan |
|---|---|---|---|
| hep ×3 | 26 | 6 | 21× |
| **×3, 3, 3, 2, 1.5, 1.25** | 9 | 11 | 41× |

### Sekiz araç

Luxury beşinci girişte (ikinci gün) geliyordu ve ondan sonra yeni araç
yoktu. Üç araç eklendi: Electric, Truck, Racer. Aynı oyuncunun kaçıncı
girişte gördüğü (28 Aralık 2026, 36 giriş):

| eşikler (çarpanlar) | Electric | Truck | Racer | boş giriş |
|---|---|---|---|---|
| 290/330/360 (×390/1300/4400) | 14 | 29 | yok | 1 |
| **280/310/340** (aynı) | 11 | 16 | 23 | 0 |
| 300/340/380 (×300/800/2100) | 27 | 29 | yok | 6 |

Araçlar eskiden aynı iki kutuydu, yalnızca rengi ve boyu değişiyordu.
Artık her birinin biçimi var (`PRODUCTS` → `bicim`): gövde yüksekliği,
kabinin boyu ve yeri, kamyonda kasa, yarış arabasında kanat. Kapısı
`tydevir` 1b.

Araştırmada her dokunuş bir seviye alıyordu; ikinci şube ~3.900 puanla
bittiği için puanı harcamak binlerce dokunuştu. Her satırda artık yettiği
kadar alan bir MAX var (`resAl`). Aynı gün `resLvl`in `| 0`ı da kalktı:
hat seviyesi 2.1 milyarı geçince çarpan eksiye dönüyordu. İkisinin kapısı
`tyuzun`.

Devirden sonra araştırma ekranı kendiliğinden açılıyor: puanlar harcanmadan
hiçbir işe yaramıyor ve harcama ekranı menünün içindeydi. Kapısı
`tydevir`; tablo `node scratchpad/tydevir.mjs tablo` ile yeniden basılıyor.

## Müdürler devirde duruyor

Müdür bir istasyonu ikiye katlıyor ve yükseltme gibi değil, kilometre taşı
gibi fiyatlanıyor: her seviyenin aynı hissettirdiği yerde uğruna para
biriktirilen şey. İlk şubede tam olarak bu işi görüyor.

Ama her devirde sıfırlanıyorlardı ve altıncı şubede bir müdür saniyelik
gelirin binde biri ediyordu — tur başlamadan önce bedavaya basılması gereken
dört düğme. Zaten hiçbir zaman bir karar da değillerdi: bir istasyonda ×2,
kaç seviye alırsan al onu geçiyor. Fiyat sadece bir kapıydı, ve bir kapıdan
bir kere geçmek yeter.

Artık kalıyorlar. Dördü de ×2 olduğu ve zincir en yavaş halkasının hızında
aktığı için akış ×16 değil **×2** artıyor — ikinci şubeden itibaren kalıcı
ve ölçülü bir ödül.

## Tamponlar

Bir istasyon, arkasındaki tamponda ne varsa o kadar çalışabiliyor ve
önündeki tamponda ne kadar yer varsa o kadar üretebiliyor.

Depolama **birim değil, saniye** cinsinden: bir sonraki istasyonun altı
saniyede tüketebileceği kadar. Önceden sabit 480 birimdi ve bu **bütün
ekonomiyi boğuyordu** — bir istasyon adım başına en fazla bir tampon dolusu
mal taşıyabildiği için, hızlar 480'i geçince zincir kendi hızıyla değil o
tavanla akıyor. 1e86'lık bir prestij çarpanıyla ölçüldü: ekran 1e79/sn
yazarken kasaya dakikada 218 bin giriyordu, seviyeler 144'te çakılı
kalıyordu ve son iki ürün hiç açılmıyordu. Tavan kalkınca aynı çarpan beş
dakikada seviye tavanına ve en üst ürüne ulaşıyor.

Sonsuz bir tampon da olmaz: fazla alınmış bir istasyon saatlerce mal
biriktirip sonrasını tek seferde ödetiyordu. Altı saniye, bir istasyon
geride kaldığında yığılmayı göstermeye yetiyor — tamponun tek işi bu.

## Çevrimdışı kazanç

En fazla 4 saat. **Simüle edilmiyor**, kapalı formülle hesaplanıyor: bir hat
dinlenik halde en yavaş halkasının hızında akar, o halkanın önündeki
tamponlar dolu, arkasındakiler boş olur.

İlk sürüm bunu fabrika adımını tek seferde büyük bir `dt` ile çağırarak
yapıyordu, ama her istasyon adım başına yalnızca bir tampon dolusu mal
taşıyabiliyor: 370/sn gelirle 4 saat **4.800** ödedi. Şimdi 5.328.000 ödüyor,
yani gelir × süre. Aynı sebeple canlı adımlarda bir saniyeden uzun aralıklar
tek hamlede değil, adım adım yürütülüyor.

## Hız kutusu

3 dakika ×3, bedeli bir ödüllü video (bkz. Reklamlar). Önce 15 dakikalık
bir beklemenin arkasındaydı; şekil zaten doğruydu — oyuncu istiyor, bitiyor,
tekrar isteyebiliyor — reklam yalnızca beklemenin yerini aldı.

Kapalıyken kutu yalnızca kesiştiği dakikalar için sayılıyor; oyunu kapatıp
açan oyuncunun kalan süresi duruyor.

## Görevler

On iki görev: kazanç eşikleri, istasyon seviyeleri, müdürler, şubeler, hız
kutusu kullanımı. Menü → GÖREVLER.

Ödüller sabit para değil, **oyuncunun kendi gelirinin saniyesi** cinsinden.
Sabit 50.000 ilk on dakikada servet, ikinci şubede yuvarlama hatası; "bir
saatlik kazancın" iki uçta da aynı şeyi ifade ediyor, böylece liste oyun
boyunca açmaya değer kalıyor. Ödül hesabı boost'suz gelirle yapılıyor —
yoksa reklam izlerken görev almak bütün listeyi üçe katlardı.

Ödülün bir de tavanı var: o ana kadar kazanılanın **yarısı** (en az 2.000).
Onsuz ilk hedefler oyuncunun bütün kazancının yüzlerce katını ödüyor ve
ödüllerini alan oyuncu dört müdürü ilk dakikada topluyordu. Günlük görevler
de aynı tavandan geçiyor (`odulSn`, ölçümü `tyodul` 4. bölüm).

Alınacak ödül varken sağ üstte kırmızı bir nokta çıkıyor. Onsuz görevler
ekranı ikinci kez açılmayan bir oda oluyor.

## Özel sipariş

Müşterinin yerine arada bir mor bir kamyon geliyor. Dokunan bir dakikalık
bir sipariş alıyor: hedef kadar aracı sevk ederse 120 saniyelik üretim
kadar ödül. Yetişmezse kaybı yok. İki sipariş arasında iki sıradan müşteri
var ve müdürsüz, elle taşınan hatta sipariş gelmiyor.

Hedef sabit değil: siparişin süresi önden oynanıyor ve hedef,
yalnızca bekleyenle altın çerçeveyi yükselten arasına konuyor
(`SIP_PAY`, %25), en çok 1.5 kat. İlk hâli "işçiyi darboğazın başına koyan
yetişir" diyordu ve ölçülünce bedava çıktı: gerçek oyunda hat dengeli,
nezaret ×1.00 veriyor, yani hedef bekleyenin yaptığına eşitti. Yükseltmenin
%5'ten az kattığı ileri fabrikaya kolay sipariş geliyor: hedef bekleyenin
yaptığının %90'ı, ödül 60 saniyelik. Önce orada hiç gelmiyordu.

Ödül geldiği anda donuyor ve `totalEarned`a yazılmıyor. Süre yalnızca oyun
açıkken işliyor, çevrimdışı üretim sayılmıyor, şube devrinde sipariş
siliniyor. Ölçümü `tysiparis`.

Süre 120 saniyeydi; Kaan telefonda deneyip uzun buldu (29 Aralık).

## Hafta sonu yarışı

Cumartesi ve pazar (telefonun saatiyle) hız kutusunun altında 🏁 çıkıyor.
Oyuncu üç rakip fabrikaya karşı 1200 metre yarışıyor; birinci gelen özel
bir araba kazanıyor ve araba önlükte, altın kaidenin üstünde kalıyor.
Dört araba var, sırayla veriliyor: Altın Klasik, Alev Topu, Canavar
Kamyon, Roket Araba. Hepsi alınınca ödül yalnızca para. Rakipler gerçek
oyuncu değil ve ekran bunu söylüyor.

Yol araç sayısı değil üretim saniyesi: hat tam hızında saniyede 1 m,
×3 kutusu 3 m, müşteri 30 m, özel sipariş 120 m. Sabit bir araç hedefi
olmazdı, çünkü hız her taşta ikiye katlanıyor ve devirde sıfırlanıyor.
Seviye yükseltmek yolu siparişler üzerinden kısaltıyor.

Rakipler de yalnızca oyun açıkken koşuyor, yani pazar akşamı gelen de
baştan yarışıyor. Ölçüldü (`tyyaris`, dört ayrı büyüklükte fabrika):

| Oyuncu | Süre | Sonuç |
|---|---|---|
| Yalnızca bekleyen | 20 dk | 4 yarışta 4 ikincilik |
| Müşteriye dokunan, yükseltmeyen | 14-18 dk | 24 yarışta 6 birincilik |
| Dokunan ve yükselten | 14-15 dk | 24 yarışta 24 birincilik |

Para 1800 / 600 / 300 saniyelik üretim, `totalEarned`a yazılmıyor.
Kaybeden aynı hafta sonu yeniden yarışabiliyor ve yalnızca farkı alıyor;
kazanan gelecek cumartesiyi bekliyor. Başlamış yarış pazar gecesi
silinmiyor. Katılmak için ilk üç müdür gerekiyor, siparişteki gibi.
Bildirim izni olan oyuncuya gelecek cumartesi 11:00'e tek bir haber
kuruluyor.

## Günlük ödül

Yarım saatlik gelir × ardışık gün (en fazla 7). Gün numarası **oyuncunun
kendi saat diliminde** hesaplanıyor: gece 3'te sıfırlanan bir ödülü kimse
anlamıyor. Bir gün kaçırınca seri başa dönüyor, aynı gün ikinci kez ödeme
yapmıyor.

## Günler sonra dönen oyuncu

1 Ocak 2027'de Play'de ilk 10 açılıştan 7 gün sonrasına çok az oyuncu
kalıyordu (örnek küçük), ve iki eksik bulundu. "Önlük doldu" en geç ertesi
gün gidiyor, sonra cumartesiye kadar hiçbir haber yoktu. Ve bir haftadan
sonra dönen oyuncu en küçük günlük ödülü alıyordu, çünkü seri 1'e dönüyor.

- **Haber:** son oynanan günden 2, 3 ve 7 gün sonra 19:00, "Hediyen hazır".
  Günde bir haber: yarışın cumartesisine denk gelen gün atlanıyor, ve cuma
  gecesi çıkanın cumartesiye düşen "önlük doldu"su da yarışa yer veriyor
  (o çakışma eskiden de vardı).
- **Hediye:** iki gün ve daha uzun gelmeyene, yokluğunun her günü için bir
  günlük ödül, en fazla 7. Ekrandaki sayı haberdekiyle aynı. Her gün gelen
  yine çok daha fazla alıyor (7 günde 28'e karşı 7), yani beklemek kazanç
  değil. Alınmayan hediye ertesi gün küçülmüyor.

- **Gece haber yok:** 22:00-09:00 arasına düşen "önlük doldu" sabah 09:00'a
  kalıyor. 23:30'da çıkana 03:30'da gidiyordu (`tybildirim`).

Ölçümü `tydonus`; alınan hediye `return_gift` olayıyla sayılıyor.

## İlk dakika

Oyun yeni oyuncuyu günlük ödül penceresiyle karşılıyordu: daha hiçbir şey
yapmadan 18.000. Pencere öğreticinin ilk cümlesinin altında kalıyordu, ve
kasa baştan dolu olduğu için öğreticinin "arabaları Sevkiyat'a götür, para
oradan geliyor" adımı kendiliğinden kapanıyordu. Dediğini yapan oyuncu
arabaları sevk etmeden "parayı harca"ya geçiyordu.

Aynı 18.000 artık **ilk araba sevk edilince** geliyor (`ILK_SEVK`), kısa bir
şeritle. Seri yine 1'den başlıyor, ikinci günün ödülü aynı. Yalnızca hiç
oynanmamış kayıtta; eski kayıtlar etkilenmiyor.

İkinci değişiklik ilk müdür: Derya 40.000'den **5.000**'e indi. Aşağıdaki
sürelerde oyuncu zinciri elle yürüyor, darboğazı alıyor, hedef ödüllerini ve
müşteriyi **kullanmıyor** (dokunuş 0.4 sn, gerçek acemi daha yavaş):

| | önce | sonra |
|---|---|---|
| ilk müdür | 16-21 dk | 1 dakikanın içinde |
| toplam 10.000 kazanç | 3-4 dk | 1-2 dk |
| SUV | 7-8 dk | 4-5 dk |
| ilk devir hakkı | 25-29 dk | 15-17 dk |

Hedef ödüllerini alan oyuncuda devir hakkı ve 30. dakikanın seviyeleri
yaklaşık aynı kaldı: onun ilk müdürü zaten ilk dakikada geliyordu. Öteki üç
müdürün fiyatı, yükseltme maliyetleri, ürün eşikleri ve kilometre taşları
değişmedi.

## Reklamlar

Yalnızca **ödüllü video**. Idle oyunun ekranı bir yanda izlenen fabrika, bir
yanda dokunulan panel — banner'ı koyacak yer ikisinden birinin üstü. Ödüllü
zaten türün para kazandığı yer, çünkü oyuncu kendi istiyor.

İki yerde:

- **Hız kutusu** — 3 dakika ×3. Eskiden 15 dakikalık beklemenin arkasındaydı;
  artık bedeli reklam. Zaten bu şekilde kurulmuştu.
- **Çevrimdışı kazanç ×2** — dönüş ekranındaki ikinci düğme.

**Reklam açılmazsa.** Ağ yoksa ya da envanter boşsa `showRewarded()`
`false` dönüyor, ve bu hâl ikisinde de sessizdi. Dönüş ekranındaki
düğme daha kötüsünü yapıyordu: ekranı kapatıp `pendingOffline`ı
sıfırlıyordu, yani hiçbir reklam izlenmeden ikiye katlama hakkı
yanıyordu ve bir daha gelmiyordu. Artık ekran açık kalıyor, hak
duruyor ve düğmede "REKLAM AÇILMADI" yazıyor. Hız kutusunda aynı
cümle kasanın üstünde beliriyor — hapa sığmıyor.

Ölçüm: `scratchpad/tyreklam.mjs`, reklamın sonucunu `jeReklamSim` ile
dayatıyor.

Cihaz dışında `showRewarded()` `true` dönüyor, yani tarayıcıda akış
yürünebiliyor; orada hız kutusu eski beklemesini fren olarak koruyor.

Şu an Google'ın **herkese açık test birimleri** kullanılıyor. Yayından önce
AdMob'da uygulama açıp `AD_UNITS` içindeki kimliği değiştirmek ve
`ADS_TESTING = false` yapmak gerekiyor.

## Geri tuşu oyundan çıkarıyordu

Android'de geri tuşu, WebView'ın geçmişi boşsa uygulamayı kapatıyor.
Bu oyun tek sayfa ve hiç gezinmiyor, yani geçmiş hep boştu:
araştırma perdesini kapatmak için geri basan oyuncu oyundan
çıkıyordu.

Burada "ev" fabrikanın kendisi — hiçbir perde açık değilken geri tuşu
uygulamadan çıkmalı. Bir perde açıkken geçmişe bir girdi konuyor; geri
tuşu önce onu açıyor ve oyun o perdeyi **kendi kapatma düğmesiyle**
kapatıyor, çünkü bazılarının kapanışında yapılacak iş var (dönüş
ekranı bekleyen parayı sıfırlıyor). Perdeler onlarca yerden
açıldığı için `show` sınıfı bir `MutationObserver` ile izleniyor.

Geri tuşu `goBack()` çağırmayan bir yapıda hiçbir şey değişmiyor.

Ölçüm: `scratchpad/tygeri.mjs`. En önemlisi ilk kontrol — perde
yokken yığında bizim girdimiz olmamalı, yoksa oyuncu uygulamadan
çıkamaz.

## Kayıt

Üç anahtar:

- `motorworks_save` — oyunun hâli: kasa, ömür boyu kazanç, şube sayısı,
  seviyeler, müdürler, tamponlar, araştırma seviyeleri, boost
  zamanlayıcıları, son görülme zamanı
- `motorworks_save_bak` — **bir önceki** kayıt. Her yazma, bir öncekini
  buraya itiyor
- `motorworks_save_bozuk` — okunamayan veri buraya alınıyor, silinmiyor

Eski bir kayıt eksik dizi elemanıyla gelebilir; eksik seviye sessizce `NaN`
olup bütün ekonomiyi sıfırladığı için yükleme sırasında tamamlanıyor.

### Bozuk kayıt fabrikayı götürüyordu

Yükleme tek satırdı: `try { JSON.parse(...) } catch { return {} }`. Yani
yarım yazılmış bir kayıt oyunu sıfırdan açıyor, oyuncuya hiçbir şey
söylemiyor, ve ilk otomatik kayıt bozuk veriyi sıfırla eziyordu. 90.
seviyedeki bir fabrika, tek bir kesintili yazma yüzünden, geri dönüşsüz
gidiyordu — ve bu oyunda oyuncunun kaybedebileceği tek şey o.

Üç şey değişti:

1. Kayıt, `JSON.parse` patlamadığı için değil, **kendi alanları tuttuğu**
   için geçerli sayılıyor. `JSON.parse('5')` patlamıyor ama kayıt da
   değil. Kontrol bilerek hoşgörülü: eksik alan sebep değil, çünkü eski
   bir yapımın kaydında `totalEarned` yok ve `Object.assign` onu zaten
   dolduruyor. Çalışan bir kaydı atmak, bozuğu kabul etmekten pahalı.
2. Yedek yuva **bir önceki kayıt**. Ana yuva bozuksa oyun ondan dönüyor:
   bir otomatik kayıt kaybediliyor, hepsi değil.
3. Oyuncuya söyleniyor — dokunulana kadar duran kırmızı bir şeritle, iki
   dilde. Üç hâl var: yedekten dönüldü, okunacak bir şey kalmadı, ve
   **hiç kaydedilemiyor**. Sonuncusu da sessizdi: telefon doluysa oyun
   saatlerce oynanıyor ve hiçbiri yazılmıyordu.

`jeReset` üç yuvayı da siliyor. Yalnızca anayı silmek, yenilemede
yedekten dönmek demekti — yani sıfırlama sıfırlamıyordu.

## Sürüm ve reklam anahtarı

Menünün altında `v1.0 (8)` yazıyor. Numara `app-version.json`'dan
derlemede giriyor, kaynakta `'dev'` duruyor: elle yazılan ikinci bir yer
yok. "Bu güncel sürüm mü" sorusunun başka cevabı yok ve bilinmeyince
"düzeltme gelmemiş" ile "düzeltme işe yaramamış" birbirine karışıyor.

`ADS_TESTING` kaynakta **her zaman** `true`. Yalnızca
`npm run release:tycoon` (yani `LIVE_ADS=1`) onu `false` yapıyor. Kendi
canlı reklamına tıklamak AdMob hesabını kapattırıyor ve kapatılan
yayıncı yeni hesap açamıyor. İkisi de `scratchpad/tysurum.mjs` ile
ölçülüyor.

## Test

Hepsi Playwright ve gerçek sayfa; hiçbiri zamanlamaya bağlı değil.

    npm run test:tycoon

Bu komut önce `build-www.mjs`'i, sonra bütün `ty*` ölçümlerini sırayla
koşturuyor ve tek bir özet yazıyor. Elle yazılan kabuk döngüsünün yerine
geldi: o döngü PowerShell'de çalışmıyordu, yani ölçümleri yazan onları
koşturabiliyor, oyunu derleyen koşturamıyordu.

`tyshots` ve `tyfeature` ölçüm değil, mağaza görseli üretiyor; onları
listenin dışında tut.

**Ekonomi ve zincir** — `tycoon` (zincir, darboğaz, sayı biçimi),
`tycoon2` (üç saatlik eğri), `tycoon3` (prestij döngüsü), `tycoon5`
(ürün kademeleri ve fiyat), `tycoon6` (MAKS alımı), `tyhiz` (ekrandaki
hız kasayla uyuşuyor mu), `tyduvar` (devir ne zaman açılıyor),
`tykademe` (araç kademeleri ulaşılabilir mi), `tybosluk` (altın çerçeveyi
izleyen oyuncu yeni araçları ne zaman görüyor), `tydevir` (oyun şube
devrini doğru anda söylüyor mu), `tydonanim` (fabrikanın beş
kaplaması görülüyor mu, ve altına araştırma en az iki kat erken mi götürüyor), `tyuzun` (on beş devir:
NaN, taşma, tavan), `tytasi` (elle taşımanın sınırı), `tytasma` (yüzen yazılar ekranda), `tyblock` (tıkalı
hat).

**Çevrimdışı ve zaman** — `tycevrimdisi` (kapalıyken kazanılan, açıkken
kazanılanla aynı mı), `tydurdu` (fabrika durduysa oyuncu öğreniyor mu),
`tyhizkutusu` (×3 gerçekten üç kat mı), `tybildirim` (depo dolunca),
`tydonus` (günler sonra dönenin haberi ve hediyesi).

**Oyuncunun ilk saatleri** — `tyilkdakika` (ilk
sevkiyat hediyesi, ilk müdür, eski kayıtlar), `tyacilis` (ilk on
dakika), `tyogretici`,
`tygorev` (günlük görevler), `tyodul` (hedef ödülleri), `tyodulhiz`
(ödülün okuduğu teorik hız ile kasaya giren, tablo), `tymudur`,
`tyisci` / `tyworker` (işçi yürüyor mu, taşıyor mu), `tynezaret`,
`tymusteri`, `tysiparis` (özel sipariş: bekleyen
yetişemiyor, yükselten yetişiyor), `tyyaris` (hafta sonu yarışı:
bekleyen kazanamıyor, oynayan kazanıyor), `tymuzik` (müzik ve susması), `tyyer`, `tyyilbasi` (yılbaşı:
kar, ışıklar ve süslü çam yalnızca mevsiminde), `tyarastirma`,
`tycoonres`, `tycoon4`, `tyanalitik` (analitik: öğretici, müdür, şube,
reklam ve satın alma doğru olayla gidiyor mu).

**Kayıt ve taşınma** — `tykayit` (bozuk kayıt, yedek yuva, yazma
hatası), `tyyedek` (yedek: bulut düğmesi yapımda açık mı), `tygoc` (eski kayıt yeni sürümde).

**Arayüz ve paket** — `tyekran` (küçük telefonlar), `tydil` (çeviri
tablosu), `tyingilizce` (Türkçe açıkken ekranda İngilizce kalmış metin),
`typerf` (ucuz telefonda yük), `tymagaza` (Play ürünü tanımıyorken
mağaza), `tysatin` (satın alınan teslim ediliyor mu), `tyreklam`
(reklam açılmazsa oyuncu ne görüyor), `tygeri` (donanım geri tuşu
perdeyi mi kapatıyor), `typlaygames`,
`tysurum` (sürüm numarası ve reklam anahtarı), `tytani` (teşhis
perdesi — gizli el hareketi, beş bölüm, ve oyun bozukken),
`tyhata` (31 Aralık hata avında bulunan on dört hata, aşağıda),
`tylisting` (mağaza metni
oyunla uyuşuyor mu), `tybelge` (bu dosya oyunla aynı şeyi mi anlatıyor; sürüm notunun
dil başına 500 karakterlik Play sınırına sığdığını ve başlığındaki
sayının doğru olduğunu da ölçüyor).

`window.jeProbe()` oyunun bütün durumunu döndürür. Oyunu parmaksız
oynatanlar: `jeGive`, `jeRun`, `jeStep`, `jeBuy`, `jeSetLevel`,
`jeGiveManager`, `jeTakeManager`, `jeOffline`, `jeBoost`, `jePrestige`,
`jeResBuy`, `jeSetLifetime`, `jeSetEarned`, `jeWipeProgress`, `jeReset`.
Fabrikanın görünüşünü okuyanlar: `jeDonanim` (istasyon başına taş sayısı,
kademe ve kaplama adı), `jeKaplamalar` (kaplama listesi — ölçüm "beş tane
var" diye bir sayı tutmasın diye).
Ekranı kuranlar: `jeTutSkip`, `jeIlkSevk`, `jeGunGoster`, `jeIapSim`, `jeReklamSim`,
`jeDonus`, `jeKayitBoz`, `jeKayitDur`, `jeSave`, `jeTani` (teşhis
perdesi açık mı, kaç satır, hata kutusunda ne var).

### Bir kanca iki kez yazıldı, bir ölçüm kör oldu

`window.jeCarryMax` iki yerde tanımlıydı: biri tek bölmenin taşıma
kapasitesini veriyordu, öteki dört bölmenin dizisini. İkinci tanım
birincisini **sessizce** eziyor — JavaScript'te bu bir hata değil, bir
atama.

Sayıyı bekleyen `tytasi` diziyi aldı. `[6,6,6,6] / 1.97` NaN veriyor, yani
tablonun her satırı NaN bastı; iki kapısı da "eşiğin dışında kaç satır
var" diye sayıyor ve NaN her karşılaştırmayı yanlış döndürdüğü için cevap
hep sıfır çıktı. Betik takımda "OK" yazıyordu ve ölçtüğü şey yoktu.

Düzeltildikten sonra gerçek sayılar: elle taşımanın zincire oranı 5.
seviyeden sonra **%16.9**, birinci seviyede %50.8 — kapıların istediği
%5-40 aralığının içinde.

Üç şey değişti:

1. Oyunda tek tanım kaldı (dört bölmenin dizisi), yanında neden tek
   olması gerektiği yazılı.
2. `tytasi` ilk bölmeyi okuyor, **ve** üçüncü bir kapı kazandı: sayılar
   sayı mı (`Number.isFinite`). Bir kapı, ölçtüğü şeyin var olduğunu da
   sormalı.
3. Sınıfın kendisi kapıya bağlandı: `tybelge`, `slbelge` ve `holeaudit`
   kaynakta iki kez yazılmış kanca arıyor (96, 26 ve 144 kanca). Üçü de
   ikinci bir tanım yapıştırılarak denendi, üçü de düştü.

## Mağaza

`tycoon/store/` içinde ikon, öne çıkan grafik, altı telefon ve altı tablet
ekran görüntüsü, ve iki dilde mağaza metni (`listing.md`) hazır duruyor.
Görsellerin hepsi gerçek oynanıştan üretiliyor:

    node build-www.mjs
    node scratchpad/tyshots.mjs      # 6 telefon + 6 tablet
    node scratchpad/tyfeature.mjs    # 1024x500 öne çıkan grafik

İlk iki kare aramada görünen tek karelerdir ve tek işleri büyümeyi
anlatmak: **aynı açıdan, biri dolu bir fabrika, biri ilk dakikalar.** İlk
denemede ikisi de olgun fabrikayı gösteriyordu ve mağazada aynı resmin iki
kopyası gibi duruyordu.

Öne çıkan grafik oyunun kamerasını yeniden çerçeveliyor (`window.jeCam`):
dikey telefon için ayarlanmış 36 birimlik görüş, 1024×500'lük bir yatay
grafikte fabrikayı bir noktaya indiriyor.

Yayın öncesi yapılacaklar `store/listing.md` sonundaki listede.

### Klipler

    node tycoon/make-clips.mjs                  # hepsi
    node tycoon/make-clips.mjs --only=kaplama   # tek klip

Altı klip, `store/clips/` altına 1080×1920 mp4: `buyume` (tek ocaktan dolu
önlüğe), `musteri`, `subeler` (her şubede başka bir yer), `kaplama`
(demirden altına), `nezaret` (işçiyi darboğaza park et), `cevrimdisi`.

Araç Fruit Hole'unkinden iki şey devralıyor ve ikisi de orada ölçülerek
öğrenildi: **sahte saat** (ekran görüntüsü almak yavaş, gerçek saatle
çekilen klipte oyun kareler arasında sıçrıyor) ve **sert ret** — bir klip
anlatacağı şeyi anlatmadıysa dosya yazılmıyor. Her klibin bir `kanit`
işlevi var ve ölçtüğü şey klibin iddiası: `subeler` için beş ayrı
gökyüzü, `nezaret` için işçinin kadrajda kalması ve hızın zıplaması,
`kaplama` için beş kaplamanın beşinin de görünmesi, sonuncunun altın
olması ve hiçbirinin yarım saniyeden kısa durmaması.

`kaplama` bu akşam eklendi, çünkü son iki kaplama bu akşama kadar
kimsenin varmadığı bir yerdeydi ("Altın kimsenin görmediği bir yerdeydi").
Ulaşılamayan bir şeyi mağazada göstermek yalan olurdu; `tydonanim` artık
o klibin gösterdiği şeyin oyunda da olduğunu söylüyor.

## Araştırma

Prestij puanları eskiden **harcanmıyordu**: puan geliyordu, çarpan
kendiliğinden büyüyordu, oyuncu hiçbir karar vermiyordu. Oyunun bütün geç
oyunu buydu ve içinde tek bir seçim yoktu. Artık puanlar bir para birimi.

| yükseltme | etki | puan/seviye | tavan |
|---|---|---|---|
| **Hat hızı** | +%2 bütün istasyonlar | 1 | yok |
| **Ürün kalitesi** | +%5 araç fiyatı | 3 | 60 |
| **Toplu alım** | -%1.5 yükseltme maliyeti | 5 | 30 |
| **İnsan kaynakları** | -%4 müdür ücreti | 4 | 15 |
| **Hazır hat** | yeni şube +1 seviyeden başlar | 6 | 10 |
| **Gece vardiyası** | +1 saat çevrimdışı | 8 | 12 |
| **Turbo** | +15 sn reklam hızlandırması | 6 | 20 |

Maliyetler seviye başına **sabit**, katlanarak artmıyor. Katlanan bir merdivende
çarpan puanın logaritması gibi büyür ve binlerce puan basan geç oyun dümdüz
olur. Sabit maliyet takası her ölçekte anlamlı tutuyor.

**Hat hızı tam olarak 1 puan = +%2 fiyatlandırıldı**, yani her şeyi ona koyan
oyuncu eski `1 + puan × 0.02` eğrisine birebir oturuyor. Üç denemede ölçülen
dengeden hiçbir şey oynamıyor; diğer altı yükseltme o puanlarla yarışan
seçenekler. Faydacı olanların tavanı var: erken oyunda gerçek bir karar,
birkaç şubeden sonra hepsi doluyor ve geriye tek sonsuz kuyu olarak hat hızı
kalıyor.

`scratchpad/tycoonres.mjs` puan muhasebesini, yedi etkinin formüllere
girdiğini ve "hepsi hat hızına → eski eğri" iddiasını beş ayrı puan
değerinde ölçüyor.

### Sıfırlama gerçekten sıfırlamıyordu

`jeReset` anahtarı siliyor ve sayfayı yeniliyordu. Ama yenileme `pagehide`
tetikliyor, `pagehide` kaydediyor, ve az önce silinen durum olduğu gibi geri
yazılıyordu. Temiz kayıtla başladığını sanan her test bir öncekinin
durumunu devralıyordu — araştırma testinin on bir kontrolü bu yüzden hatalı
görünmüştü. Artık `wiped` bayrağı sıfırlamadan sonra kaydı susturuyor.

## Fabrika ilerlediğini gösteriyor

Her bandın altı biriminin beşi gizli ve `seviye/6`'da açılıyor — yani zemin
ilk otuz seviyede doluyor, **sonra hiçbir şey değişmiyor**. Yan yana koyup
ölçtüm: şube 1'de 150. seviye ile şube 6'da 230. seviye **birebir aynı
kareydi**. Oyuncu 250. seviyeye çıkıyor, fabrikayı altı kez devrediyor ve
hep aynı resmi görüyor.

İki şey değişiyor artık:

**Donanım kilometre taşlarıyla yenileniyor.** Beş kaplama: demir → çelik →
parlak çelik → krom → altın, sırasıyla 0, 2, 4, 5 ve 6 kilometre taşında
(`TIER_AT`), yani 25, 100, 200 ve 350. seviyelerde. Sadece **aksesuar
parçalar** değişiyor — bacalar, pres kasaları, robot kolları, tır rayları —
çünkü bir ocağı baştan boyarsan ocak olmaktan çıkıyor. Siluet duruyor,
işçilik iyileşiyor.

İlk denemede ortada "boyalı mavi" bir kademe vardı ve o kademede bütün
fabrika tek renge dönüyordu; yerini bıraktığı griden daha kötü okuyordu.
Rampa artık renk değil **parlaklık**. Metalik değer de düşük tutuluyor:
sahnede ortam haritası yok, yani metalik bir yüzeyin yansıtacağı bir şey yok
ve neredeyse siyah çıkıyor.

### Altın kimsenin görmediği bir yerdeydi

Kural önce "her iki taşta bir" idi ve yanında bir cümle duruyordu: son
kaplama *"uzun koşan bir şubenin vardığı yer, kimsenin görmediği bir yer
değil."* O cümleyi hiçbir ölçüm denetlemiyordu. `tydonanim` denetledi:

| oyuncu | 40 devir × 30 dk sonunda | gördüğü en üst kaplama (eski kural) |
|---|---|---|
| darboğazı alıyor, puanı hatta | 253. seviye | parlak çelik |
| uyarıyı da okuyor | 253 | parlak çelik |
| tek şube, hiç devretmiyor | 226 | parlak çelik |
| araştırma ağacını dolduruyor | **391** | krom |

Eski kuralla krom 350., altın **750. seviyeyi** istiyordu. Ölçülen tavan
410 (150 devir × 30 dakika) ve uzun şube de kaldırmıyor (20 devir × 3 saat:
403): maliyet üstel, gelir doğrusal. Yani altın oyunda hiç çıkmıyordu —
o günkü 500, 750 ve 1000 taşları gibi.

Bu, `tykademe`nin araç kademelerinde bulduğunun aynısı ve çözüm de aynı
oldu: eşikler ölçülen erişime çekildi. Sports/Luxury 220/400'den 175/240'a
inmişti; kaplamalar da 0/2/4/5/6 taşa indi. Erken oyun **değişmedi** (demir
25'e, çelik 100'e kadar), değişen üst üçü — ve altın bedava olmadı: onu
yalnızca araştırma ağacını dolduran oyuncu, dokuzuncu devirde görüyor.

Ölçümün kendisi iki kez yanlıştı ve ikisi de aynı cinsten:

- **Örnekleme deliği.** Kaplama yalnızca devir sonunda okunuyordu ve
  "görülen kaplamalar: parlak çelik" diyordu; oysa demir ile çelik her
  devrin ilk dakikalarında ekranda. Ölçüm kendi deliğini oyunun eksiği
  diye yazıyordu.
- **Yanlış oyuncu.** Benzetimdeki oyuncu puanının hepsini `line`a
  yatırıyordu ve `tas` araştırmasını — oyunun "geç oyunun seviyeyi yeniden
  ilerletebilen tek kolu" dediği şeyi — hiç almıyordu. Alınca tavan 253'ten
  410'a çıktı. "Ölü içerik" demeden önce düzeltilmesi gereken şey ölçümdü.

**Avlu şubelerle doluyor.** Devredilen her fabrika için sol tarafa bir sıra
bitmiş araç park ediyor. Prestijin gösterecek hiçbir şeyi yoktu — sayaç
artıyordu ve zemin aynı kalıyordu, yani çalışan bir fabrikayı vermenin
karşılığı köşedeki bir sayıydı.

Sıralar küçük tutuldu. İlk hali sıra başına üç araç ve iki sütundu; altıncı
şubede fabrikadan kalabalık oluyordu ve göz okuması gereken hattı bırakıp
otoparka gidiyordu — üstelik yakın sütun montaj bandının üstüne biniyordu.

## Kayıt: iki küçük anahtar oyunu hiç açtırmıyordu

Ana kayıt (`motorworks_save`) dikkatle okunuyordu — yedeği var, geçerlilik
denetimi var, yazılamazsa şerit çıkıyor. Yanındaki iki küçük anahtar
okunmuyordu:

```js
const notif = JSON.parse(localStorage.getItem('tycoon_notif') || '{}');
const iap   = JSON.parse(localStorage.getItem('tycoon_iap')   || '{}');
```

Bu iki satır **modül kurulurken** çalışıyor. Yarım yazılmış bir değer
`JSON.parse`ı patlatıyor, modül orada duruyor, yükleme perdesi hiç
kalkmıyor — ve kayıt her açılışta yeniden okunduğu için kendiliğinden de
düzelmiyor. Kalıcı siyah ekran, ve oyuncunun yapabileceği tek şey
uygulamayı silmek.

Düzeltmeden önce ölçüldü (`scratchpad/tykayit.mjs`, 7. bölüm):
`tycoon_notif: '{bozuk'` ile oyun açılmıyor, `tycoon_iap: '{"a":'` ile de
açılmıyor. Aynı hata Slice Rush'ta (`slicerush_blade` aralık dışı) ve Fruit
Hole'da birer kez yaşandı; burada yaşanmadan kapandı — Motor Works henüz
kapalı testte.

`yanKayit` istisnayı yutuyor ve **türü de** kontrol ediyor:
`JSON.parse('"muz"')` patlamıyor ama bir kelime veriyor, ve modül katı
kipte olduğu için o kelimeye alan yazmak (`notif.son = ...`) TypeError
atıyor.

**Yazma tarafı da sarıldı.** `saveNotif` ve `saveIap` düz `setItem` ile
yazıyordu: dolu bir telefonda atılan istisna çağrıldığı akışı kesiyor —
satın alma teslim edildiği an, ya da bildirim izni verildiği an. İkisi de
artık `yanYaz`dan geçiyor ve ana kaydın zaten kullandığı şeridi
kaldırıyor, yani sessizce yutulmuyor. Ölçüldü: `setItem` patlatılmış
hâlde bir ürün alınıyor, akış kesilmiyor ve şerit çıkıyor; sarmayı
kaldırınca ikisi birden düşüyor.

Anahtar listesi de oyundan okunuyor, yani üçüncü bir yan anahtar
eklenip vakası yazılmazsa kapı düşüyor.

## Teşhis perdesi

Menüdeki sürüm yazısına **beş kez** dokununca tam ekran bir liste
açılıyor: sürüm, native mi, yüklü Capacitor eklentileri, ekran ölçüsü,
kaydın hâli (ana/yedek/geçerli/durum/yazamadı), fabrikanın durumu
(istasyon seviyeleri, müdür sayısı, şube), Play tarafı (tablo kimliği ve
varsa reddedilme sebebi), ve yakalanan son beş hata. Altında bir
**Kopyala** düğmesi var.

**"Son kayıt" satırı** bir ayrım yapıyor ve o ayrımı başka hiçbir
satır yapmıyor: "ilerlemem gitti" diyen oyuncuda kayıt **hiç
yazılamadı** mı (telefonun deposu dolu — `yazamadı: EVET`), yoksa
yazıldı da sonradan mı kayboldu (`yazamadı: hayır`, ama son kayıt
saatler önce). İki arıza, tek cümle, ayrı çareler. Satır son
**başarılı** yazmanın saatini ve üstünden kaç saniye geçtiğini
veriyor; yazma patlarken ilerlemiyor, ve ölçüm tam bunu tutuyor —
ilerleseydi satır en çok güvenilmesi gereken yerde yalan söylerdi.

Niye: kapalı teste yabancı geliyor ve yabancının elinden gelen tek şey
"bir şey oldu" cümlesi. Fruit Hole'da bunun karşılığı vardı
(`fruitHoleDiag`, sebebi orada yazılı) ve işe yaradığı ölçüldü — 🏆
düğmesinin yokluğunun üç ayrı sebebi var ve üçü dışarıdan aynı
görünüyor. Motor Works'te yoktu, yani testçinin bildirdiği her sorun
elde hiçbir sayı olmadan bakılacak bir cümleydi.

Gizli olması bir güvenlik değil, bir sadelik: beş hızlı dokunuş kazara
olmuyor ve menü oyuncunun kafasını karıştıran bir satır kazanmıyor.
Pencere 1.2 saniye — araları açılırsa sayaç sıfırlanıyor, yoksa gün
içine yayılmış beş dokunuş birikip kendiliğinden açardı.

**Geri tuşu perdeyi kapatıyor.** Perde `GERI_PERDE` listesinin
**başında** duruyor, çünkü menünün üstünde açılıyor ve ikisi birden
`show` oluyor: `geriAcikPerde` ilk bulduğunu döndürdüğü için altta
kalsaydı geri tuşu menüyü kapatır, perde ekranda asılı kalırdı.
Listeye girmesi tek satır; geçmiş girdisini `MutationObserver` zaten
kendiliğinden koyuyor. `tygeri`'nin beşinci bölümü iki şeyi birden
ölçüyor: perde kapandı mı, ve altındaki menü açık kaldı mı.

**Perde oyun bozukken de açılmalı**, ve ilk hâli açılmıyordu. `taniMetin()`
tek parçaydı: okuduğu şeylerden biri patlayınca metnin tamamı gidiyor ve
perde boş açılıyordu — yani tam ihtiyaç duyulan anda hiçbir şey
söylemiyor, üstelik "teşhis ekranı var" sanıldığı için bakılmıyordu. Beş
bölümün her biri artık kendi içinde korunuyor: patlayan bölüm kırmızı bir
`okunamadı` satırı oluyor, kalan dördü yazılmaya devam ediyor.

Ölçümü `scratchpad/tytani.mjs`, dokuz kapı: dört dokunuş açmıyor, araları
açık beş dokunuş açmıyor, hızlı beş dokunuş açıyor, beş bölümün beşi de
yazılıyor, sürüm satırı var, düğmeler 360px'te 44px, yatay taşma yok,
hata kutusu beşte duruyor ve aynı mesajı sayıyor, sonda bozukken perde
yine beş bölümü yazıp sebebini söylüyor, ve perde kaydı değiştirmiyor.
Sonuncusu bir teşhis ekranı için ayrı bir iddia: aradığı sorunun kendisi
olmamalı.

## Hata avı (31 Aralık 2026)

Oyun baştan sona okundu, sonra rastgele basan bir bot altı kayıtla şube
devrederek dolaştı. Bulunanların hepsi `tyhata`da kapıda; betik eski kodda
koşturuldu ve her madde düştü.

- **Reklam.** Yüklenirken ikinci dokunuş ikinci bir reklam açıyordu ve düğme
  beklediğini göstermiyordu. Yüklenip gösterilemeyen reklam dönüş
  ekranındaki düğmeyi kilitliyordu.
- **Dönüş ×2.** Bir dakikayı geçen reklam, saatlerin ikiye katlama hakkını o
  dakikanınkiyle eziyordu. Reklam yüklenirken AL'a basan hiçbir şey almıyordu.
- **Hız kutusu.** Oyunu kapatıp açınca kalan süre siliniyordu.
- **Satın alma.** Parası henüz ödenmemiş (bekleyen) alım, sonraki açılışta
  teslim ediliyordu. Geri yükleme de hiç ürün yokken "geri yüklendi" diyordu.
- **Şube devri.** Yerdeki ve eldeki mal ile bekleyen müşterinin eski ödülü yeni
  şubeye geçiyordu; müdürü eksik oyuncunun eli saatlerce dolu kalıyordu.
- **Günlük ödül.** Oyunu hiç kapatmayana ertesi gün gelmiyor, seri kırılıyordu;
  almadan kapatanınki yanıyordu.
- **Günlük görev.** Hız kutusu açıkken kurulan hedef üç katıydı.
- **Bulut.** Arka planda internet gelince o ana kadarki yokluğun kazancı
  siliniyordu.
- **Müdürsüz fabrika.** Bir dakikalık ara tampondaki malı siliyordu.
- **Geri tuşu.** Üstteki günlük ödülü değil alttaki dönüş ekranını kapatıyordu;
  peş peşe açılan pencerede oyundan çıkarabiliyordu.
- **Dönüş ekranı** açık menünün altında kalıyordu.
- **İpuçları** açık pencerenin altında görülmeden harcanıyordu.
- **MAX** parası yetmeyen oyuncuya "∞" yazıyordu.
- **Özel sipariş.** Kaçırılan müşteri sayılmıyor, sipariş bir daha gelmiyordu.

## Eksikler

Oyunun kendisinde değil, Play tarafında duranlar:

- **Play Games liderlik tablosu**: 24 Aralık 2026'da Play Console'da
  açıldı ("Lifetime earned") ve `LEADERBOARD_ID` dolu; sürüm kodu 12 ile
  gidiyor. Tablo **taslak**, yani yalnızca test kullanıcılarında açılıyor,
  ve telefonda henüz denenmedi. 12 ve sonrası **üretime** çıkmadan önce Play
  Oyun Hizmetleri yapılandırması yayınlanmalı (`BULUT.md`): yoksa oyuncular
  açılmayan bir 🏆 düğmesi görür
- **Uygulama içi ürünler**: `motorworks_double`, `motorworks_managers`
  ve `motorworks_skip12` 16 Aralık 2026'da Play Console'da açıldı ve
  etkin (`store/iap.md`). Kalan tek iş, telefonda mağazayı açıp üç
  fiyatın da göründüğüne bakmak
- **Kapalı test**: 12 test kullanıcısı, 14 gün. Üretime başvurmanın
  şartı bu
- **Ad araması** 10 Aralık 2026'da yapıldı: "Motor Works" adlı bir oyun
  yok (yalnızca "Jocsoft motor works" diye bir uygulama ve motor tamir
  uygulamaları). Gizlilik sayfası da aynı gün yayında doğrulandı
