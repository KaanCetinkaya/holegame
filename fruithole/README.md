# Fruit Hole

Meyve tarlasında geçen, süreye karşı oynanan delik oyunu. Tek dosya:
[`index.html`](index.html) — Three.js dışında bağımlılığı yok, ses ve doku
dosyası kullanmaz (hepsi kod içinde üretilir).

Depodaki diğer oyun (Hole) bundan tamamen bağımsızdır; paketleme için
kökteki [`README.md`](../README.md) → "Hangi uygulama paketleniyor?".

## Oynanış

- Ekranın herhangi bir yerine bas ve sürükle: bastığın nokta sanal bir
  joystick'in merkezi olur, delik o yöne gider.
- Delik değdiği **her** meyveyi yutar ve her yutuşta biraz büyür.
- Bazı meyveler normalden iri; delik yeterince büyümeden onları yutamaz,
  değdiğinde meyve titrer ("henüz değil" geri bildirimi).
- Tarlaya meyve dışında **eşyalar** da karışıyor: dondurma, donut, kupa,
  plaj topu, oyuncak araba, ördek, deniz yıldızı, deniz kabuğu, güneş
  gözlüğü, parmak arası terlik, kova-kürek, külah. Şemsiye, can simidi,
  şezlong ve flamingo şişme yalnızca **dev** boyda çıkıyor — küçültünce
  okunaklılıklarını veren detay kayboluyor. Hepsi dört meyve sayacından
  birine ödeme yapıyor, yani beşinci bir para birimi yok.
- Her tarlada 4-6 tane de **dev meyve** var: ağzın iki katından geniş,
  çevresi boş bırakılmış. Bölüm 1'de birini açmak için tarlanın yaklaşık
  üçte birini süpürmek gerekiyor; karşılığında 12 kat meyve ve tek
  seferde ciddi bir büyüme veriyor. Bir turda hedef alacağın şey bunlar.
- Arka arkaya yenen meyveler **kombo çarpanı** kazandırır (x5'e kadar),
  yani bir öbeği tek geçişte süpürmek tek tek toplamaktan kazançlıdır.
- Tarlayı süre bitmeden temizlersen bölüm biter. Kalan süreye göre
  **1-3 yıldız** alırsın; her bölümün en iyisi kaydedilir.
- Süre biterse tur biter; bölüm başına bir kez ödüllü reklam izleyip
  **+15 saniye** ile kaldığın yerden devam edebilirsin.

## Meta

- **Yükseltmeler** (menüden): hız, başlangıç boyutu, ek süre ve mıknatıs.
  Her biri farklı bir meyveyle ödenir, böylece dört sayaç da işe yarar.
- **Boosterlar**: +15 saniye, anında büyüme, 8 saniyelik süper mıknatıs.
  Sırasıyla bölüm 4, 7 ve 10'da açılır; her biri bir adet hediye gelir.
- **Günlük görevler** her gün yenilenir, **günlük ödül** üst üste girişle
  büyür, beş **başarım** kalıcıdır.
- **Bölüm sonu sandığı**: bitiş ekranında bir sandık çıkar, dokununca patlar
  ve `100 + yıldız×50 + bölüm×8` kadar rastgele bir meyve verir. O bölümde bir
  görünüm açıldıysa haberi de buradan verir — tekrar oynanan bölümde yeniden
  vermez.

- **Delik görünümleri** (yükseltmeler ekranının altında): 10 tane. Beşi bir
  bölüme ulaşınca kendiliğinden açılıyor (talep etme adımı yok), beşi meyveyle
  alınıyor. İkisi metalik — aynı ışık altında tamamen farklı okunduğu için
  sondakiler ödül gibi duruyor. Oyunda "bir şey açtım" anını veren tek şey bu;
  yükseltmeler sayı artırıyor, boosterlar tükeniyor.

Kayıtlar `localStorage`'da: `fruithole_level`, `fruithole_currency`,
`fruithole_stars`, `fruithole_upgrades`, `fruithole_boosters`,
`fruithole_daily`, `fruithole_stats`, `fruithole_ach`, `fruithole_muted`,
`fruithole_skins`.

## Bölüm yapısı

Her bölümün **iki** ayırt edici özelliği var: **dizilişi** (desen) ve
**konsepti** (tema). Dokuz tema var — 🏖️ Beach (kum + deniz), ⚽ Match Day
(biçilmiş çim + taç çizgisi + stadyum zemini), 🏠 Indoors (parke),
❄️ Snow Day (kar + buz), 💰 Payday (altın damarlı mermer banka zemini,
bitcoin/euro/rupi/peso madeni paraları, banknot desteleri, dev para kesesi
ve altın külçeleri), 🚀 Orbit (perçinli istasyon güvertesi, uydu, halkalı
gezegen, astronot kaskı, yakıt varili, dev roket), 🍹 Happy Hour (koyu cilalı
bar tezgâhı + bardak halkaları, kokteyl, limon dilimi, shaker, şişe, dev buz
kovası), 🍔 Drive-In (asfalt + park yeri çizgileri, burger, patates, kola,
pizza dilimi, dev sedan ve kamyonet), 📺 Gadget Shop (koyu panel zemin,
televizyon, oyuncak org, kulaklık, saç kurutma makinesi, teyp, vantilatör,
dizüstü, telefon, oyun kolu; dev buzdolabı ve oyuncak helikopter). Bir de
🎲 Everything var (kum, bütün eşyalar karışık) — bölüm listesinde kullanılmıyor, temasız bir desene
düşüldüğünde devreye giren yedek.

Kokteylin camı **saydam çizilmiyor**: dürüst bir bardak — berrak cam, içinde
daha dar bir sıvı sütunu — tepeden bakınca çamur rengi çıkıyor, çünkü renge
varmadan önce iki boyalı duvardan geçiyorsun. Bu yüzden içki bardağı ağzına
kadar dolduruyor, cam da etrafında sadece bir dudak ve bir taban.

Shaker'ın metalliği düşük tutuldu: sahnede environment map yok, yüksek
metalness'ın yansıtacak bir şeyi olmadığı için ilk hali kömür karası bir çöp
kovası gibi görünüyordu.

Orbit'in çevreleyen düzlemi **zemin değil**: diğer bütün bölümlerde etraf
kenardan sonra devam ediyor, orada bitiyor ve ötesi karanlık. Bu yüzden
güverte dokusu koyu tutuldu — siyahın üstünde açık renk bir zemin, üstünde
durulan bir yer değil, geceye açılmış bir delik gibi duruyor.

Tema zemini, çevreleyen düzlemi ve o bölümde çıkan **eşyaları** belirler; meyvelere dokunmaz — dört sayaç ve
mağaza ona bağlı olduğu için ürün her yerde aynı. Üstteki etikette ikisi
birden yazar: `⚽ 🔀 Cross`.

Tarla 13 sütun geniş, 22 satırdan başlayıp bölüm bölüm 34'e uzar; ekrandan
taştığı için kamera deliği takip eder. Her bölüm **bir şekildir** — piramit,
kalp, yıldız, ada, halka, elmas, sarmal, çapraz, bloklar, merdiven, yığınlar,
duvarlar, daireler, sütunlar, huniler, halkalar — ve şeklin dışı boş
kalır. Bir hücre birden çok meyve
taşıyabilir (istif), delik geçerken kule toptan dökülür.

### Basamaklı piramit (🔺 Pyramid)

Üç denemede oturdu; ilk ikisi de **piramit değildi**.

**1. deneme — düz kenarlı kama.** Sayılarla üçgen, ekranda topak. Meyveler
durdukları hücreden geniş çiziliyor, yani eğik bir kenar iki yandan yarım
meyve bulanıyor; üstelik istifleme ortayı kendi siluetini gizleyecek kadar
yükseltiyordu.

**2. deneme — basamaklı ama tek eksende.** Genişlik satıra göre değişiyordu,
yani yukarıdan bakınca üçgen ama üç boyutta **merdiven**: kameradan uzağa
tırmanan bir rampa. Piramit her yöne birden daralır.

**3. deneme (mevcut).** Tarlanın ortasından dışa doğru **kare halkalar**
(Chebyshev uzaklığı, yani çember değil kare kontur). Dört taraça, her biri
**iki hücre basamak genişliğinde** — tek hücrelik basamakta ayağını basacak
düz bir yüzey kalmıyor ve şey, içine bir sivri saplanmış alçak bir tümsek
gibi duruyordu.

    halka   0-1   2-3   4-5    6
    kat      5     3     2     1     istif yüksekliği
    meyve  çilek  elma  muz  karpuz

Hücre cinsinden ölçülüyor, normalize koordinatla değil: hücreler dünya
uzayında kare, dolayısıyla satır ve sütunda eşit adım her tarla boyunda kare
tabanlı bir piramit veriyor. `nx`/`ny` ile taban tarlayla birlikte uzar ve
30. bölüm uzun bir sırt olurdu.

Orta satır yuvarlanıyor; yarım satırlık merkezde halkalar iç içe geçiyor ve
basamak yüzeyleri tırtıklı çıkıyor.

**Her taraça tek meyve.** Basamakların sayılabilir olmasını sağlayan bu.

Eşyalar bu bölümde seyrek (1/25, normalde 1/6): taraçaların okunması her
katın tek parça olmasına bağlı ve normal oranda plaj topları basamakların
tam ortasında delik açıyordu. Desen artık kendi eşya oranını isteyebiliyor.

### Huniler (🔽 Chevrons)

Diğer bütün desenler tarlaya **oturan bir şekil** — piramit, daireler,
kolonad. Bu bir **rota**: önünde bir noktada birleşen iki hat, arkasında bir
tane daha, yani tahta süpürülmeyi beklemek yerine sana nereye gideceğini
söylüyor. Tarlanın uzun olmasını ve kameranın onun boyunca bakmasını
kullanan tek yerleşim bu.

Orta sütuna göre **yapısı gereği simetrik**, yani çarpık çıkması mümkün değil.

Her huni tek meyve — kollar çizgi olarak okunsun diye; karışık meyve
koyunca çapraz duran bir dağınıklığa dönüyor. İç kol bir kat yüksek, huninin
içinde ilerlediğin bir kenarı olsun diye.

Kollar üç hücre kalın. İki hücreyken bölüm 120 parçaya düşüyordu — oyundaki
en ince tahtadan da az, üstelik bu desen sıralamada ikinci, yani oyuncunun
bir bölümün nasıl göründüğüne dair **ikinci izlenimi**.

### Kuleler (🏛️ Pillars)

Açık zeminde duran dört sıra kule. Sütun hatları arasında üç hücre boşluk
var: bir sütun ancak etrafından dolaşabiliyorsan sütundur, ve deliğin iki
kulenin arasından hiçbirine değmeden geçebilmesi gerekiyor. İç iki hat
dıştakilerden bir baş uzun — her yer aynı yükseklikte olunca duvar kâğıdı
oluyor.

Dış hatlar yarım adım kaydırılmış. Hepsi aynı satırlarda olunca dört sıra
aynı anda yürüyor gibi duruyordu.

Bir hattın tamamı **tek meyve**. Rengi hat boyunca yürütmeyi denedim; göz o
zaman sütunları hatlarına göre değil renklerine göre grupluyor ve kolonad
kolonad olmaktan çıkıyor. Piramidin taraçaları ve dairelerde olduğu gibi:
bir yapı, bir meyve.

**İstif sayısı yükseklik değil.** Ölçüldü: altı çilek 5.63 birim, on karpuz
dilimi 3.34 birim — çilek küre, dilim disk. "İç 10, dış 6" diye yazınca
tahtadaki en uzun kule *dıştaki* hatta düştü, yani kuralın tam tersi oldu.
Yükseklikler artık hat başına ayrı yazılıyor.

**Kuleler bir kez uzatıldı.** Eskiden iç hatlar ~5, dış hatlar ~3.8 birimde
duruyordu; rakip oyunların yanında kule değil çubuk gibi okunuyorlardı.
Şimdi iç hatlar **~9.5**, dış hatlar **~6.5** birim.

Ama yalnızca yüksekliği artırmak yetmiyor. Oyun kamerasının açısında bir
kule ekrana yaklaşık `h·sin(27°)`, yani dünya birimi başına ~17px
yükseliyor. Kule uzadıkça tepesi, aynı hatta arkasında duran kulenin
tabanını geçiyor ve ikisi tek bir şerit olarak okunuyor — aradan
geçilebildiği görünmez oluyor. Eski dört satırlık aralıkta dokuz birimlik
bir kule bunu yapıyor.

O yüzden aralık da yükseklikle birlikte açıldı: **dört satır yerine altı**.
Değişiklikten sonra ölçüldü (`fruitHolePillarGaps`, 412×915): en sıkışık iç
çiftte **49px**, dış hatlarda **100px** zemin görünüyor. Daha az ama çok
daha iri kule — kopyalanmak istenen şekle de bu daha yakın.

Bölüm bundan zorlaşmıyor: 42. bölüm 127 saniyede 277 meyve taşıyor, saniyede
2.18. Yanındaki Chevrons 2.52'de duruyor.

Ölçen dosya `scratchpad/holepillar.mjs`. Sayı tek başına yetmiyor, kareye de
bakmak gerekiyor — `/tmp/pillar/play.png` yazıyor.

**Bu bölümde hiç eşya yok**, düzen kaygısından değil: eşya konan hücre
desenin istediğine bakmaksızın tek katlı kuruluyor, yani bir varil koca bir
on meyvelik kuleyi siliyordu. Bir hat 60 parça olması gerekirken 33 ölçüldü.

### Küçük halkalar (⭕ Rings)

Beş küçük simit. Dairelerle aynı fikir ama ortası boş: içine giriyor ve
dışarı doğru yiyorsun, tahtayı süpürmüyorsun. Yerleşim dairelerinkiyle aynı
mantıkta — konumlar tarlanın kesiri, yarıçaplar hücre cinsinden, yani tarla
büyüdükçe düzen korunuyor ve halka her bölümde aynı boyda.

Bant **bir buçuk hücre** kalın. Daha ince olursa desenin kullandığı istifte
boncuklara ayrılıyor; daha kalın olursa ortadaki delik kapanıyor ve halka
diske dönüyor.

Bu bölümde de eşya yok: bir buçuk hücrelik bantta tek bir nesne çemberi
kırıyor ve halka C harfi gibi okunuyor. Kulelerdekiyle aynı sebep.

### Yuvarlak olan bir daire (🫧 Bubbles)

Diğer bütün şekiller `nx`/`ny` ile çiziliyor; ikisi de -1..1 arası, ama tarla
13 hücre geniş ve 22-34 hücre derin. O koordinatlarda çizilen bir çember
ekranda **uzunlamasına bir elips** oluyor. Hücreler dünya uzayında kare
(1.05 × 1.05 birim), dolayısıyla gerçek daire demek **hücre mesafesi** demek —
`hypot(c - cx, r - cy)`.

Beş yuvarlak ada, her biri **tek bir meyveden**. Şeklin ayrı ayrı okunmasını
sağlayan şey bu; aynı meyve karışımı olsa tek bir topak gibi görünürdü. Oynanışı
da değiştiriyor: bir daireyi temizliyor, boş zemini geçiyor, ötekine
başlıyorsun. Diğer bütün desenler tek uzun bir süpürmeyi ödüllendiriyor.

Yerleşim hesaplandı, gözle konmadı. İlk deneme altı daireydi ve iki çift
0.7 hücre aralıkla düşmüştü: tahtada o iki daire değil, bir fıstık oluyor.
Şimdi her çift komşusundan en az **1.5 hücre** açık zeminle ayrılıyor ve
uçtakiler kenardan taşmayacak kadar içeride — hem 26 hem 34 satırda ölçüldü
(`scratchpad/holecircles.mjs`). Ölçü göz kararı olamazdı: `nx`/`ny` ile
çizilmiş bir elips de tepeden bakınca "yuvarlak" görünüyor.

## Deliğin görüntüsü

Ağız üç parça: dışta ince koyu bir kenar, içinde **geniş düz bir yaka**, onun
da içinde aşağı inen kuyu.

Önceden yaka ince bir simit, içinde daha da ince bir tane daha vardı — yani
telefonda bir çukurun etrafına dolanmış ipti. Deliğin bir bölümün çoğunu
geçirdiği boyutta yaka iki üç piksellik renk ediyordu ve gözün tutunacağı
hiçbir şey kalmıyordu. Geniş bant her boyutta okunuyor.

Kuyunun içindeki tuğla sıraları soğuk taşa çevrildi. Üstündeki karartma
gradyanı %92 opak düz siyahtı ve boyanan her şeyi yutuyordu: ağız, bir yere
inen bir şey değil, sayfaya açılmış bir delik gibi duruyordu.

### Boyut yayı

Yakanın dışında dönen renkli yay, deliğin bu bölümde ulaşabileceği en büyük
boyuta ne kadar yaklaştığını gösteriyor. Deliğin büyümesi oyunun bütün
ilerlemesi ve bunun tek işareti deliğin büyümüş olmasıydı — ki aynı anda
tahta da değiştiği için gözle kıyaslanamıyor. Yay **kaplamanın rengini**
taşıyor, yani satın aldığın şey hâlâ gördüğün şey.

Ölçüm bölümün başladığı yarıçapa göre: başlangıç boyutu yükseltmesini almış
bir oyuncu yolun bir kısmını çoktan geçmiş oluyor, yay ilk meyvede boş
görünmeli.

Yay kırk adıma yuvarlanıyor ve ancak bir adım değişince yeniden üretiliyor,
yani bir bölüm en fazla kırk küçük geometri harcıyor. İlk denemede tam
çemberlik tek bir simit tutulup `setDrawRange` ile kısaltılıyordu; **çalışmaz**
— THREE simiti dış döngü halka, iç döngü tüp olacak şekilde kuruyor, yani
ardışık indeksler yayın değil **tüpün** etrafında ilerliyor. İlk N indeksi
çizmek tüpün bir dilimini veriyor, ekranda da hiçbir şey görünmüyordu.

## Voxel bölüm (🧊 Blocks, bölüm 9)

**Tek bir bölümde** meyveler düz yüzey yerine **kare sütunlardan** kuruluyor.
İki takım da açılışta kuruluyor ve yan yana duruyor; bir desen `voxel: true`
ile istiyor, `buildField()` da tek meyve dizilmeden önce bayrağı çeviriyor —
böylece ızgara meyvesi, devler ve menü dioramasının ödünç aldıkları aynı
fikirde oluyor.

Tek bölüm olması işin kendisi. Baştan sona voxel bir oyun bir üslup; sekiz
bölüm sonra gelen tek bir voxel tahta ise bir olay. Bölümün adının zaten
Blocks olması ve oyunun en köşeli yerleşimi olması da (tek meyveli kasalar,
basamaklı kenar) meyvenin küpe dönmesini "başka bir oyun" değil, "bölümün
fikri" yapıyor.

**Küp değil, sütun.** Bir meyveyi küp ızgarasıyla doldurmak üçgenlerin çoğunu
kimsenin görmediği iç hacme harcıyor. Yükseklik alanı — hücre başına bir kutu,
şeklin altından üstüne kadar — yukarıdan bakan bir kamerada birebir aynı
resmi veriyor, ve komşu sütunlar arasındaki basamaklar zaten voxel olarak
okunan şey.

**Kapalı yüzler atılıyor.** Bir sütunun yan yüzü, ancak o yöndeki komşu yoksa
ya da daha alçaksa çiziliyor. Düz bir dilimde bütün iç sütunlar aynı
yükseklikte, yani dört yanı birden düşüyor; geriye üst, alt ve kenar kalıyor.
Bunu yapmayan bir sürüm dilim başına 570 dörtgen çizerdi, bu ~200 çiziyor.

**Renk, düz meyvelerin zaten kullandığı dokulardan geliyor.** Karpuzun kesik
yüzü bir daire olarak çizilmişti — kabuk halkası, beyaz halka, kırmızı iç,
dokuz çekirdek — ve dilimin ızgarası o dairenin üstüne birebir oturuyor.
Yani voxel'ler sanatı ikinci bir yerde tekrar etmiyor, devralıyor;
çekirdekler hep oldukları yerde. `CanvasTexture` tuvalini `.image`'da
tuttuğu için bunun için hiçbir şeyi yeniden yazmak gerekmedi.

**Doku hücre boyunca ortalanıyor, ortasından okunmuyor.** İlk hali noktadan
örneklüyordu: karpuz çekirdeği birkaç piksel genişliğinde, ya hücreyi ıskalıyor
ya da tamamını siyaha boyuyordu — meyvenin on birde biri kadar bir çekirdek,
yani domino taşı. Küçültme dediğin şey zaten ortalama almak; ortalayınca
çekirdek, değdiği hücrelere koyu bir ton olarak düşüyor.

**Sarma yönü göz kararı olmuyor.** Her yüz kendi normalini ve düzlem
eksenlerini, iki üçgeni dışarıdan bakınca saat yönünün tersine sardıracak
sırayla veriyor. Biri ters olursa o yüz dışarıdan görünmez, içeriden dolu olur.

Maliyet — aynı bölümler, aynı kamera (voxel sütunu, o bölüm voxel olsaydı):

| | düz yüzeyli | voxel |
|---|---|---|
| çilek (üçgen) | 1380 | 820 |
| dilim (üçgen) | 120-136 | 476 |
| dev (üçgen) | 400-660 | 836-1868 |
| bütün oyun voxel olsaydı, en ağır bölüm | 208 bin üçgen | 308 bin |
| bütün oyun voxel olsaydı, en ağır bölüm | **1066 çizim çağrısı** | **660** |

Bugünkü halinde en ağır bölüm voxel olanın kendisi: 210 bin üçgen, 507 çizim
çağrısı — yani eskiden en ağır bölüm ne kadarsa o kadar.

Üçgen %48 arttı ama **çizim çağrısı %38 azaldı**, ki telefonda asıl pahalı
olan o: eski dilimler üç malzemeli bir diziyle çiziliyordu (yan, üst, alt),
yani meyve başına üç çağrı. Renk artık mesh'in içinde, dolayısıyla tahtadaki
bütün meyveler tek malzeme paylaşıyor.

Izgara çözünürlüğü: normal meyvede 11, devlerde 17. On bir, bir karpuzun hâlâ
kabuk halkası + beyaz halka + çekirdek gösterebildiği en kaba değer.

Yutunca çıkan parçacıklar o bölümde küp — dönerek uçuyorlar, çünkü
eksenlerini koruyan bir küp sprite gibi duruyor. Diğer bölümlerde boncuk
olarak kalıyorlar. Mesh'ler bölümler arası havuzlandığı için geometri
havuza gömülmüyor, her doğuşta seçiliyor.

## Dev meyveler bütün, dilim değil

Dört meyvenin üçü kesilmiş dilim (silindir): yatıyorlar, siluetleri yok ve
bir tahta dolusu meyve bozuk para yığını gibi okunuyor. Devler bölümde
uğruna çalıştığın tek şey ve onlar da **daha büyük bir bozuk paraydı**.

Artık dev olan her meyve bütün ve dik duruyor:

- **karpuz** — çizgili küre
- **elma** — sapı ve yaprağı olan küre
- **muz** — yarım simit, yani yukarıdan da yandan da hilal
- **çilek** — zaten küreydi

Dilimler olduğu gibi kaldı: bir deliğin yuttuğu şey onlar, ve hepsini topa
çevirmek meyvenin ne olduğunu söyleyen kesik yüzleri götürürdü.

Üç ayrıntı ölçerek değil, **bakarak** çıktı:

- Kabuk dokusu silindir yanı için çizilmiş ve dört kez tekrarlıyor. Küreye
  sarılınca otuz küsur şerit ediyor ve karpuz yeşil bir deniz kestanesine
  dönüyor. Bütün form için tekrar 1.4'e indi — gerçek bir karpuzda bir düzine
  kadar şerit var.
- **Elmanın sapı şart.** Sapsız bütün elma kırmızı bir top, ve tahtada zaten
  kırmızı bir top var: çilek. Bölümün ayırt etmeni istediği iki dev
  yukarıdan aynı görünüyordu.
- **Devler ayrı bir yoldan kuruluyor.** `placeGiants()` ızgaradan sonra
  çalışıyor, dolayısıyla desenin `big` dediği meyveler yuvarlanmışken
  yerleştirilen devler dilim kalmıştı — aynı tahtada ikisi birden hata gibi
  duruyordu, ki öyleydi.

## Teknoloji mağazası (📺 Gadget Shop)

Dokuzuncu mekân, ve eşyaları oyunun geri kalanından iki bakımdan ayrılıyor.

**Ayırt edici bilgi üst yüze konuyor.** Bu kamera neredeyse tepeden bakıyor.
Gerçek bir televizyon gibi modellenmiş bir televizyon — ekranı öne bakan —
buradan turuncu bir sandıktır, o kadar. Ekran kapağa taşındı; düğmeler ön
kenara dizildi, çünkü düğmesiz haliyle bu bir kasa. Aynı sebeple vantilatör
sırtüstü yatıyor: ayakta duran bir vantilatör yukarıdan bir çizgi, yatınca
halka + dört kanat + göbek oluyor.

**Zemin oyunun en koyusu.** Eşyaların hepsi parlak kalıp plastik — turuncu,
mor, pembe — ve açık zeminlerin herhangi birinde bölüm lapaya dönüyor. Panel
dokusundaki dikiş de şart: düz koyu bir kare zemin değil, tahtadaki delik gibi
okunuyor.

Küçük eşyalar: televizyon, oyuncak org, kulaklık, saç kurutma makinesi, teyp,
vantilatör, dizüstü, telefon, oyun kolu. Devler: buzdolabı ve oyuncak
helikopter — helikopterin dört pervanesi gövdeden geniş bir artı çiziyor, ki
tahtada başka hiçbir şeyin silueti artı değil.

Saç kurutma makinesinin sapı ilk halinde namlunun **bittiği yerden**
başlıyordu; yukarıdan iki ayrı nesne aynı hücreye düşmüş gibi duruyordu. Sap
artık namlunun üstüne biniyor.

Tema üç desende çıkıyor: Orbits (3), Blocks (9), Whirl (12). Üçü de daha önce
çim ya da mermer zemindeydi; koyu zemin meyveyi de belirgin hale getirdi.

## Boyut kapısı (neden bölümler kolaydı)

Oyunun bütün zorluğu tek bir kuraldan geliyor: **delik, meyveden büyük
olmadan onu yutamıyor** (`f.r <= holeRadius * 0.92`). Üç kademe var —
sıradan meyve, iri meyve, dev. Bu kapı kapanmışsa bölüm kendini oynuyor.

Kapı kapanmıştı. Ölçtüğümüzde (`scratchpad/holegate.mjs`):

| bölüm | delik nerede başlıyordu | iri meyve için gereken | dev için |
|---|---|---|---|
| 1 | 0.62 | 27 meyve | tarlanın %31'i |
| 10 | 0.80 | **0** | %24 |
| 36 | 1.32 | **0** | **%6** |
| 45 | 1.50 | **0** | **%0** |

45. bölümde delik her şeyi yutacak boyda **başlıyordu.**

**Sebep bir satırdı:** `holeRadius = BASE_HOLE_R + (sizeStage - 1) * 0.02 + ...`
Bölüm başına 0.02'lik bedava başlangıç, sonsuza kadar. Oysa tarla 34 satırda
duruyor (13. bölüm). Alan büyümeyi bırakıyor, avans bırakmıyordu.

Dört değişiklik:

**Avans tarlayla birlikte duruyor.** `LEVEL_HEADSTART_CAP = 4`, yani en fazla
+0.08.

**Yükseltme kapıyı silmiyor.** Başlangıç boyutu yükseltmesi genel tavan olan
5 seviyeye kadar gidiyordu, 0.06'şar: tek başına +0.30, yani iri meyveyi
bölüm başlamadan açacak kadar. Artık 3 seviye × 0.03 = +0.09. Yükseltme
kapıyı **hafifletmeli**, kaldırmamalı. Bunun için `UPGRADES`'e seviye başına
`max` alanı eklendi.

**Büyüme yavaşladı.** `GROW_SWEEP` 0.90 → **1.4**: tarlanın tamamını
süpürmek artık deliği tavana çıkarmıyor, eksik bırakıyor.

**Kademeler açıldı.** Asıl mesele buydu: sıradan meyve 0.50 yarıçapındaydı,
1.05'lik hücreyi neredeyse dolduruyordu, dolayısıyla deliğin onları yutmak
için 0.62'de açılması gerekiyordu — ve 0.62, iri meyvenin istediği 0.78'e
zaten 0.16 uzaklıkta. Kapı, bölüm başlamadan yarı yarıya açıktı. Sıradan
meyve **0.46**'ya, açılış **0.55**'e indi; aradaki mesafe iki katına çıktı.

Sonuç, yükseltmesi tavanda bir oyuncuda bile:

| bölüm | başlangıç | iri için | dev için |
|---|---|---|---|
| 1 | 0.64 | 27 meyve | %30 |
| 15 | 0.72 | 21 meyve | %24 |
| 36 | 0.72 | 7 meyve | %25 |
| 45 | 0.72 | 8 meyve | %24 |

Devler her bölümde tarlanın dörtte biri ile üçte biri arasında açılıyor —
eskiden geç bölümlerde bedavaydı.

## Delik ne kadar hızlı büyüyor

Meyve başına artış **sabit değil, tarlaya oranlı**: tarlanın %90'ını süpürmek
deliği tavana götürüyor, hangi bölümde olursan ol.

Önceden meyve başına düz 0.017'ydi. Ama tarla 1. bölümde 157 meyveden 15.
bölümde 475'e çıkıyor, dolayısıyla bir devi açmak için süpürmen gereken
oran çöküyordu:

| bölüm | eski | yeni |
|---|---|---|
| 1 | %31 | %34 |
| 5 | %11 | %31 |
| 11 | **%4** | %26 |
| 15 | **%2** | %23 |

Yani oyun tam da zorlaşması gereken yerde kolaylaşıyordu ve devler — bir
turda neye çalıştığının cevabı — bedavaya geliyordu. Artık bir dev her
bölümde tarlanın yaklaşık üçte birine mal oluyor.

Bölüm başına açılış bonusu da 0.05'ten 0.02'ye indi: 15. bölümde delik
1.32'de başlıyordu, dev için gereken 1.46 — neredeyse hazır doğuyordun ve
onu hak etmesi gereken süpürmenin yapacak bir şeyi kalmıyordu.

Dev meyvelerin boyutu da aynı birimden hesaplanıyor, o yüzden artık her
bölümde tam boy (1.34). Eskiden küçük tarlalarda 0.95'e iniyorlardı.

`GROW_SWEEP` ve `growthUnit()` — `fruithole/index.html`. Ölçüm:
`scratchpad/holebalance.mjs`.

Bölüm, tarladaki **her meyve** yendiğinde biter. Süre meyve sayısına göre
değil deliğin tarayacağı alana göre hesaplanır (`60 + meyve × 0.35` saniye),
çünkü büyüyen delik bir geçişte birkaç sütun birden süpürür. Bölüm 1'de bu
~2:20, ileri bölümlerde ~3:30 ediyor.

On iki desen bittiğinde oyun durmaz: her tam tur bir **kademe** sayılır ve
kademe başına süre %7 kısalır (en fazla %28). Yani desenler tekrar eder,
zorluk etmez.

## Bir kare kaça patlıyor

Ölçüldü, ve sayı iyi değil: **oynanırken en ağır kare ~1000 çizim çağrısı**
(24. bölüm, tarla). Orta segment bir Android'de rahat sınır kabaca 300.

```
 düzen     | tema             | meyve | çizim çağrısı
 Cross     | tarla            |   504 |           995
 Ring      | arabalı sinema   |   458 |           762
 Pyramid   | kumsal           |   254 |           701
 Blocks    | mağaza           |   445 |           437
 Wave      | pazar            |   163 |           346
 Piles     | pazar            |   115 |           279
```

Sebep tek cümle: **her meyve ayrı bir nesne**, yani her biri ayrı bir çizim
çağrısı. Beş yüz meyvelik bir tarla beş yüz çağrı demek.

`scratchpad/holecost.mjs` bu soruyu zaten soruyordu ama yanlış kameradan:
tahtayı kurup ölçüyor ve o sırada kamera bütün tarlayı kadraja alıyor —
telefonda öyle bir kare yok. `scratchpad/holeframe.mjs` bölümü başlatıp
gerçekten oynuyor ve on karenin en kötüsünü alıyor. Beklenenin aksine sayı
**düşmedi**: oyunun kendi kamerası da tarlanın çoğunu görüyor.

**Gölge geçişi bu sayının içinde değil.** `renderer.info` yalnızca ana geçişi
sayıyor — aynı kare gölge açık, gölge kapalı ve meyve gölgeleri kapalı
çizilip sayaç okundu, üçü de aynı çıktı (`fruitHoleFrameSplit`). Gölgenin
bedeli süreyle ölçüldü: 19. bölümde kare 3.42 ms'den 2.08 ms'ye iniyor, yani
karenin kabaca %40'ı. Telefonda oran başka olur ama sıfır değil.

Çözüm belli: aynı geometri ve malzemeyi paylaşan meyveleri tek çağrıda çizmek
(instancing). Bin çağrı yirmiye iner. Ama düşme animasyonu, yeme animasyonu,
mıknatıs ve gölgeler meyvenin kendi nesnesine dokunuyor, yani bu oyunun çizim
yolunu baştan kurmak demek. Ölçüm burada duruyor; karar, gerçek telefonda
takılma görülürse verilecek.

## Türkçe

Oyun İngilizce yazıldı ve hedef kitle ABD/Avrupa seçilmişti
(`store/social.md`: "Sosyal medyada da İngilizce yazılıyor, çünkü
TikTok içeriği dile göre dağıtıyor"). 19 Ekim 2026'da Play Console'a
bakıldı ve kitle orada değil: **oyunu yüklü tutan kullanıcıların neredeyse
tamamı Türkiye'de**. (Bu satır bir ara "günlük 3-8 yükleme" diyordu ve
yanlıştı: o grafik günlük *yeni* yüklemeyi değil, o gün oyunu **yüklü
tutan** kullanıcı sayısını gösteriyordu. 5 Kasım'da Play Console ana
sayfası son 28 günü 14 edinme, 18 aylık etkin cihaz olarak verdi — yani
günde yarım yeni yükleme. Kitlenin Türk olduğu ise aynı grafiğin ülke
kırılımından geliyor ve o kısım doğru.) Yani oyuncular oyunu kendi dillerinde görmüyordu, ve bunu
söyleyen hiçbir ölçüm yoktu — Motor Works'te 47 çevrilmiş metin vardı,
burada sıfır.

Yapı Motor Works'ünkiyle aynı: `METIN` tablosu, `T()`, ve statik
yazılarda `data-t`. `dilUygula()` hepsini tek geçişte yazıyor; ekranları
tek tek güncellemek, ilk kaçırılan ekranın İngilizce kalması demekti.
Varsayılan cihazdan geliyor, seçim `fruithole_lang`'e yazılıyor ve bir
daha cihaza bakılmıyor: Türkçeyi seçen oyuncu telefonunu İngilizceye
çevirince oyunu İngilizce bulmamalı. Düğme menünün üst şeridinde,
sesin yanında.

**Yer, düzen ve resim adları 29 Aralık'ta çevrildi** (120 ad, dokuz dil).
Önce "ad addır" denip İngilizce bırakılmışlardı, oysa "Beach", "Heart",
"Playground" özel ad değil ve oyuncu onları her bölümde okuyor. Tablo
`ADLAR`, `METIN`'den ayrı: İngilizce ad kodda **kimlik** olarak da
kullanılıyor, çeviri yalnızca ekrana yazarken `yerAd()` ile yapılıyor. Yeni
bir tema ya da düzen eklenince satırı da eklenmeli; `holedil` eksiği adıyla
söylüyor ve etiketin 360 piksellik ekranda tek satırda kaldığını ölçüyor.

Ölçümü `scratchpad/holedil.mjs`. Tabloyu değil **ekranı** ölçüyor,
çünkü asıl kaçak tablonun dışında oluyor: altı ekran iki dilde açılıyor
ve iki dilde aynı kalan her yazı şüpheli. İlk koşusunda on yedi yer
buldu — mağazanın tamamı, üç başarımın yanlış anahtarı (`a_msn1`
ekranda ham anahtar olarak yazıyordu), bugünün tarlası kartı, koleksiyon
sayacı ve bölüm özeti.

Kapı iki kez hatayı geri koyarak denendi ve ikisinde de bir eksiği
ortaya çıktı:

- İlk beyaz liste "en çok üç kelime, büyük harfle başlayan" diye bir
  **kalıptı** ve "Remove ads"i de yutuyordu: mağaza başlıklarının
  çevirisi kalksa kapı yine geçerdi. Adlar artık oyundan okunuyor.
- İngilizce bir parça **Türkçe bir satırın içine** karışırsa (ör.
  `bits.join(' · ')` ile kurulan bir satırda) karşılaştırma onu
  göremiyordu: satırın tamamı iki dilde farklı olduğu için şüpheli
  sayılmıyordu. İkinci bir satır eklendi ve tabloyu tersten kullanıyor —
  bir anahtarın İngilizce karşılığı Türkçe ekranda görünüyorsa, orası
  çevrilmemiş demek.

### Kapının hiç bakmadığı yer: oyunun kendisi (6 Aralık)

Kapı altı **menü** ekranını açıyordu, ve 19 Ekim'den 6 Aralık'a kadar
Türkçe oyuncu her bölümde şunları İngilizce gördü: "LEVEL 5", ipucu
satırı, bütün görev kuralları ("ORDER: swallow every…"), bitiş perdesi
("Level Complete!", "Time's Up!", "Retry", "Next"), sandık, günlük seri,
bildirimler, ve düğmelerin yarısı (Upgrade, Buy, Wear, Claim). Tabloda
karşılıkların çoğu **vardı** (`complete`, `next`, `claim`, `wear`…) ama
kod onları hiç çağırmıyordu — elle yazılmış İngilizce metni basıyordu.

Bir de çoğul: İngilizce `+ 's'` kuralı Türkçe ada uygulanıyordu ve
ekranda "MUZS", "63 muzs left" yazıyordu. Artık Türkçede çoğul eki son
ünlüye uyuyor (ELMALAR, ÇİLEKLER) ve sayıdan sonra hiç gelmiyor
("63 muz kaldı").

`holedil`'e 4c eklendi: Türkçede bir sipariş bölümü açıp süreyi
bitiriyor, sonra 1. bölümü bitiriyor, ve okunan her satırda tablonun
İngilizce karşılığını arıyor. Okunacak alanlar her denemeden önce
boşaltılıyor. Hata geri konarak koşturuldu: dokuz kaçak buldu ve düştü;
düzeltmeyle geçti.

Kapı bir de yerel sabitledi (`locale: 'en-US'`): oyun ilk açılışta
telefonun dilini alıyor ve Türkçe bir Windows'ta kapı İngilizceden değil
Türkçeden başlıyordu — dil düğmesi onu İngilizceye çeviriyor ve beş
kontrol "oyun bozuk" diye düşüyordu.

### Kapanış etiketindeki işaret (8 Aralık)

Yedi yerde `</span data-t="sound">Sound` yazılmıştı: işaret kapanış
etiketinde. Tarayıcı kapanış etiketindeki özniteliği sessizce atıyor,
yani yazı hiç işaretlenmemiş sayılıyor ve hiçbir karşılaştırma onu
görmüyor. Türkçe oyunda duraklatma ekranı ("Sound", "Menu") ve beş menü
başlığı (Achievements, Daily Reward, Free Chest, Boosters, Hole skins)
İngilizceydi. Ses düğmesi ayrıca her basışta `textContent = '🔊 Sound'`
ile hem simgesini siliyor hem İngilizceye dönüyordu.

`holedil`'e 6. bölüm eklendi: kaynakta kapanış etiketinde öznitelik
arıyor (geçerli HTML'de hiç olamaz) ve ses düğmesine iki kez basıp
yazının "Ses" kaldığını, simgenin durduğunu ölçüyor. Hata geri konarak
koşturuldu: üç kontrol düştü; düzeltmeyle geçti.

Aynı koşuda bir ölçüm tuzağı çıktı: `scratchpad/kosu-win.mjs` (Windows
koşucusu) www'yi derlemeden koşuyordu, yani hata geri konduğunda kapı
eski yapımı ölçüp **geçti**. Artık önce `build-www.mjs`'i çalıştırıyor,
`kosu.mjs` gibi.

### Yeme hissi (8 Aralık)

Delik büyüdüğünde artık bir halka dışarı yayılıyor (`startGrowWave`,
0.55 sn, iki halkalık havuz), çift notalı bir ses (`sfx.grow`) ve kısa
bir titreşim geliyor. Daha önce büyüme yalnızca boy etiketinin
değişmesinden anlaşılıyordu. Kırıntı sayısı yenen meyvenin boyuna göre:
küçük 6, büyük 10, dev 18. Kombo yazısı da çevrildi ("x5 KOMBO!").
Masaüstü Chrome'da 57 kare/sn, sayfa hatası yok.

### Peelo yolculuğu (8 Aralık)

Oyunun hikayesi yoktu; artık delik bir karakter: **Peelo**, dünyanın en
büyük deliği olmak isteyen küçük bir delik. Her on bölüm bir **durak**
(onuncu bölüm zaten patron bölümü, yani her durak bir devle bitiyor).
İlk on iki durağın bir başlığı ve Peelo'nun bir sözü var (`stT_n`,
`st_n`), sonrasında dört söz dönüyor (`st_x1-4`). Hepsi iki dilde.

Üç yerde görünüyor:

- **Menü.** Deliğin üstünde Peelo'nun gözleri var (HTML, `.logo`nun
  içinde, yani deliğin üstüne oturan kutuyla birlikte taşınıyor). Birkaç
  saniyede bir halkadan bir meyve zıplayıp deliğe düşüyor, gözler onu
  takip ediyor, yutunca ^ ^ oluyor ve meyve bir süre sonra yerinde
  beliriyor. Menüde ses yok. Konuşma balonu yeni bir durakta ya da bir
  dakika geçtiyse çıkıyor, 7.5 saniye sonra kalkıyor; önünde başka bir
  ekran varsa (ilk açılışta günlük ödül) hiç çıkmıyor.
- **Oyun içi kart.** Oyuncuların çoğu menüye dönmüyor, bölüm sonunda
  "Sonraki"ye basıyor. O yüzden yeni bir durağın ilk girişinde, bir kez,
  üst çubuğun altında bir kart çıkıyor. Dokunuş almıyor ve oyunu
  durdurmuyor. Görülen en büyük durak `fruithole_durak`ta.
- **Bölüm haritası.** Her on bölümün başlığında durağın adı yazıyor.

`holekayit` yeni anahtarı kaynaktan buldu ve vakası yazılana kadar
düştü (tasarlandığı gibi). Aynı kapı `fruithole_lang`ı da eksik
buluyordu: bu bilgisayarda "ortama bağlı" sanılan düşüş buydu. İkisine
de bozuk kayıt vakası eklendi.

### Kumsalın kumu (9 Aralık)

Menünün ve kumsal bölümlerinin zemini düz bir renk ve soluk noktalardı
(Kaan: "çok basit duruyor"). Artık `groundTexture` 512 piksellik bir
karo hesaplıyor: asimetrik rüzgâr dalgacıkları, büyük yumuşak açık-koyu
lekeler, üç tonlu tane ve seyrek kabuk/çakıl kırıntısı. Karo dikişsiz:
bütün frekanslar karoya tam sayı kez sığıyor.

İki ölçülen şey:

- **Ölçek.** Zemin karosu her tahtada sabit 14×14 tekrar ediyordu, yani
  büyük tahtada her tane üç kat iri çiziliyordu. Kumun artık bir `birim`i
  var (bir karo = 3.2 dünya birimi) ve `zeminTekrar` tekrarı tahtanın
  boyundan hesaplıyor. Öteki zeminlerin birimi yok ve eskisi gibi
  kalıyor.
- **Süre.** İlk hâli piksel başına dokuz `Math.sin` çağırıyordu: karo
  masaüstünde 172 ms, telefonda yarım saniyeyi geçen bir açılış
  gecikmesi. Frekanslar tam sayı olduğu için sinüsler bir tablodan
  okunuyor: 34 ms, görüntü aynı.

İlk deneme altı düzenli bant çiziyordu ve kadife kumaş gibi duruyordu;
beş bant, daha çok kıvrım ve lekelerle sönen bir genlik bunu kumsala
çevirdi. Menü dioramasına da halkanın dışına altı kumsal eşyası kondu
(deniz yıldızı, kabuk, kova, yengeç), hepsi oyunun kendi `PROPS`'undan.

İkinci tur, aynı gün (Kaan: "hâlâ çok sade"): dalga ve leke genliği
artırıldı (0.046 → 0.07, 0.045 → 0.075), suya bakan dört kenara **ıslak
kum** şeridi kondu (dünya biriminde sabit 1.5 genişlik, sınırı dalgalı;
yalnızca `ripples` olan kumlu temalarda) ve menüye şemsiye, şezlong,
kumdan kale, can simidi eklendi. Şeridin ilk hâli sert kenarlı bir
çerçeve çıktı: `alphaMap` tuvalin saydamlığını değil yeşil kanalını
okuyor; geçiş beyazdan siyaha çizilince düzeldi.

### Zeminlerin ölçeği (9 Aralık)

Bütün zeminler için ölçüldü (`fruitHoleZemin`, 110 bölüm): oyunun görüşü
10.4 birim genişliğinde, ve 53 zeminin 34'ünde tek bir karo 12-24 birimdi.
Ekranda bir karonun yarısı bile görünmüyordu — desen seçilmiyor, 256
piksellik doku birim başına 16 piksele gerilip bulanıklaşıyordu. Tekrar
sayıları tahtalar küçükken seçilmiş, tahtalar büyümüş, sayılar kalmış.
`zeminTekrar` artık bir **tavan** uyguluyor (`ZEMIN_TAVAN` = 6 birim):
daha büyük karolar oranı korunarak küçülüyor, altındakilere (kar, mermer,
çakıl, kum) dokunulmuyor. Pit Lane'in kerbleri, Valley of Kings'in
hiyeroglifleri, Pirate Cove'un kalasları ilk kez oyunda görünür oldu.
Aloha'nın kara kumu kumsal kumunun üreticisini kullanıyor (renkler
parametre).

### Eşyalar (9 Aralık)

296 eşyanın ilk otuz bölümün temalarındakilere tek tek bakıldı
(`fruitHoleEsyaSayfa`, eşyaları menü kamerasının önüne ızgara diziyor).
Çoğu özenliydi; en basit duranlar yeniden yapıldı: araba, hindistan
cevizi, dondurma, telefon, televizyon, telefon kulübesi, posta kutusu, ve
neredeyse her bölümde çıkan **kaya**. İkinci ve üçüncü partide sedan,
kamyonet, ekmek, gazoz, peynir, altın külçe, iglo, papirüs, çam; dördüncüde
dondurma külahı, buzdolabı, saç kurutma makinesi, atari kolu, kupa. İz, `h`
ve para birimi aynı: oynanış değişmiyor.

Altın külçelerin eski kutuları 0.94 genişti ve 0.5 arayla dizilmişti: iç
içe geçip tek bir blok görünüyordu, metalik 0.8 de ortam haritasız sahnede
onu zeytin yeşiline boyuyordu.

Tahtada her eşya türünün her parçası ayrı bir örnekli çizim. Detay parça
sayısını artırdığı için `topla` aynı malzemeli parçaları tek geometride
birleştiriyor (yirmi parçalı araba yedi çizim). İki tuzak çıktı:

- `bevelBox`'un pahı kutuyu her yöne ~0.1 taşırıyor. Televizyonun ve
  telefonun ekranları kasanın içinde kaldı ve görünmedi; ölçüler pahla
  yeniden hesaplandı.
- Kayanın tepe noktası renkleri doğrusal uzayda yorumlanıyor: sRGB
  değerleri yazılınca kaya beyaz çıktı.

## Ölçümler

    npm run test:fruithole        # yükleme öncesi küme, 27 betik, ~42 dakika
    npm run test:fruithole:tam    # doksan üç betik, saatler

Kümenin ayrı olmasının sebebi ölçülerek öğrenildi. Günlük meydan okuma
**1 Ekim'den beri** herkese aynı tahtayı vermiyordu (aşağıda) ve bunu
yakalayan test 6 Eylül'den beri depoda duruyordu. İki hafta boyunca,
üretime giden sürümlerde, kimse onu koşturmadı — çünkü bütün takımı
koşturmak saatler sürüyor. Koşulmayan bir test, test değil.

Kümede olanlar: geniş tarama (`holeaudit`), günlük meydan okuma, kayıt
dayanıklılığı, her kayıtlı bölümden açılış, ekonomi, koleksiyon, satın
alma, puanlama, başarımlar, sandık, ve **final** (`holeboss`).

`holeboss` sonradan eklendi ve sebebi tam da kümenin varlık sebebi:
yüklenen bir sürümde oyuncunun göreceği bir şey sessizce yok olmuştu.
Cup Night turda bir kez geliyor ve o bölüm bulmaca ya da görev tahtasına
denk gelirse o turun finali **hiç olmuyordu** — 56-110 turu böyleydi,
yani Kaan'ın kaydı (90'ın üstünde) oyunun "FINAL" dediği şeyi bir kez
bile görmedi. Hata aylarca yüklendi; yükleme öncesi hiçbir ölçüm ona
bakmıyordu. Maliyeti ölçüldü: iki dakika, yirmi dört dakikalık kümede
%8. Koşulduğunda gördüğü: 120 bölümde iki Cup Night, ikisi de ızgara
tahtası, kolosları kupa ve tahtanın öbür ucunda.

## Kayıt

İlerleme ondan fazla ayrı `fruithole_*` anahtarında duruyor: bölüm, para,
yıldızlar, yükseltmeler, kaplamalar, güçlendiriciler, günlük, başarımlar,
koleksiyon, sandık, satın almalar. Ayrı olmaları bir şans — bozulan biri
ötekileri götürmüyor.

### Bozuk tek bir anahtar oyunu açılmaz hâle getiriyordu

Ondokuz yerde `JSON.parse(localStorage.getItem(...))` duruyordu ve
yalnızca biri try/catch içindeydi. Yani bozuk tek bir anahtar betiği
**yüklenirken** patlatıyor ve oyun hiç açılmıyordu: canvas bile
oluşmuyor, ekran siyah kalıyor. Kayıt her açılışta yeniden okunduğu için
kendiliğinden de düzelmiyor — oyuncunun yapabileceği tek şey uygulama
verisini silmek, yani doksanıncı bölümdeki ilerlemeyi atmak. Oyun
mağazada, yani bu gerçek oyuncuların başına gelebilecek bir şeydi.

Ölçüldü (`scratchpad/holekayit.mjs`): yarım yazılmış bir `currency`,
`undefined` olmuş bir `stars`, `"muz"` olmuş bir `upgrades`, yarım bir
`skins` — dördü de siyah ekran. `fruithole_level: 'abc'` ayrı bir yoldan
aynı yere çıkıyordu: `parseInt` NaN veriyor, NaN bir bölüm numarası alan
kurulumunu patlatıyor.

Okumaların hepsi `fhOku(anahtar, varsayılan)`'dan geçiyor artık. Tür de
kontrol ediliyor, yalnızca `JSON.parse` patlamaması değil:
`JSON.parse('"muz"')` sorunsuz çalışıyor ve patlayan yer sonrası,
`'speed' in upgrades`. Bozuk alan varsayılana dönüyor, oyuncunun geri
kalan ilerlemesi duruyor.

## Teknik notlar

- **Grafikler tamamen prosedürel.** Her meyve tipinin kendi geometrisi ve
  canvas'ta çizilen dokusu var: böğürtlen küresi gerçekten girintili
  (köşeler dışarı itiliyor), muz dilimi bir silindir + çekirdekli kesit
  dokusu, kavunda ağ deseni, liçide tepede pembelik. Kamera neredeyse
  tepeden baktığı için doku detayı kürenin **üst kutbuna** denk gelecek
  şekilde çiziliyor (canvas'ın üst satırı = kürenin tepesi).
- **Çukur boyanmış, oyulmuş değil.** Zemin tek parça bir düzlem olduğu için
  gerçek delik ancak stencil ile kesilebilirdi; bu açıdan tuğla duvarı
  karanlığa inen bir disk olarak boyamak aynı derinlik hissini veriyor.
- **Sayaç duvar saatine bağlı.** Hareket için kare farkı sınırlanıyor
  (ani takılmalarda ışınlanmayı önlemek için) ama geri sayım gerçek
  geçen süreyi kullanıyor, yoksa düşük FPS'te süre yavaş akıyor.
- **Ses dosyasız.** Bütün efektler WebAudio ile sentezleniyor; arka arkaya
  yedikçe yeme sesi tizleşiyor. Titreşim varsa `navigator.vibrate` ile.
- **Bölüm yukarıdan dökülüyor.** Her parçanın gecikmesi deliğe olan
  uzaklığına bağlı, yani tarla durduğun yerden dışarı yayılan bir dalga
  hâlinde iniyor. Satıra göre zamanlamak ekranı süpürürdü ve nerede olduğun
  hakkında hiçbir şey söylemezdi; delikten dışarı olunca ilk oturan şey birazdan
  yiyeceğin meyve oluyor. **Sayaç ve kontrol bu sırada duruyor** — oynayamadığın
  bir buçuk saniyelik geri sayım oyuncudan çalınmış demektir.
- **Kombo tekmesi kaldırıldı.** Çarpan yükseldiğinde kamera küçük bir tekme
  yiyordu. Üç turda düzeltilmeye çalışıldı, sonunda silindi — ve buradaki
  kayıt sayının küçültülmesi değil, silinme gerekçesi.

  İlki: tekme *her yemede* tazeleniyordu. Büyük delikle yoğun tarlada bir
  karede birkaç meyve birden yutuluyor, dolayısıyla sarsıntı tavanda çakılı
  kalıyordu ve bütün bölüm boyunca görüntü uğulduyordu. Sonra yalnızca
  çarpan **yükseldiğinde** tetiklenir oldu.

  İkincisi ve asıl "deprem" olanı: eksenlerden biri kosinüstü ve her tekmede
  `shakeT` sıfırlanıyor, yani `cos(0) = 1` kamerayı **ilk karede tam
  genliğe ışınlıyordu**. Sarsıntının kendisi 0.16 birimken iki kare arası
  sıçrama da 0.16 birimdi: göz sallantı değil, ışınlanma görüyordu — üstelik
  tam oyuncunun iyi gittiği anda. İki eksen de sinüs olunca tekme sıfırdan
  başlayıp birkaç karede şişti.

  Üçüncüsü: küçültülmüş haliyle bile gereksizdi. Görüş alanı ekran ne kadar
  geniş olursa olsun 10.8 birim, yani 1080 piksellik bir telefonda 1 birim =
  100 piksel. Genlik yarıya, eşik x3'ten x4'e indi ve tepe 3.4 piksele düştü;
  yine de kameranın deliği bırakıp oynadığı tek an oydu, hem de tam oyuncu iyi
  giderken. Türün başka hiçbir oyununda yok.

  | | ilk hali | salınım düzeltmesi | küçültülmüş | bugün |
  |---|---|---|---|---|
  | tepe genlik | 0.16 | 0.07 (7 px) | 0.034 (3.4 px) | — |
  | ilk karedeki sıçrama (60 FPS) | 0.16 | 0.022 | 0.010 | — |
  | süre | 0.14 sn | 0.15 sn | 0.15 sn | — |
  | eşik | x3 | x3 | x4 | — |

  Yolda öğrenilen iki şey, bir daha kamera oynatılırsa geçerli:

  **Çürüme yükselişten uzun yaşamalı.** Genlik düşürülüp çürüme 1.5/sn
  yapılınca zarf, sinüs kendi tepesine varmadan ölüyordu; geriye tek karelik
  bir pop kaldı. Sabit çürüme hızıyla genliği yarıya indirmek süreyi de
  yarıya indiriyor ve `sin(20t)` daha tepesindeyken zarf sıfırlanıyor — yani
  kamera tam ofsetten tek karede geri sıçrıyor. Aynı pop, öbür uçtan. Hız
  genlikten türetilirse (`KICK_DECAY = KICK_MAX / 0.17`) boyut şekli
  bozmuyor.

  **Oyun ve ölçüm aynı fonksiyondan geçmeli.** İkisi de kendi kopyasını
  taşıyordu; sayılar değişince test eski tekmeyi ölçmeye devam eder,
  değişiklik hiçbir şey yapmamış gibi görünürdü.

  Yutmanın ağırlığı tekmesiz de duruyor: meyve kendi renginde parçacıklara
  patlıyor, yakanın kenarı şişiyor, çarpan ekrana yazılıyor ve yeme sesinin
  perdesi zincirle yükseliyor.

- **`put()` dönüşü kurar, eklemez.** Eşyalar `put(grup, mesh, x, y, z, rx,
  ry, rz)` ile diziliyor ve fonksiyon içeride `mesh.rotation.set(...)`
  çağırıyor. Yani çağrıdan **önce** mesh'e verilen bir dönüş sessizce
  siliniyor. Parmak arası terliğin Y kayışı ile formanın kolları tam olarak
  böyle yazılmıştı: kod açıyı veriyor, ekranda hiç dönmüyorlardı. Terlik
  yukarıdan pembe bir yumurtanın üstünde iki paralel çubuktu ve sorun
  renkte, kalınlıkta, oranda arandı — hiçbiri değildi, açı hiç
  uygulanmıyordu. Açılar artık argüman olarak geçiyor; dönmesi gereken
  parçalar (vantilatör kanadı, helikopter pervanesi) zaten bir `Group`
  içinde, o yüzden onlar etkilenmiyordu.

- **Banner reklam menüyü yutuyordu.** Reklam native bir görünüm ve web
  görünümünün üstünde duruyor; sayfanın ondan haberi yok, ekranın tamamı
  kendisininmiş gibi yerleşiyor. Menüde en altta duran şey navigasyon
  şeridiydi — Levels, Upgrades, Goals, Awards — yani **reklam gören bir
  oyuncunun o dört ekrana ulaşma yolu yoktu.** Üstelik `#menu` içinde
  `overflow: hidden` vardı, dolayısıyla kaydırıp da bulunamıyordu. Telefonda
  çekilen bir kareyle ortaya çıktı; tarayıcıda reklam olmadığı için hiçbir
  testte görünmüyordu.

  Üç parça düzeltme:

  `--adPad` — bannerın yüksekliği. Adaptive banner sabit boyda değil, ekrana
  göre değişiyor, o yüzden sayı tahmin edilmiyor, eklentinin
  `bannerAdSizeChanged` olayından geliyor. Ama yalnız ona da güvenilmiyor:
  banner gösterilir gösterilmez 60px ayrılıyor, olay gelince gerçek değerle
  düzeltiliyor. Eklenti olayın adını değiştirirse menü sessizce yine
  ulaşılmaz hale gelirdi.

  Şerit **sabitlendi** (`position: absolute; bottom: var(--adPad)`). Akışın
  son elemanı olduğu sürece, üstündeki her şey biraz uzadığında aşağı
  itiliyordu.

  **Play düğmesi de sabitlendi.** O da akışın sonundaydı; kısa ekranda
  menünün var olma sebebi olan düğme reklamın altında kalıyordu.

  Ayrılan yer artık elle yazılmış bir sayı değil, şeridin ve tepsinin
  ölçülen yükseklikleri (`--navPad`, `--botPad`) — elle yazılan sayı,
  şeridin kendi dolgusu ve güvenli alan kadar yanlıştı.

  Ve düzeltmenin kendisi bir hata doğurdu: şeridin yüksekliği **açılışta bir
  kez** ölçülüyordu, oysa şeridin ikonları o ölçümden sonra yerleşiyor ve
  şeridi büyütüyor. Ölçüm 82 piksel, gerçeği 108. Play de 82 piksel yukarıya
  sabitlendiği için şeridin **arkasında** kaldı — şerit ondan sonra
  çizildiği için düğme ekrandan tamamen kayboldu. Yine telefondan gelen bir
  kareyle görüldü. Artık `ResizeObserver` ile şerit ya da tepsi her boyut
  değiştirdiğinde yeniden ölçülüyor; sıfır asla yazılmıyor, çünkü ikisi de
  bölüm oynanırken `display:none` olan `#menu` içinde.

  Bölüm yazısı (`#menuSub`) da aynı sebeple Play'in arkasında kaldı: Play
  akıştan çıkınca altındaki akış içeriği onun bulunduğu yere indi. O da
  sabitlendi, aynı bloğun parçası.

  `scratchpad/holead.mjs` bunu üç ekran boyunda kontrol ediyor: reklamı gri
  bir şeritle taklit edip her düğmenin alt kenarının reklamın üstünde
  kaldığını ölçüyor. Üstelik artık **üst üste binmeye** de bakıyor — Play
  şeridin, bölüm yazısı da Play'in üstünde mi. İlk hâli buna bakmadığı için
  ikinci hatayı yakalayamamıştı.

- **Tarla bomboş kalıyordu, arayüz çalışmaya devam ediyordu.** Android
  WebView, sistem belleği geri istediğinde WebGL bağlamını düşürüyor —
  telefonda bu çoğu zaman uygulama arka plana atıldığında, yani her reklam
  ekranda kaldığında oluyor. Hiçbir şey hata fırlatmıyor: tuval çizmeyi
  bırakıyor, HUD, düğmeler ve geri sayım hiçbir şey olmamış gibi devam
  ediyor. Oyuncu bomboş bir tarlaya bakarken süresi işliyor ve bölümü
  kaybediyor.

  Varsayılan davranış hiçbir şey yapmamaktan da kötü: `webglcontextlost`
  olayı **iptal edilmezse** tarayıcı bağlamı hiç geri getirmiyor.

  Üç satır: olay iptal ediliyor, oyun duraklatılıyor (boş ekrana bakarken
  bölüm kaybetmek, boş ekrandan da kötü tek sonuç), ve bağlam geri gelince
  `renderer.resetState()` ile three'nin kendi GL durumu sıfırlanıyor. Bütün
  dokular ve geometriler kodla üretildiği ve bellekte durduğu için ilk
  karede kendiliğinden yeniden yükleniyorlar.

  `scratchpad/holecontext.mjs` bunu `WEBGL_lose_context` uzantısıyla bilerek
  düşürüp ölçüyor: kare boşalıyor mu, saat duruyor mu, geri gelince tarla
  yeniden çiziliyor mu. Ölçüm sayfanın ekran görüntüsünden alınıyor —
  WebGL tuvalini 2B tuvale `drawImage` ile kopyalamak işe yaramıyor, çünkü
  `preserveDrawingBuffer` olmadan çizim tamponu kare sonunda siliniyor ve
  her ölçüm "tek renk" çıkıyor.

- **Müzik de dosyasız.** Dört akorluk (F–C–G–Am) bir döngü aynı sentezle
  çalınıyor: bas + arpej. Notalar zamanlayıcıyla değil **ses saatine** yarım
  saniye önceden kuyruklanıyor — `setInterval` kayıyor ve arka plan sekmesinde
  kısılıyor, bu kadar kısa bir döngüde bu duyulur bir aksama oluyor. Oyun
  sırasında ses seviyesi düşüyor (0.09), menüde yükseliyor (0.15); efektler
  saniyede birkaç kez çaldığı için ikisi aynı seviyede yarışırsa ucuz duruyor.

## Dil

Oyunun arayüzü ve mağaza metinleri **İngilizce**; Play Console'da varsayılan
dil de İngilizce seçilmeli. Arayüz metinleri `index.html` içinde doğrudan
gömülü, ayrı bir dil dosyası yok.

## Günlük meydan okuma

Oyunun cevabı olmayan tek şey buydu: **yarın açmak için bir sebep yok.**
Bölümler bitmiyor ama bitmemesi de bir şey vermiyor — desenler mod ile
dönüyor, tarla 34 satırda duruyor, yani 200. bölüm 40. bölümle aynı. Oyunun
kendi içinde ikinci bir gün açmak için bir neden yoktu.

Artık günde bir tarla var ve **herkeste aynı tarla.**

**Çevrimdışı, bilerek.** Hesap yok, sunucu yok, giriş yok: tohum tarihin
kendisi, dolayısıyla iki telefon hiç konuşmadan aynı sonuca varıyor. Liderlik
tablosu sonradan üstüne konabilir ve tarla o gün geldiğinde zaten adil olur.

### Tek iddia: aynı gün, aynı tarla, aynı delik

İkisinden biri doğru değilse iki koşuyu karşılaştırmak anlamsız, yani mod
anlamsız.

**Aynı tarla** için tarlayı kuran rastgelelik tohumlandı (`rnd()`, mulberry32).
Ayrıntısı yukarıda değil aşağıda: bkz. *Tohumlu tarla*.

**Aynı delik** için günlük koşuda yükseltmeler kapalı. Tek satır:

```js
function upg(id) { return dailyRun ? 0 : (upgrades[id] || 0); }
```

Delik boyutu, hız, saat ve mıknatıs — dördü de `upg()`'den okuyor, o yüzden
bir satır hepsini kapsıyor. Açık bıraksaydım skor **oyunu ne kadar oynadığını**
ölçerdi, o gün nasıl oynadığını değil; ve liderlik tablosu geldiği an tablo
kimin daha önce başladığının listesi olurdu.

`sizeStage` de 1'e sabitleniyor, yani bölüm başına gelen açılış payı da yok.

### İlerlemeye dokunmuyor

Ne bölüm ilerliyor, ne yıldız yazılıyor, ne sandık düşüyor. Günlük koşu o
günün skoru ve seri için oynanıyor. Meyve de ödeseydi "herkese aynı tarla"
bir tarlaya dönerdi ve avantajı doğrudan en çok tekrar oynayana geri verirdi
— tasarımın kaçındığı şeyin ta kendisi.

### Seri gün sayıyor, koşu değil

Tekrar oynamak serbest, en iyi skor tutuluyor. Ama seri yalnızca günün **ilk
bitmiş koşusunda** ilerliyor; yoksa aynı gün ikinci koşu ikinci gün sayılırdı.

### Günün üç sayısı da tohumdan, `rnd()`'den değil

Desen, satır sayısı ve tohum ayrı ayrı `seedFromKey(gün)`'den çekiliyor.
`rnd()` ile seçilselerdi, seçim tarlanın kurulacağı üreteci ilerletirdi —
tahta, kendisinden önce kaç seçim yapıldığına bağlı olurdu. Bugün sorun
değil; ama o seçimlerden biri değiştiği gün **geçmişteki her günün tarlası
sessizce başka bir tarlaya dönerdi.**

### Aynı sızıntı dört ayrı yerden geldi

"Oyuncunun bölümü tarlaya karışmasın" tek bir satır değil, bir kural, ve
kuralı çiğneyen yerler tek tek çıktı:

1. **Tema** — `themeForLevel()` içindeki `tier()` oyuncunun bölümünü
   okuyordu: farklı tema, farklı nesneler, farklı tarla.
2. **Yerleşim** — `yerlesimStili(level)` ve iri öbeğin tohumu
   (`777 + level * 37`).
3. **Siluetin kenarı** — `shapeCoords`un dalgası `91 + level * 29` ile
   tohumlanıyordu, ve o fonksiyon neredeyse bütün desenlerin `empty`
   kuralından geçiyor. Aynı gün, aynı desen, aynı saat, aynı delik — ama
   3. bölümdeki oyuncu 479, 44. bölümdeki 449 meyve görüyordu. Siluet
   348 hücreye karşı 349.
4. **Saat** — `levelTime()`in geç tur sıkıştırması yine `tier()`
   okuyordu: aynı tahtaya 291, 271 ve 250 saniye.

Üçüncüsü ile dördüncüsü, ilk ikisi düzeltildikten **sonra** çıktı, ve
yalnızca günün deseni değiştiği için: ölçüm 3. ile 44. bölümü
karşılaştırıyordu ve o günün deseninde ikisi aynı çıkıyordu. "İki oyuncu
aynı tahtayı gördü" ile "tahta oyuncudan bağımsız" aynı şey değil.

Ölçüm artık tek sekmede on altı bölümü tarıyor (`fruitHoleSetLevel`):
açılış pahalı, bölümü değiştirmek değil.

### Ölçüm

`scratchpad/holedaily.mjs`, 18 kontrol. En önemlisi ilki: iki bambaşka oyuncu
profili açılıyor — biri 3. bölümde, hiç yükseltmesi yok; öbürü 44. bölümde,
hepsi dolu — ve ikisi de günlük koşuyu başlatıyor.

| | A | B |
|---|---|---|
| profil | bölüm 3, yükseltmesiz | bölüm 44, hepsi dolu |
| tarla parmak izi | `ff9f36ec` | `ff9f36ec` |
| meyve | 116 | 116 |
| deliğin açılışı | 0.55 | 0.55 |

Normal bölümde ise aynı iki oyuncunun deliği 0.59 ve 0.72 — yani yükseltmeler
gerçekten satın alınmış, günlükte yalnızca yok sayılıyor.

Testte bir tuzak vardı ve kendi kendini yakaladı: delik ilk sürümde koşu
başladıktan 1.2 saniye sonra ölçülüyordu ve o sırada çoktan meyve yiyip
büyümüş oluyordu (0.5635'e karşı 0.55). İddia açılış genişliği hakkında, o
yüzden ölçüm `startRadius`'tan alınıyor.

## Tohumlu tarla

Tarlayı ne kurduysa `Math.random()` yerine `rnd()`'den çekiyor. Tohumsuzken
`rnd()` zaten `Math.random`, hiçbir şey değişmiyor; tohumlanınca aynı tohum
aynı tarlayı — her parçanın hangi yöne baktığına kadar — yeniden kuruyor.

**Yalnızca düzeni belirleyen on çağrı taşındı:** devlerin yeri, bir hücrenin
eşya alıp almadığı, istifin boyu, parçanın dönüşü, hangi eşyanın seçildiği.
Kalan elli küsuru bilerek `Math.random`'da kaldı — zemin dokuları, konfeti,
ses titremesi. Onları tohumlamak hiçbir şey kazandırmazdı, ve konumu kaç
konfeti çizildiğine bağlı bir üreteç zaten yeniden üretilebilir değil.

Gün anahtarı FNV-1a ile tohuma çevriliyor. Oyuncuya zaten gösterilen yerel
takvim tarihinden kuruluyor, yani tartışılacak bir saat farkı yok.

`fruitHoleFieldHash()` tahtanın parmak izini veriyor: her parçanın yeri,
yüksekliği, türü, boyu ve dönüşü. Ölçüldü — 3, 9, 14 ve 42. bölümlerde aynı
tohum tarlayı birebir tekrar kuruyor (180, 417, 273 ve 262 parça), farklı
tohum farklı tarla veriyor, tohumsuz kuruluş hâlâ koşudan koşuya değişiyor.

## Liderlik tablosu

Oyun tarafı yazıldı, **kapalı duruyor.** Kurulum adımları
`fruithole/store/leaderboard-setup.md` içinde.

Günlük meydan okuma zaten bir liderlik tablosunun zor yarısını çözmüştü:
herkese aynı tarla, herkese aynı delik. Kalan kolay yarısı günün skorunu
herkesin görebileceği bir yere göndermek.

**Oyun eklentinin var olup olmadığını umursamıyor.** Eklenti yoksa —
tarayıcıda, ya da eklenti eklenmeden önce yapılmış her derlemede —
`gamesReady()` false dönüyor, 🏆 düğmesi hiç görünmüyor, skor gönderimi
sessizce hiçbir şey yapmıyor. Bu bilinçli: yayınlanmış eklenti **Capacitor 5
için**, proje **8'de**, ve derlenip derlenmeyeceğini ancak gerçek bir Android
derlemesi söyler. Oyunun o cevap gelene kadar da eksiksiz çalışması gerekiyor.

Bu konteynerde doğrulanamayan şeyler, açıkça: **Android SDK yok ve native
proje burada değil**, o yüzden eklentinin derlendiğini görmedim. Doğrulanan
şey, tarayıcıda eklenti yokken oyunun hiç etkilenmediği
(`scratchpad/holedaily.mjs`, 6. bölüm).

`LEADERBOARD_ID` boş kaldığı sürece tablo kapalı — o satır anahtar.

### Eklenti durumu (12 Eylül 2026'da bakıldı)

Koddaki `GameConnect`, `@openforge/capacitor-game-connect` eklentisinin adı.
npm'de durum: **son sürüm 5.0.2, son yayın 2023-12-04, `@capacitor/core: ^5.0.0`.**
Üç yıla yakın güncellenmemiş ve Capacitor 5 hedefliyor. Bu yol kapalı.

Capacitor 8 için iki alternatif var, ikisi de MIT. İkisinin de yayınlanmış
kodu indirilip okundu (15 Eylül):

| paket | sürüm | liderlik modülü | ilişki |
|---|---|---|---|
| `@idleflowgames/capacitor-play-games` | 0.3.0 | 27 satır: gönder + göster | orijinal |
| `@modbender/capacitor-play-games` | 0.4.0 | 189 satır: üstüne skor listesi, sıralama, metadata | çatallanmışı — Kotlin paket adı hâlâ `com.idleflowgames.playgames` |

İkisi de `com.google.android.gms:play-services-games-v2:22.0.0` kullanıyor,
yani güncel SDK.

**Kod beklenenden iyi.** `submitScoreImmediate` doğru çağrı ve yorumlar
SDK'nın ince noktalarını bilen birinin yorumları: liderlik intent'inin bir,
iki ve üç argümanlı sürümleri arasındaki fark (kısa olanı zaman aralığını
PGS arayüzüne bırakıyor, uzun olanı zorluyor), skor tamponunun ve onu tutan
holder'ın **iki ayrı** serbest bırakılabilir kaynak olduğu, ve yukarıda
`@NonNull` bildirilmiş bir dönüşün yine de null kontrolünden geçirilmesi.
Stub değil.

**Yine de alınmadı.** Sebep kod değil:

- İkisi de **0.x ve bir haftalık**, tek geliştirici, sicil yok. Kodun iyi
  olması bakımın süreceğini göstermiyor.
- SDK **minSdk'yi 24'e çıkarıyor** (build.gradle'daki kendi yorumları
  söylüyor). Projenin şu anki değeri `android-fruithole/variables.gradle`'da
  ve bu depoda o klasör yok; eklemeden önce bakılmalı. Android 6 cihazlar
  düşer.
- Ve asıl sebep: satın alma **henüz telefonda denenmedi**. Native tarafa yeni
  bir bağımlılık sokup derlemeyi bozmak, o an doğrulanması gereken şeyi de
  engeller.

**16 Eylül'de `@modbender/capacitor-play-games` alındı.** Satın alma
telefonda doğrulandıktan sonra, yani beklenen koşul gerçekleşince. İki
adaydan bu seçildi: hem daha eksiksiz hem görünür biçimde daha dikkatli
yazılmış, ve gönder + göster zaten ikisinde de var.

Kodu eklentinin gerçek API'sine uyarlarken **iki sessiz hata** ortaya çıktı.
İkisi de aynı biçimde sessiz: `gamesReady()` false olunca bütün katman
kapanıyor ve her çağrı bir catch bloğunun içinde, yani yanlış olan şey ne
olursa olsun sonuç aynı — tablo çalışmıyor, hiçbir yerde hata yok.

- **Eklenti adı.** Kod `_Cap.Plugins.GameConnect` okuyordu; bu, artık
  kullanılmayan @openforge eklentisinin adı. Yenisi kendini `PlayGames` diye
  kaydediyor (`@CapacitorPlugin(name = "PlayGames")`). Yanlış ad `_Games`'i
  null bırakır, `GAMES_ON` false olur ve eklenti kurulu olsa bile tablo hiç
  açılmaz.
- **Parametre adı.** Çağrılar `leaderboardID` gönderiyordu (büyük D), eski
  eklentinin istediği buydu. Bu eklenti `leaderboardId` bekliyor. Yanlışı
  gönderilince kimlik tanımsız kalıyor, istek reddediliyor, catch onu
  yutuyor.

`scratchpad/holeboard.mjs` eklentinin yerine çağrıları kaydeden bir sahtesini
koyup ikisini de yakalıyor: `PlayGames` adıyla bulunuyor mu, koşu bitince
`submitScore` **`leaderboardId`** anahtarıyla ve doğru kimlikle gidiyor mu,
🏆 düğmesine basınca `showLeaderboard` aynı şekilde çağrılıyor mu. Ayrıca
açılışta zorlayıcı giriş ekranının çıkmadığını (silent giriş) ve oyuncu
girişi reddettiğinde oyunun çalışmaya devam edip düğmenin gizli kaldığını
kontrol ediyor.

**Yine de derlendiği görülmedi.** Bu kutuda Android SDK yok. `npx cap sync
android` çıktısındaki "Found N Capacitor plugins" satırı eklentinin kabul
edilip edilmediğini söyleyen tek yer; satın alma eklentisinin Capacitor 8'le
uyuştuğunu da böyle bilmiştik.

Denendiğinde ilk bakılacak şey `npx cap sync android` çıktısındaki "Found N
Capacitor plugins" satırı — eklenti orada görünmüyorsa Capacitor onu kabul
etmemiştir. (@capgo/native-purchases orada göründüğü için IAP'nin Capacitor
8'le uyuştuğunu böyle bilmiştik.)

Play Console tarafı eklentiden bağımsız ve daha uzun sürüyor: liderlik
tablosunun kendisi, Play Games Services kurulumu ve OAuth istemcisi. O kısma
istenildiği zaman başlanabilir, adımlar `store/leaderboard-setup.md` içinde.

Buradan çıkan ders zaten bir kez ödendi: IAP için aylarca README'de yazan
RevenueCat yolu da aynı şekilde Capacitor 5'te kalmıştı. **Bir eklentiyi
yazmadan önce npm'deki `peerDependencies` satırına bakmak, sonra bir derleme
turunu geri almaktan ucuz.**

Skor **her koşuda** gönderiliyor, yalnızca kişisel rekorda değil: Play zaten
oyuncu başına en yükseği tutuyor, ve yalnızca rekorları göndermek bir günün
ilk skorunu (dünkünden düşükse) kaybettirirdi.

Play Games tabloları GÜNLÜK, HAFTALIK ve TÜM ZAMANLAR pencerelerini kendisi
tuttuğu için tek tablo yetiyor — gece yarısı değişen bir tarla için istenen
şey zaten "bugünün sıralaması".

## Yeni oyuncunun ilk ekranı

Üretime çıkmadan önce oyunun ilk altmış saniyesine bakıldı, çünkü kalan her
şey ona bağlı — insanlar orada bırakıyor. İki şey çıktı, ikisi de kötüydü.

**Oyunu görmeden önce bir reklam teklifi.** Sıfırdan kurulmuş bir telefonda
ilk açılan ekran günlük ödül ekranıydı: *"Daily Reward — Day 1 streak — 35
Banana"*, ve en üstte yeşil bir **📺 Claim double**. Her parçası o an için
yanlış. Bir günlük seri hiçbir şeyin serisi. Otuz beş muz, henüz görülmemiş
bir dükkânın parası. Ve oyunun oyuncudan ilk isteği, ona herhangi bir şey
istemek için sebep vermeden, bir reklam izlemesi.

Artık oyuncu bir bölüm bitirene kadar çıkmıyor (`playedBefore()`). Ödül
kaybolmuyor; ertesi açılışta, bir anlamı olduğu yerde duruyor — o zaman
harcayacağı bir dükkânı ve sürdürmeye değer bir serisi var.

Ölçüt `stats.levels`, `stats` nesnesinin varlığı değil: dört sayaç oyun
yüklenir yüklenmez sıfırlarla dolduruluyor, yani "stats var mı" hiç
çalıştırılmamış bir telefonda da doğru dönüyor. İlk denemem tam olarak bu
yüzden hiçbir şeyi değiştirmedi.

Bir de düğme sırası ters duruyordu: yeşil "Claim double" sarı "Claim"in
üstündeydi. Bedava olan, başparmağa en yakın olan olmalı; isteğe bağlı bir
reklam asla ilk okunan düğme değil.

## Menü sahnesi her yolda kuruluyor

Yukarıdakini düzeltirken ortaya çıktı ve **eskiden beri vardı**: `showMenu()`
yalnızca günlük ödül ekranı kapatılınca çağrılıyordu. O ekranın çıkmadığı her
açılışta — aynı günün ikinci açılışında da — menü hiç kurulmuyordu. Ekrana
gelen şey, açılışta `buildField()`'in kurduğu **1. bölümün tam tarlasıydı**:
logonun arkasında ondört meyvelik halka yerine dolu bir oyun alanı, ve `state`
hiç `'menu'` olmuyordu.

`showMenu()` artık açılışta doğrudan çağrılıyor, günlük ekranı da üstünü
örtüyor. Menüye giden her yol aynı yerden geçiyor.

`scratchpad/holeaudit.mjs` ikisini de tutuyor: ilk açılışta günlük ekranın
çıkmadığını, menünün kurulduğunu (`state === 'menu'`), bir bölüm bitirdikten
sonraki açılışta ödülün çıktığını ve bedava düğmenin reklamlıdan önce
geldiğini.

## İsim: Peelo

Oyun **Peelo: Fruit Hole** oldu. Paket kimliği (`com.kaancetinkaya.fruithole`)
değişmedi — kullanıcıya görünmüyor ve zaten değiştirilemiyor.

**"Fruit Hole" sahiplenilebilir bir isim değildi.** Play'de neredeyse birebir
aynı adı taşıyan dört uygulama var: *Fruit Hole*, *Fruit hole: Black hole*,
*Fruit in Holes*, *Fruits In Hole*. Üstelik o ismi arayanları karşılayan bir
hayran sitesi (fruitholelevel.com) hepsinden önde çıkıyor.

"<bir şey> Hole" kalıbının tamamı da dolu: Munch Hole, Yummy Hole, Feed The
Hole, Hole Swallow All, Eat All: Hole Game, Fill This Hole, Hole Puzzle,
O! Hole! — ve üstlerinde Hole.io, All in Hole, Hole Stars. Yeni bir
uygulamanın "hole" kelimesinde sıralanması bir plan değil.

Aranan ve akılda kalan yarı öne geçti ve bize ait: *Peelo* ne Play'de ne de
marka aramasında karşılık verdi. Açıklayıcı yarı arkada duruyor, anahtar
kelimelerini oradan da kazanıyor — sadece kırk kişilik kuyruğun sonunda
değil.

Başlıkta 13 karakter boş kaldı ve **bilerek boş bırakıldı**: Play başlığa
anahtar kelime tıkıştırmayı spam sayıyor, o iş kısa açıklamada yapılıyor.

Menüde marka, başlığın üstüne küçük ve daha hafif yazılıyor — başlıkla
yarışan ikinci bir başlık değil, üstüne atılmış bir imza. Konturun harfleri
em kutusunun dışına taşırması yüzünden `line-height: 1`'de "Peelo"nun kuyruğu
alttaki F'nin içine giriyordu; kendi satır aralığı ve kendi daha hafif gölgesi
var.

## Patron bölümleri

Bölümler bitmiyordu ve asıl sorun buydu. Desenler on dokuzda, temalar dokuzda
bir dönüyor, tarla 34 satırda duruyor — yani **200. bölüm 40. bölümün ta
kendisi.** Yüzüncü tarlayı temizlemek kırkıncıyı temizlemek gibi geliyordu,
çünkü öyleydi. İleride hiçbir şey yoktu.

Artık her **10. bölümde** tahtanın karşı ucunda tek bir kolos duruyor: deliğin
açıldığı noktanın aynadaki karşılığı, yani ilk kareden itibaren ekranda ve ona
ulaşmak için her şeyi geçmen gerekiyor. Her devden geniş, o yüzden erken
alınamıyor — tek yolu tarlayı süpürmek. Oyunun bütün zorluk eğrisi, görebildiğin
tek bir nesneye doğrultulmuş oluyor.

**Yeni bir kazanma koşulu gerekmiyor.** Tahtadaki en büyük şey olduğu için
zorunlu olarak sonuncu; "tarlayı temizle" zaten "onu yut" demek.

### Ölçüm: %63-84 — ve önceki sayı yanlıştı

Kolos açılana kadar tahtanın **%63-84'ü** yenmiş olmak zorunda (devler için bu
oran %23-34). Kalan pay, kolosun tam anlamıyla son parça olmasını değil, son
iş olmasını sağlıyor.

Burada aylarca **%88 ve %30** yazıyordu ve o sayılar hiçbir zaman doğru
değildi. Üç ayrı yer — `holebalance.mjs`, `holeboss.mjs` ve oyunun kendi dev
boyutlandırması — kaç parça yemek gerektiğini **her parçayı bir birim sayarak**
hesaplıyordu. Oysa `eatFruit` büyük meyveyi 3×, devi 9× büyütüyor. Tahtada
zaten %10 kadar iri meyve olduğu için üç hesap da olduğundan yüksek çıkıyordu.

Görülmesi, iri payının %28'e çıkarılmasıyla oldu: sayı düzelmek yerine **%110**
dedi, yani "tarlanın tamamı bile yetmiyor". Bir testin verdiği imkânsız cevap,
verdiği yanlış cevaptan iyidir — yanlışı üç ay kimse fark etmedi.

Üçü de artık tahtanın kendi karışımıyla ağırlıklandırıyor (`fruitHoleMix()`),
tahminle değil: desenden desene iri payı %19 ile %62 arasında değişiyor, yani
tek bir ortalama da yazılamazdı.

### Zorlaştırmıyor — ama bunu ölçmek üç deneme aldı

**Bir bot oynattım, işe yaramadı.** Bot normal bölümlerde de kaybediyordu
(19. bölümde 501 meyvenin 89'u). Beceriksizliğini patronun zorluğu sanmak
olurdu; kanıt üretmeyen bir testi tutmanın anlamı yok.

**Aynı deseni paylaşan bölümleri karşılaştırdım** (desenler 19'da bir dönüyor,
yani 20↔39). O da yanıltıcı çıktı: aynı desende bile meyve sayısı ve saat
bölümden bölüme değişiyor, ölçtüğüm fark kolostan gelmiyordu.

**Değişkeni gerçekten izole etmek gerekti:** aynı bölüm, aynı tohum, bir
kolosla bir de kolossuz. Tohumlu tarla zaten vardı (günlük meydan okuma için
yazılmıştı), `forceBoss` de test için eklendi. Tarlanın geri kalanı birebir
aynı, aradaki tek fark kolos.

Bu da bir kez yanlış sayıyı okudu: `fruits` dizisi kolosun ayağının altında
temizlenen parçaları da tutuyor (`eaten` işaretli ama dizide duruyorlar), o
yüzden dizinin uzunluğuna bakmak her bölümde "+1" diye cevap verdi. Sayılması
gereken **canlı** parça.

| bölüm | kolossuz | kolosla | fark |
|---|---|---|---|
| 10 | 399 | 376 | −23 |
| 20 | 273 | 274 | +1 |
| 30 | 402 | 386 | −16 |
| 40 | 318 | 318 | 0 |

Saat hiçbirinde değişmiyor. Kolos ayağının altındaki hücreleri temizleyip
yerlerine geçtiği için genelde işi **azaltıyor**; Pyramid ve Chevrons gibi
karşı ucu zaten boş olan desenlerde çıplak zemine düştüğü için tek parça
ekliyor — 273'te 1. Testin sınırı bu yüzden oran: tahtanın %1'inden fazlasını
eklememeli.

### Bölüm haritası

Harita kesintisiz bir sayı duvarıydı — bölümlerin kendisiyle aynı sorun:
nerede olduğunu ve ne kadar geldiğini işaretleyen hiçbir şey yok. Artık onarlı
bloklara ayrılmış, her bloğun başında o blokta toplanan yıldız yazıyor, patron
bölümleri mor ve taçlı.

## Süper mıknatısın görüntüsü

Booster'ın hiç görseli yoktu. Bir zamanlayıcı kuruyor, bir satır yazı basıyor,
sonra sekiz saniye boyunca ekranda **açık olduğunu, nereye kadar eriştiğini
ya da bittiğini** söyleyen hiçbir şey olmuyordu. Meyveler kayıyordu — ama
sıradan mıknatıs *yükseltmesi* de tam olarak bunu yapıyor. Yani para verdiğin
şey, zaten sahip olduğun şeyden ayırt edilemiyordu. **Göremediğin booster'ı
kimse ikinci kez almıyor.**

Artık zeminde çekim menzilini gösteren bir halka var.

**`holeGroup`'un içine konamıyor.** O grup `holeRadius` ile ölçekleniyor, oysa
menzil `holeRadius` **artı sabit 1.6** — grubun içinde olsaydı yanlış çarpanla
gerilir ve çekimin nerede bittiği konusunda yalan söylerdi. Kendi nesnesi,
doğrudan menzile ölçekleniyor.

**İki halka, bir değil.** İlk sürüm tek soluk camgöbeği çizgiydi ve açık kumda
görünmüyordu — ölçülebilir şekilde oradaydı, gözle yoktu. Altına koyu bir
halka kondu; deliğin kendi kenarında da aynı sebeple var ("açık kum üzerinde
açık bir yaka sınırsız kalıyor"). Kumda, karda ve mermer zeminde çalışıyor.

**Nefes almayı kaldırdım.** Halka önce boyutça %2 titriyordu; canlı
görünüyordu ve yalandı: halkanın tek işi çekimin nerede bittiğini söylemek ve
saniyede iki kez oynayan bir yarıçap bunu yanlış söylüyor. Test bunu yakaladı
(halka 2.185, menzil 2.23). Nabız artık opaklıkta, orada hiçbir doğruluk
maliyeti yok.

Son 1.5 saniyede sönerek bitiyor, yani süre dolması izlediğin bir şey —
sonradan "meyveler artık gelmiyor" diye fark ettiğin bir şey değil.

## Menüde sürüm yazısı

Menünün sol alt köşesinde `v1.6 (15)` yazıyor. Oyuncu için değil: "güncelleme
indi mi" sorusu artık tahminle değil bakarak yanıtlanıyor.

**Numara elle yazılmıyor.** Kaynakta `const APP_VERSION = 'dev'` duruyor ve
`build-www.mjs` paketlenen kopyada onu `app-version.json`'daki gerçek
numarayla değiştiriyor. İki yere elle yazılsaydı er geç ayrışırdı — ve
ayrışmış bir sürüm yazısı hiç olmamasından kötüdür, çünkü tam da o soruyu
çözmek için bakacağın şey odur ve yanlış yanıtlar. `index.html`'i doğrudan
tarayıcıda açınca `dev` yazıyor, ki o da doğru.

Ölçen dosya `scratchpad/holemagnet.mjs`: yazının `app-version.json` ile aynı
olduğunu, alt barın üstünde ve Play düğmesinin dışında durduğunu, halkanın
yarıçapının gerçek menzile eşit olduğunu ve sürenin sonunda söndüğünü
doğruluyor.

## 🏆 neden çıkmıyordu: eklenti derlemede hiç yoktu

Cevap 16 Eylül 2026 akşamı `npm run aab:fruithole` çıktısının ortasındaki tek
bir satırdan çıktı:

```
[info] Found 2 Capacitor plugins for android:
       @capacitor-community/admob@8.1.0
       @capgo/native-purchases@8.7.0
```

**İki.** Üç olmalıydı. `@modbender/capacitor-play-games` `package.json`'daydı
ama `node_modules`'ta değildi — depo çekilmişti, `npm install` çalıştırılmamıştı.
`npx cap sync` eklentileri `package.json`'dan değil `node_modules`'tan okuyor,
o yüzden eklentiyi hiç görmedi, **derleme de sorunsuz tamamlandı**. Cihaza
eklentisiz bir uygulama kuruldu ve `_Cap.Plugins.PlayGames` orada `undefined`
olduğu için `gamesReady()` false döndü, düğme de hiç görünmedi.

Yani kod doğruydu, kimlik doğruydu, Play Console kurulumu doğruydu, test
kullanıcıları doğruydu. Eksik olan tek şey bir `npm install`'dı.

O satır çıktının ortasında akıp gidiyor ve kimse saymıyor. Artık
`build-aab.mjs` derlemeden **önce** `package.json`'daki her bağımlılığın
`node_modules`'ta olduğunu doğruluyor, eksikse duruyor ve adını söylüyor;
ayrıca kaç Capacitor eklentisi gördüğünü yazıyor, `cap sync`'in satırıyla
karşılaştırılabilsin diye.

### Aynı gece: imza şifresi

Derleme bu sefer sonuna kadar geldi ve **imzalamada** düştü:

```
Failed to read key fruithole from store "...\fruithole-key.jks":
keystore password was incorrect
```

`keystore.properties` `storePassword=9999` diyordu. Bu değer o keystore'u
hiç açmamış olmalı: **keytool 6 karakterden kısa şifreyle keystore
oluşturmuyor**, yani `9999` hiçbir zaman geçerli bir şifre olamazdı. Dosyaya
bir noktada gerçek şifre yerine başka bir şey yazılmış.

Bunu anlamak saatler aldı, çünkü Gradle imzalamayı en sona bırakıyor — yanlış
şifre ancak dakikalarca süren bir derlemenin sonunda öğreniliyor, ve hata
metni hangi alanın yanlış olduğunu da söylemiyor. `build-aab.mjs` artık
derlemeye başlamadan `storeFile`in var olduğunu, dört alanın da dolu
olduğunu ve iki şifrenin de en az 6 karakter olduğunu kontrol ediyor.

**Ölçen dosya `scratchpad/holebuildguard.mjs`.** `build-aab.mjs`'yi geçici
bir klasöre kopyalayıp (ROOT betiğin yeri olduğu için sahte depo böyle
kurulabiliyor) altı durumu yeniden üretiyor; Gradle hiç çalışmıyor, çünkü
kontroller zaten ondan önce dönüyor.

## Sessiz giriş: yumurta-tavuk

Eklenti derlemeye girdikten sonra 🏆 yine çıkmadı, ama bu sefer teşhis ekranı
sebebini yazdı:

```
PlayGames    evet
giriş        hayır
sebep        signIn signedIn:false döndü
cevap        {"signedIn":false}
```

Eklenti orada, hata yok, Google düpedüz "bu oyuncu giriş yapmamış" diyor.

Sebep eklentinin API'sinde:

```ts
signIn(opts?: { silent?: boolean }): Promise<SignInResult>
// silent varsayılan true. silent: false tam akışı açıyor ve yalnızca
// oyuncunun bir hareketine karşılık çağrılmalı.
```

`gamesInit()` `signIn()`'i parametresiz çağırıyordu, yani hep **sessiz**
giriş. Sessiz giriş bu oyuna daha önce girmiş hesapta çalışıyor, girmemişte
reddediliyor — ve oyun başka hiçbir yerde `silent: false` çağırmıyordu. Döngü
kapalıydı:

> oyuncu giriş yapmamış → sessiz giriş reddediliyor → 🏆 gizleniyor →
> giriş teklif edilmiyor → oyuncu hiç giriş yapmıyor

Yani tablo **hiçbir oyuncuda** açılamıyordu, sadece bizde değil. Play Console
kurulumu, kimlik, test kullanıcıları, eklenti — hepsi doğruyken.

**Düzeltme.** `🏆` düğmesinin artık üç hâli var, ikisi değil:

| Durum | Düğme |
|---|---|
| Giriş yapılmış | `🏆 Leaderboard` — tabloyu açıyor |
| Eklenti + kimlik var, giriş yok | `🏆 Sign in for the leaderboard` — girişi başlatıyor |
| Eklenti yok ya da kimlik boş | gizli |

İkinci satır eksik olandı. Düğmeye basmak oyuncunun hareketi sayıldığı için
`signIn({ silent: false })` çağrılabiliyor ve Google hesap ekranı çıkıyor;
giriş olunca düğme kendiliğinden tabloya dönüyor ve tabloyu açıyor.

Açılışta hâlâ yalnızca sessiz giriş deneniyor — oyunun ilk isteğinin bir
hesap sorusu olmasını istemiyoruz, ve eklentinin belgesi de `silent: false`'u
yalnızca oyuncu hareketine bağlıyor.

Teşhis ekranındaki **Sign in again** düğmesi de aynı hatayı taşıyordu:
parametresiz `signIn()` çağırıyordu, yani teşhis ettiği şeyi yeniden
üretmekten başka bir şey yapmıyordu. O da `silent: false`'a geçti.

**Ölçen dosya `scratchpad/holeboard.mjs`, 4. ve 5. bölümler.** Sahte eklenti
artık gerçek davranışı taklit ediyor: `silent` verilmezse `signedIn:false`,
yalnızca `silent: false` kabul. 5. bölüm döngünün kırıldığını doğruluyor —
düğme çıkıyor, basınca **ikinci** bir `signIn` gidiyor ve o çağrıda
`silent: false` var.

4. bölümün beklentisi de değişti. Eskiden "giriş reddedilirse düğme gizli
kalmalı" diyordu ve geçiyordu — ama beklentinin kendisi yanlıştı: reddetmek
kalıcı bir cevap değil ve düğmeyi gizlemek oyuncuya fikrini değiştirme yolu
bırakmıyordu.

## Deliğin kendisi

Ekranda en çok bakılan şey ve üç yerden zayıftı. Üçü de yalnızca yakından
bakınca görülüyordu — oynarken delik küçük, ve küçükken her şey idare eder
görünüyor.

**Kuyu kuyu gibi okunmuyordu.** Tuğla sıraları vardı ve her sıranın rengi
ışığa göre hesaplanıyordu (`lit = cos(mid - 1.25π)`), ama üstlerine serilen
karanlık **ortalanmış** bir radyal geçişti — yani her yönde aynı. O da ışığı
siliyordu: kuyunun aydınlık yanı da karanlık yanı kadar koyu çıkıyordu ve
geriye bakışımlı, dipsiz bir disk kalıyordu. Yukarıdan bakılan bir çukuru
çukur yapan şey tam olarak o bakışımsızlık.

Karanlığın merkezi ışığın geldiği yönün tersine itildi, sol üst duvara ince
bir parlaklık kondu, ve tuğla kontrastı artırıldı (`46 + lit*72 - i*7`, eski
`52 + lit*44 - i*5`) — karanlık artık bakışımsız olduğu için sıraların
aydınlık yanı ekrana ulaşabiliyor. Eski değerlerde tuğlalar teknik olarak
oradaydı ama görünmüyorlardı.

**Yaka üç düz halkaydı** — turuncu bir disk, krem bir şerit, siyah bir çember
— ve yukarıdan basılmış bir hedef tahtası gibi duruyordu. Artık bir gölge
dokusu taşıyor ve o doku kaplamanın rengiyle **çarpılıyor**: rengi kaplama
veriyor, hacmi doku. On kaplamanın hepsi aynı dokuyu kullanıyor ve hiçbiri
rengini kaybetmiyor.

**Delik zeminin üstünde duruyordu, içinde değil.** Yakanın dışında hiçbir
koyulaşma yoktu, yani tarlayla arasında hiçbir bağ yoktu. Temas gölgesi
`holeGroup`'un içinde, yani delikle birlikte büyüyor — oyundaki her nesnenin
zaten yaptığı şeyin deliğe ait olanı.

Bir de ağzın hemen içine, zeminin kalınlığını söyleyen bir gölge kondu:
onsuz yaka ile kuyu arasında hiçbir geçiş yoktu.

### Görülen ama düzeltilmeyen

Bölüm başında, delik en küçükken, **kaplamanın rengi neredeyse hiç
görünmüyor**: boyut yayı henüz boş ve geriye siyah çember ile ince krem şerit
kalıyor. Yani satın alınan kaplama, bölümün ilk saniyelerinde görünmüyor.
Ayrı bir iş; burada not olarak duruyor.

**10 Aralık'ta düzeltildi** — aşağıda, "Ağzın iç kenarı".

## Depo ne yüklediğimizi bilmiyordu

İki sürüm kodu boşa gitti — 25 ve 27 — ve ikisi de aynı şekilde: paket
yüklenmiş bir kodla derlendi, derleme yürüdü, hata **Play'in yükleme
kutusunda** ortaya çıktı, yani dakikalarca süren bir derlemeden sonra.

`build-aab.mjs`'de bir koruma vardı ama **tahmin**di: git'e bakıp "sürüm
artırıldıktan sonra oyun değişmiş" diyordu. Çoğu zaman haklıydı, harcanmış bir
kodu bilemiyordu, ve uyarısı derlemeyi **durdurmuyordu**.

Asıl eksik buydu: depo ne yüklediğimizi bilmiyordu. Bilmediği için soru her
seferinde insana soruluyordu, ve insan da unutabiliyordu.

### Kayıt

`app-version.json` artık yüklenmiş kodları tutuyor:

```json
"fruithole": {
  "versionCode": 30,
  "versionName": "1.10",
  "uploaded": [21, 22, 23, 24, 25, 26, 27, 28, 29]
}
```

- **`build-aab.mjs` listedeki bir kodla derlemeyi reddediyor** — uyarmıyor,
  durduruyor, ve sıradaki numarayı söylüyor. Kontrol sürüm dosyası okunur
  okunmaz çalışıyor: harcanmış bir kod için gradle'a dokunmanın anlamı yok.
- **`npm run uploaded:fruithole`** yükledikten sonra çalıştırılıyor. Kodu
  listeye ekliyor **ve** `versionCode`'u bir artırıyor. İkisinin aynı komutta
  olması önemli: ayrı olsalardı ikincisi unutulurdu, ve zaten unutulan şey tam
  olarak oydu.

### Derlenmemiş bir paketi yüklemiş olamazsın

Kayıt komutu ilk hâlinde yanlışlıkla iki kez çalıştırılınca hiç derlenmemiş
bir kodu "yüklendi" diye işaretliyordu. Atlanan numaranın bir maliyeti yok —
Play yalnızca artan ve kullanılmamış kod istiyor — ama listeyi yalancı yapıyor,
ve bu listenin tek işi doğru olmak.

Bunun için `build-aab.mjs` başarılı bir `.aab`'den sonra `built` alanını
yazıyor, kayıt komutu da onu şart koşuyor. `.aab` her derlemede aynı yolun
üstüne yazıldığı için (`app-release.aab`) dosyanın varlığı hangi sürümü
taşıdığını söylemiyor; `built` söylüyor. Gerçekten gerekiyorsa `--force` var.

### Listenin doğruluğu

Buradaki liste depo geçmişinden çıkarıldı: kitaplık listesinde 21-27
görünüyordu, 28 ve 29 derlenip yüklendi. **Tek kaynak değil** — Play Console →
Release → App bundle explorer yüklenmiş her kodu listeliyor, ve ihtilafta
doğru olan o.

`scratchpad/holebuildguard.mjs` üç şey ölçüyor: harcanmış kod derlemeyi
durduruyor ve sıradakini söylüyor, temiz kod durmuyor, ve `uploaded` alanı
olmayan bir dosya (öteki üç uygulama) eskisi gibi derleniyor.

## Havada olan şey

Zemin, ışık ve kenar o yerin **neresi** olduğunu söylüyordu. Hiçbiri orada
**zaman geçtiğini** söylemiyordu: plajdaki dalga dışında on yerin hepsi
duruyordu.

Ama hepsine atmosfer koymak, dağınıklık üretmenin en hızlı yolu. Yalnızca
doğal olarak okunan beş yere kondu:

| yer | havada olan | nasıl |
|---|---|---|
| Snow Day | yağan kar | düşüyor, yanlamasına savruluyor — tek gerçekten hızlı olan |
| Harvest | saman tozu | yavaş düşüyor, çok savruluyor |
| Happy Hour | ışıkta duran toz | düşmüyor, süzülüyor |
| Orbit | kırıntı | yerçekimi yok: süzülüyor, az ve sönük |
| Indoors | ev tozu | neredeyse fark edilmeyecek kadar az |

Plajda zaten dalga var. Saha, banka, otopark ve mağazada havada olması
gereken bir şey yok, ve uydurmak o yerleri anlatmak değil süslemek olurdu.

Tek `THREE.Points`, tema başına parametreli: sayı, boyut, renk, opaklık, düşüş
hızı, savrulma, tepe yüksekliği. Kutu **deliği takip ediyor** — tahtaya
sabitlenmiş bir kutu, uzun bir bölümde oyuncu ilerledikçe ekranın dışında
kalırdı.

### Görünmez çıktı, ve sebebi `size`

İlk sürümde ekranda **hiçbir şey yoktu**. Parçacıklar oradaydı: sonda 110
tanesi, `visible: true`, y 0.27 ile 9.88 arasında, ve `renderer.info` 140
nokta çizdiğini söylüyordu. Yani "kurulmuş olmak" ile "görünüyor olmak" aynı
şey değildi, ve ekran görüntüsü ikisini ayırt edemiyordu.

Sırayla elenen şüpheler:

1. **Hareket kısıtlı mı?** `prefers-reduced-motion` ölçüldü: `false`.
2. **Sürücü nokta boyutunu kısıyor mu?** SwiftShader'ın
   `ALIASED_POINT_SIZE_RANGE` değeri okundu: `[1, 1023]`. Sorun o değil.
3. **Gerçekten çiziliyorlar mı?** Renk mor, boyut 20, derinlik testi kapalı
   yapıldı — ve göründüler. Yani çiziliyorlardı.

Cevap üçüncü adımda çıktı: `size` **dünya birimi değil**. Değerler dünya
birimi sanılarak yazılmıştı (kar için 0.26) ve her parçacık pikselin altında
kalıyordu. Ölçüldü: bu kamerada (y = 13) `size: 20` ekranda ~9 piksel ediyor,
yani birim başına ~0.45 piksel. Bugünkü değerler o ölçümden geliyor — kar 11,
saman 8, toz 5-6.

İkinci hata aynı yerde çıktı: kutu x'te ±12 idi, oysa tarlanın yarı genişliği
6.83. Parçacıkların çoğu kadrajın dışına, tarlanın ötesindeki zemine
saçılıyordu. ±8'e indirildi.

Üçüncüsü sprite'ın kendisiydi: yumuşak bir gradyandı ve durağan karede havada
süzülen zerre gibi değil **masanın üstündeki leke** gibi okunuyordu. Zerreyi
zerre yapan şey küçük ve keskin olması.

### Beyaz kar beyaz zeminde kaybolur

Kar beyazdı ve kar tarlasında görünmüyordu. Yukarıdan bakan bir kamerada bu
fiziksel olarak da doğru: karın üstüne düşen karı ayıran şey gölgesidir.
Gölgeli karın rengi alındı (`#9fc4e4`), yani tarlaya karşı okunuyor.

### Ölçülen

- **birkaç yerde havada bir şey var** (5/10) — hepsinde olmasını beklemiyoruz
- **kurulan her atmosfer görünür ölçekte** — `size` 3'ün, opaklık 0.2'nin
  altındaysa kurulmuş ama görünmez demektir, ve bu bir kez oldu
- **atmosfersiz yerde kalıntı yok** — önceki temanın parçacıkları taşmıyor
- **parçacık bütçesi aşılmıyor** (en çok 110 / 140)
- **parçacıklar kadrajın içinde kalıyor**
- **hareket kısıtlıyken atmosfer hiç kurulmuyor** — ekranın dörtte birini
  kaplayan sürekli hareket, o ayarı açan insanın kapatmak istediği şeyin ta
  kendisi

## Tarlanın dışı düz boyaydı

Tahtanın etrafındaki 200×200 düzlem. Plajda dalgalanan deniz vardı — kendi
dokusu, kendi hareketi. Kalan **dokuz temada tek renk** bir zemindi.

Yani oyunun her şeyi kodla ürettiği bir projede, ekranın kenarındaki geniş
şerit düz boyaydı. Orbit temasının yorumu "kenarından ötesi karanlık" diyordu
ve orada düz lacivert bir şerit vardı; kar temasının dışı denizin mavisiydi.

Artık her yerin dışı da bir yer:

| yer | dışı |
|---|---|
| Beach | dalgalanan deniz *(eskisi)* |
| Orbit | **yıldız alanı** — uzak toz, yakın yıldızlar, birkaçında hale |
| Snow Day | donmuş göl: soluk mavi, çatlaklı |
| Harvest | biçilmemiş ot, şeritli |
| Match Day | stadyum betonu, beyaz çizginin ötesi |
| Payday | mermerin cilalı koyu hâli, altın damarlı |
| Happy Hour | akşam ışığında kalan karanlık oda |
| Drive-In | tahtadakinden koyu asfalt |
| Gadget Shop | tahtadakinden koyu mağaza zemini |
| Indoors | odanın gölgede kalan kısmı |

**Hepsi uzaktan ve karenin kenarında görünüyor**, o yüzden ince ayrıntı işe
yaramıyor: her biri bir bakışta "orası neresi" diyecek kadar, fazlası değil.
Tile boyu da ona göre seçildi — desenin tekrarı görünürse kenar duvar kâğıdına
dönüyor. Yıldız alanı 512px ve 8 tekrar, yani tile başına 25 birim: ekranda
aynı anda bir-iki tane görünüyor ve takımyıldız tekrarı fark edilmiyor.

**Doku varken renk beyaza çekiliyor.** Three.js `map` ile `color`'ı çarpıyor;
temanın kendi `surround` rengi orada kalsaydı doku onun altında boğulurdu.
Rengi artık dokunun kendisi taşıyor.

Zeminler gibi tembel üretiliyorlar: bir tema ilk kez oynandığında.

### Ölçülen

`holetheme.mjs` üç şey daha bakıyor:

- **her yerin tarla dışı da bir yer** — ne dalga ne `beyond` varsa kenar
  sessizce düz renge düşüyor, yani buradaki düzeltme geri alınmış oluyor
- **tarla dışı dokuları tanımlı** — `beyond` adı yanlış yazılırsa üretici
  bulunamıyor
- **her yerin kendi dışı var** — kenar, o yerin neresi olduğunu söyleyen
  ikinci işaret; ikisi aynı dışa bakarsa o işaret kayboluyor

## On yer vardı, tek ışık vardı

Zemin temaya göre değişiyordu, ışık değişmiyordu. Işık rigi açılışta bir kez
kuruluyor ve `applyTheme()` ona hiç dokunmuyordu:

```js
new THREE.HemisphereLight('#ffffff', '#f0b877', 1.5)   // sıcak, kum yansıması
new THREE.AmbientLight('#fff4de', 0.45)
new THREE.DirectionalLight('#fff8e8', 0.72)
```

Üçü de öğle güneşi. Yani uzay istasyonunun güvertesi de, akşam barının cilalı
tezgâhı da, kar da aynı sıcak ışıkla aydınlanıyordu. Zemin "akşam" diyor, ışık
"öğlen" diyordu — ve bu her karede görünüyordu.

Artık her temanın kendi ışığı var:

| yer | ışık |
|---|---|
| Beach | öğle güneşi, kumdan sıcak yansıma (varsayılan) |
| Match Day | kapalı maç günü, aşağıdan çimen |
| Indoors | ampul sarısı, anahtar ışık düşük, dolgu yüksek |
| Snow Day | soğuk mavi, oyundaki **en yüksek dolgu** — kar her şeyi geri yansıtır |
| Payday | nötr tavan, aşağıdan altın |
| Orbit | sert beyaz anahtar, **neredeyse sıfır dolgu** |
| Happy Hour | amber, alçak, koyu ahşap yansıması |
| Drive-In | sodyum lambası: turuncu üstten, gri asfalt alttan |
| Gadget Shop | soğuk mağaza florasanı |
| Harvest | altın saat, aşağıdan toprak ve ekin |

**Anahtar ışık yükseltilmiyor.** Işık rigi kurulurken öğrenilmiş bir şey var ve
yorumu hâlâ orada duruyor: sert bir anahtar ışık her kürenin bir yanını gölgeye
atıyor ve bu boyutta çamur gibi okunuyor. Tema başına ışık bunu bozmamalı —
değişen şey rengin kendisi ve dolgunun oranı. Tek istisna **Orbit**: uzayda
saçılma yok, gölgenin sert olması orada hata değil, yerin kendisi.

### Soğuk ışığın bedeli: muz

Gadget Shop'un ilk değerleri daha maviydi (`#e6f0ff` / `#dce8f7` / `#f2f8ff`) ve
ekran görüntüsünde **muzlar zeytin yeşiline kaçıyordu**. Gerçek florasan altında
sarı gerçekten yeşile kaçar, yani fizik olarak doğruydu — ama bu oyunda dört
meyve rengini birbirinden ayırmak okunurluğun kendisi. Birini boşaltmak üslup
tercihi değil, **oynanış bedeli**. Mavi azaltıldı, soğukluk durdu.

### Ölçülen

`holetheme.mjs` üç şeye bakıyor, çünkü ekran görüntüsüne bakmadan
doğrulanamayan bir değişiklik sessizce varsayılana düşebilir:

- **Her yerin kendi ışığı var mı** — bir temanın `light` alanı unutulursa
  varsayılana düşer ve kimse fark etmez (10/10).
- **Hiçbir yer okunamayacak kadar karanlık değil** — toplam aydınlanma
  (yarımküre + ortam + anahtar) 2.15 ile 2.92 arasında, eşik 1.9. Işığı kısmak
  atmosfer üretiyor ama ekrandaki her şey meyvenin ayırt edilmesine bağlı.
- **Orbit dışında anahtar ışık sertleştirilmemiş** — yukarıdaki kuralın testi.

Menü etkilenmiyor: `buildMenuDiorama()` her zaman `beach` temasını uyguluyor,
yani ön ekran hangi bölümde kalırsan kal aynı ışıkta duruyor.

## Beş yeni düzen: 19'dan 24'e

On dokuz düzen vardı ve 19. bölümden sonra baştan başlıyorlardı. Beş yenisi
turu yirmi dörde çıkarıyor.

| düzen | bölüm | tema | oynanıştaki farkı |
|---|---|---|---|
| **Wave** 🌊 | 5 | Beach | Enine bantlar, ama düz değil: satır sütunun sinüsü kadar kayıyor, yani bant boyunca süpürürken yön sürekli değişiyor. Chevrons da enine gider ama köşelidir ve seni bir ağza huniler; bu takip edilecek bir çizgi. |
| **Checkers** 🏁 | 9 | Drive-In | Üçe üç bloklar, biri dolu biri boş — tahtadaki en parçalı düzen. Her blok ayrı bir ada, zinciri sürdürmek rotayı önceden kurmayı gerektiriyor. |
| **Ladder** 🪜 | 13 | Indoors | İki dikme, aralarında basamaklar. Dikme boyunca koşmak ve basamakları enine kesmek aynı meyveyi farklı sırayla veriyor. |
| **Orchard** 🌳 | 17 | Harvest | Meyve oyununda meyvenin geldiği şekil, ve tahtadaki tek bakışımsız form. Gövde kameraya en yakın uçta: dipten başlayıp tacın içine tırmanıyorsun. |
| **Hourglass** ⌛ | 21 | Payday | İki hazne, arada tek boğaz. Hangisini önce süpüreceğine karar vermek zorundasın — geri dönmek zinciri kırıyor. |

**Araya serpiştirildiler, sona eklenmediler.** Sona eklenseydi ilk on dokuz
bölüm kelimesi kelimesine aynı kalır ve beş yeni şeklin hepsi 20. bölümden
sonraya düşerdi; yani oyuncuların çoğu hiç görmezdi. Sıra `LEVEL_ORDER`'da
duruyor ve "aynı yer arka arkaya iki bölümde çıkmasın" kuralı korundu.

İkisi ölçümle yerine oturdu:

- **Payday tek düzen tutuyordu**, öteki dokuz tema ikişer. Hourglass oraya
  gitti. Şimdi dağılım 2-3 arası, aradaki fark bir.
- **Sayı tutan kural değişti.** `holetheme.mjs` "hiçbir tema ikiden fazla
  düzen tutmasın" diyordu; o kural 19 düzen ile 10 temanın tesadüfüydü. 24
  düzende on temanın hepsi ikide kalamaz. Sabit eşik yerine fark ölçülüyor:
  hiçbir yer ötekilerden bir düzen fazla görünmesin.

### Üç şey yakalandı

**Oyunun kendi koruması.** `LEVEL_ORDER` her düzeni adıyla istiyor ve eksik
olanı açılışta hata vererek söylüyor — beş düzeni ekleyip sıraya yazmayı
unutunca sayfa hiç açılmadı. Sessizce yanlış sırada oynatmaktan iyi.

**İki çift bölüm aynı ikonu taşıyormuş**, ve bu yeni bir hata değildi:
`Ring` ile `Orbits` ikisi de 🎯, `Spiral` ile `Whirl` ikisi de 🌀. Bölüm
haritasında ikisi tek bir şeye benziyordu. Kutupsal olanlar kendi ikonlarını
aldı (💫, 🍥). Yeni düzen `Ladder` da başta `Shelves` adıyla yazılmıştı çünkü
🪜 `Stairs`'te duruyordu — ama ekranda gördüğün şey bir merdiven, ve bir
düzenin adı gördüğün şeyden başka olamaz. İkon buraya geçti, `Stairs` 📶'ya
taşındı.

**`make-shots.mjs` bölümleri numarayla istiyordu.** Beş düzen eklenince 8.
bölüm Snow Day olmaktan, 9. bölüm voxel tahtası olmaktan çıktı. Dosya yine
çalışıyor, yine sekiz resim üretiyordu — sadece `3-snow.png` artık karı
göstermiyordu. Artık düzenin **adını** istiyor ve bölüm numarasını oyunun
kendi sırasından okuyor; bulamazsa gürültüyle duruyor.

`holerelease.mjs` de aynı hastalıktaydı: mağaza metnindeki sayıları elle
tutulan bir tabloyla kontrol ediyordu (`{52:'Fifty-two', 63:'Sixty-three'…}`)
ve 73'e gelince tablonun dışına çıkıp `undefined objects` aramaya başladı —
yani ölçmesi gereken şeyi ölçemez hale geldi. Kutupsal desenleri de "oyundan
okuyoruz" diye yazılmış bir yorumun altında elle yazılmış bir listeden
alıyordu. İkisi de artık oyundan geliyor, ve ölçüm iki yönlü: doğru sayı
yazıyor **ve** eski sayılardan hiçbiri metinde kalmamış.

## Onuncu tema: Harvest 🚜

Oyunun adı **Fruit Hole** ve meyvenin geldiği yer dokuz temanın hiçbiri
değildi: plaj, saha, ev, kar, banka, yörünge, bar, otopark, mağaza. Tarla
vardı, çiftlik yoktu.

**Zemin sürülmüş toprak.** Karıkları olan tek yüzey ve oyundaki en koyu
kahverengi. En zor kısmı ahşaptan ayırmaktı — ikisi de kahverengi, ikisi de
tek yöne giden çizgiler. Ayıran üç şey: toprak belirgin şekilde daha koyu,
karıklar tahta derzi gibi keskin değil yumuşak geçişli, ve aralarına taş ile
filiz serpiştirilmiş.

**On yeni nesne**, koleksiyon 63'ten 73'e çıktı: saman balyası, tavuk,
yumurtalı yuva, süt güğümü, sulama kabı, yaba, meyve kasası, traktör, el
arabası, korkuluk. Son üçü yalnızca dev — küçültülünce okunmaz oluyorlar.

### Üçü tepeden okunmuyordu

Bu temanın kuralı ötekilerle aynı: oyun yukarıdan bakıyor, yani ayakta duran
ince bir şey bir noktadır. İlk çizimde üç nesne bu sınavı geçemedi ve bunu
ancak ekran görüntüsüne bakınca gördüm.

| nesne | ne görünüyordu | ne değişti |
|---|---|---|
| tavuk | beyazdı ve kardan adamdan ayrılmıyordu — iki beyaz küre, önünde beyaz bir koni | kızıl kahve oldu, kuyruk yatık bir yelpaze, ibik başın tepesinde |
| sulama kabı | yeşil bir kova | emzik `-z`'ye, yani kameradan **uzağa** bakıyordu; gövdenin arkasında kayboluyordu |
| el arabası | ayaklı mavi bir kutu | tek teker kasanın arkasındaydı ve hiç görünmüyordu; öne alındı, saplara kırmızı tutamak kondu |

Sulama kabındaki hata, iglonun kapısında bir kez öğrenilmişti: tepeden bakan
bir oyunda "ön", kameraya bakan yön. İkinci kez yapıldı.

### Düzenler

Yeni tema iki düzen aldı, öteki temaların hepsi gibi:

- **Cross (19)** — Orbit üç düzende birden kullanılıyordu ve üçü de keyfiydi;
  halkalı düzenler (Orbits, Whirl, Bloom) o temayı zaten daha iyi taşıyor.
- **Whirl (12)** — Gadget Shop da üç tutuyordu. Tek düzenle kalsaydı yeni tema
  ilk turda yalnızca 19. bölümde görünürdü. Sarmal, sürülmüş toprakta ekin
  dairesi oluyor.

### `scratchpad/holetheme.mjs`

Harvest eklenirken yazıldı ama ölçtüğü şey tek bir tema değil, bütün tablonun
tutarlılığı. Buradaki hataların hepsi **sessiz** — oyun çalışmaya devam ediyor,
sadece o içerik ekrana hiç gelmiyor:

- bir temanın listesinde olmayan bir nesne kimliği → o nesne hiç çıkmıyor
- bir tema hiçbir düzende kullanılmıyor → ilk turda hiç görünmüyor
- bir nesne hiçbir temaya ait değil → yalnızca "Everything" bölümlerinde çıkıyor
- bir temanın zemini tanımsız → zemin sessizce başka bir şeyle çiziliyor
- dev olarak işaretlenmiş bir nesne hücre boyunda çıkıyor → okunmaz bir yumru

Test bir kez de kendi hatasıyla düştü: zeminleri `GROUND_TEX`'e soruyordu, oysa
o bir **önbellek** — açılışta boş ve yalnızca oynanmış temaları içeriyor.
Dağıtıcı `GROUND_MAKERS` adıyla ayrıldı ve soru ona soruluyor.

`holetech.mjs` de düzeltildi: listesinde Whirl vardı, o artık farm. Test
hiçbir şey iddia etmediği için "geçmeye" devam ederdi — ama teknoloji
eşyalarının resmi diye sürülmüş bir tarlanın resmini çekerdi.

## Başarımlar 15. bölümde bitiyordu

Beş tane vardı: 100 meyve ye, 1000 meyve ye, 10. bölüme ulaş, 15 yıldız
topla, x5 kombo yap. Hiçbiri ölçülmemişti. Ölçünce:

| başarım | ne kadar sürüyor |
|---|---|
| 100 meyve | bir bölüm (bölüm başına 60-240 meyve) |
| 1000 meyve | ~9 bölüm |
| 10. bölüm | 10 bölüm |
| 15 yıldız | 5 bölüm |
| x5 kombo | kendiliğinden — ortalama çarpan zaten 4.0-4.7 |

Yani oyuncu **12-15. bölümde beşini de bitiriyor** ve Awards sekmesi ondan
sonra ölü bir ekran oluyor. Dükkânın 3. bölümde bitmesiyle birebir aynı hata,
aynı sebeple: kimse listenin ne kadar sürdüğüne bakmamıştı.

On altıya çıktı. Altı aile, çoğu üç basamaklı:

| aile | basamaklar |
|---|---|
| meyve | 100 · 1000 · 5000 |
| bölüm | 10 · 25 · 50 |
| yıldız | 15 · 60 · 120 |
| zincir | x5 kombo · 50 meyve · 100 meyve |
| koleksiyon | 20 · 40 · 63 nesne |
| seri | 7 gün |

**Basamaklar sırayla açılıyor.** Bir basamak, öncülüne ulaşılmadan listede
görünmüyor: yeni oyuncu on altı satır değil altı satır görüyor, liste
oynadıkça büyüyor, bitirilenler kupa gibi kalıyor. Açılma koşulu "öncül
**kazanıldı**", "öncül **alındı**" değil — alınmamış bir ödül yüzünden
sıradaki hedefi saklamak, oyuncuyu ilerlediğini görmekten mahrum bırakırdı.

**Zincir başarımları çarpanı değil ham zinciri sayıyor.** Çarpan
`Math.min(5, 1 + floor(streak/4))` ile **5'te tavanlı**, yani `bestCombo`
asla 5'i geçmiyor ve "x8 kombo yap" diye bir hedef sonsuza kadar kilitli
kalırdı — ekranda ömür boyu `0/8` yazardı ve kimse sebebini anlamazdı. Bunun
için `stats.bestStreak` eklendi: arka arkaya, arada 0.9 saniyeden fazla boşluk
bırakmadan yutulan meyve sayısı, tavansız.

Hedefler tahminle değil ölçümle konuldu. `fruitHoleIncome()` artık en uzun
zinciri de döndürüyor; kusursuz bir süpürmede bölüme göre:

| bölüm | 1 | 5 | 10 | 16 | 25 | 40 | 50 |
|---|---|---|---|---|---|---|---|
| en uzun zincir | 156 | 61 | 297 | 274 | 66 | 82 | 81 |

En kötü tarlada bile 61, en iyisinde 297. Gerçek oyuncu simülasyondan kötü
olduğu için 50 ulaşılabilir bir hedef, 100 iyi bir tarlayı iyi oynamayı
istiyor.

**Koleksiyona bakan üç basamak var.** 63 nesne üretildi ve hiçbir başarım
onlara bakmıyordu; en üst basamak oyundaki nesne sayısıyla birebir bağlı, yani
tema eklenip nesne sayısı değişirse test onu yakalıyor.

**Ödül ölçeği.** Beş eski başarımın toplamı 4500'dü; şimdi 18 600. Yükseltme
ağacı 26 420, kaplamalar 30 500 — yani başarımlar hâlâ süs, ikinci bir gelir
kapısı değil. Tek bir başarım en fazla 2000, yani bir bölümlük kazancın
(~1500) biraz üstü. Ödüller dört meyveye dengeli dağıtıldı (4400-5000 arası):
hepsi tek meyveye aksaydı yalnızca o dalın yükseltmelerine yarardı.

**Ölçen dosya `scratchpad/holeawards.mjs`.** Listenin uzunluğunu, her hedefin
gerçekten ulaşılabilir olduğunu (en uç durumu tohumlayıp tamamlanıyor mu diye
bakarak), basamakların sırayla açılmasını, iki kez alınamamasını ve ödül
ölçeğini ölçüyor.

## Zamanlı sandık

Oyunun geri dönüş sebeplerinin hepsi **günlük** ölçekteydi: günlük ödül,
günlük görevler, günlük tarla, giriş serisi. Hepsi gece yarısında yenileniyor.
Yani oyuncu bugün oynadıysa oyunun ona diyecek bir şeyi ertesi güne kadar yok.
Raftaki rakiplerin hepsinde gün içinde dolan bir kap var.

Menüde, kumun üstünde duran bir sandık. **Dört saatte bir doluyor** — günde
iki üç sandık eder. Hazırken sallanıyor ve üstünde `Free` yazıyor, dolarken
duruyor ve geri sayıyor (`2:41:09`).

> Oyunda zaten bir sandık var: bölüm sonunda açılan. Bu ondan ayrı, ve bilerek
> ondan küçük. Bölüm sonundaki sandık bir bölümlük kazanç değerinde; bu değil.

**Ödül bilerek küçük.** Bir bölüm o meyveden ~400 ödüyor, sandık 116-260
veriyor (oyuncunun bölümüyle büyüyor, 25. bölümde tavan yapıyor). Sınır şu:
beklemek oynamaktan kârlı olmaya başladığı an sandık oyunu yemeye başlar.

**Ödül rastgele değil, sırayla.** Dört meyve sırayla geliyor, her üçüncü
sandık bir booster (onlar da kendi aralarında dönüyor). İki sebeple:

- Rastgele olsaydı belirli bir yükseltme için biriktiren oyuncu istediği
  meyveyi hiç alamayabilirdi. Sıra, er geç geleceğini garanti ediyor.
- Play'in **ganimet kutusu** kuralları rastgele ödüllü kaplarda oranların
  açıklanmasını istiyor. Sırayla dağıtan bir sandık o tanımın dışında.

Aynı sebeple **ne çıkacağı açmadan yazıyor**: kapalı kutuya basmak kumar
hissi veriyor, beklenen bir ödülü almak vermiyor.

**Sandık ilk bölüm bitmeden görünmüyor.** Günlük ödülde öğrenilen şeyin
aynısı — oyunu hiç oynamamış birine ödül ekonomisini tanıtmak, oyunun
kendisini tanıtmadan önce oluyor.

**Saat oyunu.** Sunucumuz yok; telefonun saati ileri alınırsa sandık erken
açılır ve bunu tamamen çevrimdışı bir oyunda engellemenin yolu yok.
Engellenebilen şey ters yön: saat **geri** alındığında kalan süre bir turluk
aralıktan büyük görünür ve sandık aylarca kilitli kalabilir. O durumda sayaç
bir tur başa sarılıyor — kötü niyetli oyuncu bir şey kazanmıyor, saatini
yanlış kurmuş oyuncu en fazla bir tur bekliyor.

**Ölçen dosya `scratchpad/holechest.mjs`.** Sayaç, ödül ölçeği, sıranın
gerçekten dönmesi, kalıcılık, ve yerleşim. Yerleşim ölçümü iki gerçek hata
yakaladı:

- Sandığın CSS'i `#menu > *`'dan **önce** yazılmıştı. O satır da menünün
  çocuklarına `position: relative` veriyor ve aynı özgüllükte, yani sonra
  yazılan kazanıyor — sandık `position: absolute` almadı ve deliğin üstüne
  oturdu. `#menuTop` ve `#playTray` zaten o satırdan sonra duruyor.
- 360×640'ta sandığın sağ üst köşesi Play tepsisinin köşesine biniyordu.
  İki piksel, ama tepsiye basan parmak sandığı açıyordu.

Testin kendisi de bir kez yanlış ölçtü: kurulum betiği `localStorage.clear()`
çağırıyordu ve `addInitScript` sayfa yenilemede de çalıştığı için
"yeniden açılınca hatırlıyor mu" testi ölçeceği şeyi siliyordu.

## Koleksiyon

Tarlada 63 nesne var. Kumsalda kova, kürek, şemsiye, şezlong; karda penguen,
igloo, kardan adam; bankanın zemininde külçe ve kasa; teknoloji mağazasında
on bir ayrı alet. Mağaza açıklamasının en uzun paragrafı bunları anlatıyor,
ekran görüntülerinin yarısı bunları gösteriyor.

Ve oyuncu hepsini yutuyordu, **hiçbir karşılık almadan**. Ne sayılıyordu, ne
gösteriliyordu, ne de yutulduğu bir yere yazılıyordu. Yani içerik zaten
üretilmişti — eksik olan, üretilmiş olanın görünmesiydi.

`Goals` ekranındaki `🧺 Collection 12/63` düğmesi koleksiyonu açıyor.
Nesneler temaya göre bölünmüş (`Beach 2/12`, `Snow Day 1/7`), bulunanlar
renkli, **bulunmayanlar kararmış siluet**. Siluet kasıtlı: ne olduğunu
söylemeden bir şey olduğunu söylüyor, ve aranacak bir şeyin varlığı aramanın
sebebi. Bir nesne birden çok temada geçiyorsa ilk geçtiği yere yazılıyor.

**Küçük resimler oyunun kendi geometrisinden çiziliyor.** Oyunda tek bir
görsel dosya yok — her şey kodla üretiliyor — dolayısıyla koleksiyonun da
çizilecek bir dosyaya ihtiyacı olmamalı. Ekran ilk açıldığında tek bir ek
`WebGLRenderer` açılıyor, 63 kare 96×96 olarak tek geçişte üretilip
`toDataURL()` ile saklanıyor, ve bağlam hemen `dispose()` +
`forceContextLoss()` ile kapatılıyor. Telefonda eşzamanlı WebGL bağlamı
sayısı sınırlı; oyunun kendi bağlamını riske atmaya değmez.

Bu, tema döngüsüyle birlikte çalışıyor: 19. bölümden sonra aynı şekiller
başka temalarda çıktığı için kalan nesneleri aramak gerçek bir sebep, tek
turluk bir kontrol listesi değil.

**Ekranın zemini ötekilerden koyu** (`rgba(46,26,6,.94)`). İlk yazışımda
`.72` verdim — öteki ikincil ekranlarla aynı — ve ekran görüntüsünde arkadaki
menü sahnesinin meyve halkası ızgaranın içinden okunuyordu. Öteki ekranlarda
sorun çıkmamasının sebebi içeriklerinin opak kart olması; burada içerik zaten
kararmış siluet, arkadan vuran ışık onları yutuyor.

**Ölçen dosya `scratchpad/holecoll.mjs`.** Sayacı, kalıcılığı ve resimlerin
üretildiğini ölçüyor; 4. bölüm ızgaranın hücreleri arasındaki boşluklardan
piksel okuyup zeminin gerçekten ekranın kendi zemini olduğunu doğruluyor —
saydamlığı geri koyup çalıştırınca test düşüyor (`fark 30`, eşik 26).

## Kumsalı kumsal yapan şey

Kaan bir rakip karesi attı: kumsal tahtası, ve tahtanın boyunca tekrar eden
palmiyeler, hindistan cevizi öbekleri, kuma dikili sörf tahtaları. "Bizde de
böyle bir beach konseptli bölüm olsun, aloha Hawaii tarzı."

Tema zaten vardı: kum, deniz, dalga şeridi, on üç nesne. Eksik olan şey
nesnelerin **nerede durduğuydu** — şezlong, şemsiye, deniz yıldızı, terlik,
kova, hepsi yerde duran şeyler. Kumsalı kumsal yapan şey yukarıda.

Üç nesne eklendi ve üçü de yukarıdan bakan bir kameraya göre çizildi:

* **Palmiye.** Bütün ölçü tacın, çünkü kamera gövdeyi görmüyor. Yedi ince
  koniyle denendi ve yukarıdan bir yıldız işareti gibi durdu — yaprak değil,
  çizgi. Şimdi iki sıra: dokuz uzun yaprak dışa ve aşağı, dokuz kısa
  aralarına. Gövde on kısa dilimden ve hafif eğri; tek silindir düz bir çubuk
  oluyordu.
* **Hindistan cevizi.** Hem iri hem küçük durabilen tek nesne: küre olduğu
  için hücreye sığdırılınca da küre kalıyor. Şezlong küçülünce renkli bir
  yumruya dönüyor, bunun kaybedecek ayrıntısı yok. Üstündeki üç göz onu
  başka bir kahverengi küreden ayıran tek şey.
* **Sörf tahtası.** Kuma dikili ve arkaya yatık. Yatık dursaydı yukarıdan
  renkli bir tahta parçası olurdu.

### Ve bir de: çıkmaları lazım

Eklemek yetmedi. Kumsal havuzu on altı nesne ve dev seçilirken havuzdan
rastgele çekiliyor, yani palmiyenin bir tahtada çıkma ihtimali on altıda bir.
Ölçüldü — yirmi dört kumsal tahtasında palmiye **bir** kez çıktı, sörf
tahtası bir kez. Yani oyuncunun kumsalda palmiye görmesi bir tesadüf.

Temaya bir **imza** alanı eklendi (`hero`): dev bir nesne seçilirken önce ona
bakılıyor, yarısından biraz fazlası oradan geliyor. Kumsalın imzası palmiye
ve sörf tahtası.

```
            önce   sonra
palmiye       1      6      (24 kumsal tahtasında)
sörf tahtası  1      8
```

Gerisi hâlâ havuzdan: her kumsal tahtasında palmiye var ama tahta yalnızca
palmiyeden ibaret değil. Ayrım şurada — şezlong ve deniz yıldızı kumsalın
**içindeki** ayrıntılar, palmiye kumsalın kendisi.

## Aloha: ikinci bir kumsal değil

Kaan devam etti: "Hawaii konseptli olsun, bundan sonra diğer şehirlerin
bölümlerini de ekleyelim."

İlk tuzak, kumsal temasına birkaç Hawaii eşyası daha atıp adını değiştirmek
olurdu. Aynı zemin, aynı deniz, yalnızca başka eşyalar — oyuncunun gördüğü
şey iki ayrı yer değil, aynı yerin iki dolabı.

Ayıran şey **zemin** olmalı, çünkü tahtanın en büyük yüzeyi o. Aloha'nın
zemini kara kum, ve uydurma değil: Hawaii'nin sahilleri gerçekten lav
bazaltından. Turkuaz denizin içindeki kara ada, açık kumlu kumsalın yanında
bambaşka bir yer.

Siyah değil koyu gri-kahve (`#3b352f`). Gerçek siyah iki şeyi bozuyordu:
deliğin ağzı zeminden ayırt edilemiyordu — oyunun sürdüğü tek şey o — ve
koyu meyveler zemine yapışıyordu. Serpilen şey de üç türlü: sönük kül, sıcak
kahve, ve arada bir zeytin yeşili bir tutam ot. Ot olmadan yüzey asfalta
benziyor; lav sahilinde ot biter.

Dolgu ışığı öteki yerlerden yüksek (`ambI 0.55`). Sebebi zemin: kara kum
ışığı geri vermiyor, ve varsayılan dolguyla meyvenin alt yarısı zeminin
koyusuna karışıyordu.

### Eşyalar "yaz" değil "burası" demeli

Şemsiye her sahilde var, tiki yalnızca burada. Aloha'nın kendi beşlisi:

* **Tiki** — yukarıdan bakan kamera için oyundaki en zor nesne, çünkü
  dikdörtgen bir direk ve yukarıdan kare görünüyor. Kareyi kıran üç şey:
  tabandaki geniş kaide, yanlardan taşan kaşlar, dışarı uzanan dil. Onlarsız
  tahtada duran şey bir kütük.
* **Lei** — halka olduğu için yukarıdan tam görünüyor. Düz bir simit olsaydı
  şişme simitten ayrılmazdı; ayıran şey kenarının boncuklu olması: on iki
  çiçek, her biri beş yapraklı, sırayla üç renk.
* **Ukulele** — yassı olduğu için en iyi okunanlardan. Sapsız gövde yukarıdan
  bir fıstık şekli; sapı olan gövde çalgı.
* **Ananas** — hindistan cevizi gibi hem iri hem küçük durabiliyor.
  Küçülünce kaybettiği tek şey kabuk deseni, ve sarı gövde + yeşil taç
  ikilisi tek başına ananas demeye yetiyor.
* **Amber çiçeği** — oyundaki en düz nesne ve yukarıdan en kolayı: beş
  yaprak, göbek, ercik. Hücreye sığdırılınca da aynı şey görünüyor.

Palmiye, hindistan cevizi ve sörf tahtası iki temada da var: onlar iki yerin
ortak dili. Aloha'nın imzası (`hero`) tiki ve palmiye.

### İlk turda iki düzen

`holetheme.mjs` iki şey şart koşuyor ve ikisi de yeni tema eklemenin
bedelini söylüyor: her tema ilk turda görünmeli, ve temalar arasındaki düzen
sayısı farkı biri geçmemeli. Yirmi dört düzen on iki temaya ikişer
dağılıyordu; Aloha'ya iki düzen, üçer düzeni olan Indoors ve Harvest'tan
birer tane alınarak verildi.

**Bubbles** gel-git havuzu oluyor (kara kumun üstündeki su birikintileri),
**Whirl** ise su girdabı — sürülmüş toprakta ekin dairesiydi.

### Sıradaki: şehirler

Aloha bir kalıp: yeni bir yer = yeni zemin + beş-altı kendine ait eşya +
kendi ışığı + iki düzen. Kalıbın işlediği burada ölçüldü, ve şehirler aynı
yoldan geliyor.

## Hollywood: bir şehri yukarıdan anlatmak

Kaan'ın listesi LA ile başlıyor, sonra New York ve Dubai.

Şehir, bu kamera için zor bir konu. Bir şehri tanıtan her şey — gökdelen,
tabela, köprü, siluet — **yandan** bakıldığında görünüyor, oyun ise tam
tepeden bakıyor. LA'nin şansı, en tanınan işaretinin zaten yerde olması:
kaldırıma gömülü yıldızlar.

Zemin bu yüzden Walk of Fame: sıcak beton grisi, terrazzo kırıntısı, derzler,
ve karo başına iki pembe yıldız. Yıldızlar bilerek seyrek — sık olunca zemin
meyveyle yarışıyor, oysa bakılacak yer tahtanın kendisi.

Açık bir zemin seçilmesinin ayrı bir sebebi var: Aloha'nın kara kumu yeni
gelmişti ve iki koyu yer arka arkaya çıkınca oyuncu için ikisi de "karanlık
bölüm" oluyor.

### Kaldırımın dışı yol

İlk yazışta Hollywood, Drive-In'in asfaltını paylaşıyordu — aynı malzeme,
aynı iş. `holetheme.mjs` düşürdü: her yerin kendi dışı olmalı. Kural haklı
çıktı, çünkü ikisi aynı şeyi anlatmıyor. Otoparkın dışı otopark; kaldırımın
dışı **yol**, ve aradaki fark tam olarak o kesikli sarı çizgi. Paylaşsalardı
iki şehir de aynı boşluğa bakıyor olurdu.

Çizgi karo kenarında kesilmiyor ve kesikler karo genişliğine tam bölünüyor:
bölünmeseydi her karonun başında çizgi kayar, yol boyunca bir ek yeri
görünürdü.

### Yassı olmaları tesadüf değil

Beş nesne: klaket, film makarası, kaykay, stüdyo ışığı, üstü açık araba.
Hepsi yassı, ve bu şehrin şansı — Hollywood'un eşyaları zaten yassı, yani
yukarıdan bakan kamera için doğru nesneler.

İki tanesi ölçüyle düzeltildi:

* **Stüdyo ışığı** ilk hâlinde uzun ayaklı ve dar kanatlıydı; yukarıdan
  siluetin tamamı ayaklardı ve nesne bir yıldız işaretine benziyordu. Ayaklar
  kısaltıldı, lambanın ağzı büyütüldü, kanatlar genişletilip yatırıldı — şimdi
  daireyi çevreliyorlar.
* **Üstü açık araba** zaten üç arabası olan bir oyuna dördüncü araba
  eklemiyor. Drive-In'in üçü de kapalı, yani yukarıdan renkli birer kutu.
  Bunu ayıran şey içinin görünmesi: iki koltuk, direksiyon, baş dayanağı.

### Düzenler

Hollywood'un iki düzeni **Checkers** (kareler şehir bloğu, ve kaldırımın
derzleri onunla aynı yöne gidiyor) ve **Star** — adı zaten söylüyor,
kaldırımdaki yıldızın tahta boyunda hâli. Drive-In ve Snow Day birer düzene
düştü; testin izin verdiği fark bu.

İlk denemede **Blocks** alınacaktı ama o `voxel: true` — küp meyveli düzen,
ve küp meyve Gadget Shop'un dili. Şehir bloğu olurdu ama yanlış şehir.

## Manhattan: caddenin kendisi

Kaan'ın tek şartı vardı: "sarı taksi olsun."

Hollywood'da zemin kaldırımdı ve yol tahtanın dışında kalıyordu. Burada tam
tersi: tahta caddenin kendisi, dışarıda kalan şey binalar. İki şehir de aynı
malzemeden — asfalt, beton, boya — ama ayrılıyorlar, çünkü ayrım renk değil
**hangi yüzeyde durduğun**.

Zemin: kalın beyaz yaya geçidi bantları ve rögar kapakları. İkisi de yerde,
yani tepeden bakan kameranın gördüğü şeyler. Geçit karonun tamamını
kaplamıyor, yalnızca bir şeridini — her yeri bantlasaydık tahta bir barkoda
dönerdi ve meyve sıralarıyla yarışırdı.

Asfalt Drive-In'inkinden açık. İkisi de asfalt ve ikisi de koyu olsaydı iki
yer aynı görünürdü; buradaki caddenin aydınlığı, oradaki otoparkın akşamı.

### Tahtanın dışı, ilk kez, başka bir şey

Öteki on üç yerin dışı hep aynı şeyin devamı: otoparkın dışı otopark, kumun
dışı deniz, tarlanın dışı çayır. Şehirde sokak **bitiyor** ve binalar
başlıyor. Çatı dokusu bunu söylüyor: koyu bloklar, aralarında ara sokak, ve
her bloğun üstünde bir su deposu — New York'u yukarıdan tanıtan şey tam
olarak o depolar.

### Işığında sarı yok

Öteki on üç yerin hepsinde bir tarafta sarı var: güneş, ampul, amber, altın
saat. Manhattan'da yok — gökyüzü nötr, aşağıdan gelen şey asfaltın grisi.
Şehri şehir yapan serinlik o, ve tek bir sayıyla (`bounce: #5a5f68`) geliyor.

### Beş nesne, ve beşinci kez aynı tuzak

Taksi, yangın musluğu, sosisli, tuzlu simit, metro tabelası.

Taksi oyunun dördüncü arabası, yani onu ötekilerden ayıran her şey
**yukarıdan** görünmeli: rengi (tek sarı araba), tavanındaki levha, kapıdaki
dama şeridi. Metro tabelasının levhası yere paralel değil hafif yatık — tam
dik olsaydı tepeden ince bir çizgi olurdu ve tabela diye bir şey kalmazdı.

Simidin tuz taneleri önce `rnd()` ile serpiliyordu ve oyun hiç açılmadı:
*"Cannot access '_seeded' before initialization"*. Şablonlar dosya
yüklenirken kuruluyor, `rnd()` çok daha aşağıda tanımlanıyor. Bu dosyada
**beşinci kez** aynı tuzak, ve her seferinde aynı belirti: beyaz ekran, hiç
açılmayan oyun. `scratchpad/holeboot.mjs` yine yakaladı.

Zaten rastgeleliğe gerek de yoktu: şablon bir kere kuruluyor ve tahtadaki
bütün simitler onun kopyası.

### Düzenler

**Pillars** (sütunlar caddenin iki yanındaki bina sırası) ve **Stairs**
(basamaklar yangın merdiveni). Orbit ve Happy Hour birer düzene düştü.

### Sayı yazıya çevrilirken yüzü geçti

Eşya sayısı 101 oldu ve `holerelease.mjs` "undefined-one" aramaya başladı:
sayı-kelime tablosu doksan dokuzda bitiyordu. Aynı şey yetmiş üçte de
olmuştu ve o zaman tablo uzatılmıştı — yani çözüm bir sonraki sınıra kadar
dayandı. Bu sefer sınır kaldırıldı, yüzler özyinelemeyle yazılıyor.

## Gold Coast: gökdelen, vahşi hayvan, spor araba

Kaan'ın şartı: "gökdelenleri ve vahşi hayvanları spor arabaları unutma."

Üçüncü şehir, ve üçü de aynı soruya başka cevap veriyor: bu kamera bu şehrin
**nesini** görür? Hollywood'da kaldırım, New York'ta cadde, burada meydan —
gökdelen var ama gökdelen yandan bir şey, yukarıdan görünen altındaki taş.
Zemin cilalı açık taş, üstünde altın yaldızlı sekiz köşeli yıldız deseni.

Mermerden ayrı bir doku, çünkü mermerin işareti **damar**: rastgele,
kıvrımlı, doğal. Buradaki desen tam tersi — ölçülü, tekrar eden, elle
çizilmiş.

Meydanın dışı ilk kez başka bir şehir değil: kum. Manhattan'ın dışı
binalardı, yani şehir devam ediyordu; burada şehir bitiyor.

### "O görüntü ne aq"

Beş nesnenin dördü ilk çizilişte kötüydü ve Kaan hepsini gördü: spor araba
sarı bir kutu, kaplan turuncu bir yay, deve kahverengi bir fıstık, şahin
kâğıt uçak.

Dördünün de hatası aynıydı ve ders tek cümleyle yazılabilir: **parçalar
yandan bakılarak yerleştirilmişti.**

* **Şahin.** Kanatlar koniydi ve koni kendi ekseni etrafında çevrilince iki
  kanat simetrik durmuyordu — biri öne, öteki yana bakıyordu. Artık kanat
  yassı bir elipsoit ve yalnızca Y ekseninde dönüyor: tek eksen, garanti
  simetri.
* **Kaplan.** Çizgiler gövdeden genişti ve yanlardan dolanıyordu; dolanan
  çizgi dizisi yukarıdan sarmal okunuyor. Çizgi artık gövdeden dar ve
  yalnızca sırtta.
* **Spor araba ve deve.** Bunlarda üç deneme de yetmedi, ve dördüncüde
  doğru şey yapıldı: **oyunun kendi çalışan nesnesine bakıldı.**

### Çalışanı ölç, uydurma

`sedan` ekranda iyi duruyor ve farkı ölçülebilirdi: sedan 1.5 x 3.1, benim
spor arabam 1.24 x 2.4. Aynı ekranda daha küçük bir gövdeye daha çok ayrıntı
(hava girişi, kaput çizgisi, beş kademe) konunca hepsi birbirine giriyor.
İkinci fark cam: sedanın camları açık mavi, benimki siyaha yakındı — koyu cam
yukarıdan gövdedeki bir delik gibi okunuyor.

`cow` da öyle. Oranları şunlar:

```
gövde     yassı ve derli toplu (0.72 x 0.66 x 1.05), uzun-ince değil
işaret    gövdenin üstüne yapışık yassı lekeler
kafa      önde ve alçak, gövde siluetinin dışında
bacaklar  kısa (0.56) ve gövdeye yakın (±0.26)
```

Benim devemde bacaklar 0.86 boyunda, ±0.4'te, ayakları ±0.6'daydı: siluetin
yarısı bacaktı ve ekranda tabure duruyordu. İneğin söylediği kural şu — bu
kamerada hayvanı bacak anlatmıyor, **gövdenin üstündeki işaret** anlatıyor.
İnekte leke, devede hörgüç.

Genel kural, üç şehrin sonunda: yeni bir nesne çizilirken önce oyunun aynı
türden **çalışan** nesnesi açılıp ölçüleri okunuyor. Sıfırdan uydurulan her
nesne küçük ve fazla ayrıntılı çıktı.

### Düzenler

**Diamond** ve **Spiral**. Önce Hourglass alınmıştı ve test düşürdü: listede
Diamond'ın hemen ardından geliyor, yani aynı yer arka arkaya iki bölümde
çıkıyordu. Çöl güneşi de fazla sertti — `holetheme.mjs` anahtar ışığın
sertleşmesine yalnızca Orbit'te izin veriyor, çünkü bu boyutta sert ışık her
küreyi yarı gölgede bırakıp çamura çeviriyor.

## "Grafikler kötü" — parlaklık mı, kenar mı?

Kaan rakibin arabasını bizimkinin yanına koydu: onlarınki yuvarlak,
gölgeli, hacimli; bizimki kutu. Sorunun ne olduğu belliydi, hangi sebepten
olduğu değil.

### Önce yanlış cevap: parlaklık

İlk tahmin ışıktı, ve teoride sağlamdı. Oyunun bütün malzemesi
`MeshStandardMaterial` ve o malzemenin yarısı yansıma; sahnede yansıyacak bir
şey (ortam haritası) olmayınca o yarı sıfır kalıyor. Ton eşlemesi de yoktu,
yani doğrusal değerler doğrudan ekrana yazılıyor ve parlak yerler kesiliyordu.

İkisi de eklendi: temanın kendi gök ve yer renginden üretilen bir ortam
haritası, artı ACES ton eşlemesi.

**Ekranda olan şey başka bir şey oldu: bütün palet soldu.** Kum krem rengine,
sarı araba açık sarıya, kırmızı meyve pembeye döndü. ACES parlak yerleri
yumuşatırken doygunluğu da alıyor ve bu oyunun rengi şeker rengi — alınacak
doygunluğu yok.

Geri alındı. Kaan'ın cevabı da aynı yeri gösteriyordu: *"parlak olmak zorunda
değil, grafikler daha gerçekçi olsun."*

### Doğru cevap: kenar

Eksik olan şey parlaklık değil **pah**tı. Keskin köşeli bir kutu bu ışıkta
tek bir düz renk oluyor: köşede ışığın değişeceği bir yüzey yok. Pahlı bir
kenar ince bir şerit hâlinde ışığı yakalıyor ve nesne yassı bir boyadan
hacimli bir şeye dönüyor.

`bevelBox(w, h, d, r)` eklendi: yuvarlatılmış dikdörtgen bir şekil, pahlı
uzatma. Parametre sırası `BoxGeometry` ile aynı, yani çağıran taraf hiçbir
şeyi ters çevirmiyor ve dönüşüm tek satırlık bir değiştirme oluyor.

İki ayrıntı ölçüyle yerleşti:

* Pah kalınlığı derinliğin dörtte birini geçemiyor. Araba camı gibi ince bir
  levhada pah levhanın kendisinden kalın olunca geometri içine dönüyor.
* Köşe yarıçapı ene ve boya göre kırpılıyor, yoksa 0.03 enindeki bir çubuk
  (ukulelenin teli) bozuluyor.

Beş araç dönüştürüldü (spor araba, sedan, taksi, üstü açık, kamyonet, oyuncak
araba) — 27 kutu. Şerit tahtalarının üçgen sayısı değişmedi (91 bin), çünkü
araçlar dev nesne ve tahtada bir-iki tane oluyorlar.

Kalan nesneler hâlâ kutu. `bevelBox` orada duruyor ve dönüşüm tek satır, ama
her nesnenin üçgen bedeli var: bir kutu 12 üçgen, pahlı hâli birkaç yüz.
Önce ekranda en çok görünenler dönüştürüldü.

## Üç şehir daha: Copacabana, Neon Night, Le Jardin

Kaan "büyük şehirleri sormadan bitir" dedi, ve kalıp artık kurulmuştu: yeni
bir yer = kendi zemini + kendi "tahta dışı" + beş-altı kendine ait nesne +
kendi ışığı + ilk turda bir düzen.

Üçünde de aynı soru soruldu: **bu kamera bu şehrin nesini görür?**

### Copacabana

Cevap en kolay burada, çünkü dünyanın havadan tanınan en iyi kaldırımı Rio'da:
siyah beyaz Portekiz taşından dalga. Deseni görmek için yukarıdan bakmak
gerekiyor — yerden bakan yalnızca taş görür, ve bu oyunun kamerası tam olarak
o yerde duruyor.

Dalga karo kenarında tam bir periyot tamamlıyor, yoksa her karonun başında
kırılır ve mozaik yerine fayans görünürdü. Taş da tam siyah değil koyu
kurşuni: gerçeği de öyle, ve tam siyah olsaydı deliğin ağzı zeminden ayırt
edilemezdi.

Nesneler: tukan, samba davulu, teleferik kabini, karnaval başlığı,
cavaquinho. İmzası karnaval başlığı — on dört renkli tüyden bir yelpaze, ve
tahtadaki en renkli şey.

### Neon Night

Oyunun tek gece teması. Tokyo'yu yukarıdan anlatan şey ne bina ne tabela,
ikisi de yandan; geriye kalan, yağmurdan sonra caddenin tabelaları
**yansıtması** — koyu asfaltın üstünde uzun pembe ve camgöbeği lekeler.

Manhattan da asfalt üstünde duruyor ve karışmıyorlar: orası gündüz ve kuru,
işareti beyaz bant; burası gece ve ıslak, işareti renk.

Işığı ters kurulu. Gökten gelen ışık yok, her şey tabeladan: anahtar ışık
oyunun en alçağı (0.5) ve pembe, dolgu ise en yükseği (0.6). Sebebi
oynanabilirlik — gece sahnesinde gölgeye düşen şey tamamen kayboluyor, ve bu
oyunda kaybolan meyve yenmeyen meyve demek.

Nesneler: torii, ramen kâsesi, maneki neko, otomat, kâğıt fener.

### Le Jardin

Paris'in havadan tanınan yeri bulvarları değil bahçeleri: açık bej çakıl,
tırmıkla taranmış çizgiler, dışında budanmış parter. Tırmık izi bu kamerada
dokunun tamamı — düz çakıl kumdan ayırt edilmiyor.

Nesneler: demir kule, kruvasan, kaldırım kafesi masası, sokak lambası,
makaron kulesi. Kule dört ayaklı ve ayaklar dışa açık, yani yukarıdan siluet
bir kare değil yıldız; çapraz kafes olmadan dört düz direk olurdu.

### On sekiz yerin bedeli: düzen başına bir tema

Yirmi dört düzen artık on sekiz yere dağılıyor, yani çoğu yer ilk turda bir
kez çıkıyor. `holetheme.mjs`'nin iki kuralı bunu zorluyor: her tema ilk turda
görünmeli, ve temalar arasındaki düzen farkı biri geçmemeli.

Alınan düzenler sebepli seçildi: **Wave** Copacabana'ya (adı zaten dalga),
**Chevrons** Tokyo'ya (kamalar neon şeritleriyle aynı yöne gidiyor),
**Pyramid** Paris'e (tek kelime: Louvre).

### Testin kendi cevabını eski sanması

Eşya sayısı 123 olunca `holerelease.mjs` düştü: desen sayısının (24)
komşularını tararken metindeki "One hundred and twenty-three things"
ifadesinin kuyruğunu — "Twenty-three things" — eski bir desen sayısı sandı.

Yüzleri yazmaya başladığımız anda kaçınılmazdı, çünkü her yüzlü sayı bir
onluk sayıyı kendi içinde taşıyor. Tarama artık "and" ile başlayan parçayı
atlıyor: "and" ile gelen bir sayı, daha büyük bir sayının kuyruğudur.

## Grand Bazaar: kilim

Yeni yer sırası Kaan'ın listesinden: önce İstanbul.

Zemini oyunun bu kameraya en uygun yüzeyi. Copacabana'nın mozaiği bile
desenini havadan gösteriyordu; kilim bir adım ötesi, çünkü bütün deseni
**yüzeyin kendisi** — üstünde duran hiçbir şeye ihtiyacı yok. Zaten yukarıdan
bakılmak için dokunuyor.

Desen üç katmanlı ve üçü de geleneksel: ortada baklava içinde çengeller,
çevresinde su yolu bordürü, köşelerde küçük baklavalar. Renkler kök boya —
kırmızı, lacivert, ekru, altın. Bordür karo kenarında yarım kalıp komşu
karoyla tamamlanıyor, yani tahta tek bir büyük kilim oluyor; yarım kalmasaydı
her hücrede ayrı bir halı görünürdü.

Dışı çarşının taşı, kubbeden süzülen ışıkta kalan gölge. Işığında dolgu
yüksek: kubbenin altında sert gölge olmaz, ışık her yerden gelir.

Eşyalar tahtayı değil **çarşıyı** anlatıyor, çünkü tahtayı zemin zaten
anlatıyor:

* **Simit** — donuttan ayıran şey burgusu, ve yukarıdan görünen tek doku o.
  On altı yarım simit halkası, üstünde otuz susam.
* **Çay** — ince bel iki koninin sırt sırta durmasından. Düz bir bardak çay
  bardağı değil.
* **Nazar boncuğu** — dört iç içe disk. Kenarındaki delik ve ip onu bir
  düğmeden ayırıyor.
* **Lokum tepsisi** — lokumlar küp, tepsi yuvarlak: yukarıdan dairenin içinde
  bir ızgara okunuyor.
* **Cezve** — gövde aşağı doğru genişliyor ve ağzı dar; sapı da siluetin
  dışına çıkan tek parça.

Hilal (Crescent) düzeni buraya geçti — Türk bayrağının şekli, ve yeni yerin
ilk turda görünmesi için bir düzen gerekiyordu. Copacabana'da Wave kaldı.

## Dokuz yer birden: dört durak, beş ülke

Kaan "hepsini sormadan bitir" dedi. Sıradaki dördü listeden — Resif,
Kolezyum, Lunapark, Mars — ve beş ülke: İskoçya, Hollanda, Meksika,
Hindistan, Mısır. Oyun on dokuz yerden **yirmi sekize** çıktı.

Her birinde aynı soru: bu kamera bu yerin nesini görür? Cevap her seferinde
zeminde, ve asıl iş orada.

### Zeminler

* **Resif** — zemin kum değil **canlı**: mercan kolonileri, aralarında açık
  kum. Koloni düz daire değil, üst üste binmiş beş yuvarlak; düz daire
  olsaydı benek olurdu.
* **Arena** — dövülmüş kum, üstünde iki şey: tırmık izleri ve arenanın
  çizili halkası. İkisi de yerde.
* **Lunapark** — damalı asfalt ve ampul sıraları. Oyunun ikinci gecesi, ama
  Tokyo'nun tersi: orada ışık uzaktaki tabeladan geliyordu, burada ampuller
  zeminin üstünde.
* **Mars** — kızıl regolit, kaya, ve üstünden bir şeyin geçtiğini söyleyen
  palet izi. Orbit istasyonun **güvertesiydi** — metal, perçinli, yapılmış;
  burası yüzey. İkisi de uzay ama biri iç mekân.
* **Tartan** — kilimle aynı aileden ama kurgusu başka: kilim motif, tartan
  **ızgara**. İki yönde aynı şerit dizisi geçiyor ve ikincisi yarı saydam,
  yani kesişimde renkler gerçekten karışıyor. Bütün doku tek bir diziden
  çıkıyor, o yüzden kod da bir dizi.
* **Lale tarlası** — havadan tanınan birkaç manzaradan biri, ve tanınma
  sebebi tam olarak yukarıdan bakılması: yerden bakan tarla görür, yukarıdan
  bakan renk şeritleri görür. Şeritlerin arasına toprak karığı konmasaydı
  tarla değil gradyan olurdu.
* **Talavera** — her karo aynı, ama köşe motifi çeyrek çeyrek çizildiği için
  dört karo birleşince beşinci bir çiçek kuruluyor.
* **Rangoli** — kilim dokunuyor, mozaik döşeniyor; rangoli **çiziliyor**:
  renkli toz, eşiğin önüne, her sabah yeniden. Ve tek amacı yukarıdan bakana
  görünmek. Bu kamera için üçüncü kusursuz zemin.
* **Hiyeroglif** — kumdan ayıran şey **oyma**. Düz bir taş zemin çölden
  ayırt edilmiyor; kazınmış sıralar onu yapılmış bir yer yapıyor.

### Kırk beş nesne

Her yere beş. Hepsinde aynı kural işledi — yukarıdan görünen ne varsa o
anlatır:

* **Deniz kaplumbağası** yüzgeçlerinden tanınıyor, kabuğundan değil: kabuk
  yukarıdan bir taş, yüzgeçler siluetin yarısı.
* **Ahtapot** sekiz kolunun yıldızı.
* **Sütun** başlığından: gövde yukarıdan bir daire, başlık ondan geniş.
* **Atlıkarınca atı** altın yelesi ve içinden geçen direğinden.
* **Keşif aracı** güneş panelinden — gövde bir kutu, panel gövdeden geniş.
* **Bayrağın** bezi sert ve yatay, çünkü Mars'ta rüzgâr bezi taşımaz;
  gerçeğinde de üstten bir çubukla geriliyor.
* **Kuzey ineği** kâkülünden, **yel değirmeni** dört kanadından,
  **piñata** yedi konisinden, **fil** sırtındaki süslü örtüsünden,
  **sfenks** nemes başlığından.

### Bir ad, iki nesne

Roma tolgasını `helmet` diye yazdım ve oyunun **uzay kaskı** o addaydı: ikinci
yazım onu sessizce ezdi, Orbit'in kaskı oyundan kalktı. Hiçbir şey patlamadı,
hiçbir şey görünmedi — `holetheme.mjs`'nin "her tema yalnızca var olan
nesneleri istiyor" kuralı yakaladı. Roma tolgasının adı artık `galea`.

### Otuz dört düzen, yirmi sekiz yer

Dokuz yeni yerin her biri ilk turda görünmek zorunda, yani dokuz düzen el
değiştirdi. Seçimler sebepli:

```
Lens     → Resif        Star     → Meksika (piñata yıldızı)
Ring     → Kolezyum     Whirl    → Hindistan (rangolinin sarmalı)
Cogs     → Lunapark     Pyramid  → Mısır
Dial     → Mars         Lattice  → İskoçya (tartan zaten ızgara)
Comb     → Hollanda (tarak dişleri = tarla şeritleri)
```

Dağılım 6 yer iki düzenli, 22 yer tek düzenli (34 = 6x2 + 22x1) — testin
izin verdiği en geniş aralık. Sondan başa dönerken bile aynı yer arka arkaya
çıkmıyor.

## Beş lig ve bir kupa gecesi

Kaan'ın isteği: beş büyük lig, içlerinde o liglerin takımları ve lig kupası,
ayrıca Şampiyonlar Ligi.

### Önce kısıt

Gerçek kulüp adı, arması ve lig logosu **tescilli**, ve oyun mağazada
yayında. Bunları koymak kaldırma talebiyle biter. Ayıran şey olarak **renk ve
biçim** kaldı — ikisi de serbest: her ligin kupası başka siluette, atkısı o
tribünün renginde, yanındaki iki nesne o ülkenin maç gününden.

Ve ilk yazışta tam buraya düşüldü. Kısıtı yazıp hemen altına
"La Liga Sun", "Serie Notte", "Bundes Wall", "Ligue Bleu" adları konmuştu:
birincisi doğrudan tescilli bir ad, ötekiler markayı çağrıştıran türevleri.
Kural şuydu ve ikinci kez yazılıyor — **ülke adı serbest, lig adı değil.**
Hepsi `Matchday <ülke>` oldu.

### Altı saha, altı biçme deseni

Bir stadı tanıtan her şey — tribün, çatı, tabela, kalabalık — **yandan**
bakılınca görünüyor. Yukarıdan görünen tek şey sahanın kendisi ve üstündeki
desen. İşin şansı şu: o deseni bahçıvan zaten tam bu açıdan bakılmak için
çiziyor.

```
İngiltere  dama            Almanya  baklava (iki yönde çapraz)
İspanya    çapraz bant     Fransa   dikey bant + tebeşir çizgisi
İtalya     iç içe yay      Kupa     biçilmiş yıldız + ışık havuzları
```

Match Day (düz enine bant) altısının hiçbiri değil ve öyle kalıyor: o,
futbolun kendisi; bunlar ligler.

Kupa gecesi oyunun ikinci projektör sahnesi. Işığı Neon Night'ınkiyle aynı
mantıkta kuruldu: anahtar ışık beyaz ve tepeden, dolgu yüksek — gece
sahnesinde gölgeye düşen meyve kayboluyor, ve kaybolan meyve yenmeyen meyve.

### Otuz nesne, ve altı kupa tek fonksiyondan

Kupaların hepsi aynı parçalardan kuruluyor (`kupaYap`): kaide, boyun, kâse,
iki kulp. Ayıran şey yalnızca oranlar — İngiltere'ninki uzun ve kapaklı,
İspanya'nınki geniş ve alçak, İtalya'nınki ince boyunlu, Fransa'nınki
altıgen, Almanya'nınki hiç kupa değil bir **kalkan**, kupa gecesininki
ötekilerin hepsinden iri ve kulpları kocaman.

Elle altı kez yazmak, altısını da birbirine benzetmenin en kolay yoluydu.

Kulplar her birinde var ve sebebi tek: yukarıdan bir kupayı bir kadehten
ayıran şey onlar, ve siluetin dışına çıkan tek parça.

### Kupa gecesi bir final

İlk yazışta Cup Night ötekilerden yalnızca **zeminiyle** ayrılıyordu: aynı
süpürme, başka bir çim deseni. Oysa adı bir maç değil bir final söylüyor.

Kolos (tahtanın öbür ucundaki, ancak tarlanın yarısı süpürülünce açılan
devasa parça) yalnızca patron bölümlerindeydi ve patron **onda bir** geliyor;
Cup Night ise düzen sırasından 9. bölüme düşüyor, yani ikisi hiç
çakışmıyordu. Şimdi o temanın bölümlerine de kolos konuyor (hepsine değil —
şartlar aşağıda), ve oradaki kolos meyve değil **kupanın kendisi**: süpür,
büyü, kupayı al, bölüm bitti.

Prop bir tık iri konuyor (`COLOSSUS_R * 1.12`), çünkü kupa dar ve uzun —
aynı yarıçapta bir karpuzun yanında küçük duruyordu. Yutma kapısı yine `r`den
okunuyor, yani görüntü büyüdü, oynanış değişmedi.

Bir de bu kolosun **para birimi** kupanın kendisinden geliyor (`vis.currency`),
yoksa ekranda kupa yutulup "🍉 +9" yazıyordu.

#### Hangi bölüm final: iki şart daha, ikisi de ölçüyle

**Tahta ızgara olmalı.** `buildField`, bulmaca/resim/şerit tahtalarında
`placeColossus`u hiç çağırmıyor — o üçünün tahtası bir meyve tarlası değil.
Bu şart yokken 48. bölüm (Cup Night, bulmaca tahtası) rozetinde "FINAL"
diyordu ama ortada kupa yoktu.

**Görev olmamalı.** Patron bölümü ile görev bölümü tasarım gereği hiç
çakışmıyor: biri onda bir, öteki onuncunun beşincisi. Final tema üzerinden
hesaplandığı için o güvence kendiliğinden kalkıyordu, ve bu tahmin değil:
iki bin bölüm tarandı, ilk çakışma **415**'te (devler görevi), sonra 545
(rush) ve 1125 (sipariş).

Neden önemli: saat tahtayı **süpürmekten** çıkıyor, kolosu açacak kadar
büyümekten değil. "Bütün muzları ye" diyen bir bölümde muzlardan biri ancak
tarlanın yarısı süpürülünce açılan bir kupaysa, saat o işi hiç saymıyor —
45. bölümün geçilememesi tam bu cinsten bir hataydı. Oyuncunun 415. bölüme
varması ihtimal dışı; kural yine de kodda duruyor, çünkü ihtimal dışı olan
şey bir gün desen sırası değişince ihtimal dahiline giriyor.

Şart `!missionKindFor(n)` diye yazıldı, üç ayrı kontrol olarak değil:
`missionKindFor` bulmaca bölümüne de 'puzzle' diyor, yani bulmaca ayrıca
yazılmıyor.

Testi de elle yazılmış üç bölüme bakıyor (415, 545, 1125), çünkü
`holeboss.mjs`'in 1..120 taraması hiçbirini görmüyor ve "çakışma yok" diye
geçerdi.

#### İki şart doğruydu ve bir turun finalini birden siliyordu

Yukarıdaki iki şart yerinde: kupa ızgara olmayan tahtaya konamıyor, görev
bölümüne de konmamalı. Ama ikisi birlikte sormadıkları bir soru bırakmış —
*"o bölüm elenirse o turda final kim?"*

Cevap: kimse. Cup Night turda **bir kez** geliyor; elli beş desen, elli dört
tema ve turda üç yer kayma, yani her turun tam bir bölümü 'ucl'. O bir bölüm
resim, şerit, sipariş ya da bulmaca tahtasına denk gelirse `isFinalLevel`
hayır diyor ve turun tamamı — elli beş bölüm — finalsiz geçiyor.

Ölçüldü (`holeboss.mjs`, "en az iki Cup Night ızgara tahtası — **1 / 2**"):
ilk 120 bölümde Cup Night'lar 10 ve 88, ve 88 bir bulmaca tahtası
(`n % 10 === 8`). Yani 56-110 turunun finali yok. **Kaan'ın kaydı 90'ın
üstünde**: oyunun rozetinde FINAL yazdığı şeyi o tur boyunca bir kere bile
görmedi.

Test bunu söylüyordu ve satır bir süredir "1 / 2" yazıyordu. Düşen bir
ölçümü "eşik sıkı" diye okumak ile "özellik ölü" diye okumak arasındaki
fark bu: ikisi de aynı satır.

**Çözüm temayı kaydırmak, takvimi değiştirmek değil.** Finalin doğal yeri
kullanılamıyorsa tema, turun içinde ileriye doğru ilk kullanılabilir bölümle
**takas** ediliyor (`finalTakasi`). Görev, sipariş, resim, şerit ve bulmaca
sırası yerinde kalıyor — oyuncu onları sayıyor, ve `n % 10 === 8` diyen on
yer aynı şeyi söylemeye devam ediyor. Kayan tek şey iki bölümün teması: 88
bulmacasını koruyor, 89 final oluyor.

Tur başına bir kez hesaplanıp saklanıyor: bölüm listesi her bölüm için tema
soruyor ve her soruda elli beş bölüm taramak listeyi gözle görülür
yavaşlatırdı.

Bir de ikinci bir kopya kapatıldı. Tema formülü iki yerde yazılıydı —
`themeIdForLevel` ve `themeForLevel` — ve ikisi aynı sayıyı veriyordu, ta ki
biri değişene kadar. Kaydırma yalnızca birine eklenseydi oyun şu ikisini
aynı anda söylerdi: rozet "FINAL", tahta bulmacanın temasında, ve ortada
kupa yok. `themeForLevel` artık formülü taşımıyor, `themeIdForLevel`e
soruyor; ikisinin ayrıldığı tek yer günlük koşu ve o yukarıda ayrılıyor.

#### Ve altıncı kez aynı tuzak

"Hangi bölüm final" sorusunun cevabı bölüm numarasında değil: tema tur
ilerledikçe kayıyor, yani numaradan hesaplanması gerekiyor
(`themeIdForLevel`). İlk yazışta o fonksiyon doğrudan `PATTERNS`'i okudu ve
oyun **hiç açılmadı**: bölüm listesi boot sırasında bütün bölümler için
buraya uğruyor, `PATTERNS` ise o satırdan çok sonra kuruluyor —
*"Cannot access 'PATTERNS' before initialization"*.

Bu dosyada altıncı kez, ve altısını da `scratchpad/holeboot.mjs` yakaladı.
Çözüm `_patternsReady` bayrağı: `PATTERNS.sort(...)`'un hemen ardından
açılıyor, o ana kadar final bölümü yok sayılıyor. Liste her bölüm
değişiminde yeniden çiziliyor, yani oyuncunun gördüğü ilk listede bile 🏆
yerinde oluyor.

Testi (`holeboss.mjs`) numaraya değil tema **adına** bakıyor ve iki yönlü:
her Cup Night bölümünde kolos kupa, **ve** her patron bölümünde kolos hâlâ
meyve. Tek yönlü olsaydı "her kolos kupa" haline gelmiş bir hata da geçerdi.

#### Ve "her onuncu bölüm" diyen iki test

Kolos artık iki yerden geliyor, ama iki test onu hâlâ bölüm numarasından
tanıyordu:

- `holeboss.mjs`, "kolos varsa patrondur" diyordu ve 9. bölüm final olunca
  düştü.
- `giants.mjs`, kolos bölümlerine daha geniş bir bant veriyor (kolos tasarım
  gereği tarla süpürülene kadar açılmıyor) ve o bandı `lvl % 10 === 0` ile
  seçiyordu. 9. bölümde ölçtüğü "en geniş dev" artık kupa, yani %78 çıktı ve
  normal bandın üst sınırı %50.

İkisi de aynı şekilde düzeltildi: sorulan şey bölüm numarası değil, **tahtada
kolos var mı** (`fruitHoleBoss().boss`).

#### Bir de tohumsuz bir tablo

`holeboss.mjs`'in ilk tablosu tohum vermiyordu ve ölçtüğü oran her koşuda on
puan kayıyordu: 60. bölüm bir koşuda %88, bir başkasında %97 — ve sınır %96.
Yani test, kodda hiçbir şey değişmeden arada bir düşüyordu ve düştüğünde
hiçbir şey anlatmıyordu.

Artık her bölüm üç tohumla kuruluyor ve **en kötüsü** yazılıyor. Tek tohum
ölçümü sabitlerdi ama yayılımı da saklardı; sınıra ne kadar yakın olduğumuz o
yayılımda görünüyor — ve görünen şu: 60. bölüm %85–%90 ile sınırın dibinde.
Bu finalden gelmiyor, eski bir patron dengesi; kayıt burada dursun.

### Ölçek artık doldu

Otuz dört düzen, otuz dört yer — her yere **tam bir tane**. Bu, testin izin
verdiği en uç nokta: her yer ilk turda görünmek zorunda ve aralarındaki fark
biri geçemez, yani 34'ün 34'e bölünmesinden başka dağılım kalmadı.

Yeni bir yer eklemek artık önce yeni bir **düzen** yazmayı gerektiriyor.

## Hedef kartları

Oyunun en büyük oynanış değişikliği. Bölüm artık "tarlayı süpür" demiyor,
**"şunlardan şu kadar topla"** diyor.

### Nereden geldi

Kaan sordu: rakip delik oyunlarında işleyiş nasıl? İki ayrı cevap çıktı.

**Hole.io**'da bölüm yok — maç var. İki dakika, bir şehir, ve puan "yüzde
kaçını yuttun". İlerleme maçın içinde.

**All in Hole** (Homa, 2023; 24M indirme, ~$131M IAP) bölümlü, ve işleyişi
şu: üstte **hedef kartları** var, tahtadaki her şeyi değil kartta yazan
nesneleri topluyorsun. İlk yüz bölümde 190 farklı hedef nesnesi kullanmışlar.
Üstüne beş can, bonus bölümler ve Royal Match'ten alınmış bir meta.

Bizde kart yalnızca **sipariş görevinde** vardı, yani onda bir bölümde.
İlk yüz bölümün 81'i "tarlayı süpür" diyordu.

### Neden kart

Süpürme bölümü oyuncuya bir **liste** veriyor, kart bir **hedef** veriyor.
Aradaki fark, tahtanın geri kalanının artık iş değil **araç** olması: kartın
istediği karpuzu yutacak kadar büyümek için yoldaki çileği yiyorsun. Boyut
kapısı zaten oyunun kuralıydı; kart ona bir sebep veriyor.

Sipariş görevi zaten tek kartlık bir hedefti. Bu onun genelleştirilmiş hâli
— ve makinenin çoğu hazırdı: `tourSeconds`, `orderStops`, ilerleme çubuğu.

### Nerede var, nerede yok

Yalnızca **görevi olmayan ızgara tahtalarında**. Resim, şerit ve bulmaca
tahtalarının kendi kuralı var ve o kural tahtanın kendisinden geliyor: bir
mantar resmini yarım bırakmak resmi bozuyor. Görev bölümlerinin de kendi
hedefi var; ikisi üst üste binseydi bölümün iki ayrı bitiş şartı olurdu.

Kart sayısı bölümle açılıyor: 4'e kadar bir, 10'a kadar iki, sonra üç. Üç
kartla başlayan oyuncu üst satırda üç sayı okumak zorunda, oysa ilk bölümün
işi kontrolü öğretmek.

Kart tahtadaki o meyvenin **üçte ikisini** istiyor (0.62). Tamamını isteseydi
kart bir süpürme emri olurdu, yalnızca rengi seçilmiş hâli; üçte iki tahtayı
gezdiriyor ama son üç çileği aratmıyor — kaybedilen zamanın çoğu o son üçte
geçiyor.

### Saat yeniden türetildi

Bu değişikliğin en tehlikeli tarafı. Kartlar tahtanın yarısını bile
istemiyor; süpürme saati verilseydi her bölüm üç yıldızla biterdi ve ödüllü
"+15 saniye" reklamının bir anlamı kalmazdı. O hata bu oyunda bir kez yapıldı
ve README'de duruyor: *"42-82% spare everywhere"*.

Kartın saati siparişinkiyle aynı modelden: o türün duraklarının turu
(`tourSeconds`), istenen paya göre kısaltılmış. Modelin bilinen kör noktası
var — oyuncu kartları sırayla değil **iç içe** topluyor, yani gerçek yol bu
toplamdan kısa — ve payı `CARD_SLACK` taşıyor. Geç turların %28 sıkıştırması
kart bölümünde uygulanmıyor, sipariş bölümündeki sebeple: kartın saati zaten
o tahtaya özel bir tur ölçümü, kaba bir üst sınır değil.

### Arayüz

Kartlar üstte, ortada, yan yana. Her kartın noktası oyundaki meyvenin **kendi
rengi** — emoji değil, çünkü oyundaki çilek ile emojinin çileği aynı kırmızı
değil ve oyuncu ikisini eşleştiremiyor. Karpuzun arayüz rengi ayrı tutuluyor
(`uiBase`): içi çilek gibi kırmızı ve iki kırmızı nokta ayırt edilemiyor —
bu kural sayaçlar için zaten yazılmıştı.

Sağ üstteki tek rozet kart varken gizleniyor: iki ayrı sayaç iki ayrı hedef
demek.

Saat bitince ekran kalanı tek tek yazıyor ("12 strawberry, 4 banana left"),
çünkü oyuncunun yeniden denerken bilmesi gereken şey bu.

## Tarihsel yerler

Kaan'ın isteği: tarihsel şeyler. Sıra: 🏰 Şato, 🤠 Vahşi Batı,
🏴‍☠️ Korsan Koyu, 🐉 Yasak Şehir, 🦕 Jura, 🐆 Tikal.

### Önce listeden bir tane çıktı

İlk sırada **Akropolis** vardı ve yazılmadan önce düştü: sütunu (`column`),
defne tacı (`laurel`), amforası (`amphora`), miğferi (`galea`) ve kalkanı
(`scutum`) zaten The Arena'da duruyor. İki yer aynı nesnelerle kurulsaydı
oyuncu ikisini tek yer sanırdı — yeni bir yerin işi yeni bir şey göstermek.
Valley of Kings (Mısır) da aynı sebeple listede yok. Yerine Tikal geldi.

### Her yer bir düzen istiyor

`holetheme.mjs` şunu ölçüyor: hiçbir yer ötekilerden bir düzen fazla ya da
eksik görünmesin. Otuz dört düzen otuz dört yere tam bir tane düşüyordu,
yani yeni bir yer eklemek önce yeni bir **düzen** yazmayı gerektiriyor.
Bir tarihsel yer şu beşiyle birlikte geliyor: düzen, zemin dokusu, tahtanın
dışı, en az dört nesne, ve kendi ışığı.

### Şato

Düzen **Keep**: kare sur, dört köşede kule, ortada iç kale, aralarında boş
hendek. Üç bölge üç ayrı meyve, yani süpürme sırası tahtadan okunuyor —
önce sur, sonra kuleler, en son iç kale.

İki ölçü düzeltildi, ikisi de resme bakınca:

- **Kuleler duvardan ayırt edilemiyordu.** Merkezleri 0.74'teydi, yani
  tamamen surun içinde kalıyorlardı. Kuleyi kule yapan şey duvar hattından
  **çıkması**; merkez 0.88'e alındı ve dördü de dışarı taştı.
- **İç kale küçücüktü ve tahta 576 parçaydı** (ızgara sınırı 600). Sur
  inceltildi (0.58-0.9 yerine 0.66-0.88), iç kale genişletildi (0.26 → 0.32):
  411 parça, ve ortadaki yapı artık bir yapı gibi duruyor.

Sur tahtanın dikdörtgenini takip ediyor, kare değil. Gerçek bir kare, 13
sütunluk tahtanın enine sığardı ama boyunda ortada küçük kalırdı —
Piramit'in başına gelen tam bu (bkz. "Yamuk olmayan üç tahta").

Zemin **bailey**: çimen, ortasından geçen aşınmış toprak yol, iki kenarında
kaldırım taşı. Tek renk bir yeşil Match Day'in sahasından ayırt edilemezdi.
Dışı **battlement**: koyu taş blok ve mazgal dişleri — tahtanın bittiği yerde
boş bir zemin değil bir **engel** başlıyor.

Altı nesne (`greathelm`, `kiteshield`, `swordstone`, `catapult`, `torch`,
`kingcrown`) ve hepsi aynı sınavdan geçti: yukarıdan ne olduğu anlaşılıyor mu.
O yüzden siluete çıkan parça hep yatay — miğferin tepesi değil siperliği,
kılıcın ucu değil balçağı, kalkan da dikili değil **yatık** duruyor.

### Vahşi Batı

Düzen **Horseshoe**: bir yay, iki ucu kalın topuk, ve boyunca çivi delikleri.
Açık uç tahtanın **alt** kenarına, yani deliğin doğduğu yana bakıyor —
oyuncu nalın içinden giriyor ve süpürme kendiliğinden bir tur oluyor. Açık uç
yukarı baksaydı tarla oyuncunun arkasında kalır, ilk hamle boş zemine bakmak
olurdu. (Bloom'un yaprağının yönü de aynı sebeple çevrilmişti.)

Çivi delikleri renkle yazılıyor: yay boyunca düzenli aralıklarla başka bir
meyve. Nalı bir yaydan ayıran şey onlar ve bu işi tek başına renk yapıyor —
tahtada iki hücreyi boş bırakmak, yukarıdan delik değil kopukluk okunurdu.

Zemin **hardpan**: kurumuş, çatlamış toprak ve bir kenarında tahta kaldırım.
Çatlaklar rastgele çizilmiyor, bir ızgaranın hücrelerinden geçiyor: rastgele
hatlar yukarıdan çizik gibi okunuyordu, oysa kuruyan çamur **kapalı
parçalara** ayrılıyor ve gözün tanıdığı şey o parçalar. Dışı **mesa**: kızıl,
katmanlı kaya. Avlunun dışı duvardı; kasabanın dışı hiçbir şey.

**Silah yok ve olmayacak.** Oyun mağazada "Everyone" derecesinde ve bir
altıpatlar o dereceyi tartışmaya açar. Kaybettiren bir sınır da değil: bir
kasabayı kasaba yapan şeyler zaten araba, fıçı, at nalı ve tabela. Altısı
şunlar — `wagon`, `cowskull`, `sheriffstar`, `horseshoe`, `watertower`,
`goldpan`.

### Korsan Koyu

Düzen **Anchor**: halka, gövde, stok ve iki kol. Çapayı bir haçtan ayıran şey
stok, bir haçı çapa yapan şey de alttaki kavis — ikisi de eksikse tahtada
duran şey artı işareti oluyor, ve ilk yazışta tam öyleydi.

İki düzeltme, ikisi de resme bakınca:

- **Kollar yaydı, öbek okunuyordu.** İki dairenin arasındaki bir bant olarak
  yazılmıştı; 13 sütunluk tahtada bir yayın iki ucu birbirine fazla yakın
  kalıyor. Parabol (`0.62 - 0.55 · nx²`) o işi tek satırda yapıyor ve
  ortada alçak, uçlarda yukarı kalkan temiz bir **U** veriyor.
- **Stok gövdeden ayırt edilemiyordu.** Yarı kalınlığı 0.1'di, yani iki
  satır. 0.19 oldu.

Zemin **shipdeck**: kalafatlanmış güverte ve pirinç pusula gülü. Güverte tek
başına Indoors'un parkesinden ayırt edilemezdi. Dışı **harbour**: gece
denizi — plajın turkuvazından başka bir şey olması gerekiyordu, yoksa koy
plajın devamı gibi okunurdu.

### Yasak Şehir

Düzen **Gate**: iki direk, iki kiriş, kalkık köşeli saçak. Kapı olduğunu
söyleyen şey **arasındaki boşluk**. Saçak tahtanın enini aşıyor ve kenarda
kırpılıyor; gerçek bir paifang da çatısıyla ayaklarından geniş, ve kırpılan
uç yukarıdan "devam ediyor" diye okunuyor.

Zemin **courtstone**: gri döşeme, dört taşta bir ejderha madalyonu. Madalyon
seyrek, çünkü her taşta olsaydı zemin meyveyle yarışan bir gürültüye
dönerdi — kaldırımın işi yeri söylemek, tahtayı okumak değil. Dışı
**rooftile**: yeşil sırlı kiremit sıraları.

### Jura

Düzen **Track**: üç parmaklı bir ayak izi. Bir yerin tarihsel olduğunu
söylemenin en kısa yolu, ve yukarıdan bakan biri onu başka bir şey sanmıyor.

Parmaklar doğru parçasından çiziliyor. İlk ölçüde uçları ±0.66'daydı ve iz
dikey bir öbek gibi duruyordu; ±0.8'e açılıp inceltilince üç parmak ve
aralarındaki boşluk göründü.

Zemin **ashfield**: volkanik çamur, eğrelti fosilleri, kül lekeleri. Vahşi
Batı'nın hardpan'iyle aynı fikir değil — orası **çatlıyor**, burası
**basılıyor**. Dışı **lavaflow**, ve oyunun ışık veren tek dışı: tahtanın
dışı o yerin ne olduğunu söylüyor, ve burada söylenecek şey "oraya gidilmez".
Koyu bir taş bunu söylemiyor, akan bir şey söylüyor.

### Tikal

Düzen **Ballcourt**: iki uzun duvar, uçlarında genişleyen alanlar, duvarların
ortasında birer halka. Yukarıdan bir **I**, ve Maya'dan kalan en tanınır
plan. Halkalar boş bırakılıyor: duvarın ortasındaki delik sahanın kuralını
söyleyen şey, doldurulsaydı duvar düz bir bant olurdu.

Zemin **junglestone**: ormanın aldığı taş. Yasak Şehir'in avlusu da taş
döşeme ve ikisi birbirine benzemek zorunda değil — orası **süpürülmüş**,
burası bırakılmış, ve farkı söyleyen şey yosun. Dışı **rainforest**: üst üste
binmiş yaprak katmanları.

Jaguar'ın benekleri **halka** biçiminde ve her yerinde; Dubai'nin kaplanından
ayıran şey bu, orası çizgili ve çizgiler yalnızca sırtta.

### İki hata, ikisi de testten döndü

- **`segDist` iki kere yazıldı.** Track'in parmakları için bir yardımcı
  yazıldı ve aynı isimde bir fonksiyon dosyada zaten vardı (bulmaca
  tahtasının meyve ayıklaması). Sonuç: *"Identifier 'segDist' has already
  been declared"*, ve oyun hiç açılmadı. Dosyada iki yüzden fazla nesne ve
  kırk düzen var; bir yardımcının zaten yazılmış olup olmadığına **bakmak**,
  yazmaktan ucuz. `holeboot.mjs` yakaladı, ve o fonksiyonun yorumu artık iki
  çağıranı da anlatıyor.
- **Vahşi Batı'nın güneşi sertti** (0.86). Kural dosyanın en eski
  derslerinden: anahtar ışık yükseltilmiyor, çünkü sert bir anahtar ışık her
  küreyi ikiye bölüp meyveyi çamura çeviriyor — bu boyutta gölge ayrıntı
  değil kir. Çölü çöl yapan şey güneşin **rengi** ve dolgunun düşüklüğü.
  0.78 oldu; `holetheme.mjs` yakaladı.

### Yeni düzen listenin ortasına giriyor

Sona eklenen düzen turun son bölümü oluyor: Keep önce 35. bölüme düştü, yani
yeni yer oyuncunun ancak orada göreceği bir şey olurdu. 17'ye alındı.

Araya girmek öteki düzenlerin bölüm numaralarını kaydırıyor, ve resim (3, 13,
23, 33), şerit (6, 16, 26, 36) ve bulmaca (18, 28, 38) tahtaları bölüm
**numarasından** seçiliyor — kayan bir düzen onlardan birinin altında kalıp
ilk turda hiç görünmeyebilir. Ballcourt ilk yazışta 33'e düştü ve tam bunu
yapıyordu; 34'e alındı.

Yerin kendisi yine de görünüyor: zemin, nesneler ve ışık desenin
**temasından** geliyor, tahtanın türünden değil. Kaybolan şey yalnızca şekil.

Altısının son yeri: Keep 17, Horseshoe 22, Anchor 27, Gate 31, Ballcourt 34,
Track 35.

### Elle yazılmış bir bölüm numarası eskiyor

`holeboss.mjs`'in finali sınayan bölümü üç bölüm numarası taşıyordu — 415,
545, 1125 — ve onlar "görevle finalin çakıştığı yerler" diye taranıp
bulunmuştu. Altı düzen eklenince üçü de başka bir yere düştü: tema döngüsü
düzen sayısına bağlı, yani **yeni bir düzen bütün numaraları kaydırıyor.**
Test o gün geçmişti ve bugün ölçtüğü şeyi ölçmez hale gelmişti.

İkinci yazış "çakışan bir bölüm bul" dedi ve o da düştü: kırk düzenle ilk yedi
yüz bölümde çakışma **yok**. Bulunamaması bir hata değil, ama test onu hata
sayıyordu.

Doğrusu tümel bir kontrol oldu: ilk iki yüz bölümde hiçbirinde görev ile kolos
bir arada değil. Bugün boşuna geçiyor ve öyle olması gerekiyor — yarın sıra
kayıp bir çakışma doğarsa kupanın oraya konmadığını bu satır söyleyecek.

Bir de gerçek bir değişiklik çıktı: **60. bölüm artık hem patron hem final.**
Onda bir ile tema döngüsü çakışabiliyor ve orada kolosun kupa olması doğru;
testin "patronun kolosu meyvedir" satırı Cup Night'ı dışarıda bırakacak
şekilde düzeltildi.

### Sayılar mağaza metninde elle tutulmuyor

`holerelease.mjs` desen ve eşya sayısını **oyundan** okuyup metinde arıyor,
ve iki yönlü: doğru sayı yazıyor mu, ve komşu sayılardan hiçbiri kalmamış mı.
Bu turda ikisi de düştü ve ikisi de haklıydı — 34 düzen 40 oldu, 203 eşya
239. Eşya sayısını elle saymaya kalkıştım (`T.x = {` satırlarını sayarak) ve
235 buldum: dört eksik, çünkü altı lig kupası tek bir yardımcıdan
üretiliyor ve o satırlar öyle yazılmıyor. Doğru sayı testin okuduğu sayı.

## Dört ülke daha

Kaan "ülkelere Hindistan falan da ekle" dedi. Hindistan zaten vardı —
🪔 **Rangoli**, fil, baharat tepsisi, çay semaveri, tabla ve kandille.
Olmayanlar eklendi: 🦒 **Savanna**, 🪆 **Red Square**, 🦅 **Nazca**,
🦘 **Outback**.

### Zürafa deseni: üç deneme

Savanna'nın düzeni (**Patches**) ötekilerin hiçbirine benzemiyor. Kırk üç
düzenin hepsi ya boş tahtaya şekil çiziyor ya dolu tahtadan şekil kesiyor;
bu ikisi de değil — tahta dolu kalıyor ve yalnızca **derzleniyor**.

İlk iki deneme başarısız oldu, ikisi de aynı sebepten. Gürültünün bir seviye
eğrisi kâğıt üstünde kapalı eğrilerden oluşuyor, yani eşiğin yakınındaki ince
şeridi boşaltınca kapalı parçalar kalmalı. Ama `blob` ikinci bir yüksek
frekanslı katman taşıyor ve o katman hücre çözünürlüğünde eğriyi paramparça
ediyor: tahtada leke değil **serpinti** çıktı. Ölçeği büyütmek de kurtarmadı,
çünkü sorun büyüklük değil kenarın sürekli olmaması.

Üçüncüsü Voronoi (`patchAt`), ve o tanımı gereği veriyor: her hücrenin bir
merkezi var, her nokta en yakın merkeze ait, iki merkezin ortası kenar.
İki en yakın merkez arasındaki fark küçükse sınırdasın. Merkezler düzgün
ızgaradan sapmalı, yoksa desen petek oluyor.

Kenar genişliği 0.62'yken tahta 606 parçaydı — ızgara sınırı 600. 0.9 oldu:
457, ve derzler de artık görünüyor.

### Soğan kubbe, kondor, bumerang

- **Onion** (Kızıl Meydan): tambur, üstünde şişip sivrilen kubbe, tepede haç.
  Kubbeyi yarım küreden ayıran şey **bel** — aşağıda daralıp tekrar
  genişlemesi. İlk ölçüde kubbe tamburdan yalnızca 1.5 kat genişti ve dar
  tahtada ince duruyordu; tambur daraltıldı, kubbe şişirildi. Burgular renkle
  yazılıyor, çünkü gerçek kubbe de böyle boyanıyor.
- **Condor** (Nazca): iki uzun kanat, kısa gövde, yelpaze kuyruk. Geoglifin
  kendisi zaten yukarıdan bakılmak için çizilmiş — bu oyunun kamerası da
  orada. Kanatlar 0.15 kalınlıkta ince kalıyordu, 0.18 oldu ve uçları
  tahtanın kenarına kadar uzatıldı.
- **Boomerang** (Outback): iki kol ve geniş bir açı. Açı dar olsaydı tahtada
  duran şey bir **V** olurdu; bumerangı bumerang yapan şey kollarının
  açıklığı.

### Birbirine benzemesi gereken ama benzememesi gereken şeyler

Dört yerin üçü, zaten var olan bir yere tehlikeli biçimde yakın. Ayıran şey
her seferinde **tek bir ayrıntı** oldu:

| Yeni | Yakın olduğu | Ayıran şey |
|---|---|---|
| Savanna otu | Match Day çimeni | Ot tutam tutam, arasından toprak görünüyor |
| Kızıl Meydan parkesi | Yasak Şehir avlusu | Kare taş değil, **yay yay** dizilmiş taş |
| Kremlin suru | Şato suru | Mazgalın tepesi düz değil **çatallı** |
| Outback kumu | Vahşi Batı toprağı | Orada çıplak ve çatlak, burada her yerde ot |
| Okaliptüs | Akasya | Tacın yönü: biri sarkıyor, öteki düz disk |
| Nazca çizgileri | Vahşi Batı araba izi | Geoglif **dosdoğru**, iz eğri |

### Ve bir sayı daha eskidi

`holerelease.mjs` desenleri sayarken ilk **40** bölümü tarıyordu. Kırk dört
düzen olunca "44 desen var (40)" diye düştü — ölçtüğü şey değil, kendi
penceresi eksikti. Pencere artık oyundan okunuyor: bir tur kaç bölümse o
kadar. Aynı dosyada mağaza sayıları zaten oyundan okunuyordu; sayı elle
yazıldığı her yerde eskiyor.

## Yamuk tahta

Kaan "bir kaç bölüm yamuk duruyor" dedi. Hangileri belli değildi, ve otuz
dört tahtayı tek tek açıp bakmak bir cevap değil bir tur: gözle bakınca her
tahta biraz yamuk görünüyor.

### Önce ölçü, sonra bakış

"Yamuk" iki sayıya çevrildi (`fruitHoleSpread`, `scratchpad/holeyamuk.mjs`):

- **kayma** — parçaların ağırlık merkezi tahtanın merkezinden ne kadar uzak,
  tahtanın yarı ölçüsüne oranla.
- **kapsama** — parçaların sığdığı kutu tahtanın kaçta kaçı.

Üç tur (1-34, 35-68, 69-102) tarandı. Sonuç: **tek bir tahta** gerçekten
yamuktu.

Bir de bakılan bir test yazıldı (`scratchpad/holesheet.mjs`): bütün düzenler
yukarıdan çekilip ffmpeg ile tek sayfaya diziliyor. Sayı nerede olduğunu
söylüyor, sayfa neye benzediğini.

### Bloom

29. bölüm: 143 parça, ağırlık merkezi tahtanın yarı boyunun **%59'u** kadar
kaymış, tahtanın üçte ikisi çıplak zemin. Ekranda görünen şey buydu.

Sebep bir satırdı:

```js
empty: (ring, turn) => ring > 1.5 + 5 * Math.abs(Math.sin(turn * Math.PI * 5)),
```

Çiçeğin yarıçapı **beş buçuk halka** — sabit bir sayı. Tahta ise bölümle
birlikte büyüyor. Üstelik kutupsal desenler tahtanın ortasına değil **deliğin
etrafına** kuruluyor ve delik tahtanın bir ucunda doğuyor: dışarı kadar
gitmeyen bir kutupsal desen zorunlu olarak bir uçta öbek kalıyor. Öteki üçü
(Orbits, Cogs, Dial) hiç sınır koymuyor, o yüzden tahtayı dolduruyorlar.

Üç şey değişti:

1. **Erişim tahtadan okunuyor.** `polarCells` kaç halka sığdığını
   `polarReach`e yazıyor; Bloom yaprağını ona göre uzatıyor. Aynı ölçek
   `stack`, `type` ve `big` eşiklerine de taşındı — yoksa şekil büyür ama
   üstündeki her şey eski boyunda kalır.
2. **Yaprak inceltildi** (üs 3). Uzayan şekil 143'ten 647 parçaya çıkmıştı ve
   ızgara için konan 600 sınırını aştı. Uzayan bir şekli sınırın altında
   tutmanın yolu onu kısaltmak değil inceltmek — üs 2'de 647, 2.4'te 603,
   3'te 547.
3. **Faz kaydırıldı** (`BLOOM_FAZ`). Beş yaprak tek sayı, yani çiçek ancak
   bir eksende simetrik olabiliyor, ve fazsız hâlde o eksen yataydı: kayma
   0.32. Kaydırınca bir yaprak tam tahtanın öbür ucuna bakıyor, öteki dördü
   ikişer ikişer eşleşiyor — kayma 0.02.

İlk faz denemesi +0.05'ti ve yaprağı **aşağı**, yani deliğin arkasına
çevirdi: uzun yaprağın yarısı tahta dışında kaldı, üst çeyrek boş. İşaret
ters yazılmıştı. Bir de negatif faz `Math.floor((turn + faz) * 5) % 5`
ifadesini eksiye düşürdü, `ID[-1]` undefined verdi ve tahta kurulurken
patladı — `+ 1` ile toplandı.

### Ve asıl yamuk olan şey: benim fotoğraflarım

Kaan bunu üç kez söyledi ve ben üç kez **oyunda** aradım. Dördüncüde doğru
soruyu sordu: *"attığın o fotolarda bazıları yamuk duruyordu."*

Oyun düz. Ölçüldü: ızgaranın satırı ekranda tam 0.00°, sütunu 90.00°, tahtanın
dönüşü sıfır (`fruitHoleLean`). Yamuk olan, ona gösterdiğim karelerdi — her
yeni yer eklenirken çekilen `city-*.png` dizisinin hepsi 10-15 derece yatık.

Sebep: **Play'e basmıyordum.** Menü bir diorama ve dönüyor
(`fieldGroup.rotation.y += dt * 0.12`). `fruitHoleProbe` + `fruitHoleStartLevel`
tahtayı kuruyor ama oyunun durumunu değiştirmiyor, yani döngü hâlâ menüde
olduğunu sanıyor ve kare çekilene kadar geçen yarım saniyede tahtayı
döndürmeye devam ediyor.

Oyunun kendisinde bu hata yok: `buildField` dönüşü sıfırlıyor ve yanındaki
yorum tam bunu anlatıyor ("without this the board starts rotated by however
long you sat on the menu, so the rows run diagonally"). Mağaza görselleri ve
TikTok klipleri de düz, çünkü `make-shots.mjs` ve `make-clips.mjs`
`#playBtn`'e basıyor.

### Klip adayını çekmeden önce ölçmek

Bir klip denemesi bu konteynerde yirmi dakikayı geçiyor: araç kaydı
başlatmadan önce bölümün on altı saniyesini oynuyor ve 720×1280 kare
SwiftShader'da saniyeler sürüyor. Üç deneme hakkı var, yani tutmayan bir
kimlik bir saat yiyor — `tulip` iki kez böyle gitti.

`scratchpad/holeklipaday.mjs` tahtayı kuruyor, **hiç oynamıyor** ve
saniyeler içinde tahtanın sabit gerçeklerini yazıyor: düzen, tahta türü
(şerit/resim/bulmaca tahtasına engel yerleşmiyor) ve hangi engelden kaç
tane var. Eşikleri aracın kaynağından okuyor, ikinci kez yazmıyor.

İlk koşuda listeyi değiştiren şey çıktı:

| bölüm | düzen | engeller |
|---|---|---|
| 54 | Dial | çamur 3 · mancınık 1 |
| 37 | Comb | çamur 3 · silindir 1 |
| 49 | Boomerang | çamur 3 · rüzgâr 1 |
| 51 | Key | mancınık 1 · silindir 1 |

Üçü tek engelli sanılıp silindir/mancınık/rüzgâr vaat ediyordu, oysa
üçünde de **üç çamur** var — ve aracın kendi notu zaten "tek olanlar
kliplerde sürekli kadraj dışında diye düştü" diyordu. Üçü çamura
çevrildi; `academy` (Key) tek engelli kaldığı için düzen klibi.

Betiğin söylemediği bir şey de var ve bunu kendi çıktısında yazıyor:
"dev boyu" sütunu tahtanın **ilk** hâli, yani deliğin en küçük olduğu an.
Araç o şarta on altı saniye oynadıktan sonra bakıyor ve delik o sürede
büyüyor. İlk yazılışı "ilk bakışta uygun: yok" diye bir satır basıyordu
— ölçmediği bir şey hakkında karar veren bir satır, ve bu deponun en
sevmediği şey.

Kusur aracın yokluğundaydı: bu kare her seferinde elde, tek kullanımlık bir
betikle alınıyordu ve her seferinde aynı satır unutuluyordu. Artık
`scratchpad/holeshot.mjs` var, Play'e basıyor **ve** çekmeden önce açının
sıfır olduğunu doğrulayıp değilse gürültüyle düşüyor.

İkinci ders: sayfaya dizilen küçültülmüş kareler de yalan söylüyor. Zemin
çizgileri (yaya geçidi, biçilmiş çim, kum sıraları) yarı boyuta inince kırılıp
çapraz görünüyor — yani aranan hatanın taklidini üretiyor. Bir kere ben de ona
kandım ve olmayan bir eğikliği "gördüm". Sayfa nereye bakılacağını söyler;
karar tam boy karede verilir.

### Yamuk olmayan üç tahta

Ölçüm önce üç tahtayı daha işaretledi ve üçü de **doğru** çıktı:

- **Piramit** yukarıdan bir kare: 13 sütunluk tahtada 13 satır, yani 34
  satırlık bir tahtada dikeyde 0.35 kapsama. Uzatmak onu piramit olmaktan
  çıkarırdı.
- **Mercek** iki dairenin kesişimi; eninde 0.54 olması merceğin kendisi.
- **Hilal**in kütlesi kalın tarafına yatıyor (0.31); hilali hilal yapan şey o.

Üçü de **ortalanmış** — boş kalan yer kenar payı, yamukluk değil. Sınırlar bu
yüzden gevşetildi ve gerekçesi testin içinde yazıyor: aranan şey "şekil
tahtadan küçük mü" değil, "şekil bir uca yığılmış mı".

## Bildirim

Oyunun tek geri çağırma yolu, ve hiç yoktu. Oyuncu oyunu kapattığı an haberi
kesiliyordu: günlük meydan okuma gece yarısı değişiyor, giriş serisi
kırılıyor, günlük görevler sıfırlanıyor — hiçbiri kimseye ulaşmıyordu.
Raftaki rakiplerin hepsinde var.

`@capacitor/local-notifications@8.3.1`, Capacitor'ın **birinci parti**
eklentisi (`@capacitor/core >=8.0.0`, biz 8.5'teyiz) — Play Games'te
yaşadığımız terk edilmiş paket riski yok. Sunucu ve hesap gerekmiyor:
bildirim cihazda zamanlanıyor, oyunun "tamamen çevrimdışı" tasarımına
dokunmuyor.

**Günde bir, o kadar.** Casual oyunların çoğu bunu abartıp sessize
aldırıyor, ve sessize alınan bir uygulamanın geri dönüşü yok.

| Ne zaman | Ne yazıyor |
|---|---|
| Serisi var | `Day 6 streak` — bugünkü tarla bekliyor, seriyi sürdür |
| Serisi yok | `Today's field is up` — yeni günlük meydan okuma |

**İzin üçüncü bölümden sonra isteniyor.** Android 13+ bildirim için çalışma
anında izin soruyor ve ne zaman sorduğun kabul oranını belirliyor: ilk
açılışta soran oyun reddediliyor, ve Android ikinci reddi kalıcı sayıyor —
bir daha soramıyorsun. Üçüncü bölümden sonra soran oyun, oyuncunun oyunu
zaten sevdiği bir anda soruyor. Reddedilirse bir daha hiç sorulmuyor.

**Bugün oynayana bugün bildirim gitmiyor.** Zamanlama her bölüm sonunda
yeniden kuruluyor; oyuncu o gün oynadıysa bildirim yarına kayıyor. Bugün
oynamış birine akşam "tarlan hazır" demek oyuna değil bildirime karşı tepki
üretir.

Her kurulumdan önce eskisi iptal ediliyor — yoksa her açılış bir bildirim
daha ekler.

**Gelmeyen oyuncu: 3. ve 7. gün haberi, dönüş hediyesi (1 Ocak 2027).**
Günlük haber bir kez düşüyor; ondan sonra, etkinlik yoksa, oyun susuyordu.
Ve uzun aradan dönen oyuncu en küçük günlük ödülü alıyordu (210), çünkü
seri 1'e dönüyor. Şimdi son açılan günden 3 ve 7 gün sonra 19:00'da
"Hediyen hazır" gidiyor, ve üç gün ya da daha uzun gelmeyen, yokluğu kadar
günün serisi gibi ödeniyor: 3 günde 330, 7 ve üstünde 570. 570 her gün
gelenin 7. gün aldığıyla aynı, yani mağazanın dengesi değişmiyor.
Alınmayan hediye ertesi gün küçülmüyor. Günde bir haber kuralı aynı:
etkinliğin ilk gününe denk gelen atlanıyor. Ölçümü `holedonus`, alınan
hediye `return_gift` olayıyla sayılıyor.

**Ölçen dosya `scratchpad/holenotif.mjs`.** Bildirimin gerçekten düşmesi
Android'in işi ve buradan görülemez; ölçülen şey eklentiye **ne
gönderdiğimiz**. Testin 4. bölümü ilk yazışımda kendi kurduğu durumu
ölçemiyordu: seriyi 2000 yılının tarihiyle tohumlamıştım, `ensureDaily()`
açılışta onu 1'e düşürüyordu. Dünün tarihiyle tohumlanınca doğru ölçüyor.

## Puan istemi

Raftaki her rakip 4.69 ile 4.89 arasında ve 17 binden 170 bine oy toplamış:

```
Hole Em All: Collect Master   4.89 / 47k     ~2.3M indirme/ay
Hole Em All: Black Hole       4.87 / 150k    ~750k
Hole Stars (Moon Active)      4.69 / 17k     ~760k
All in Hole (Homa Games)      4.76 / 170k    ~570k
Fruit Hole – Juicy Jam        4.53 / 360     ~30k
```

Bizde sıfır oy vardı ve oyuncudan puan isteyen hiçbir yer yoktu. Puan hem
sıralamayı hem mağaza sayfasındaki dönüşümü etkiliyor, yani oy istememek
indirmeyi de kaybettiriyor.

**70'ten itibaren kart Google'ın kendisi** (`@capacitor-community/in-app-review`):
oyunun içinde açılıyor, oyuncu yıldıza basıp devam ediyor. Öncesinde kendi
penceremiz vardı; "Rate" oyuncuyu oyundan çıkarıp mağaza sayfasına atıyordu
ve başlığı "Enjoying Peelo?" idi.

[Google'ın kuralları](https://developer.android.com/guide/playcore/in-app-review):
karttan önce soru yok ("beğendin mi?" dahil), kart bir düğmeye bağlanmıyor,
sık istenmiyor. Kartın gösterilip gösterilmediğini Google söylemiyor;
`rate_ask` olayı yalnızca istendiğini sayıyor.

Ne zaman: canlanma kullanılmadan **üç yıldızla** biten bir bölümden 2.6
saniye sonra, en erken **beşinci bölümde**, iki istek arası en az **otuz
gün**. Aynı ekranda bildirim izni soruluyorsa, ×2 reklamı yükleniyorsa ya da
oyuncu ekrandan çıktıysa istenmiyor ve hakkı yanmıyor. Kart açılamazsa
(internet yok) otuz gün baştan başlamıyor. Eski pencerede "Rate"e basmış
oyuncuya bir daha sorulmuyor.

Kart ağdan geç gelirse yeni başlayan bölümün üstüne açılabiliyor; sayfa
gizlenmediği için saat işlerdi, o yüzden odak kaybında oyun duruyor.

Telefonda denemek için uygulama Play'den kurulmuş olmalı; teşhis perdesindeki
"PUAN KARTI" bölümü isteğin gidip gitmediğini yazıyor.

**Ölçen dosya `scratchpad/holerate.mjs`.**

## Üst uçta duvar var mı — yok

`tier()` her 19 bölümde süreyi %7 kısıyor, %28'de duruyor. Birinci bölümde
bulduğumuz şeyin bir eşi diğer uçta olabilir diye ölçüldü:

```
bölüm 20 (tier 1)  acemi 47.3s kaldı   orta 68.9s
bölüm 44 (tier 2)  acemi 13.4s         orta 45.0s
bölüm 58 (tier 3)  acemi KAYBETTİ %64  orta 30.6s
bölüm 77 (tier 4)  acemi KAYBETTİ %98  orta 35.7s
bölüm 96 (tier 5)  acemi  9.4s         orta 28.2s
```

Değişiklik yapılmadı. Acemi tier 3'te kaybetmeye başlıyor, ama buradaki
"acemi" her üç hamlesinden birini rastgele yapan biri; 58. bölüme gelmiş
kimse öyle oynamıyor. Orta seviye en sıkı ayarda bile 28-45 saniye artırarak
bitiriyor — yani kazanılamayan bir bölüm yok.

İki sınır: her hücrede tek koşu var ve simüle oyuncu rastgele, yani sayılar
gürültülü — 96'nın 77'den kolay çıkması bunu gösteriyor, zorluk tier'dan çok
desene göre oynuyor. Ve 77'de acemi **%98'de** kaybetmiş; tek örnek, ama his
olarak en kötü sonuç, bir daha görülürse bakmaya değer.

## Aynı şekil, ikinci turda başka bir yerde

19 desen döngüyle geliyor, ve tema desenin içine yazılı — Pyramid kumsalda,
Blocks teknoloji mağazasında. Bu ilk tur için doğru: hangi şeklin nereye ait
olduğu elle seçilmiş. Ama sonucu şu: **20. bölümde oyuncu her yeri görmüş**
oluyor, 44'te her yeri iki kez.

Birinci turdan sonra tema artık dönüyor. Ölçüldü:

```
Pyramid    bölüm  1 Beach  →  bölüm 20 Snow Day  →  bölüm 39 Happy Hour
Bubbles    bölüm  5 Indoors → bölüm 24 Drive-In  →  bölüm 43 Beach
```

Kayma tur başına 3, ve 3 ile 10 aralarında asal olduğu için on tur boyunca
hiçbir desen aynı temayı iki kez görmüyor. 19 × 10 = 190 birleşim, tek bir
yeni varlık üretmeden.

Asıl kazanç zemin rengi değil: **nesneler temanın havuzundan okunuyor**, yani
Pyramid kara taşındığında içine kardan adam, iglo ve şeker kamışı düşüyor;
Bubbles arabalı sinemaya taşındığında burger, patates ve pizza. Yer gerçekten
değişiyor.

İlk tur bilerek dokunulmadan bırakıldı — oyunun ilk izlenimi o kürasyon.

(Desen sayısı o ölçümden sonra 24'e çıktı. Tema kayması 3 ve 10 tema
olduğundan aynı mantıkla çalışıyor; aşağıdaki iki ekleme 24'e göre.)

### Tema dönüyordu, tahta dönmüyordu

Tema kayması bir şeyi çözmüyordu: **tahtanın şekli** ikinci turda birebir
aynıydı. 25. bölüm yine Pyramid'di, aynı teraslar, aynı yerde. Kalan tek
fark %7 daha kısa süreydi, ve kimse süreyi görmüyor — şekli görüyor. Yani
oyunu 25. bölüme kadar getiren oyuncu, tam da elde tutulmaya değer oyuncu,
orada "bunu gördüm" diyordu.

İki ekleme var, ve ikisi ayrı işi yapıyor:

**1. Tahta çevriliyor.** Desenin fonksiyonlarına hücrenin kendi indisi yerine
çevrilmiş indisi veriliyor — hücre yerinde duruyor, şekil aynalanıyor.
Maliyeti iki çıkarma, yeni bir düzen yazmak yok. Üç çevirme sırayla geliyor
(sol-sağ aynası, ön-arka aynası, yarım tur), dolayısıyla bir düzen ancak
dördüncü turda kendine dönüyor: 96 bölüm.

Ayna simetrik bir tahtada hiçbir şey değiştirmez, ve bu tahmin edilecek bir
şey değil — ölçüldü (`scratchpad/holeloop.mjs`, desenin kendi cevabından
imza çıkarıp karşılaştırıyor):

```
mirrorX  20/24 düzende tahtayı değiştiriyor
mirrorZ  23/24
half     23/24
hiçbirinden etkilenmeyen: Orbits
```

Orbits'in `empty` ve `type` fonksiyonları yalnızca halka numarasına bakıyor,
açıya değil — açıyı yansıtmak şeklini değiştirmiyor. (Devlerinin yeri yine de
değişiyor: `big` açıyı okuyor.) Test bu listeyi iki yönlü tutuyor: yeni bir
düzen sessizce sabitlenirse de, Orbits bir gün değişmeye başlarsa da düşüyor.

Izgarada ayna bir eşleme olduğu için dolu hücre sayısı birebir korunuyor, ve
test bunu sınır olarak kullanıyor: değiştiyse indis tahtanın dışına taşmış
demektir. Kutupsalda korunmuyor, sebebi ölçüldü — halkalar tahtanın
dikdörtgen kenarında kesiliyor, yani daire tam değil, ve açıyı yansıtmak
kesilen yerle dolu yeri takas ediyor (Whirl 630 → 528). Bu desenin kendi
şekli, ama sınırsız da değil: dörtte birden fazla boşalıyorsa test düşüyor.

**2. Sıra kayıyor.** Çevirme simetrik tahtalarda yetmediği için 25. bölümün
yine Pyramid olmaması ayrıca sağlanıyor: tur başına 7 kayma. 7 ile 24
aralarında asal, yani hiçbir tur bir düzeni atlamıyor — sıra değişiyor,
kadro değişmiyor. Test her turda 24 düzenin hepsinin göründüğünü sayıyor.

```
 25 | tur 2 | mirrorX | Rings
 49 | tur 3 | mirrorZ | Whirl
 73 | tur 4 | half    | Bloom
 97 | tur 5 | none    | Wave
```

**Tur ekranda yazıyor.** Düzen adının önüne `LOOP 2 ·` geliyor. Aynı ismi
ikinci kez gören oyuncunun "hata mı" değil "ikinci tur" diye okuması için;
tekrar, tekrar olduğu söylendiğinde ilerleme olur.

Günlük koşu yine dışarıda, yukarıdaki sebeple: `tier()` oyuncunun bölümünü
okuyor, çevirme günlüğe de işleseydi 12. bölümdeki oyuncuyla 44. bölümdeki
oyuncu aynı gün farklı tahta görürdü. `holedaily.mjs` bunu zaten ölçüyor —
karşılaştırdığı iki profilden biri 44. bölümde, yani ikinci turda.

Bir de sayfayı hiç açtırmayan bir tuzak çıktı: tur etiketi için `tier()`
çağrılıyor, `tier()` desen listesini okuyor, ve o listeyi kuran satır
dosyanın çok altında. Etiketi tazeleyen fonksiyon açılışta bir kez oradan
geçiyor, o an liste henüz yok, ve oyun hiç açılmadan düşüyor. Etiket artık
tahta kurulmuşsa yazılıyor.

**Günlük meydan okuma da dışarıda, ama bu ikinci denemede oldu.** İlk sürüm
"günlüğe dokunmuyorum" varsayıyordu; günlük tarla da aynı yoldan geçiyor ve
`tier()` oyuncunun bölümünü okuyor, yani 12. bölümdeki oyuncuyla 44.
bölümdeki oyuncu aynı gün için farklı tema, farklı nesne, farklı tarla
görüyordu. Oyunun günlük için verdiği tek söz buydu.
`scratchpad/holedaily.mjs` iki koşunun tarla özetini karşılaştırıyor ve
yakaladı — `dailyRun` artık en başta eleniyor.

## Sipariş bölümleri 📋

Yirmi dört düzenin hepsi aynı işi istiyordu: tarlayı süpür. Düzen **tahtanın
şeklini** değiştiriyor, yapılan işi değiştirmiyor — ve tur çevirmesi de
(yukarıda) şekli değiştiren bir şey, işi değil.

Görev bölümleri işi değiştiriyor. Dört tip var ve sırayla geliyorlar — 5
sipariş, 15 devler, 25 rush, 35 mayın, 45 sipariş… — yani iki görev arası on
bölüm ve aynı tip kırk bölümde bir.

Bulmaca bu sıranın içinde değil, kendi sayacında (18, 28, 38…); sebebi aşağıda,
"Bulmaca bölümleri" başlığında.

Sipariş: bölüm tarlanın tamamı bittiğinde değil, **tek bir meyvenin hepsi**
yendiğinde bitiyor. Rota bambaşka — süpürmek yerine bir
rengi kovalamak, ve yoldaki öteki meyveler yalnızca büyümek için.

Sonu 5 olan bölümler: 5, 15, 25… Patronla (her onuncu) hiç çakışmıyor ve iki
sipariş arası on bölüm. Menüde, bölüm listesinde ve üst satırda 📋 ile
işaretli; kuralı ipucu satırı söylüyor, yani yeni bir ekran açmıyor.

### Saat: süpürme modeli burada yanlış cevap veriyor

Oyunun saati `sweepSeconds()` ile veriliyor ve o model **alanı** ölçüyor:
tarlanın tamamı, delik genişledikçe hızlanarak. Sipariş bölümünde oyuncu boş
bölgeleri atlayıp hedeften hedefe düz gidiyor, yani ölçü alan değil **yol**.

Ölçüldü (`scratchpad/holeorder.mjs`, gerçek tarlada en yakın komşu turu):

```
tek bir meyvenin hepsini toplama turu    5-34 sn
bölümün süpürme saati                  113-148 sn
```

Yani sipariş süpürme saatiyle verilseydi altıda bir sürede biterdi: her koşu
üç yıldız, hiçbir koşu kaybedilemez, "+15 saniye" reklamının anlamı yok.

### Hedef meyve sayıya göre seçilmiyor

Bir türden çok olması yolun uzun olması demek değil — hepsi bir köşede
olabilir. İlk kural "tarlanın dörtte birine en yakın tür"dü ve tur süresini
5.1 ile 33.9 saniye arasında bıraktı, yani altı kat: aynı görev bir bölümde
sprint, ötekinde gezinti.

Dört türün turu da ölçülüp **hedefe (25 sn) en yakın olanı** seçiliyor. Bu tek
başına yayılmayı 6 kattan 4 kata indiriyor (6.4-28.2 sn). Kalan iki uç,
Pillars ve Bloom, tarlanın kendisi küçük olduğu için daha uzun bir tur
sunamıyor; onlar için 30 saniyelik bir taban var.

(Bloom'un tarlası o zaman 143 parçaydı ve **yamuk olduğu için** küçüktü —
bkz. "Yamuk tahta". Artık 547. Taban yine duruyor, çünkü Pillars için hâlâ
gerekli ve bir tabanın gereksiz yere devreye girmesi zarar vermiyor.)

### Kat sayı kopyalanmadı, ölçüldü

İlk hâli süpürmenin katsayısıydı (2.6). `scratchpad/holeorderplay.mjs` sipariş
bölümlerini sahte saatle gerçekten oynuyor — otomatik oyuncu hedef meyveye
gidiyor, yutamadığı bir hedefe denk gelince büyümek için en yakın meyveye
sapıyor. İlk ölçüm:

```
 blm | hedef | saat | kullanılan | yıldız
   5 |    46 |   60 |       27.2 |    3
  15 |    63 |   56 |       19.3 |    3
  25 |    65 |   45 |       21.5 |    3
```

Saatin %36-45'i kullanılmış, üçünde de üç yıldız — yani kaybetmek mümkün
değil. 2.0'a çekildi.

### Tur modeli deliğin ağzını bilmiyordu

İkinci ölçümde yayılma hâlâ genişti: bot bir bölümde saatin %50'sini,
ötekinde %29'unu kullanıyordu. Sebep modeldeydi — tur her hedef meyveye tek
tek uğruyor, oysa **büyümüş bir delik bir geçişte yan yana üçünü birden
alıyor**. Yani model sıkışık tahtalarda gerçeğin iki katını söylüyor, seyrek
tahtalarda isabet ediyordu; ölçüdeki imza tam olarak buydu.

Birbirine 2.2 birimden yakın meyveler artık tek durak. 2.2, deliğin bölüm
ortasındaki ağzı (taban 0.55, tavan 2.75); sabit, çünkü saat tahta kurulurken
veriliyor ve deliğin o an nerede olacağı bilinmiyor.

Düzeltmeden sonra, aynı katsayıyla (2.0):

```
 blm | hedef | saat | kullanılan | kalan | yıldız
   5 |    57 |   41 |       18.3 |  22.7 |    3
  15 |    71 |   35 |       19.6 |  15.4 |    2
  25 |   109 |   29 |       15.1 |  13.9 |    3
  35 |    32 |   33 |       15.9 |  17.1 |    3
  45 |   126 |   33 |       16.9 |  16.1 |    3
```

Kullanım %45-56 aralığına oturdu (önce %29-50) ve bir bölüm iki yıldıza
düştü. Kalan pay bot ile insan arasındaki fark: bot kusursuz dönüyor, hiç
duraksamıyor ve yanlış meyveye gitmiyor.

Nesneler sayılmıyor: "bütün muzları ye" diyen bir görevde sulama kabı muz
değil, ve oyuncu ona bakıp muz saymaz. Günlük koşuda sipariş yok, sebebi
yukarıdaki tur çevirmesiyle aynı.

### Birleştirme öbeği yuttu

Kaan 45. bölümü geçemedi: 105 muzun 62'sini alabildi ve saat bitti. Model o
tahtada **108 muzu yedi durak** sayıyordu.

Bir üstteki düzeltme — yan yana duranlar tek durak — meyve tipleri tahtaya
serpilirken doğruydu: bir hücrede aynı tipten iki-üç şey oluyordu, üstü
kalanı deliğin ağzı örtüyordu. Dizilişin düzensizliği giderilirken tipler
gürültü alanından okunmaya başladı ve aynı tip **öbek öbek** durur oldu.
Birleştirme öbeğin tamamını tek durağa indirdi: 17 saniyelik tur, 33
saniyelik saat, ve gerçekte 108 parçalık bir süpürme.

Durak artık kaç parça yuttuğunu taşıyor ve tur, ilkinden sonraki her parça
için yarım birim ödüyor (ızgara hücresi 1.05, deliğin ağzı bölüm ortasında
iki sıra kadar).

Yan etkisi: hedef meyveyi seçen kural (turu 25 saniyeye en yakın tür) artık
bir öbeğin gerçek bedelini görüyor ve tahtadaki en sıkışık türü seçmiyor.

### Katsayı 2.0 değil 3.0

Öbek düzeltmesinden sonra 85. bölüm kaybetmekten geçmeye döndü ama 205 hâlâ
bitmiyordu. Ölçüm için bota **sınırsız saat** verildi ve bölümü bitirmesi
için gerçekten gereken süre okundu. Model ile gerek aynı koşudan, çünkü tahta
her koşuda yeniden kuruluyor:

```
 blm | verilen saat | gereken | oran
   5 |      52      |  20.0   | 2.60
  45 |      51      |  31.4   | 1.62
  85 |      48      |  40.3   | 1.19
 125 |      35      |  23.2   | 1.51
 165 |      40      |  18.9   | 2.12
 205 |      34      |  38.4   | 0.89   <- kusursuz bot bile yetişmiyor
```

İki şey üst üste biniyordu. Tur modelinin gerçeğe oranı 0.7 ile 1.6 arasında
oynuyor, yani 2.0 katsayı bu salınıma bile yer bırakmıyor — köşeyi kaçıran,
büyümek için sapan bir insana hiç bırakmıyor. Üstüne geç turlarda saat ayrıca
%28 kısılıyordu.

Katsayı 3.0 oldu ve geç tur kısıtlaması sipariş bölümüne uygulanmıyor: o
kısıtlama `sweepSeconds() * 2.6`'nın —kaba bir üst sınırın— yağını almak için
var, siparişin saati ise o tahtadaki hedef meyvelerin ölçülmüş turu ve
alınacak yağı yok.

Sonuç:

```
 blm | verilen saat | gereken | oran
   5 |      74      |  20.2   | 3.66
  45 |      74      |  18.1   | 4.09
  85 |      91      |  39.3   | 2.32
 125 |      76      |  17.7   | 4.29
 165 |      79      |  41.2   | 1.92
 205 |      70      |  28.3   | 2.47
```

En kötü tahtada bot saatin %52'sini kullanıyor, en iyisinde %23. Sipariş
bölümü yine de sıradan bir bölümden sıkı: aynı tahtanın görevsiz saati
124-152 saniye, siparişinki 64-74.

### Üçüncü tip: ⏱ Rush

İlk iki görev **ne yiyeceğini** değiştiriyor. Üçüncüsü **ne kadar
durabileceğini**: saat 12 saniyede başlıyor, yenen her meyve 0.35 ekliyor,
tavan 30 saniye. İş yine tarlayı süpürmek ama tempoyu tahta değil oyuncu
belirliyor — duran kaybediyor.

Eşik aritmetikten çıkıyor: saniyede 1 saniye harcanıyor, 0.35 × (saniyedeki
meyve) kazanılıyor, yani **saniyede ~3 meyve** başa baş. Altında saat eriyor,
üstünde doluyor.

Tavan olmasaydı geç safhada saat yüz saniyeye çıkardı ve bölüm sıradan bir
süpürmeye dönerdi.

Ölçüm (`scratchpad/holeorderplay.mjs`, iki rush bölümü):

```
 blm | hedef | bitti mi | kalan saat | yıldız
  25 |   197 | bitti    |  22.0 / 30 |    3
  55 |   388 | bitti    |  23.8 / 30 |    3
```

Ve ölçümün gösterdiği, tasarlanmayan ama doğru olan şey: **gerilim bölümün
sonunda.** Bot koşunun ortasında saati tavana dayıyor, sonlara doğru tarla
seyrekleşince saat beslenmeyi bırakıyor ve düşmeye başlıyor. Yani rush'ın zor
yeri son otuz meyve.

İki şey de saatin şekli yüzünden yanlış ölçüyordu:

* **Yıldızlar** bölümün başlangıç saatine bakıyordu. Rush'ta saat 12'de
  başlayıp tavana tırmandığı için oran hep 1'in üstündeydi — her koşu üç
  yıldız. Artık tavana göre: hiç sıkışmadan geçen üç, son saniyede yetişen bir.
* **Testin kare bütçesi** "saat + 5 saniye"ydi. Rush'ta saat, bölümün ne kadar
  süreceğini değil ne kadar durabileceğini söylüyor; bot tarlanın üçte ikisini
  yemişken bütçe bitti ve test "bitirilemedi" dedi. Saat o sırada tavandaydı.

### Görevlerin ödülü

Başarım listesi görevleri görmüyordu: oyun on bölümde bir görev veriyor, ama
on altı hedefin hiçbiri onlara bakmıyordu. Üç basamak eklendi ve sayılar
seyrekliğe göre seçildi — görev on bölümde bir geldiği için "10 görev" yüz
bölüm demek:

```
📋 Order up        1 görev bitir              →  beşinci bölümü bitiren herkes
🧾 Regular        10 görev bitir              →  ~yüz bölüm
🍉 Heavy lifting   5 dev bölümü temizle       →  ~doksan bölüm
```

Görev bölümleri ayrı sayılıyor, bölüm sayacına karışmıyorlar: karışsalardı
"on görev bitir" ile "on bölüm bitir" aynı şey olurdu.

`holeawards.mjs` yeni hedefleri kendiliğinden ölçüyor ama bir yeri elle
güncellemek gerekti: test "her hedef en uç durumda tamamlanıyor mu" diye
bakarken o uç durumu kendisi kuruyor, ve yeni sayaçlar orada yoktu. Yani yeni
hedefler ulaşılamaz göründü ve test düştü — doğru davranış.

Sayaçların gerçekten arttığını tablo göstermiyor; onu `holeorderplay.mjs`
ölçüyor: bölümü oynayıp bitiriyor, sonra sayaca bakıyor. Artmayan bir sayaç
ekranda hedefi sonsuza kadar 0/10'da tutar ve hiçbir hata vermez.

### Açılışta düşen oyun

Bu iş çalışırken üçüncü kez aynı tuzağa düşüldü, ve bu sefer oyuncuya
çıkacaktı: sipariş görevi **tarla kurulurken** hesaplanıyor, hesap deliğin
hızını okuyor, hız ise dosyanın en sonunda `const` ile duruyordu. Tarla ise
sayfa açılırken kuruluyor. Sonuç: kaydı 5. bölümde olan herkes için oyun
açılmıyordu — yükleme perdesi hiç kalkmıyordu.

Birinci bölümde açılıyordu, çünkü orada görev yok. Yani her zamanki deneme
(yeni profil, birinci bölüm) bunu göremezdi.

`scratchpad/holeboot.mjs` artık bu çizgiyi tutuyor: oyunu sıradan bir
bölümde, sipariş bölümünde, patron bölümünde, ikinci turda ve dördüncü turda,
hem gerçek hem sahte saatle açıyor, ve yalnızca perde kalkıp menüye
varılıyorsa geçiyor. Hızı eski yerine geri koyunca 5, 25 ve 35. bölümlerde
tam o hatayla düşüyor.

## Yeni oyuncu birinci bölümü kaybediyordu

Ölçüm, tahmin değil. `scratchpad/holefirst.mjs` temiz bir profille ilk
dakikayı geçiyor; ona eşlik eden koşu birinci bölümü üç beceri seviyesinde
sonuna kadar oynuyor. Beceri burada "en yakın meyveye doğru sürme olasılığı"
— yeni oyuncu aşağı yukarı böyle oynuyor, satır satır süpürmüyor.

```
beceri 0.55   KAYBETTİ   tarlanın %49'u, süre bitti
beceri 0.80   kazandı    3.6 saniye kalarak
beceri 1.00   kazandı    15.9 saniye kalarak
```

Yani parmağını nasıl süreceğini henüz öğrenmemiş oyuncu ilk bölümü
kaybediyor, ve temiz oynayan bile 101 saniyenin 16'sını artırabiliyor.
TikTok'tan gelen herkesin oynayacağı bölüm bu.

**2.6 katsayısına dokunulmadı.** Üstündeki yorum neden öyle olduğunu zaten
yazıyor: eski formül %42-82 boş süre bırakıyordu, hiçbir bölüm
kaybedilemiyordu, her koşu üç yıldız veriyordu ve "+15 saniye" ödüllü
reklamı hiç çıkmıyordu. O gerekçe yerinde. Hesaba katmadığı tek şey
**birinci** bölümdü.

Zorluk kaldırılmadı, geciktirildi — `ease()`, ilk dört bölüme sırasıyla
1.45, 1.30, 1.18 ve 1.08 çarpanı veriyor, beşinciden itibaren 1. Sonuç:

```
bölüm 1   acemi 47.5s kaldı    orta 75.5s
bölüm 2   acemi 39.8s          orta 72.4s
bölüm 3   acemi 34.8s          orta 60.8s
bölüm 5   acemi 27.0s          orta 45.4s   ← ek süre yok
bölüm 8   acemi  5.5s          orta 14.5s
```

Gerilim 8. bölümde geliyor ve acemi orayı 5.5 saniyeyle sıyırıyor. Yıldız
tarafı da kendiliğinden düzgün: üç yıldız sürenin %45'ini istiyor, birinci
bölümde acemi %32'de kalıyor (iki yıldız, geliştirecek bir şey var), orta
seviye %52 alıyor.

**Ölçümün sınırı:** otomatik oyuncu en yakın meyveyi kovalıyor, bu kötü bir
süpürme. İyi bir insanı temsil etmiyor — onu olduğundan zayıf gösteriyor.
Ama yeni oyuncuyu iyi temsil ediyor, ve burada önemsediğimiz durum oydu.

## Teşhis ekranı: sessizliğin bedeli

Sürüm yazısına **beş kez** dokununca teşhis ekranı açılıyor.

Sebebi şu: oyunun iki katmanı bilerek sessiz. Liderlik tablosu kurulu
değilse 🏆 düğmesi hiç görünmüyor, mağaza fiyatı gelmezse `—` yazıyor.
Oyuncu için doğrusu bu — çalışmayan bir düğme, olmayan bir düğmeden
kötüdür, "bozuk" diye okunur. Ama aynı sessizlik geliştiriciye de
uygulanınca üç ayrı sebep cihazda **tıpatıp aynı** görünüyor:

* eklenti derlemeye hiç girmemiş,
* eklenti var ama giriş reddedildi (ya da test kullanıcısı değiliz),
* imza parmak izi yanlış ve giriş Google tarafında düşüyor.

22 (1.8.2) telefona kuruldu, doğru derleme olduğu sürüm yazısından
doğrulandı, ve 🏆 yine çıkmadı. O noktada elimizde ihtimalleri ayırt edecek
hiçbir şey yoktu: her tahmin bir versionCode ve bir inceleme turu demekti.
Bu ekran onu tek dokunuşa indiriyor.

Okuduğu şeyler: native mi, Capacitor'ın tanıdığı eklentilerin listesi,
`PlayGames` bulundu mu, girişin sonucu ve **başarısızsa Google'ın kendi hata
metni**, tablo kimliği, `gamesReady()`; aynısı mağaza için — `NativePurchases`
bulundu mu, kaç ürünün fiyatı geldi, gelmediyse sebebi, neye sahibiz.

Üç düğmesi var. **Sign in again** girişi elle deniyor: sessiz giriş bu oyuna
daha önce girmemiş oyuncuda zaten reddediliyor, o yüzden "reddedildi" tek
başına arıza işareti değil — elle çağrılan giriş oyuncunun bir hareketine
karşılık geldiği için Google hesap ekranını göstermeye hakkı var, ve
göstermezse sebebini yazıyor. **Open leaderboard** düğmenin gizli olduğu
durumda bile çağrının ne dediğini gösteriyor. **Copy** metni panoya alıyor,
çünkü ekran görüntüsü her zaman okunaklı çıkmıyor.

Hata metinlerini saklamak için `_gamesErr`, `_gamesRaw` ve `_iapErr`
eklendi. Akışta kullanılmıyorlar, yalnızca bu ekran okuyor — yani sessizlik
oyuncu için aynen duruyor.

Beş dokunuş kazara olmaz, ve dokunuşlar arası 1.2 saniyeyi geçerse sayaç
sıfırlanıyor; yoksa gün içine dağılmış beş dokunuş birikip ekranı
kendiliğinden açardı. `#verTag`'in `pointer-events`'i bu yüzden `auto`
oldu — eskiden `none`'dı, yani hiç açılmazdı.

**Ölçen dosya `scratchpad/holediag.mjs`.** Asıl kontrol şu: üç durum sahte
eklentilerle ayrı ayrı kuruluyor ve üçünün çıktısının **birbirinden farklı**
olduğu doğrulanıyor. Ekran üçüne de aynı şeyi yazsaydı hiçbir işe yaramazdı,
ve bunu "ekran açılıyor mu" diye bakarak fark edemezdin.

### Kayıt bölümü üç arızayı ayırıyor

"İlerlemem gitti" tek bir cümle ama arkasında üç ayrı arıza var ve
çareleri ayrı. KAYIT bölümü eskiden yalnızca ikincisini görüyordu:

| satır | ayırdığı şey |
|---|---|
| `okunamayan` | bir anahtar bozuldu: oyun açılıyor, o alan varsayılana döndü, oyuncu onu kaybetti |
| `yazma hatası` | telefonun deposu dolu, hiçbir şey yazılamıyor |
| `son yazma` | yazıldı da sonradan mı kayboldu — hata yok ama son yazma saatler önce |

`okunamayan`, `fruithole_` ile başlayan anahtarları tek tek
`JSON.parse`dan geçirip bozuk olanı **adıyla** yazıyor. Düz metin tutan
ikisi (`fruithole_level`, `fruithole_muted`) taramanın dışında: orada
`JSON.parse` bir şey söylemiyor.

`son yazma` yalnızca **başarılı** yazmada ilerliyor. Ölçüm bunu ayrıca
tutuyor (`holediag` → "kayıt satırları"), çünkü patlayan yazmada da
ilerleyen bir satır tam güvenilmesi gereken yerde yalan söylerdi — hata
geri konup denendi, o hâlde düşüyor.

Aynı üç satır Slice Rush'ta da var; Motor Works'te `son kayıt` var,
orada kayıt tek anahtarda tutulduğu için anahtar taraması anlamsız.

### Oyun bozukken ekran hiç açılmıyordu

`diagText()` tek parçaydı ve `showDiag()` onu korumasız çağırıyordu:

```js
body.innerHTML = diagText();   // patlarsa bir sonraki satıra geçilmiyor
diag.classList.add('show');
```

Okuduğu değerlerden biri patlayınca metnin tamamı gidiyor, `show`
sınıfı hiç eklenmiyor ve **ekran açılmıyordu**. Yani bu ekran tam
varlık sebebinin gerçekleştiği anda — oyunun bir yeri bozukken —
çalışmıyordu. İkinci bedeli daha sinsi: oyuncu beş kez dokunup hiçbir
şey olmadığını görüyor, bizim tarafta ise "teşhis ekranı var"
sanıldığı için oraya hiç bakılmıyordu.

Aynı yapı Motor Works ile Slice Rush'a yazılırken fark edildi ve
üçünde birden düzeltildi: her bölüm kendi içinde korunuyor, patlayan
bölüm kırmızı bir `okunamadı` satırına dönüşüyor, kalanlar yazılmaya
devam ediyor. `showDiag` ayrıca son bir kapı tutuyor — metin yine de
patlarsa ekran açılıyor ve sebebini yazıyor.

Ölçümü `holediag`'ın sonunda, dört satır: `Object.keys` beş tık
boyunca patlatılıyor (başlık ile MAĞAZA onu çağırıyor, kalan dört
bölüm çağırmıyor), ekran açılmalı, altı bölüm de yazılmalı,
`okunamadı` görünmeli, ve bozuk bölümden **sonraki** satırlar
(`yazma hatası`, `AdMob`) yerinde durmalı. Sonuncusu gerekiyor çünkü
bölüm başlıklarını `bolum` kendisi basıyor: başlıkların görünmesi tek
başına içeriğin yazıldığını söylemiyor. Hata geri konup ölçüldü —
korumasız hâlde dördü de düşüyor.

## Çizicinin önbelleği uzun oyunda büyüyor

Yüz yirmi bölüm arka arkaya kurulunca canlı VAO sayısı 200'den 6300'e,
yüklü tampon 1.8 MB'den 24 MB'ye çıkıyor. Artış yavaşlıyor ama
durmuyor: kuyrukta bölüm başına ~28.

Nereden geldiği **bulunamadı**, ve aranan yerler burada yazılı olsun:

- Geometri defteri (her kuruluş yerini sayıp bırakılanı düşüyor)
  biriken tek bir yer göstermiyor — en çoğu dört adet.
- Sahne grafiği büyümüyor: 103 nesneyle başlıyor, 242'de duruyor.
- Doku ve shader programı düzleşiyor (121 ve 28'de sabitleniyor).

Yani artan şey çizicinin kendi önbelleğinde ve kaynağı henüz
gösterilemedi. Yirmi dört megabayt bir telefonu düşürmez, ama eğilim
yanlış yönde ve Kaan'ın "bazen donuyor gibi" cümlesinin arkasında bu
olabilir.

Ölçümün kendisi iki yerden yanlıştı ve ikisi de düzeltildi:

- Defter, sahnede bulduğu **ilk** geometrinin prototipini yamıyordu ve
  o bir PlaneGeometry'di: yalnızca düzlemler sayılıyordu. Altı bin
  canlı VAO varken defterde iki satır görünmesinin sebebi buydu. Artık
  zincirin tabanına (BufferGeometry) çıkıyor, ve `clone()`un geçtiği
  `copy()` de sayılıyor.
- "Düzleşiyor mu" sorusu ortadan sona bakıyordu, oysa doku sayısı tema
  havuzu dolana kadar artıyor ve sonra duruyor. Rampanın kuyruğunu
  ölçmek "sızıyor" demekti. Artık son üçte birde soruluyor.

## Bombanın önü: filtre bombanın olmayacağı yükseklikten bakıyordu

Bombanın görünmesi bu dosyada üç kez yazıldı ve üçünde de yanlış bir
şey ölçülüyordu. Üçüncüsü bu: `onuKapali`, hücrenin **tepesindeki**
parçanın yüksekliğinden "önü açık mı" diye soruyordu — oysa seçimden
sonra hücrenin öbür parçaları siliniyor ve bomba **en alta** iniyor.
Yani kulenin tepesinden açık görünen bir hücre, bomba yere indiğinde
önündeki tek parçalık yığının arkasında kalıyordu.

Yüksekliği düzeltmek tek başına işe yaramadı, **kötüleştirdi** (%35 →
%42): açık hücre sayısı düşünce "havuz kurursa filtreyi bırak" yedeği
devreye giriyor ve filtre tam ihtiyaç duyulan tahtalarda hiç
çalışmıyordu. Doğrusu havuzu bırakmak değil, adayları kapanma
**miktarına** göre sıralayıp en temizlerinden seçmek. Havuz hiç
kurumuyor.

Sonuç: önü kapalı bomba oranı %35'ten **%0'a**, ortalama kapanma
0.23 birimden 0.00'a. (Tarihçe: ilk ölçümde %63'tü.)

Ölçümün kendisi de yazı tura atıyordu: dokuz bölümü bir kez kurup on
dört ila on yedi bomba topluyordu ve oran üç koşuda %50, %18, %50
çıkmıştı — eşik %30, yani gürültünün tam içinde. Artık dört tohumla
altmış altı bomba bakıyor ve her koşuda aynı sayıyı veriyor.

## Geri tuşu oyundan çıkarıyordu

Android'de geri tuşu, WebView'ın geçmişi boşsa uygulamayı kapatıyor.
Bu oyun tek sayfa ve hiç gezinmiyor, yani geçmiş hep boştu: dükkânı
kapatmak için geri basan oyuncu oyundan çıkıyordu, tur ortasındaysa o
turu da kaybediyordu. Oyun mağazada — bu, gerçek oyuncuların başına
gelen bir şey.

Eklentisiz çözüm: menüden başka bir yerdeyken geçmişe bir girdi
konuyor, geri tuşu önce onu açıyor (`popstate`) ve oyun o ekranı
**kendi kapatma düğmesiyle** kapatıyor — perdeyi elle kapatmak turu
yarım bırakırdı. Oynarken duraklatıyor. Menüdeyken girdi yok, yani
oradaki geri uygulamadan çıkıyor.

Ekranlar tek bir yerden açılmıyor; `.show` sınıfı on ayrı yerde
ekleniyor. Her çağrı yerine dokunmak yerine sınıf değişimi bir
`MutationObserver` ile izleniyor, yani yarın eklenecek bir ekran da
kendiliğinden kapsama giriyor.

Geri tuşu `goBack()` çağırmayan bir yapıda hiçbir şey değişmiyor:
`pushState` zararsız, `popstate` hiç gelmiyor, uygulama eskisi gibi
kapanıyor. Yani en kötü ihtimalle bugünkü davranış.

`scratchpad/holegeri.mjs` beş şeyi ölçüyor, en önemlisi birincisi:
menüdeyken yığında bizim girdimiz **olmamalı**, yoksa oyuncu geri
tuşuyla uygulamadan çıkamaz.

## Bölüm haritası hep 1. bölümden açılıyordu

Liste birinci bölümden başlıyor ve hiç kaydırılmıyordu: 90. bölümdeki
oyuncu LEVELS'a basınca 2300 piksel yukarıda, hiç oynamadığı
bölümlerin başında buluyordu kendini. Ölçüldü — `scrollTop` her
bölümde sıfır; 999. bölümde liste 24 bin piksel.

Artık durulan bölüm ortaya geliyor. Hesap **ekran göründükten sonra**
yapılıyor: `display:none` bir kutunun yüksekliği sıfır ve ortalama
oradan sıfır çıkıyor — Slice Rush'ın haritasında tam bu hata yapılmış
ve her oyuncuyu 1. bölümde bırakmıştı.

`scratchpad/holekucuk.mjs` kutunun **görünen alanına** bakıyor,
`scrollTop`un sıfırdan büyük olmasına değil: kısa ekranda ikisi aynı
şey değil.

## Telefon yan çevrilince

Manifest yönelim hakkında hiçbir şey söylemiyordu, yani WebView de yan
dönüyordu. Dördü de dikey oyun — kamera, HUD ve tahta dikey ekrana göre
kurulmuş — ve ölçüldü (Slice Rush, 740×360): menünün dört düğmesinin
dördü de, PLAY dahil, perdenin altında kalıyor. Ekranlar
kaydırılabilir olduğu için teknik olarak ulaşılabilir, ama oyunu açıp
"oyna"yı aramak diye bir şey olmamalı.

`patch-manifest.mjs` artık MainActivity'ye `screenOrientation="portrait"`
yazıyor; `holepatch` üç satırla kontrol ediyor (yazıldı mı, bir kez mi,
doğru etikete mi).

## Titreşim, izin olmadan sessizce çalışmıyor

Oyun her yutmada kısa bir tık, kaybedince uzun bir buzz veriyor
(`navigator.vibrate`). WebView'da bu çağrı `android.permission.VIBRATE`
olmadan **sessizce** düşüyor: çağrı `true` dönüyor, telefon kıpırdamıyor,
hata da atmıyor.

Kurulu beş eklentinin hiçbiri dokunsal değil, yani izni koyacak kimse
yoktu, ve manifest `cap add` ile her yeniden üretildiğinde sıfırlanıyor.
`patch-manifest.mjs` artık faturalandırma izniyle aynı yerde onu da
yazıyor; `scratchpad/holepatch.mjs` iki satırla kontrol ediyor (yazıldı
mı, iki kez yazılmadı mı).

Yani titreşim yazılmış, gönderilmiş ve telefonda hiç çalışmamış
olabilir — bunu söyleyecek hiçbir şey yoktu.

## Menünün üst satırı beş haneli bakiyede taşıyordu

Kaan'ın telefonundan gelen fotoğrafta dört sayaç 17359, 18269, 21583 ve
22560 yazıyordu; satırı öyle şişirmişlerdi ki **mağaza ve ses düğmeleri
ekranın dışına taşmıştı** ve "Peelo" yazısı sayaçların altında kalmıştı.

Ölçünce (`scratchpad/holetop.mjs`) daha kötüsü çıktı: **360px'lik bir
telefonda sıfır bakiyeli yeni oyuncuda bile ses düğmesi ekran dışındaydı.**
Yani hata ekonomiden önce de vardı, ekonomi onu yalnızca görünür yaptı — en
pahalı kaplama 11.000 ve bütün ağaç 26.000 olduğu için beş haneli bakiye
artık istisna değil, oyuncunun içinde dolaşması beklenen aralık.

Bu, mağaza düğmesi için ayrıca kötü: satın alma katmanının tamamı o düğmeye
basılabilsin diye var.

Üç değişiklik:

- **Cüzdan esner, tuşlar esnemez.** `#menuWallet` artık `flex: 1 1 auto;
  min-width: 0` ile daralıyor; tuşlar `flex: none`. Eskiden dört pill kendi
  doğal genişliğinde duruyor ve tuşları önüne katıp kenardan atıyordu.
- **Dört basamağı geçen sayı kısaltılıyor** (`fmtCount`): 17359 yerine
  17.4k, 123456 yerine 123k. Dört basamağa kadar tam sayı kalıyor, orada tek
  tek meyve sayısı hâlâ anlamlı.

  Basamak artık **yuvarlandıktan sonra** seçiliyor. Eskiden önce basamak
  seçiliyor sonra yuvarlanıyordu ve sınırda ikisi aynı şeyi söylemiyordu:
  99999 "100.0k" (altı karakter), 100001 ise "100k" (dört) — yani sayı
  büyüdükçe kısalıyordu, ve satırın en çok zorlandığı yer hiç denenmemiş
  olan 99999'du. 999999 da "1000k" yazıyordu, "1.0M" değil. Artık her
  basamakta en geniş hâl beş karakter.
- **385px altında tuşlar 38px'e iniyor.** Parmakla basılabilir en küçük
  ölçünün altına inilmiyor; dar telefonda dört sayacın dördünü birden
  göstermenin başka yolu yoktu.

Test dördünü de kontrol ediyor: iki tuş da ekranın içinde, başlık örtülmüyor
ve **dört sayacın dördü de görünüyor** — kaydırılabilir olması yetmiyor,
çünkü kaydırılabildiğini söyleyen hiçbir şey yok.

Ve dördüncüsü yine kaybolmuştu. Beş haneli bakiyede 360 pikselde sayaç
sayısı 3/4'e düşüyordu; kaplama fiyatları yükseldikçe pilleri taşıyan
yazı da uzadı. En geniş hâlin **beş hane** olduğunu görmek kolay değil:
17359 "17.4k" (beş karakter), 123456 ise "123k" (dört). Yani altı hane
beşten dar, ve yalnızca "en büyük sayı" denenseydi sorun görünmezdi.
385px altında hap dolgusu, iç boşluk, nokta boyu ve yazı birkaç piksel
daha kısıldı; dördü birden sığıyor.

## Bomba: tahtadaki ilk direnç

O ana kadar bölümler birbirinden yalnızca **düzen** ve **saat** ile
ayrılıyordu. Yutulacak her şey pasifti; seni durduran, cezalandıran, etrafından
dolaşmanı isteyen hiçbir şey yoktu. Kaan'ın saydığı üç oyundan **Hole Stars**
(Moon Active) tam olarak bunu yapıyor: *"sinsi blokerlerden kaçın, engelleri
alt et."* Aradaki tek gerçek oynanış farkı buydu.

Bomba her boyutta yutulabiliyor — yani bir **kapı** değil, bir **karar**.
Yutarsan saatten 5 saniye gidiyor; para vermiyor, büyütmüyor, zinciri de
bozmuyor (aynı hatayı iki kez ödetmemek için). İlk kez "nereye gitmeyeceğim"
diye bir soru doğuyor, ve kalabalık bir öbeğin ortasındaki bomba o öbeğin
tamamını riskli yapıyor.

Ayarlar: 6. bölümden itibaren (yeni oyuncu önce oyunun ne olduğunu öğreniyor),
hücrelerin %1.2'si, deliğin doğduğu yere 4.5 birimden yakın değil, ve günlük
koşuda hiç yok — o tahta herkeste aynı olmak zorunda ve tek rastgele öğe bile
adaleti bozar.

### Dört şey, ve dördü de oynamadan görünmüyor

**Bitirme şartına girmemeli.** Girseydi "kaçın" denen şeyi yemek zorunlu
olurdu. `levelGoal` onu saymıyor — bombalar tahtada kalabilir.

**Aynı şeyi görev hedefleri de yapıyordu.** `rush` hedefi `fruits.length`
diyordu ve bombalar oraya giriyordu, ama yenince sayaca girmiyorlardı: 25.
bölüm 187/189'da kilitlendi, `holeorderplay` yakaladı. Sipariş görevinde de
aynısı vardı — bomba, yerini aldığı meyvenin tipini taşımaya devam ediyor.

**Tek parçalık hücrelerde durmalı.** Bir hücre kule tutabiliyor ve kuledeki
her parça listede ayrı bir girdi: aday listesine alınınca aynı hücreye iki
bomba düşüyordu (ikisi de zemine konduğu için üst üste biniyorlardı), ve bir
kulenin altındaki bomba üstündeki meyvelerin arkasında kalıyordu. Görünmeyen
bir cezadan kaçınılamaz.

**Mıknatıs onu çekmemeli.** Çekseydi parayla alınan bir yükseltme, oyuncunun
kaçtığı şeyi ona doğru sürükleyen bir ceza olurdu.

### Siyahtı, kırmızı oldu

İlk hâli koyu gri bir küreydi ve ilk ekran görüntüsünde sorun ortaya çıktı:
yukarıdan bakınca **oyuncunun kendi deliğine benziyordu.** Tahtadaki tek koyu
daire delikti ve ikinci bir tane koymak "hangisi benim" sorusunu doğuruyor.
Gövde koyu kırmızı oldu, üstüne açık renkli bir kuşak (yukarıdan düz bir
daireyi halkaya çeviriyor) ve daha parlak bir fitil kıvılcımı.

Bomba `PROPS`'a **girmiyor**: oradaki her şey koleksiyonun parçası ve "63
şeyden 41'ini buldun" listesine bir ceza nesnesi koymak, onu bulunacak bir
şeymiş gibi gösterirdi.

## Kare ölçer: "takılıyor mu" sorusu artık tahmin değil

Çizim çağrısı bütçesi aylardır aşılıyor — 800-1500 karşı 300 — ve instancing
işi haftalardır "önce telefonda takılıyor mu bakalım" diye bekliyor. O soru
hiç cevaplanmadı, çünkü cevaplayacak bir ölçü yoktu.

**Bu konteynerde kare süresi ölçülemiyor.** GPU yok, SwiftShader'la çiziliyor
ve süre yük altında zıplıyor: aynı kare için yapılan üç ölçüm "meyve gölgesini
kapatmak %20 **daha yavaş**" diyebiliyor, ki saçma. Çizim çağrısı güvenilir
(sayaç), süre değil. Yani buradan yapılacak bir optimizasyonun işe yarayıp
yaramadığı **doğrulanamaz** — körlemesine olur.

Ölçer bunu çözüyor: oynarken kare süreleri toplanıyor, en kötüsü ve **hangi
bölümde** olduğu saklanıyor, teşhis ekranı da okuyor. Üç satır:

```
kare       58 fps ort · 12.400 kare · 9 koşu
takılan    34 kare (%0.3) 20 fps altında
en kötü    96 ms · bölüm 24
```

### Neden saklanıyor

Oyuncu teşhis ekranını takılmanın hemen ardından açmıyor — oyunu bırakıp
menüye dönüyor, belki kapatıp sonra bakıyor. Oturumda kalan bir sayı tam da
bakılacağı anda silinmiş olurdu.

Yazma koşu bitince oluyor, her karede değil: `localStorage`'a saniyede altmış
kez yazmak ölçtüğü şeyi bozar.

### Neden yalnızca oynarken

Menüdeki diorama tek halka meyve. Oradaki kare süresi oyunun kare süresi
hakkında hiçbir şey söylemiyor, ve menüde geçirilen dakikalar ortalamayı
oyunun hiç olmadığı kadar iyi gösterirdi.

### En kötü karenin bölümü de tutuluyor

Takılmanın **nerede** olduğunu bilmek, ne kadar olduğunu bilmek kadar önemli:
"96 ms" tek başına ne yapılacağını söylemiyor, "96 ms, bölüm 24" söylüyor.

`scratchpad/holeperf.mjs` kablolamayı ölçüyor — sayının doğruluğunu değil, ki
o burada ölçülemez: menüde sayılmıyor mu, koşu bitince saklanıyor mu, sayfa
kapanınca duruyor mu, ve teşhis ekranı ölçerle aynı kaynaktan mı okuyor.

## Hedef rozeti: ne topladığın artık ekranda

İlerleme çubuğu **"ne kadar"** diyordu ama **"ne"** demiyordu, ve bir sayı da
taşımıyordu. Görev bölümlerinde sayı vardı ama desen satırının içine
gömülüydü — küçük, ortada, turun ve düzenin adıyla aynı satırda. Sıradan bir
bölümde ise hiç yoktu.

Rozet duraklat düğmesinin altında: görev simgesi (ya da sıradan bölümde 🍇) ve
`kaçta kaç`. O köşe zaten boştu ve soldaki bölüm rozetini dengeliyor. Hedef
dolunca yeşile dönüyor.

### Sayı artık tek yerde

Desen satırından çıkarıldı. Aynı sayının iki yerde durması, ikisinden birinin
güncellenip ötekinin unutulacağı yer — bu dosyada o hata birkaç kez yaşandı
(en son "hepsini bul" hedefi). Satır artık yalnızca görevin **ne** olduğunu
söylüyor, rozet **kaçta kaç** olduğunu.

Bunun bir yan faydası da var: sayı orada olduğu için desen satırının tamamı
her yemede yeniden yazılıyordu. Artık yalnızca bölüm değişince yazılıyor.

### Çubuğa bağlanan bir sayı donuk kalırdı

Rozet her yemede güncelleniyor, çubuk ise yalnızca yüzde değişince. 480
parçalık bir tahtada yüzde beş yemede bir değişiyor — çubuğun güncellemesine
bağlanan bir sayı dört yemede bir hareketsiz kalırdı.

### Perde açıldığında gizlenmesi ayrı yazılmak zorunda

`updateProgressUI` bitiş perdesinden sonra bir daha çağrılmıyor, yani rozeti
gizleyecek kimse yok — perdenin üstünde asılı kalırdı. `showOverlay` ve
`showMenu` onu ayrıca gizliyor, ve `scratchpad/holegoal.mjs` bunu ölçüyor.

## Dördüncü booster: kasırga

Kaan'ın attığı ekran görüntülerinde alt barda **dört yuva** vardı, bizde üç.
Ama asıl sebep sayı değil: üç booster üç meyveyi kullanıyordu ve **çilek
boştaydı** — oyunun ilk meyvesi, en çok biriken sayaç, harcanacak tek yeri
yoktu. Dört booster dört sayaç, ve hiçbiri ötekinin parasına ortak değil.

Ötekilerden farkı fiili: süre ve büyüme sana bir şey veriyor, mıknatıs
süpürmeye yardım ediyor. Kasırga **tahtadan bir parça siliyor** — çevredeki
4.5 birimdeki her şeyi tek seferde yutuyor.

### Neyi almadığı, tasarımın kendisi

* **Devi almıyor.** Alsaydı oyunun tek büyüme kapısı 130 çileğe satılmış
  olurdu: bir bölümün asıl işi deve yetişecek kadar büyümek.
* **Bombayı almıyor.** Alsaydı sıkıştığın yeri boşaltmak için bastığın düğme
  saatinden yirmi saniye götürebilirdi — yardım eden bir şeyin cezalandırması,
  en kötü türden sürpriz.
* **Zincir çarpanı tavanda.** Kasırga zaten bir süpürme ve süpürmenin ödülü bu
  oyunda zincir; tek tek yemiş gibi ödemek aynı işi yapan iki yoldan birini
  sebepsiz ucuzlatırdı.

Fiyat 130 çilek — bir bölümün çilek kazancının %42'si, ötekilerin (%44, %32,
%41) tam ortasında.

### Dördüncü yuva dar telefonda kenara dayandı

320 piksellik bir ekranda bar iki yanda **dörder piksel** bırakıyordu.
Taşmıyordu, ama o payla yaşamak bir sonraki eklemede taşmak demek. 385
pikselin altında yuva 66'dan 58'e, aralık 16'dan 10'a iniyor; pay 29 piksele
çıktı. `scratchpad/holetwister.mjs` 360 ve 320'de ölçüyor.

### `holerelease` cümlenin sözcüklerine bağlıydı

Mağaza metnini karakter sınırına sığdırmak için bir cümleyi kısaltınca test
düştü: `/Three throw out the grid/` arıyordu. Oysa metin hâlâ "Three … rings
around you" diyordu, yani bağlaması gereken **sayı** yerindeydi. Cümlenin
sözcüklerine bağlı bir test, metnin her düzenlemesinde olmayan bir hata
uyduruyor.

## Devin ne ödediği artık yazıyor

Kaan'ın attığı ekran görüntülerinde topların üstünde **"+2"** yazıyordu:
hangisinin değerli olduğunu tahtada söylüyorlar. Bizde o bilgi vardı ama
hiçbir yerde görünmüyordu — ve bizdeki hâli çok daha çarpıcı: **bir dev,
sıradan meyvenin on iki katı ödüyor** (`bumpCurrency(f.type, f.giant ? mult *
12 : mult)`). Oyuncu bunu ancak sayacı gözleyip çıkarabilirdi, ki kimse
yapmıyor.

Artık dev yutulunca ödediği sayı, yutulduğu yerde, meyvenin kendi renginde
uçuyor. **Yalnızca devlerde**: bir bölümde 500 parça var ve her birine uçan
bir sayı koymak hem okunmaz bir kalabalık hem yüzlerce DOM düğümü demek.
Gösterilecek bilgi zaten devde.

### Üçü de ölçümle çıktı, gözle değil

**Etiket ilk 160 milisaniyede görünmüyordu.** Animasyon sıfır opaklıkla
açılıp %18'de bire çıkıyordu; ölçüldüğünde 160. ms'de opaklık hâlâ 0'dı. Kare
hızı düşükken animasyonun ilk aralığı hiç boyanmıyor ve etiket bir anlığına
belirip kayboluyor — yani en çok ihtiyaç duyulan cihazda hiç görünmüyor.
Artık ilk kareden itibaren görünür.

**Kadrajın kenarındaki dev yutulunca etiket ekranın dışına düşüyordu**
(ölçüldü: y = -32). Artık kenarlara sıkıştırılıyor; kenara yapışık da olsa
okunuyor.

**Kameranın arkasındaki bir nokta ekranın ortasına yansıyor.** Yansıtmanın
`z > 1` olduğu durumda etiket hiç çıkmıyor, yoksa kadraj dışında yutulan bir
devin sayısı ekranın ortasında belirirdi.

### Ölçüm aracının kendisi yanılttı

Ekran görüntüsü üç kez boş çıktı ve etiketin çizilmediği sanıldı. Sebep
oyunda değildi: bu konteynerde `page.screenshot()` saniyeler sürüyor (GPU yok,
2-4 fps) ve bir saniyelik animasyon o arada bitip etiketi siliyordu. Ölçüm
"opaklık 1, konum (343,359)" derken kare boştu, çünkü ikisi **farklı anlara**
bakıyordu. Karede görebilmek için animasyonsuz bir kopya bırakmak gerekti.

`scratchpad/holepay.mjs` dördünü de tutuyor: etiket çıkıyor mu, sayı devin
katı mı, ekranın içinde mi, ve kendini siliyor mu.

## Dördüncü görev tipi: mayın tarlası

Üç görev tipi de aynı fiili istiyordu — **topla**. Sipariş bir rengi, devler
boyutu, rush hızı. Eksik olan fiil **kaçın**, ve bomba katmanı yeni yapılmıştı:
ikisi birleşti.

Mayın bölümünde hücrelerin **%7'si** bomba (sıradan bölümde %1.2). Hedef
tahtanın tamamı, tıpkı rush gibi; değişen şey tahtanın kendisi.

**Yeni bir kaybetme şartı yok, ve bu bilerek.** Ceza zaten var olan saatte:
her bomba beş saniye götürüyor, ve saat sıradan bir bölümün saati artı **dört
bombalık pay**. Temiz süpüren oyuncu o payı hiç harcamıyor; beşinci bombadan
sonra saat yetişmiyor. Ayrı bir "can" sayacı, ekranda ikinci bir kural ve
kodda ikinci bir bitiş yolu demekti — ikisi de bir şeyin bozulacağı yer.

Sıra artık dörtlü: **5 sipariş, 15 devler, 25 rush, 35 mayın, 45 sipariş…**
Yani döngü 30 bölümden 40 bölüme çıktı.

### Bombalar hücrenin tepesine taşındı

Mayın bölümü %7 isterken **%2.9** aldı ve sebebi aday havuzundaydı. Bombalar
"yalnızca tek parçalık hücreler"e konuyordu — iki bombanın aynı hücreye düşüp
üst üste binmesini ve bir kulenin altında görünmez kalmasını önlemek için. Ama
iri meyve payı %28'e çıkıp kuleler geldikten sonra tek parçalık hücre
neredeyse kalmadı.

Doğrusu hücreyi seçip **en üstteki** parçayı bombaya çevirmek: tepede olduğu
için görünüyor, hücre başına bir tane olduğu için üst üste binmiyor, ve
kulenin tepesindeki bir bomba gerçek bir karar — kuleyi almak onu da yutmak
demek.

### Ölçülemeyen şey: zorluğu

`holeorderplay` 35. bölümü bitiriyor (206/206, 174 saniyenin 98.5'i). Ama
**otomatik oyuncu bombaları hiç yemiyor** — `fruitHoleNearest` onları hedef
saymıyor, ki klipler ve öteki ölçümler için doğrusu o. Yani elimizdeki sayı
mükemmel kaçınan bir oyuncunun sayısı, yani **en iyi durum**.

Mayın bölümünün gerçekten ısırıp ısırmadığı ancak telefonda oynayan biriyle
belli olur. Payı (dört bomba) ya da oranı (%7) oradan gelecek bir cevaba göre
ayarlanacak.

### `holeorder` elmayla armudu karşılaştırıyordu

Yeni tip eklenirken görüldü: test görev saatini `sweepSeconds() * 2.6` ile
karşılaştırıyordu — o ham taban, oysa `levelTime()` onu tur baskısı,
kolaylaştırma ve süre yükseltmesiyle çarpıp topluyor. Mayın bölümünün 20
saniyelik payı o yüzden 7 saniye ölçülüyordu. Oyun artık aynı bölümün
**görevsiz** saatini de veriyor (`fruitHoleOrder().duzSaat`) ve karşılaştırma
onunla.

## Kuleler ve dev hayvanlar

Kaan üç ekran görüntüsü attı (tür liderlerinden) ve üç şey istedi: **top**,
**hayvan**, **kule**. Üçü de aynı şeyi söylüyordu — tahtada göze çarpan,
bakılacak bir kütle yok.

**Top** zaten yapılmıştı: iri meyve payı %10'dan %28'e çıkarken tahtanın
dörtte biri yuvarlak, bütün meyveye dönmüştü (bir üstteki bölüm).

### Kule: sınır kat sayısında değil, dünyada

Tahtadaki en yüksek şey beş katlıydı ve yukarıdan bakınca her yer aynı
yükseklikte bir doku gibi okunuyordu. Artık **blob**'la seçilen bitişik bir
hücre kümesinde 5-7 katlı sütunlar var: dağılım `rnd()` ile olsaydı tek tek
uzun sütunlar tarlada hata gibi dururdu, bitişik olunca duvar gibi duruyor.

İlk deneme 9-13 kat verdi ve **ekranda hiçbir şey değişmedi**. Sebebi ölçünce
çıktı: 19. bölümün en yüksek kulesi **y=18.4**'e ulaşıyordu, kamera ise
**y=13**'te. Kule kameranın üstünden geçiyordu.

Yükseklik artık dünya biriminde sınırlı (`TOWER_Y_MAX = 8.0`), kat sayısında
değil — parça yarıçapı 0.46 ile 0.72 arasında değişiyor, yani aynı kat sayısı
iki kat farklı yükseklik verebiliyor. Sınırın değeri de eskisinin **üstünde**
seçildi: ilk denemede 4.6 kondu ve yeni kuleyi eklerken eski tahtayı
düzleştirdi, her bölüm dört kata indi.

`window.fruitHoleTowers()` hücre başına kat sayısını ve en yüksek tepenin
dünyadaki y'sini veriyor — "kule ekledim ama görünmüyor" sorusu ancak buradan
cevaplanıyor.

### İri meyve yüksek kuleye girmiyor

33'ü hazırlarken `holepillar` düştü ve sebebi kuleler değil, **iri meyve
tabanıydı**. Pillars'ın tahtası zaten dört kuleden ibaret — sütunları bilerek
7, 18, 21 ve 12 katlı (`PILLAR_H`) — ve aralarına karışan her iri parça hatayı
katlıyor. Ölçüldü: sütunlar ekranda üst üste binip geçilmez bir şeride
dönüyordu (**en dar aralık -231 piksel**) ve tepesi HUD'un altına giriyordu
(**445px**, sınır 420).

İri taban artık yalnızca **dört kattan alçak** hücrelere uygulanıyor. İri meyve
alçak yığınlarda tahtayı iri gösteriyor; yüksek kulede ise kuleyi bozuyor.

İki yanlış deneme daha oldu ve ikisi de aynı dersi verdi — *bir sınır, ait
olduğu yerden geniş uygulanırsa başka bir şeyi bozar*:

* `TOWER_Y_MAX` önce **bütün** yüksekliklere uygulandı ve desenlerin kendi
  kulelerini kesti: 4. bölüm 129 meyveden 70'e düştü, `holerelease` "en seyrek
  bölüm 80'in altında" dedi. Sınır artık yalnızca blob'un eklediği kümeye.
* `holemix`'in "hiçbir desen halı olmasın" kuralı Pillars'ı halı saydı. Muafiyet
  isimle değil ölçüyle: hücre başına ortalama beş kattan yüksek desenler kule
  deseni sayılıyor (`fruitHoleMix().ortKat`).

### Hayvan: devler hep cansız şeylerdi

Traktör, buzdolabı, helikopter, sedan. Tahtanın uzak ucunda durup "oraya
gideceğim" dedirten şey hep bir makineydi. Üç dev hayvan eklendi: **inek**
(Harvest), **yengeç** (Beach), **kutup ayısı** (Snow Day).

Hepsi **yukarıdan** okunacak şekilde çizildi, ki hayvanda bu nesnelerden zor:
bir hayvanı tanıtan şey profilidir ve tepeden bakınca profil yok. Üçü de
plandan ayırt edilebilir bir şeye dayanıyor — ineğin lekeleri, yengecin
kıskaçları, ayının kulakları. Ayının gövdesi bembeyaz değil gri-mavi, çünkü
kar temasının zemini de beyaz.

### "Hepsini bul" hedefi artık elle yazılmıyor

Nesne sayısı iki yerde duruyordu: `ALL_PROPS` ve başarım tablosundaki
`goal: 80`. Market Day yedi nesne eklerken hatırlanıp güncellenmişti; üç
hayvan eklenirken hatırlanacağının garantisi yoktu, ve unutulursa hedef ya
ulaşılamaz oluyor ya da tahtada bulunacak şey bitmeden veriliyor. İkisi de
sessiz. Hedef artık `ALL_PROPS.length`'ten türetiliyor.

## Kaya: oyunun ilk çarpışması

Bomba bir **karar**dı — yutabilirsin, bedelini ödersin. Kaya bir **duvar**:
yutulamıyor ve deliğin içinden geçmesine izin vermiyor. O ana kadar oyunda
hiç çarpışma yoktu; delik tahtadaki her şeyin altından geçiyordu, yani
"geçilemeyen yer" diye bir kavram da yoktu.

Fizik basit ve doğru okunuyor: kaya toprağa çakılı, ağzın kenarı onun dibine
değince duruyor. Yani **büyük delik daha uzaktan durduruluyor** — ağız
genişledikçe kayanın etrafından dolaşmak zorlaşıyor. Oyunun geri kalanında
büyümek her şeyi kolaylaştırıyor; burada ilk kez bir bedeli var.

Durdurmuyor, **kaydırıyor**: geri itme yalnızca temas doğrultusunda, ona dik
bileşen olduğu gibi kalıyor. Sert durdurmak, dokunmatik kontrolde parmağın
hâlâ hareket ettiği hâlde ekranda hiçbir şeyin olmaması demekti.

Kaya `fruits` listesine **girmiyor**, ayrı bir listede. Girseydi yutma
kontrolü, hedef sayısı, görev sayaçları, mıknatıs ve otomatik oyuncu — hepsi
tek tek "kaya hariç" diye yazılmak zorunda kalırdı; bombada tam olarak bunu
yapmak gerekti ve dört yeri kaçırdım.

### Tahtayı kapatmamak

Bir engelin en kötü hâli bölümü bitirilemez yapması, ve oyun bunu hata olarak
göstermiyor: saat doluyor, oyuncu kaybediyor, sebep görünmüyor. Üç kural:

* İki kaya arası, **en geniş ağız** aradan geçecek kadar (`HOLE_MAX*2 + …`).
* Kenarla kaya arası da öyle. Bunun ölçülen sonucu kabul edildi: tahta 13.65
  birim geniş ve en geniş ağız 5.5, yani kayalar zorunlu olarak **orta
  koridorda** kalıyor (merkeze ±2.2 birim). Kenara yaklaştırmak, arkasında
  ağzın giremeyeceği bir şerit bırakır ve oradaki meyveye geç kalındığında
  hiç ulaşılamaz. Orta koridor zaten deliğin en çok geçtiği yer.
* Deliğin doğduğu yer ve kolosun yeri açık.

### Kaya önce, dev sonra

İlk hâlinde kayalar devlerden **sonra** konuyordu ve yer bulamıyordu: orta
koridor dar, bir dev o koridorun tamamını kapatıyor, ve patron bölümleri üç
denemeden ikisinde **hiç kaya almadı**. Bir engelin sessizce yok olması,
onu düzeltmekten daha kötü.

Sıra çevrildi. Kaya seçiyor, dev ona göre yerleşiyor — devin tahtada gidecek
çok daha fazla yeri var. Devin kayadan uzaklığı da `HOLE_MAX` ile değil, **o
devi yerken ağzın ne kadar geniş olacağıyla** ölçülüyor (`r / 0.92`): tavan
ağızla ölçmek üç kısıtı üst üste bindiriyordu.

### Çarpışma yarıçapı görünen taşa eşit olmalı

Kaya önce nesneler gibi değil, dar çizilmişti: geometri 0.86'ya kadar
gidiyordu, çarpışma 1.0'a. Aradaki fark tam olarak "buraya neden
giremiyorum" — görünmez duvar. Artık nesneler gibi **yarım genişliği 1**
olacak şekilde çiziliyor.

### `holeboss`'un saat eşitliği fazla katıydı

Kayalar gelince `holeboss` 20. ve 40. bölümde düştü: kolos varken ve yokken
saat bir saniye farklı çıkıyordu. Sebep kayalar değildi — kaya meyve alıyor,
devler başka yere düşüyor, kolosun oturduğu yerin yoğunluğu değişiyor, ve
kolosun altından aldığı parça sayısı 7 ile 35 arasında oynuyor. Saat de
tahtanın son hâlinde benzetilen bir süpürmeden geliyor.

Yani test, ölçtüğü şeyden bir tık daha katı bir şey istiyordu: sorulan soru
"kolos bölümü uzatıyor mu", cevabı da bir saniye değil. Sınır ±2 saniye oldu.

### `holeecon` tek tohuma bağlıydı

Kayalar rastgele akışa yeni bir şey eklediği için aynı tohum **başka bir
tahta** üretti ve karpuz kazancı %17 oynadı: test "mıknatıs güçlendiricisi
pahalı" dedi. Fiyat değişmemişti, örnek değişmişti.

Ölçüm bölüm başına tek tohum yerine **üç tohumun ortalaması** oldu. Ve o
zaman görüldü ki hata gerçekmiş, sadece sebebi başkaymış: süper mıknatıs bir
bölümün karpuz kazancının %52'siydi (kural yarısını geçmemesini istiyor), tek
tohumla %44 diyen ölçüm şanslı bir tahtaya bakıyormuş. Fiyat 135 → 120.

### Yol boyunca çıkan eski hata: patron bölümü bitmiyordu

`holebomb.mjs` "hedef = parça − bomba" eşitliğini kontrol edince patron
bölümünde tutmadı, ve sebebi bombalardan değildi.

`placeGiants` ezdiği parçaları listeden düşürüyor ve **sebebini de yazıyor**:
ezilen parçalar "yenmiş" işaretleniyor ki üstlerine başka bir şey konmasın,
ama listede kalırlarsa hedefe sayılıyorlar. `placeColossus` aynı şeyi yapıyor
ve bu temizliği yapmıyordu.

Yani her patron bölümünde hedef, ulaşılabilir olandan **9 parça fazlaydı**:
tahtanın tamamını süpürsen bile bölüm bitmiyor, yalnızca saat dolunca
kapanıyordu. Aylardır öyleydi ve hiçbir test bakmıyordu, çünkü hiçbir test
"hedef gerçekten yenebilecek parça sayısı mı" diye sormamıştı.

## Meyveler tahtada halı gibi duruyordu

Kaan'ın gözlemi: *"diğer oyunlarda yutulacak cisimler biraz daha büyük."*
Ölçüldü, doğru çıktı.

| | ölçülen |
|---|---|
| ekranda görünen genişlik | 10.8 birim |
| sıradan meyve çapı (0.46 yarıçap) | **ekranın %9'u** |
| deliğin açılış çapı | %11 |
| tahtadaki meyve sayısı (24. bölüm) | 478 |
| **tahtanın iri meyve payı** | **%10.4** |
| **1. bölümün iri payı** | **%2.3** |

Yani tahtanın %89.6'sı en küçük meyveydi, ve en kötüsü yeni oyuncunun gördüğü
ilk tahtaydı. Tür liderlerinde (Hole Stars, All in Hole) nesneler ekranın üçte
biri kadar yer kaplıyor.

Bu, TikTok panelindeki *"çoğu izleyici 0:01'de bıraktı"* ile aynı şeyi
söylüyor: ilk bakışta hangi şeyin önemli olduğu belli değil.

### Neden meyveyi doğrudan büyütmek çözüm değil

Hücre 1.05, sıradan meyve 0.46 — yani zaten hücreyi neredeyse kenardan kenara
dolduruyor. Meyveyi büyütmek hücreyi büyütmek demek, o da `COLS`'u ve yirmi
dört desenin hepsini yeniden yazmak demek (desenler 13 sütuna göre yazılmış
`(satır, sütun)` fonksiyonları). Ayrıca 0.46 bilerek seçilmişti: delik 0.55'te
açılabilsin ve boyut kapısı ısırsın diye.

Hücreyi büyütüp meyve sayısını sabit tutmak ise **kamerayı yaklaştırmakla aynı
resmi** veriyor — bir meyvenin ekrandaki boyu yarıçapı bölü kamera genişliği.
Gerçekten farklı olan tek şey meyve **sayısını** azaltmak, onun da bedeli
ekonomi (kazanç meyve sayısıyla orantılı) ve büyüme eğrisi.

### Yapılan: karışım

Desenin kendi `big` kuralına dokunulmadı — o şeklin parçası (ağacın gövdesi,
merdivenin basamağı). Üstüne **%18'lik serpiştirilmiş bir taban** kondu. İri
payı %10.4'ten **%27.9**'a çıktı, 1. bölüm %2.3'ten %19.9'a; hiçbir desen
artık halı değil. Meyve sayısı, hücre, desenler ve ödeme aynı kaldı — büyük
meyve sıradanla aynı parayı ödüyor (yalnızca devler 12×), yani **ekonomi hiç
etkilenmedi.**

Bedeli büyümedeydi: büyük meyve deliği 3× büyütüyor, yani aynı sayıda meyve
süpürmek %25 daha çok büyütür oldu. `GROW_SWEEP` 1.4 → 1.75 ile telafi edildi.
Telafi edilmeseydi kolos tahtanın %68'i yerine %54'ünde açılırdı — "son iş"
olması bozulurdu.

Devler de büyüdü, ve bu bir yan etki değil düzeltme: dev boyu "tahtanın üçte
biri süpürülünce ulaşılabilecek en geniş dev" diye tanımlı ama hesap yine her
meyveyi bir birim sayıyordu. Doğrusuyla gereken yarıçap 1.1'den 1.14-1.46'ya
çıktı.

`scratchpad/holemix.mjs` her desen için oranı sayıyor ve hiçbirinin halıya
dönmemesini bekliyor.

## Ekonomi: dükkân 3. bölümde bitiyordu

Oyunun hiç ölçülmemiş tek parçası buydu. Yükseltmeler 20-30 meyveden başlayıp
her adımda ikiye katlanıyordu, yani **bütün yükseltme ağacı 2620 meyve**;
kaplamalar 300-900. Bunların bir bölümün ne kadar ödediğine karşı hiç
bakılmamıştı.

### Ölçüm

`fruitHoleClear()` bütün tarlayı tek bir zaman damgasında yiyor, dolayısıyla
zincir çarpanı ×5'te takılı kalıyor ve verdiği rakam kimsenin ulaşamayacağı
bir tavan. Tabanı (meyve başına 1, dev başına 12) almak da gerçekçi değil,
çünkü zincir zaten süpürmenin doğal sonucu.

Bu yüzden süpürme **benzetiliyor** (`window.fruitHoleIncome()`): delik en
yakın meyveye kendi gerçek hızıyla gidiyor, vardığında ağzına girmiş olan her
şeyi aynı anda yutuyor, `eatFruit()`'in büyüme ve zincir kurallarıyla birebir
büyüyor. Çarpan tahmin edilmiyor — meyvelerin ne kadar sıkışık durduğundan ve
deliğin ne kadar hızlı gittiğinden çıkıyor.

Çıkan sonuç, kendi varsayımımı da düzeltti: ortalama çarpan **×4.0-4.7**.
Yani zincir gerçekten tavana yakın duruyor, "×5 abartı" uyarısı gereksizmiş.

| | eski | yeni |
|---|---|---|
| bölüm başına kazanç | ~1500 (her türden ~400) | değişmedi |
| yükseltme ağacı | 2620 | 26 420 |
| kaplamalar | 2100 | 30 500 |
| ağaç kaç bölümde biter | **3** | **24** |
| her şey kaç bölümde alınır | **5** | **37** |

Eskisi şu demekti: oyuncu daha üçüncü bölümdeyken üstünde çalışacağı her şeyi
bitiriyordu. HUD'daki dört sayaç geri kalan kırk küsur bölüm boyunca süstü,
dükkân ölüydü, ve mağazadaki iki meyve paketi **yapıları gereği satılamazdı** —
küçüğü, oyuncunun çoktan bitirdiği bir ağacın %61'ini, büyüğü %183'ünü
karşılıyordu.

### Ne değişti

Fiyatlar on kat arttı; **kazanç hiç elleşilmedi**. Yutulan meyveden fırlayan
sayı oyunun iyi hissettiren kısmı; oranı onu küçülterek düzeltmek, oyunu daha
kötü oynanır hale getirerek düzeltmek olurdu.

- Yükseltme tabanları: hız 250, boyut 320, süre 250, mıknatıs 280.
  Boyut üç adımda bitiyor (dalı ötekilerin üçte biri kadar), o yüzden tabanı
  yüksek — muz sayacı da öbürleri kadar uzun süre işe yarasın diye. Artan
  boşluk Gold kaplamanın fiyatlandığı yer.
- Kaplamalar 6000-11 000. Her biri, parasını paylaştığı dalın son adımından
  pahalı: ağaç 24. bölümde bittikten sonra hâlâ biriktirilecek bir şey olsun
  diye. Yükseltmelerin hepsi bitiyor, oyun bitmiyor.
- Boosterlar 120-150, yani o meyveden bir bölümlük kazancın ~%30-40'ı. Tek
  tekrar eden gider bunlar; 40-50'de adı vardı kendi yoktu.
- Sandık, görevler, başarımlar ve günlük ödül de aynı oranda büyüdü. Sandık
  artık bir bölümlük kazanç değerinde — onu ikiye katlayan ödüllü reklam
  ancak o zaman bir teklif.
- Meyve paketleri en pahalı dalın %21'i (küçük) ve %69'u (büyük): alınmaya
  değecek kadar çok, oyunu satın alıp bitirtmeyecek kadar az.

`scratchpad/holeecon.mjs` bunların hepsini ölçüyor ve eşiklerle bekliyor.
Tarla tohumlanıyor: tohumsuz bırakıldığında aynı bölüm her çalıştırmada farklı
bir dağılım veriyordu (20. bölüm bir seferde 240 çilek, bir seferde 58), yani
eşik koyan bir testin geçip geçmemesi zara bağlıydı.

Eşikler keyfî değil: tarla 34 satırda (13. bölüm) büyümeyi bırakıyor ve
desenler ondokuzda bir başa dönüyor, yani oyunun yeni bir şey gösterdiği kısım
25 civarında bitiyor; kapalı testte kimse 45'i geçmedi. Ağacın o ilk kısım
boyunca sürmesi, her şeyin ise ancak bilinen en uzak noktaya yaklaşırken
tamamlanması isteniyor.

**Kapalı testteki kayıtlara dokunulmadı.** Fiyatlar arttı ama kimsenin kesesi
küçülmedi; eski ekonomide zaten her şeyi almış olan oyuncu her şeye sahip
kalıyor, yarıda kalan da elindekiyle ilk birkaç adımı almaya devam ediyor.
Göç kodu yazmak, yalnızca yanlış gidebilecek yeni bir yol açardı.

## Menü, kaldığın yerin artığını miras alıyordu

Menünün arkasında canlı bir 3B diorama var — gerçek delik, gerçek meyveler,
yavaşça dönen bir tarla. Ama `buildMenuDiorama()` yalnızca meyveleri yeniden
diziyordu; **zemin, tema ve voksel bayrağı son oynanan bölümden kalıyordu.**

Sonuç şu: 9. bölümden sonra temalar koyulaşıyor (mağaza zemini, istasyon
güvertesi, uzay) ve menü de sessizce onlarla birlikte kararıyordu. Oyunun ilk
ekranı, her mağaza görselinde görünen ekran, oyuncunun oynamayı nerede
bıraktığına göre belirleniyordu. Kimse öyle olsun demedi. Kapkara bir zeminin
üstünde oyun ızgarası görünüyordu ve ekran yarım kalmış gibi duruyordu.

Aynı hatanın ikinci yüzü: **voksel bayrağı da miras kalıyordu.** 9. bölümde
(Blocks) durduysan menüdeki meyveler piksel oluyordu. On dokuz bölümden biri
voksel; menüde onları göstermek oyunun kendini büyük ölçüde olmadığı bir şey
olarak tanıtması demek. Mağaza karesi tam olarak böyle çekilmişti.

İkisi de artık menüde sabit:

```js
const MENU_THEME = 'beach';
function buildMenuDiorama() {
  applyTheme(THEMES[MENU_THEME]);
  setVoxelField(false);
  ...
```

Kum oyunun sahip olduğu en parlak şey ve herkesin başladığı bölüm, yani menü
artık son tarlaya değil oyunun kendisine benziyor.

**Logo da bu yüzden değişti.** Beyaz harf, camgöbeği kontur — koyu zemin
varsayımıyla seçilmişti. Denizin üstünde camgöbeği camgöbeğine biniyor ve
kontur kayboluyordu; başlık tam da en yüksek sesle konuşması gereken yerde
kısılıyordu. Şimdi krem dolgu, koyu turuncu kontur ve altında sert bir gölge
var, yani sahnenin üstüne boyanmış değil önünde duruyor.

### Booster rafı su hattını kesiyordu

Raf **ekran yüksekliğinin bir oranıyla** (%23.5) konuluyor, su hattı ise 3B
sahne tarafından — ve ikisi birlikte ölçeklenmiyor. Ölçüldü:

| Ekran | Kum nerede başlıyor | Raf nerede |
|---|---|---|
| 412×915 | 300 | 215–323 |
| 412×732 | 209 | 172–280 |
| 360×800 | 263 | 188–296 |

Her boyutta kesiyordu: kaideler denizde, etiketler kumda, düşmüş gibi.

**Rafı su hattına bağlamayı denedim, daha kötü.** Uzun telefonda meyve
halkasının ve bölüm rozetinin üstüne biniyor; kısa telefonda ise çizginin
üstünde koyacak yer yok — deniz bandı 63px, raf 108px. Yani "hangi tarafa
koyayım" sorusunun doğru cevabı yok.

**Kart çözdü, hem de hiçbir şeyi kıpırdatmadan.** Yarısı suda yarısı kumda
olmak sadece nesnenin kendi zemini olmadığı için yanlış görünüyordu. Zemin
verilince — yumuşak, yarı saydam, yuvarlak bir kart — çizginin nereye
düştüğünden bağımsız olarak açıkça sahnenin üstünde duran bir arayüz parçası
oluyor.

### Alt bardaki her sekmenin adı var

Beş sekmeden yalnızca ortadakinin yazısı vardı (`.lb { display: none }`,
`.mid .lb { display: block }`). Bu, diğer dördünü gidilebilecek dört yer
değil, ortadakinin yanındaki süs gibi gösteriyordu — ve bir kalkanın ya da
kupanın neyi açtığı simgeden anlaşılmıyor. Hepsi adlandırıldı; seçili
olmayanlar biraz daha sönük, böylece bulunduğun sekme yine öne çıkıyor.

Yazılar barı uzattığı için `--navPad` de değişti, ama onu zaten
`fitMenuNav()` ve `ResizeObserver` ölçüyor — Play düğmesinin barın arkasında
kalmasına yol açan hatadan sonra konmuştu. `scratchpad/holead.mjs` beş
düğmenin de reklamın ve barın üstünde durduğunu doğruluyor.

**Ölü dosya:** `fruithole/assets/menu-bg.png`. Boyanmış menü arka planıydı
(`a2741de`), `1052e99`'da yerini canlı dioramaya bıraktı ve o günden beri
hiçbir şey onu yüklemiyor — ama `build-www.mjs` kopyalamaya devam ediyordu,
yani her paket 96KB'ı boşuna taşıyordu. Artık kopyalanmıyor. Kaynak dosya
depoda duruyor, boyanmış görünüm bir gün istenirse diye.

## Uygulama içi satın alma (IAP)

Mağaza ekranı ve dört ürün hazır; ürün kimlikleri Play Console'da aynı
adlarla oluşturulmalı:

| Ürün kimliği | Tür | İçerik |
|---|---|---|
| `fruithole_remove_ads` | tek seferlik | banner + geçiş reklamları kalkar (ödüllü kalır) |
| `fruithole_starter` | tek seferlik | her meyveden 2500, her booster'dan 3, üstüne reklamsız |
| `fruithole_pack_small` | tüketilebilir | her meyveden 1800 |
| `fruithole_pack_large` | tüketilebilir | her meyveden 6000 |

Miktarlar ürünün `fruit` alanında duruyor; açıklama satırı ve `grant()` ikisi
de oradan okuyor, böylece üç yerde birden değiştirilmesi gereken bir sayı
kalmıyor. Neden bu büyüklükte olduğu aşağıdaki "Ekonomi" bölümünde.

### Eklenti

`@capgo/native-purchases`, doğrudan Google Play Billing ile konuşuyor.

Burada aylarca **yanlış bir yol yazılıydı**: `@revenuecat/purchases-capacitor`.
Kontrol edilince hâlâ `@capacitor/core: ^5.0.0` bildirdiği görüldü, bu proje
ise Capacitor 8 — liderlik tablosunu bekleten uyuşmazlığın tıpatıp aynısı.
Üstelik oyunun ihtiyaç duymadığı bir şey için ödemenin arasına üçüncü bir
taraf sokuyor. Seçilen eklenti `>=8.0.0` bildiriyor, baştan sona Capacitor 8
ile derleniyor ve Google'ın artık zorunlu tuttuğu Play Billing Library 8
üzerinde.

```bash
npm install            # package.json'da zaten yazılı
npm run sync:fruithole
```

### Bu katmanın neden tek çağrıdan ibaret olmadığı

Play'in, kaçırılırsa **gerçekten para kaybettiren** iki kuralı var:

- **Tek seferlik ürün üç gün içinde `acknowledge` edilmezse** Google parayı
  kendiliğinden iade ediyor. Oyuncu aldığını kullanmaya devam ediyor, para
  geri gidiyor, uygulamada bunu söyleyen hiçbir şey yok.
- **Tüketilebilir ürün `consume` edilmezse** Play onu hâlâ "sahip olunuyor"
  sayıyor ve oyuncu ikinci kez satın alamıyor. Meyve paketleri tekrar tekrar
  alınsın diye var.

İkisi de içerik oyuncuya **yazıldıktan sonra** hallediliyor, yani Play'de
kapanmamış bir alım "belki teslim edilmedi" demek. Sıra 24 Aralık'a kadar
tersti ve eklenti kendiliğinden onaylıyordu: başlangıç paketini ödeyip
oyunu o anda kapatan oyuncuya reklamsızlık geliyor, meyve hiç gelmiyordu.
`iap.paid` içeriği verilmiş jetonları tutuyor ki ikinci deneme iki kez
vermesin. `restorePurchases()` çağrılmıyor, çünkü Android'de her alımı
onaylayıp o işareti siliyor. `syncPurchases()` ayrıca her açılışta çalışıyor: yarıda kalmış
bir satın alma, yeniden kurulum ya da ikinci bir cihaz kendiliğinden
düzeliyor.

### `entitle` ve `grant`

Ürünün kalıcı yarısı `entitle()`, tek seferlik içeriği `grant()`. Geri
yükleme yalnızca birincisini tekrar uyguluyor.

Bu ayrım bir hatadan çıktı: başlangıç paketi reklamları `grant()`'in içinden
kaldırıyordu, geri yükleme ise yalnızca `iap.starter`'ı yazıyordu. Yani
paketi alıp uygulamayı silip kuran oyuncu, reklamlardan kurtulmak için para
ödemiş olmasına rağmen **reklamları geri alıyordu**. Geri yüklemede
`grant()` çağırmak da tersi hata olurdu: her kurulumda her meyveden 2500,
sonsuza kadar.

### Fiyatlar

Cihazda fiyat Play'den geliyor (`priceString`), `PRODUCTS` içindeki dolar
değerleri yalnızca tarayıcı için yer tutucu. Mağaza dolar kullanmayan
ülkelerde de açılacak ve sabit fiyat göstermek inceleme reddi sebebi.

Tarayıcıda satın alma yapılmaz, ürünler akışı denemek için doğrudan verilir.

### Manifest

`patch-manifest.mjs` fruithole için `com.android.vending.BILLING` iznini de
yazıyor. Play Billing kitaplığının kendi manifest'i bunu bildiriyor olmalı ve
birleştirici eklemeli, ama eklentinin kendi `AndroidManifest.xml`'i bomboş ve
iznin gelip gelmediği ancak derlenmiş paketi açıp bakarak görülüyor. İki kez
bildirilmesi zararsız, hiç bildirilmemesi sessizce çalışmayan bir mağaza.

### Önce satıcı hesabı (13 Eylül 2026'da anlaşıldı)

Kod hazır, ürünler **yok** — ve olamaz da. Play Console → Para kazanın →
Tek seferlik ürünler sayfası şunu diyor:

> Bu sayfaya erişebilmek için Google Payments satıcı hesabı oluşturmanız
> gerekiyor

Yani dört ürün kimliği hiç oluşturulmadı, çünkü satıcı hesabı olmadan Play'de
uygulama içi ürün diye bir şey açılmıyor. Bu, IAP'nin telefonda
denenemeyeceği anlamına geliyor: mağaza açılır, dört ürün de fiyatsız görünür.

Sıra: **ödeme profili → satıcı hesabı → ürünleri oluştur → etkinleştir →
ancak o zaman test.** Google'ın doğrulaması birkaç gün sürebiliyor ve
bireysel hesapta ad/adresin kimlikle birebir uyuşması isteniyor.

**Reklamları etkilemiyor.** AdMob ayrı bir sistem ve kendi hesabıyla zaten
çalışıyor, yani oyun üretime bu olmadan da çıkabilir; yalnızca satın almalar
onay gelene kadar ölü kalır.

Bu, fiyat düzeltmesinin neden doğru iş olduğunu da gösteriyor: ürün yokken
eski kod dolar yer tutucularını gerçek fiyat gibi gösteriyordu ve ilk
telefon denemesinde bu bir kod hatası sanılacaktı.

### Test ve sınırı

`scratchpad/holeiap.mjs` eklentinin yerine çağrıları kaydeden bir sahtesini
koyuyor: tek seferlikte acknowledge var consume yok, tüketilebilirde tersi,
aynı paket ikinci kez alınabiliyor, yarıda kalmış satın alma açılışta
kurtarılıyor, geri yükleme kalıcı hakkı geri veriyor ama içeriği yeniden
vermiyor, iptal hiçbir şey vermiyor.

**Bu testin söylemediği şey:** native tarafın gerçekten derlendiği ve gerçek
para aldığı. Bu kutuda Android SDK yok. Onu telefonda görmek gerekiyor —
Play Console'da kapalı test kanalına yükleyip lisanslı test hesabıyla.

### Telefonda görülen (16 Eylül 2026, sürüm 21)

Mağaza ekranı gerçek bir cihazda açıldı ve dört ürünü Play'in verdiği
fiyatlarla gösterdi:

```
Remove ads     ₺114,99
Starter pack   ₺174,99
Fruit basket   ₺57,99
Fruit truck    ₺144,99
```

Bu üç şeyi birden doğruluyor ve üçü de buradan doğrulanamıyordu:

1. **Eklenti Capacitor 8'de gerçekten derleniyor.** Uyuşmazlık riski en
   büyük bilinmeyendi; RevenueCat ve liderlik eklentisi tam bu yüzden
   elendi.
2. **`getProducts` çalışıyor ve fiyatlar mağazadan geliyor** — ekranda dolar
   yer tutucuları değil, hesabın ülkesine göre biçimlenmiş ₺ değerleri var.
3. **Ürün miktarları doğru bağlanmış**: 2.500 / 1.800 / 6.000, yani
   `PRODUCTS` içindeki `fruit` alanı açıklama satırına doğru yansıyor.

**Hâlâ görülmeyen:** satın almanın kendisi. Play penceresi açılıyor ama
gerçek kartı gösteriyor, yani lisans testi o hesapta etkin değil — lisans
testi listesine eklenen adres ile telefondaki Play hesabının aynı olması ve
ayarın yayılması gerekiyor. Yani `purchaseProduct` → `consumePurchase`
zinciri ve bir paketin **ikinci kez** alınabilmesi hâlâ yalnızca sahte
eklentiyle doğrulanmış durumda.

Kapalı test kanalındaki gruba eklenmiş olmak bunu sağlamıyor: **kapalı test
kimin indirebileceğini, lisans testi kimin ödemeden satın alabileceğini
belirliyor** — ikisi Play Console'da ayrı ayarlar ve ikincisi bu sayfada
"E-posta listeleri" altındaki adreslere bakıyor, oraya yazılmış bir grup
adresini açmıyor.

Sahiplik `localStorage`'da (`fruithole_iap`) tutulur; kullanıcı uygulamayı
silip kurarsa "Satın alımları geri yükle" düğmesi gerekir, o da yalnızca
uygulamada çalışır. Açılıştaki `syncPurchases()` çoğu durumda o düğmeye
basılmadan da halletiyor.

## Reklamlar

Fruit Hole'un **kendi AdMob birimleri** koda girildi (`AD_UNITS`):

| Yer | Kimlik |
|---|---|
| Uygulama (AdMob App ID) | `ca-app-pub-2542927456156553~1831319279` |
| Ödüllü | `ca-app-pub-2542927456156553/1107755343` |
| Geçiş | `ca-app-pub-2542927456156553/1629344577` |
| Banner | `ca-app-pub-2542927456156553/9507834591` |

**9 Kasım'da kayıt değişti.** AdMob'da aynı oyun için iki kayıt vardı:
kodun kullandığı `fruit-hole` (~4653695871) Play'e bağlı değildi ve
"sınırlı reklam sunumu"nda kaldı; Play'e bağlı ve app-ads.txt'si
doğrulanmış `Peelo: Fruit Hole` (~1831319279) ise hiç birimi olmayan
boş bir kayıttı. Birimler ikincisinde açıldı ve kod oraya taşındı
(v51 ile). Eski kaydın geçmiş kazancı orada kalıyor; yeni sürüme
geçmeyen telefonlar eskisinden istemeye devam ediyor.

**App ID koda değil, Android manifest'ine girer** — ve manifest `cap add`
ile üretildiği için native proje her yeniden oluşturulduğunda kaybolur.
Elle eklemeyi hatırlamak gerekmesin diye `patch-manifest.mjs` bunu
`add:*` ve `sync:*` komutlarının parçası olarak yazıyor; zaten varsa
dokunmuyor. Yani ekstra bir şey yapmana gerek yok.

Bu satır olmadan uygulama **açılır açılmaz çöker**.

### Test reklamı mı, gerçek reklam mı: hatırlamak zorunda değilsin

`index.html` içinde `const ADS_TESTING = true;` duruyor ve **kaynak dosyada
hep true kalıyor.** Elle çevirmiyorsun; hangi komutu çalıştırdığın
belirliyor:

| Komut | Reklamlar | Nerede kullanılır |
|---|---|---|
| `npm run aab:fruithole` | **test** | kapalı test, kendi telefonunda deneme |
| `npm run release:fruithole` | **gerçek** | yalnızca üretime yüklenecek derleme |

`build-www.mjs` `LIVE_ADS=1` görürse `www-fruithole/`'a yazarken sabiti
`false`'a çeviriyor — `fruithole/index.html`'e dokunmuyor, yani depo hep
güvenli halde duruyor. Her derleme hangisini ürettiğini de yazıyor:

```
www-fruithole/index.html güncellendi (Fruit Hole) — reklamlar test.
www-fruithole/index.html güncellendi (Fruit Hole) — REKLAMLAR GERÇEK. ...
```

Bunun elle çevrilen bir sabit olması iki yönde birden tuzaktı ve ikisi de
pahalıydı: **açık unutulursa** üretim sürümü test reklamı gösterir, iki
hafta beklersin ve sıfır kazanırsın; **kapalı unutulursa** kendi
telefonunda kendi canlı reklamına tıklarsın, bu da AdMob hesabını
kapattırır. Tek savunma "unutma" idi. Artık yanlış olan şey yanlış komut
çalıştırmak, o da çıktıda yazıyor.

`release:fruithole` ile ürettiğin `.aab`'yi **kendi telefonuna kurma.**
Play'e yükle, gerisini testçiler oynasın.

Tarayıcıda reklam çağrıları no-op'tur; ödüllü reklam doğrudan `true`
döner, yani oyun reklam ağı olmadan da birebir aynı oynanır.

| Yer | Reklam | "Reklamsız" alınırsa |
|---|---|---|
| Süre bitti ekranı, "📺 +15 saniye" | rewarded (bölüm başına 1) | kalır (isteğe bağlı, oyuncu lehine) |
| Sandık açıldıktan sonra, "📺 Double it" | rewarded | kalır |
| Günlük ödül ekranı, "📺 Claim double" | rewarded (günde 1) | kalır |
| Booster dükkanı, "📺 free" | rewarded (booster başına günde 1) | kalır |
| Her 3 bölümde bir, sonraki bölüme geçerken | interstitial | kalkar |
| Oyun sırasında altta | banner | kalkar |

### Ödüllü reklam yerleri

Uzun süre tek bir ödüllü yer vardı: kaybettin, "+15 saniye". Türün standardı
en az üç yer ve bunlar oyunun mekaniğine dokunmadığı için gelir tarafında en
ucuz kazanç.

**Hepsi `watchAdFor()` üzerinden geçiyor.** Üçünü ayrı ayrı yazmak aynı iki
hatayı üç kez yapmak demekti: düğmeye iki kez basılıp tek reklamla iki ödül
alınması, ve reklam gelmeyince düğmenin kapalı kalıp bir daha açılmaması.
Tek yol var, düğmeyi kapatıyor, beklerken `…` yazıyor, ödülü yalnızca reklam
gerçekten izlenince veriyor, izlenmezse düğmeyi geri açıyor.

**Sandık.** Katlama, ödül *verildikten sonra* çıkıyor, onun yerine değil.
Meyve zaten sayaca düştü; bu yalnızca üstüne ekliyor, dolayısıyla reddetmek
hiçbir şeye mal olmuyor ve teklif bir geçiş ücreti gibi okunmuyor. Yeni bir
kaplama açıldıysa yazı bir an ona geçiyor, katlama onun üstüne konuşmuyor.

**Booster dükkanı — günde bir, booster başına.** Sınırsız bir "reklam izle,
booster al" düğmesi teklif değil, bedava ikinci para birimi olurdu; hem meyve
ekonomisini hem de başlangıç paketini satın alma sebebini boşaltırdı. Günde
bir olunca yarın oyunu açmak için bir sebep oluyor. Sınır `daily.freeBoosters`
içinde duruyor, yani gün sınırını `ensureDaily()` görevlerle ve giriş ödülüyle
birlikte tek yerden siliyor.

**Renk.** Hepsi yeşil, amber değil. Amber ana eylemin rengi (Next, Buy,
Claim); ödüllü düğme amber olsaydı oyuncu Devam sanıp basardı, ya da tersi —
saklayabileceği meyveyi harcardı.

**"Reklamsız" satın alınsa bile duruyorlar.** Oyuncunun kendi isteğiyle
izlediği, karşılığında bir şey aldığı reklam, kaldırılmasını istediği reklam
değil.

Ölçen dosya `scratchpad/holerewarded.mjs` — 15 kontrol. Tarayıcıda
`showRewarded()` doğrudan `true` döndüğü için sınanan şey reklamın kendisi
değil: ödülün bir kez verilmesi, ikinci basışın engellenmesi ve günlük
sınırın yeniden açılışta da durması.

### Reklam ekranı kaplarken saat işliyordu

Telefondan gelen bir kare: **42. bölüm, tarla bomboş beyaz, saat 2:02**, ve
üstünde boyanmayan bir geçiş reklamının kalıntısı — kırık bir resim simgesi,
sağda sessize alma şeridi, bir geri sayım. Oyunun kendisinden gelemezdi:
`index.html` içinde **tek bir `<img>` etiketi yok** (her şey prosedürel
geometri ve tuval dokusu), ekranda gördüğü "Size 1" yazısı da dosyanın
hiçbir yerinde geçmiyor. Yani beyaz alanın üstündeki her şey reklam
görünümüydü, altındaki boş tarla ise düşen WebGL bağlamıydı.

Asıl mesele şuydu: **arkada bölüm çalışmaya devam ediyordu.** `nextLevel()`
geçiş reklamını gösterip hemen `startLevel()` çağırıyor, yani tarla kuruluyor
ve geri sayım reklamın altında işlemeye başlıyor. Oyuncu reklamı kapattığında
zaten kaybetmiş oluyor.

`visibilitychange` zaten dinleniyordu ama yalnızca müziği susturuyordu. Artık
**oyunu da duraklatıyor**:

```js
document.addEventListener('visibilitychange', () => {
  if (document.hidden) { pauseGame(); music.stop(); }
  else refreshMusic();
});
```

Duraklamayı reklam SDK'sının kendi olaylarına değil buna bağlamak bilinçli:
hangi isimle gelirse gelsin **her tam ekran reklam web görünümünü arka plana
atıyor**, gelen arama da atıyor, oyuncunun başka uygulamaya geçmesi de.
Üçünün de doğru cevabı aynı. Geri gelindiğinde oyun kendiliğinden devam
etmiyor, duraklama paneli duruyor — yarım bırakılmış bir sürüklemeye
körlemesine dönmek yerine oyuncu kendi başlatıyor.

Ölçümü `scratchpad/holehide.mjs` yapıyor. Oradaki gizlenme taklit: headless
Chromium'da ikinci bir sayfayı öne getirmek sekmeyi gizli saymıyor
(`document.hidden` false kalıyor, test hiçbir şey ölçmemiş oluyor), o yüzden
özellik geçersiz kılınıp olay elle gönderiliyor. Sınanan şey olayın kendisi
değil, oyunun ona verdiği tepki.

### Ödüllü reklam asla askıda kalmamalı

`showRewarded()` yalnızca `onRewardedVideoAdDismissed` olayını bekliyordu.
Gösterilip de kendini kapatmayan bir reklam — boyanmayan bir kreatif tam
olarak bunu yapıyor — sözü sonsuza kadar askıda bırakıyordu. Çağıran taraf
`revive()` ve ilk iş olarak kendi düğmesini kapatıyor; yani oyuncu, artık
hiçbir şey yapmayan bir "📺 +15 saniye" düğmesiyle kayıp ekranında kalıyor,
tek çıkış uygulamayı öldürmek oluyordu.

Artık her çıkış kapalı: ödül, kapanma, **iki başarısızlık olayı**
(`onRewardedVideoAdFailedToLoad`, `onRewardedVideoAdFailedToShow`) ve
eklentiden hiçbir şey gelmemesi ihtimaline karşı 90 saniyelik bir bekçi.
Ne olursa olsun söz **bir kez** çözülüyor.

## Geliştirme

`index.html`'i doğrudan tarayıcıda aç (Three.js'i CDN'den çeker, internet
gerekir). Paketlenecek, kütüphanesi yerel sürümü üretmek için depo kökünde:

```bash
npm run build:www        # -> www-fruithole/
```

Ölçümler (`node build-www.mjs` sonrası, `scratchpad/hole*.mjs` — sayısı
burada yazmıyor, çünkü her yeni testte eskiyip yanlış oluyordu):

```bash
node scratchpad/holegrow.mjs     # delik ne kadar hızlı büyüyor
node scratchpad/holebalance.mjs  # süpürme süresi ve dev meyve eşiği
node scratchpad/holecircles.mjs  # Bubbles daireleri yuvarlak ve ayrık mı
node scratchpad/holeecon.mjs     # dükkân kaçıncı bölümde bitiyor
node scratchpad/holeiap.mjs      # satın alma acknowledge/consume ediliyor mu
node scratchpad/holecam.mjs      # kamerayı delikten başka bir şey oynatıyor mu
node scratchpad/holebomb.mjs     # bombalar bölümü bitirilemez yapıyor mu
node scratchpad/holerock.mjs     # kayalar tahtayı kapatıyor mu, durduruyorlar mı
```

Hepsi Playwright + başsız Chromium ile çalışıyor. `holecontext.mjs` ayrıca
**Pillow** istiyor (ekran görüntüsündeki renk sayısını sayıyor):

```bash
pip install pillow
```

Bu bir kez kafa karıştırdı: konteyner yeniden kurulunca Pillow kayboldu,
ölçüm sessizce 0 döndü ve test "tarla çizilmiyor" dedi — tarla gayet
çiziliyordu. Artık ölçüm aracı çalışmıyorsa test düşmüyor, durup sebebini
söylüyor. Bir testin verebileceği en pahalı cevap, olmayan bir hatayı varmış
gibi göstermesi.

`window.fruitHoleShake()` kameranın anlık konumunu veriyor. Ölçtüğü kombo
tekmesi kaldırıldı ama kendisi kaldı: artık baktığı şey, kamerayı delikten
başka **hiçbir şeyin** oynatmadığı.

O cümle bir kez yumuşatıldı. Tanıtım klibinin soğuk açılışı için
`fruitHoleCamLook(x, z)` eklendi: kamera bir süre deliği değil verilen
noktayı takip ediyor. Oynanışta hiç çağrılmıyor ve çağrılmadıkça takip hedefi
delik — ama artık çizim döngüsünün ortasında bir dal var, yani sınırının
ölçülmesi gerekiyor. `scratchpad/holecam.mjs` üçünü birden tutuyor:
dokunulmamış oyunda kamera delikte, baktırılınca hedefte kalıyor (delik
uzaklaşırken), bırakılınca deliğe dönüyor. Dördüncüsü `fruitHoleZoom(null)`
— klip yakın plandan normale açılırken "normal"i oyundan soruyor, iki yere
yazılsaydı ayrışırdı.

### Telefonda ileri bir bölümü açmak: `START_LEVEL`

"24. bölüm bu telefonda takılıyor mu" sorusunun cevabı yirmi üç bölüm
oynamaktan geçiyordu. Mağaza sürümünde kaydı elle kurcalamak da mümkün değil:
o derleme hata ayıklamaya kapalı, `chrome://inspect` onu görmüyor.

```
$env:START_LEVEL=24
npm run apk:fruithole
Remove-Item Env:\START_LEVEL
```

Çıkan APK istenen bölümden açılıyor ve haritada oraya kadar her şey açık.
Bayrak `ADS_TESTING` ile aynı yolu izliyor — kaynakta `const START_LEVEL = 0;`
hep kapalı duruyor, değeri `build-www.mjs` derleme sırasında koyuyor. Elle
çevrilen bir sabit olsaydı açık unutulduğunda herkesin oyunu 24. bölümden
başlardı; bunun eşi bir kez zaten yaşandı (aşağıda, "Test reklamı mı, gerçek
reklam mı").

İki koruma var, ikisi de bir hatayı sessiz olmaktan çıkarıyor:

* **İlerleme kaydedilmiyor.** Bölüm yalnızca o oturum için ileri alınıyor,
  `localStorage`'a yazılmıyor. Yoksa test için kurulan APK, üstüne sonradan
  mağaza sürümü gelince gerçek ilerlemeyi 24'e sıçratmış olurdu.
* **Sürüm yazısı değişiyor:** menünün köşesinde `1.11 (33)` yerine
  `1.11 — test L24`. Ekranda hangi derlemenin olduğu karışırsa ölçüm de
  karışır.

Kurarken: bu APK senin yükleme anahtarınla imzalı, mağazadaki ise Google'ın
imza anahtarıyla. İmzalar farklı olduğu için **önce mağaza sürümünü
kaldırman** gerekiyor, yoksa Android "Uygulama yüklenmedi" diyor.

`node scratchpad/holestart.mjs` ikisini birden ölçüyor: bayraklı derleme
istenen bölümden açılıyor mu, ve bayraksız derleme bundan etkilenmemiş mi.

## İkon, splash ve mağaza görselleri

Hepsi kodla üretiliyor, kaynak görsel tutulmuyor:

```bash
python3 fruithole/make-assets.py     # Pillow gerekir
```

Çıktılar `fruithole/assets/` (ikon 1024², adaptive ön/arka plan, splash 2732²)
ve `fruithole/store/feature-1024x500.png`. Android ikon/splash boyutlarını
üretmek için (native proje eklendikten sonra, depo kökünde):

```bash
npm run assets:fruithole
```

Çıktı `android-fruithole/` projesine yazılır. Araç `capacitor.config.js`'i
okumadığı için hedef projeyi `--androidProject` ile açıkça veriyoruz;
onsuz varsayılan `android/` klasörüne bakıp "platform bulunamadı" diyor.

Mağaza ekran görüntüleri (`fruithole/store/1-menu.png` … `5-goals.png`,
1080×1920) gerçek oynanıştan alındı; listeleme metni ve form cevapları (İngilizce)
[`store/listing-en.md`](store/listing-en.md) dosyasında.

Reklam gösterildiği için gizlilik politikasının bir adreste **yayınlanması**
zorunlu; bu yüzden [`docs/privacy.html`](../docs/privacy.html)
GitHub Pages ile yayınlanıyor:

```
https://kaancetinkaya.github.io/holegame/privacy.html
```

Politikayı değiştirirsen `docs/` altındaki dosyayı düzenle — Pages doğrudan
oradan yayın yapıyor, ayrıca bir yere kopyalamaya gerek yok.

## Tek dosyalık sürüm (paylaşmak / telefonda denemek için)

```bash
python3 fruithole/build-standalone.py /bir/yer/fruit-hole.html
```

Three.js'i sayfanın içine gömer; ortaya çıkan tek HTML dosyası internetsiz,
başka hiçbir dosyaya ihtiyaç duymadan açılır (~1.25 MB). Bir yere yükleyip
telefondan denemek ya da birine göndermek için bunu kullan.

## Bulmaca bölümleri 🧩

Fruit Hole bir arcade oyunu: kaybettiren şey parmağın. Yeterince hızlı
süremezsen saat bitiyor, ve **yanlış bir hareket yok** — hangi meyveyi önce
yediğin hiçbir şeyi değiştirmiyor, çünkü sonunda hepsini yiyorsun. Oyuncunun
verdiği tek karar rota, o da yalnızca hızı etkiliyor.

Bulmaca olabilmesi için geri alınamaz bir yanlış lazım. Oyunda tek yönlü olan
bir şey ilk günden beri var: **delik küçülmüyor.** Bugüne kadar bu hep bir
ödüldü. Bulmaca bölümü onu bir borca çeviriyor.

Tahta bir koridor ve odalardan ibaret. Odaların koridora bakan duvarında birer
kapı var ve kapılar farklı genişlikte. Delik yedikçe büyüyor:

* dar kapılı odaya **girmeden önce** şişersen, o oda bir daha açılmıyor;
* bir odayı yedikten sonra **çıkabilmen** de gerekiyor, yani kapının hem
  girişe hem çıkışa yetmesi lazım;
* son oda tek yönlü — sırası gelince girilebiliyor, yendikten sonra
  çıkılamıyor. Zaten yapacak iş kalmadığı için bu bir ceza değil, bir kural.

Saat yok. Üst satırda `∞` yazıyor ve ana döngü bulmacada saate hiç dokunmuyor.
Düşünecek adam acele ettirilmez. Yıldız da saatten okunamadığı için başka bir
şeyi ölçüyor: kaç denemede çıkardığın (ilkinde üç, ikincide iki, sonrası bir).

Bölümler: 18, 28, 38… Kaya 9. bölümde tanıtılıyor ve bulmacanın tamamı kayadan
duvarlar — 8'de olsaydı oyuncunun gördüğü ilk kaya aynı zamanda geçemediği ilk
kapı olurdu, yani kural tanıtılmadan sınav. 9-17 arası sıradan kayalarla "bu
şey deliği durduruyor" öğreniliyor. Üç oda, 28'den sonra dört (tahta orada 34
sıraya ulaşıyor ve dördüncü kapı ancak o derinliğe sığıyor).

### Geçiş kuralı yeni değil, ölçülen bir sonuç

`pushOutOfRocks` deliği her kayadan `holeRadius + kaya.r` uzakta tutuyor. İki
kaya merkez merkeze `D` uzaktaysa aradan geçebilen en büyük delik:

```
limit = D / 2 - ROCK_R
```

Yani kapı için yeni bir çarpışma kodu yazılmadı; var olanın sonucu hesaplandı.
`holepuzzle.mjs` bunu tasarlanan sayıdan değil **konan kayalardan** ölçüyor —
sınırın altındaki deliği kapının ortasına koyup itilmediğini, üstündekini
koyup itildiğini görüyor.

### Tahta önce kuruluyor, soru sonra soruluyor

Sıra önemli ve tersi çalışmıyor:

1. Duvar çizgilerine yakın meyveler ve koridordakiler alınıyor. Koridor
   bilerek boş: orası düşünme yeri. Orada meyve olsaydı oyuncu odalara
   girmeden de büyüyebilirdi.
2. Her odada **kalan** meyvenin büyütme değeri toplanıyor. Ölçülüyor,
   varsayılmıyor — düzen odalara eşit meyve dağıtmıyor.
3. Kapı genişlikleri o toplamlardan hesaplanıyor.
4. Kayalar konuyor.

Kapılar önce seçilseydi tahtaya uymazdı: `growthUnit()` canlı meyve sayısına
bakıyor, yani bir odanın ne kadar büyüteceği ancak ayıklama bittikten sonra
belli oluyor.

Boş kalan oda dolduruluyor (`PUZZLE_MIN_ROOM = 30`). Ölçüldü: bazı düzenler
kocaman boşluklar bırakıyor ve 38. bölümde bir oda **sıfır** meyveyle çıktı —
soru sormayan bir oda, yani kapısının genişliğinin anlamı olmayan bir oda.
18. bölüm de toplam 71 meyveyle çıkıyordu, bölüm olmaya yetmiyordu.

### "Sıkıştın" kararı tek yönlü olmak zorunda

Yanlışlıkla "sıkıştın" demek, hâlâ yolu olan bir oyuncunun bölümünü elinden
almak demek. O yüzden oyun içindeki karar arama yapmıyor, yalnızca
kanıtlanabilir iki hâle bakıyor — delik küçülmediği için ikisi de geri
dönüşsüz:

* içinde olduğun odanın kapısından artık çıkamıyorsun ve dışarıda meyve kalmış;
* koridordasın ve meyve kalan odaların hiçbirine sığmıyorsun.

Odayı yarım bırakıp dönmek gibi ince oyunlar bu kuralı yanıltmıyor: ikisi de
yalnızca yarıçapa bakıyor.

Tam arama (`puzzleFeasible`, alt küme üstünde) yalnızca **tahtayı kurarken** ve
testte kullanılıyor. O arama odaların tam yendiğini varsayıyor, yani ihtiyatlı:
"çözülebilir" dediğinde gerçekten çözülebilir, ama "çözülemez" demesi kesin
değil. Bu yüzden oyuncuya o karar hiç gösterilmiyor.

### Ölçüm

`scratchpad/holepuzzle.mjs` — sekiz bulmaca bölümü kuruyor ve her birinde:

```
oda sayısı · tahta çözülebilir (tam arama)
kapı genişliği kayalardan ölçüldü (tasarım ile aynı mı)
kapı odanın bandına sığıyor · her oda dolu
sınırın altındaki delik geçiyor, üstündeki geçmiyor (gerçek çarpışma)
ara duvarlar dolu, iki ucu da kapalı
koridorda meyve yok · her meyveye ulaşılabiliyor
```

Sonra iki koşu oynuyor: tahtanın kurduğu sıra baştan sona yürüyor ve tarla
bitiyor; tembel sıra (doğduğun uçtan başlayıp ilerlemek) ölüyor **ve** oyun
sıkışmayı aritmetiğin dediği adımda görüyor. Sekiz tahtanın sekizinde tembel
sıra düşüyor — yani tahta gerçekten bir soru soruyor.

İki ölçüm ilk yazıldığında yanlıştı, ikisi de sessizce:

* Ara duvarın dolu olduğu, deliği duvarın üstüne koyup itilmesine bakarak
  ölçülüyordu. Kaya deliği **duvar boyunca** itince `z` değişmiyor, yani her
  duvar "sızdırıyor" diye okunuyordu. Doğrusu kayalar arasındaki boşluğu
  ölçmek.
* "Kapan odayı **önce** ye, tahta ölsün" diye bir ölçüm vardı. O odaya önce
  girildiğinde delik küçük ve tek başına o odanın büyümesi kapıyı doldurmuyor,
  yani çıkabiliyor. Oda ancak **sırası gelince** kapan oluyor; ölçülecek
  eşitsizlik o.

## Tarla tek tek nesne değil, yığın

Her meyve kendi `THREE.Mesh`'iydi. Ölçüldü (`scratchpad/holeinstance.mjs`):

```
 blm | meyve | çizim | meyve başına çizim
   1 |   310 |   806 | 2.60
  24 |   537 |  1299 | 2.42
  53 |   451 |  1031 | 2.29
```

Kare hızı bu konteynerde ölçülemiyor — GPU yok, SwiftShader'la çiziliyor ve
zamanlama yük altında anlamsız. Ama çizim çağrısı belirlenimci ve o sayı iki
ayrı sorunun **aynı** sebebiydi:

* **Beyaz ekran.** Bağlam kaybı en ağır tahtalarda geliyordu. Geometri
  sızıntısı kapatıldığında da geçmemişti; kalan şey tahtanın kendi ağırlığı.
* **"Hep aynı tahta."** Rakiplerin tahtası tanınabilir bir şey — mısır
  koçanı, oyuncak ayı, Eyfel Kulesi — çünkü binlerce minik parçadan kurulu.
  Bizim ızgaramız on üç sütun, ve on üç sütunla resim çizilemez. Yoğunluğa
  çıkmanın önündeki duvar buydu.

Aynı geometri ve aynı malzemeden olan her şey artık tek bir `InstancedMesh`.
Meyvenin dört tipi, iri ve normal boyu, voxel tahtada başka geometrisi var —
yani bir tahta sekiz-on yığın, **meyve sayısı ne olursa olsun**.

```
 blm | meyve | çizim | önce
   1 |   292 |    65 |  806
  18 |   116 |   119 |  282     (bulmaca: yarısı kaya)
  24 |   579 |   130 | 1299
  53 |   520 |   103 | 1031
```

Geriye kalan elli kadar tekil nesne devler, kolos, bombalar ve tahtanın
kendisi (zemin, su, delik) — sayıları bölümden bağımsız.

### Çok parçalı olanlar da yığın

İlk geçişte yalnızca tek geometrili meyveler yığına girdi ve sayı 322'de
takıldı. Sebebi ölçüldü: 44. bölümde tahtada **356 tekil nesne** kalmıştı.
Üçü de `Group`:

* **Nesneler** (`propVisual`) — gövde, kol, tekerlek…
* **Saplı elma** — gövde, sap, yaprak. Ve iri meyve bütün çiziliyor, tahtanın
  %28'i iri, yani bu az bir şey değil.
* **Kayalar** — bir kaya üç taş. Elli yedi kayalık bir bulmaca duvarı 171
  nesne demekti; bulmaca tahtasının çizim çağrısının neredeyse tamamı buydu.

Şablonun her alt parçası kendi yığınını alıyor ve kopyanın matrisi parçanın
yerel matrisiyle çarpılıyor. Şablon bir kez kuruluyor, sahneye hiç konmuyor.

Kayaların tutamağı yok: hiç kıpırdamıyorlar, matris bir kez yazılıyor.

### Tarla önce veri, sonra nesne

Izgara döngüsü artık hiçbir şey çizmiyor; kayıt yazıyor. Nesneler en sonda,
`materialiseFruit` ile bir kez kuruluyor.

Erteleme yalnızca yığınlama için değil. Tahtadan parça alan üç yer var — kaya,
dev, kolos — ve üçü de kurulmuş nesneyi sahneden çıkarıp `visible = false`
yapıyordu. Artık kurulmamış olanı çıkarmak diye bir iş yok: `unbuildFruit` bir
bayrak çeviriyor, o kadar.

### Kırk yeri matrise çevirmemek

Dosyada `f.mesh.position.y`, `f.mesh.scale.x`, `f.mesh.rotation.y`,
`f.mesh.userData.ox` okuyan kırktan fazla yer var ve hepsi doğru şeyi okuyor.
Yığına geçerken o kırk yeri tek tek matris aritmetiğine çevirmek, kırk yeni
hata yeri açmak demekti.

Onun yerine yığındaki her parçaya `mesh` gibi davranan bir **tutamak**
veriliyor: konumu, ölçeği, dönüşü ve `userData`'sı olan sade bir nesne.
`fruitFlush(f)` o değerleri yığının matrisine yazıyor ve yalnızca hareket eden
üç yerde çağrılıyor — düşüş, sarsıntı, yutulma. Duran bir meyve için hiç
çalışmıyor.

`castShadow` istisna: gölge yığının tamamına ait, tek parçaya değil. Tutamakta
alıcı/atıcı olarak yığına bağlanmış durumda — tahtanın gölgesini kapatan iki
yardımcı (mağaza görseli ve tanıtım klibi) zaten hepsini birden kapatıyor,
yani istedikleri şey bu.

### Yığın da bırakılmak zorunda

`fieldGroup.clear()` yığını sahneden çıkarıyor ama GPU'daki matris tamponunu
bırakmıyor. Üç bin parçalık bir yığının matrisi 192 KB ve bölüm başına bir
tane — bırakılmasaydı bu tam olarak düzeltmeye çalıştığımız sızıntının aynısı
olurdu. `buildField` her kuruluşta öncekileri `dispose()` ediyor.

## Resim tahtaları

Play'de bu türün önde gidenlerinin tahtası **tanınabilir bir şey**: mısır
koçanı, oyuncak ayı, Eyfel Kulesi, su parkı, ananas. Bizimki yirmi dört
düzendi ve hepsi bir fonksiyon — `blob`, `sin`, kutupsal açı. Fonksiyon soyut
şekil veriyor, soyut şekiller de birbirine benziyor. Oyuncunun gördüğü şey
"hep aynı tahta, rengi değişmiş" ve bu doğru bir gözlem.

Eksik olan düzen sayısı değil, **çözünürlük**. Izgara on üç sütun; on üç
sütunla ayı çizilemez. Yoğunluğun önündeki duvar çizim çağrısıydı, ve o duvar
yığınlarla kalktı (yukarı bak). Şimdi çizilebilir.

Bir resim, kodda harf harf bir harita:

```
'......RRRRRRRRRR......',
'....RRRRRRRRRRRRRR....',
'..RRRRRAARRRRRRRRRRR..',
```

`R` çilek, `A` elma, `B` muz, `M` karpuz, `.` boş. Oyun haritayı
`PICTURE_SCALE` kadar büyütüyor: elle 22×30 çizmek yetiyor, tahtaya 44×60
olarak iniyor ve ekranda 1500-1850 parçalık bir şey oluyor. Elle 44×60 çizmek
de mümkündü ama üç resimde insanın sabrı bitiyor, ve büyütme görüntüyü
bozmuyor — rakiplerin tahtası da parçaları blok blok diziyor.

Bölümler: 3, 13, 23… Şu an sekiz resim var — Mushroom, Balloon, Ice Cream,
Strawberry, Watermelon, Pineapple, Cherries, Flower — yani 73. bölüme kadar
hiçbiri tekrar etmiyor. Liste büyüdükçe döngü uzuyor ve yeni bir resim eklemek
otuz satır metin.

Onda bir bölüm şimdilik bilerek: resim tahtası oynanış olarak süpürme, ve
arada ızgara düzenleri olmasa tahtanın "başka bir şey" olması sönerdi. Oranın
doğrusu telefonda oynanarak bulunur, burada değil.

### Palet dört renk

Oyunun dört meyvesi var: kırmızı, krem, sarı, karpuz. Siyah yok, yeşil yok.
Resimler buna göre seçiliyor ve bu bir kısıt değil bir eleme: ilk denemede bir
uğur böceği çizildi, siyahsız uğur böceği olmadığı için tahtada çiçek gibi
durdu. Yerine sıcak hava balonu geldi — kırmızı, beyaz ve sarı şeritli, yani
paletin tam da olduğu şey.

Haritalar elle sayılmıyor: dairenin ve elipsin denklemi bir betikte yazılıp
harfler oradan üretildi, sonra sonuç dosyaya **düz metin olarak** kondu. Böyle
hem satır uzunlukları tutuyor hem de resim kodda gözle görünüyor.

### Parça meyve değil, boncuk

İlk ölçüm: sıradan meyve geometrisiyle 1848 parçalık bir tahta **1.7 milyon
üçgen** çiziyordu — parça başına 920 üçgen, ekranda birkaç piksel kaplayan bir
şey için. Çizim çağrısı ona inmişti ama sorun yer değiştirmişti.

Bu boyutta parçanın dokusu zaten görünmüyor; görünen tek şey rengi. Sekiz
dilimli bir boncuk 84 üçgen:

```
1848 parça · 9 çizim çağrısı · 148.906 üçgen
```

### Resim ekrana sığmak zorunda

Kamera tahtanın tamamını değil, sabit bir genişliği gösteriyor (`VIEW_HALF_X`,
5.4 birim), oysa tahta 13.65 birim geniş. Resim tahtaya göre ölçeklenince
kenarları ekranın dışında kalıyordu — dondurmanın külahı ekranı taşıyordu ve
tahta resim olmaktan çıkıyordu.

Artık tersi: adım görünen genişlikten hesaplanıyor ve **tahta resme
uyduruluyor**. `fieldHalfX` ve `fieldHalfZ` resmin ölçüsünden çıkıyor, kenarda
yarım birimlik toprak kalıyor. `scratchpad/holepicture.mjs` bunu tahtaya inen
parçaların gerçek sınırlarından ölçüyor, tasarlanan sayıdan değil.

### Dördüncü kez: açılmayan oyun

Resim bloğu ilk yazıldığında kullanıldığı yerin yanında, dosyanın ortasında
duruyordu. Oyun **13. bölümde hiç açılmadı**:

```
ReferenceError: Cannot access 'PICTURES' before initialization
```

`refreshLevelTag` sayfa açılırken bir kez çalışıyor ve kayıtlı bölüm bir resim
bölümüyse `PICTURES`i okuyor — o satır henüz çalışmamış oluyor. Kaydı 3, 13
ya da 23'te olan her oyuncuda oyun beyaz ekranda kalırdı, ve bu kendi
makinemde hiç görünmezdi çünkü ben hep menüden başlıyorum.

Aynı tuzağa bu dosyada dördüncü kez düşüldü (öncekiler: tur etiketi, siparişin
durumu, deliğin hızı). Blok artık `TYPE_BY_ID`nin hemen altında.

`holeboot.mjs` bunu yakalayan test: kayıtlı bölümü elle kurup oyunu gerçek
saatle açıyor ve yalnızca menüye varılıyorsa geçiyor.

## Bozulma anındaki düğme, oyunun en küçük düğmesiydi

`#glBar` oyuncunun bağlam kaybı anında okuduğu tek şey: ne olduğunu
söylüyor ve "yeniden dene" düğmesini veriyor. `holegl` onun
**davranışını** ölçüyordu — kayıp yakalanıyor mu, geri geliyor mu — ama
küçük ekranda nasıl durduğuna hiçbir ölçüm bakmamıştı.

Bakılınca çıktı: düğme 360 pikselde **64×34**. Oyunun geri kalanı 44
piksellik dokunma hedefi tutuyor (`holekucuk`in kendi ölçüsü; Apple 44,
Google 48 istiyor) ve bu düğme ondan küçüktü — üstelik en çok gerektiği
yerde, ekran bozulmuşken basılacak tek şey o. `min-height: 44px`
eklendi, şimdi 68×44.

Ölçüm en sona kondu ve kendi sayfasında duruyor: bağlamı kaybetmek
sayfayı bozuyor, yani ötekilerin ölçtüğü şey sağlam bir oyun olarak
kalıyor. Kurulumun kendisi de bir kapı — `WEBGL_lose_context` eklentisi
yoksa şerit hiç açılmaz ve kalan üç kapı hiçbir şey görmeden geçerdi.

## İkinci tur birinciden farklı mı — 90'ın üstünde ne oluyor

Oyun sonsuz: düzen tablosu 55'te bitiyor, sonra başa dönüyor, her turda
çevrilmiş tahta ve kayan sırayla. `holeloop` bunun **doğruluğunu**
ölçüyor (her tur 55 düzenin hepsini veriyor mu, 56. bölüm başa dönüyor
mu). Ama "aynı düzen ikinci turda başka bir şey mi" sorusuna hiçbir
ölçüm cevap vermiyordu — `holebalance` yalnızca birinci turu tarıyor,
`holeboot` ileri bölümleri oynatıyor ama aradığı şey hata.

Boşluğun pahalı tarafı: bilinen tek oyuncu 90'ın üstünde, yani oyunun
ölçülmemiş bandında.

`scratchpad/holetur.mjs` (5 saniye, oynamıyor) aynı düzeni üç turda
kuruyor ve iki **belirlenimci** şey söylüyor:

**Deliğin kendisi hiç değişmiyor.** Hız 3.4 ve büyüme tavanı 2.75, 1.
bölümde de 158. bölümde de. Zorluk tahtanın boyu, saat ve engellerle
taşınıyor. Bu bir hata değil — tasarımın yeri — ama bir yerde yazılı
olmalıydı.

**Aynı düzen, turdan tura başka bir tahta.** Tahta türü bölüm
numarasından geliyor, düzenden değil; ölçülen on dört düzenin
dokuzu turlar arasında tür değiştiriyor:

```
Checkers    resim  → ızgara  → ızgara
Orchard     bulmaca → şerit  → ızgara
Onion       ızgara → bulmaca → şerit
Comb        ızgara → ızgara  → resim
```

Yani ikinci turda gerçekten başka bir şey oynanıyor, ve bunun sebebi
çevirme değil tür kayması.

**Ölçüm iki kez kendi örneklemini ölçtü** ve ikisi de dosyanın başında
yazılı. Önce her ölçünün tur ortalamasını alıyordu: bir tura bir resim
tahtası düşmesi (1600 meyve, 140 birimlik alan) o turun ortalamasını tek
başına ikiye katlıyordu. Tür eşitlenince örneklem beşe indi ve engel
sayısı tahta her kurulduğunda rastgele — "0.6 → 3.2 → 1.6" zarın
yazdığı bir cümleydi. Ortalama kaldırıldı; geriye yalnızca tek
kurulumla cevaplanan iki soru kaldı. Kapı da tek ve dar: **her düzen üç
turda da kuruluyor mu.**

## Yazamayan bir telefon

Kaydı **okumanın** tek yolu `fhOku` ve sebebi bu dosyada yazılı: bozuk
tek bir anahtar oyunu açılmaz hâle getiriyordu. Ama **yazma** sarılmamıştı
— on yedi yerde düz `localStorage.setItem` duruyordu.

`setItem` dolu bir telefonda `QuotaExceededError` atıyor, ve o istisna
çağrıldığı akışı orada kesiyor: bölüm sonu ekranı gelmiyor, kasa
yazılmıyor, yeme döngüsü duruyor. Oyun açılıyor, sonra bir yerde
sessizce duruyor — teşhisi okumanın hiçbir yolu yok.

Motor Works bu durumu zaten bir şeritle söylüyordu (`kayitYazamadi`);
burası hiç bakmıyordu. Artık tek yol `fhYaz`:

- istisnayı yutuyor, oyun ayakta kalıyor
- **sayıyor** ve sebebi tutuyor — sessizce yutmak, ilerlemesi
  kaydolmayan oyuncuya hiçbir şey vermemek olurdu
- teşhis ekranında bir satır (`KAYIT → yazma hatası`), yani "ilerlemem
  kaydolmuyor" diyen bir oyuncudan bakılacak bir sayı istenebiliyor

Ham okuyan iki anahtar da (`fruithole_level`, `fruithole_muted`) `fhHam`a
geçti: ikisi de **modül kurulurken** okunuyordu ve `getItem`in kendisi de
atabiliyor (depo kapalıysa) — orada atan bir istisna oyunu hiç açtırmazdı.

`holekayit` bunu ölçüyor: `setItem` patlatılıyor, ses tuşuna iki kez
basılıyor, ve dört şey isteniyor — sayfa hatası yok, oyun ayakta, sayaç
arttı, sebep kaydedildi. Hatayı geri koyarak denendi: sarmayı
kaldırınca üçü birden düşüyor.

Aynı dosyanın bir başka kapısı da bu sırada **kendi kapsamını
kaybetti** ve bu daha sinsi bir bozulma: "oyunun her kaydı bozuk hâliyle
deneniyor" kapısı anahtarları `fhOku` ve `getItem` çağrılarından
topluyordu, yazma `fhYaz`a taşınınca sayı sessizce 18'den 15'e indi — ve
kapı yine yeşil yandı. Daha azını ölçmeye başlayıp geçmek, düşmekten
kötü. Tarama artık beş yolun hepsine bakıyor.

## Yazılmış ama çağrılmayan üç işlev

`holeaudit` kaynağa bakan iki kontrol taşıyor — aynı kanca iki kez
tanımlanmış mı, ve **tanımlanmış ama hiç çağrılmayan bir işlev var mı**.
İkincisi eklendiği gün 424 işlev arasında üç tane buldu, ve biri zararsız
değildi:

- `freeGeoms` — bölüm geçişinde geometriyi GPU'dan bırakmak için
  yazılmış, başındaki yorum sızıntıyı anlatıyor (1. bölümde 13 geometri,
  30'da 282, 60'ta 572; bağlam kaybı 46-50. bölümlerde geliyordu) ve
  **hiçbir yerden çağrılmıyordu**. Sızıntı başka türlü kapandı:
  `buildHole` artık bir kez kuruluyor, yani bırakılacak bir şey üretmiyor.
  Yani kod yanlış değildi, **gereksizdi** — ama okuyan biri için o yorum
  "bu iş her bölümde yapılıyor" diyordu, ve bir sonraki sızıntıda
  bakılacak yer orası sanılırdı.
- `benekTip` — `damaTip` ve `halkaTip`in yanında duran üçüncü hücre
  tipi; ötekiler kullanılıyor, bu hiç kullanılmadı.
- `iconInner` — ikon yardımcısı, hiç çağrılmıyor.

Aynı tarama sabitler için de koşuyor ve bir tane buldu: `WATER`,
tarlanın çevresindeki turkuaz suyun düz rengi, dalga dokusu yazıldıktan
sonra kimsenin kullanmadığı bir satır. İki yüz altmış yedi sabitte bir
tane, öteki iki oyunda sıfır.

**Kancalara bakmıyor, ve bakmamalı.** Aynı tarama `window.fruitHole*`
kancalarına çevrilince on iki tane "kullanılmayan" çıkıyor
(`fruitHoleMusic`, `fruitHoleRestoreGl`, `fruitHoleSkin`…). Ama bir
kancanın **işi** dosyanın dışından çağrılmak: depoda kimsenin
çağırmaması onu ölü yapmaz, konsoldan elle çağrılan bir araç olduğunu
gösterir. İşlev ve sabit için "bu dosyada kullanılmıyorsa ölüdür" doğru,
kanca için değil — ve her zaman düşen bir kapı, her zaman geçenden
beterdir.

Üçü de silindi. Tarama kaba ve kasten öyle: adı kaynakta bir kezden çok
geçiyorsa kullanılıyor sayılıyor. Dört yüz işlevde üç tane buldu ve
üçü de gerçekten ölüydü, yani yanlış alarmı yok. Aynı kontrol Motor
Works ve Slice Rush'ta da var (`tybelge`, `slbelge`); ikisinde de sıfır
çıkıyor, ve hatayı geri koyarak denendi — çağrılmayan bir işlev eklenince
ikisi de düşüyor.

## Beyaz ekranın defteri

Beyaz ekran iki kez görüldü ve iki kez de elimizde hiçbir şey kalmadı. Sebebi
basit: sayaç hafızadaydı, beyaz ekran gören oyuncunun ilk yaptığı şey
uygulamayı kapatmak, ve kayıt tam da kanıta ihtiyacımız olan anda siliniyordu.
"Yine beyaz ekran verdi" cümlesiyle, bakılacak hiçbir sayı olmadan kalındı.

Artık `localStorage`'a yazılıyor (`fruithole_gllog`, son on kayıt) ve teşhis
ekranında duruyor — sürüm yazısına beş kez dokun.

Her kayıtta:

```
GL 09-25 16:47   bölüm 3 · 1848 parça · 13 geo · 11 doku · 43 çizim · GERİ GELMEDİ
```

* **bölüm ve parça sayısı** — yük tahtayla mı ilgili, oynanan süreyle mi
* **geo / doku** — sızıntı geri geldiyse burada tırmanır
* **çizim** — yığınlar gerçekten iş görüyor mu
* **geri geldi mi, kaçıncı denemede** — `forceContextRestore` işe yarıyor mu

Ve en önemlisi **tip**. Beyaz ekran iki ayrı şeyden geliyor olabilir ve ikisi
ekranda birebir aynı görünüyor:

* **GL** — WebGL bağlamı düştü.
* **HATA** — çizim döngüsünde bir istisna atıldı, `requestAnimationFrame`
  zinciri koptu, tahta donup kaldı.

Bugüne kadar hangisi olduğu bilinmeden bakıldı. Artık yakalanmayan her hata ve
her reddedilen söz de aynı deftere, mesajı ve satırıyla yazılıyor.

### Beyaz ekranın sebebi: arka plan, tahta değil

Defter ilk kaydını verdi ve iki teorimi birden çürüttü:

```
bölüm 5 · 0 parça · 31 geo · 15 doku · 24 çizim · GERİ GELMEDİ
```

* **"GERİ GELMEDİ"** yalnızca GL kaydı için yazılıyor, yani bu bir bağlam
  kaybı. "Belki koddaki bir hata" değil.
* **"0 parça"** — kayıp olduğunda tahtada hiç meyve yoktu, yani **menüdeydi**.
  Menüde otururken bağlamı düşüren şey tahtanın ağırlığı olamaz. Bellek
  teorisi de, "en ağır tahtalar" teorisi de burada bitiyor.
* **31 geometri, 15 doku** — tertemiz. Sızıntı geri gelmemiş.

Geriye tek açıklama kalıyor: uygulama arka plana düştü (ekran kilidi, başka
bir uygulama, bir reklam) ve Android WebView'in GPU yüzeyini geri aldı.

Ve neden hiç geri gelmediği de aynı yerden çıkıyor. Eski kod dört deneme
yapıyordu, 1.5 saniye arayla — yani **altı saniye içinde**, ve o altı saniyenin
tamamı uygulama arka plandayken geçiyordu. Yüzey yokken `forceContextRestore`
kesin başarısız. Oyuncu geri döndüğünde deneyecek kimse kalmamıştı.

Bu aynı zamanda kaybın neden 46-53. bölümlerde değil de 5'te görüldüğünü
açıklıyor: **bölümle hiç ilgisi yok.** Tarayıcıda hiç üretilememesinin sebebi
de bu — tarayıcı sekmesi arka plana atılınca bağlamı kaybetmiyor.

Şimdi:

* Arka plandayken **hiç denenmiyor**. Her deneme bir GPU ayırma girişimi ve
  yüzey yokken boşa gidiyor.
* Uygulama öne gelince (`visibilitychange`, `focus`, `pageshow`, Capacitor'ün
  `resume`'u) sayaç sıfırlanıp yeniden deneniyor.
* Uyarı artık her ekranda görünüyor. Eskiden tek kopyası duraklama panelinin
  içindeydi ve kayıp menüdeyken hiç görünmüyordu: oyuncu Play'e basıyor,
  bomboş bir tahta geliyor, ekranda bunu söyleyen hiçbir şey olmuyordu.
  Telefonda görülen ekran tam olarak buydu.
* Denemeler tükenirse sayfa **kendiliğinden** yenileniyor (bir buçuk saniye
  sonra; oyuncu ne olduğunu okuyacak kadar görsün diye). Düğme de duruyor. Ağır bir çare ama tek kesin olanı — yeniden yükleme
  bağlamı sıfırdan kuruyor. Kaybedilen tek şey o anki bölüm; ilerleme, para ve
  yıldızlar `localStorage`'da. Oyuncu zaten bomboş bir tahtaya bakıyor, yani
  kaybedecek bir şeyi yok; alternatif uygulamayı kendi eliyle kapatması.

`scratchpad/holeglback.mjs` bunu ölçüyor. Bağlamın gerçekten geri gelmesi
konteynerde ölçülemiyor — GPU yok ve SwiftShader `restoreContext()` çağrısına
`webglcontextrestored` ile cevap vermiyor (üç saniye beklendi, olay hiç
gelmedi). O yüzden test "geri geldi mi" demiyor, **"denenmesi gereken anda
denendi mi"** diyor. Hatanın olduğu yer zaten oydu.

### İkinci kayıt: cihaz bağlamı geri vermiyor

Düzeltmeden sonra ikinci bir kayıt geldi:

```
GL 09-25 17:43  bölüm 7 · 0 parça · 90 geo · 16 doku · 62 çizim · GERİ GELMEDİ
GL 09-25 14:03  bölüm 5 · 0 parça · 31 geo · 15 doku · 24 çizim · GERİ GELMEDİ
```

(Saatler UTC — telefonun saatiyle 17:03 ve 20:43.)

Bu sefer uyarı çubuğu ekranda çıktı ve denemeler uygulama öndeyken yapıldı,
yani bir önceki düzeltme işini gördü. Bağlam yine gelmedi. Sonuç net: **bu
cihazda `forceContextRestore()` çalışmıyor** ve ne kadar beklenirse beklensin
değişmeyecek.

Geriye kurtarmak değil yeniden kurmak kalıyor, ve sayfayı yenilemek bunu kesin
yapıyor. Kaybedilen tek şey o anki bölüm; ilerleme, para ve yıldızlar
`localStorage`'da. Karşılığı ise oyuncunun bomboş bir tahtaya bakıp uygulamayı
kendi eliyle kapatması — yani zaten aynı şeyin daha kötüsü.

İki kaydın ortak yanı hâlâ duruyor ve hâlâ açıklanmadı: **ikisinde de 0
parça**, yani ikisi de tahta kurulu değilken oldu. Geometri ve doku sayıları
(31/15 ve 90/16) hiçbir şeyin birikmediğini söylüyor. Yani kaybın sebebi
oyunun kendi yükü değil; dışarıdan geliyor.

### Üçüncü kayıt: kaybın hepsi bölüm bitiminde

9 Ekim'de tanılama ekranının tamamı geldi — on kayıt, defterin dolusu. Önceki
iki kayıtla aralarındaki fark, teoriyi tahmin olmaktan çıkarıyor:

```
GL 10-05 22:25  bölüm 124 ·  0 parça · 170 geo · 16 doku ·  17 çizim · won · GERİ GELMEDİ
GL 10-05 22:24  bölüm 122 · 27 parça · 214 geo · 16 doku · 146 çizim · won · GERİ GELMEDİ
GL 10-05 22:23  bölüm 120 · 11 parça · 281 geo · 16 doku · 111 çizim ·       GERİ GELMEDİ
GL 10-05 11:32  bölüm 117 ·  0 parça · 114 geo · 16 doku ·  80 çizim · won · GERİ GELMEDİ
GL 10-05 11:30  bölüm 115 · 12 parça · 160 geo · 15 doku ·  89 çizim · won · GERİ GELMEDİ
GL 10-05 11:28  bölüm 113 · 33 parça · 218 geo · 16 doku · 122 çizim · won · GERİ GELMEDİ
```

**Neredeyse hepsinde durum `won`.** İlk iki kayıt menüdeydi ve "0 parça" ortak
yanları diye yazılmıştı; o ortaklık yanlış bir yere bakıyormuş. Gerçek ortaklık
parça sayısı değil, **anın kendisi**: bölüm bitiminde.

Bölüm bitiminde ekranda ne var? Sandık, ve yanında **"2× için reklam izle"**.
Ödüllü video Android'de ayrı bir Activity açıyor, yani uygulama arka plana
düşüyor — eski teorinin parantez içinde tahmin olarak yazdığı "bir reklam"
tam olarak bu. Teori doğruydu, hangi arka plana düşme olduğu artık belli.

**Kanıtın sınırı:** kayıt reklamın izlendiğini söylemiyor, yalnızca durumun
`won` olduğunu söylüyor. Sandığın göründüğü an ile reklamın izlendiği an
aynı değil. Yani "ödüllü video" en iyi açıklama, kanıtlanmış sebep değil.

**Dört gündür tekrarlamadı.** Son kayıt 5 Ekim, 9 Ekim'deki oturumda "GL
kaybı: olmadı". 48/49/50 sürümlerindeki düzeltmelerden sonrası. Düzeldiğinin
kanıtı değil — o günlerde ne kadar oynandığı bilinmiyor — ama kötüye gitmediği
kesin.

Sayılar da hâlâ temiz: 114-281 geometri, 15-16 doku. Sızıntı yok, yani oyunun
kendi yükü sebep değil. Bu üçüncü kayıtta da öyle.

### Bulmaca ekranda görünmüyordu

İlk telefon denemesinden önce iki şey daha düzeltildi. İkisi de "oyun doğru
çalışıyor ama oyuncu göremiyor" türünden, ve ikisi de yalnızca ekran görüntüsü
alınınca fark edildi.

**Kapının sığıp sığmadığı ekranda hiçbir yerde yazmıyordu.** Oyuncunun gördüğü
şey duvarlar ve farklı genişlikte açıklıklardı; "şu an buradan geçebiliyor
muyum" sorusunu ancak kapıya gidip deneyerek öğrenebiliyordu — ve burada
deneyerek öğrenmek bedava değil, çünkü öğrenmek için yenen her meyve deliği
biraz daha büyütüyor. Yani oyuncuyu cezalandıran bir öğrenme yolu.

Artık her kapının eşiğinde bir şerit var: yeşilse geçiyorsun, kırmızıysa o oda
kapandı. Renk her karede yeniden hesaplanıyor, çünkü cevap delik büyüdükçe
değişiyor — ve kapının kırmızıya döndüğü an, o odanın kaybedildiği an.

**Tahtanın kendisi ekrana sığmıyordu.** Delik koridorda doğuyor, koridor
tahtanın sağ ucunda, ve odalar ekranın solunda kalıyordu: ilk karede görünen
tek şey boş kum ve bir kaya duvarıydı. Yani oyuncudan, soruyu görmeden cevap
vermesi isteniyordu.

Bulmacada kamera geri çekiliyor (`fieldHalfX + 0.5`) ve yatayda tahtanın
ortasına kilitleniyor. Derinlikte takip sürüyor, çünkü odalar z ekseninde
dizili ve tahta ekrandan uzun. Sıradan bir bölümde kamera deliği takip etmeye
devam ediyor — orada bakılacak şey deliğin önü, burada tahtanın tamamı.

Koridor da 5.6'dan 4.6'ya indi: genişliği deliğin **tavandaki** hâline göre
ölçülmüştü, oysa delik o boyuta ancak her şeyi yedikten sonra, son odanın
içinde ulaşıyor. Ekranın üçte biri boş kuma gidiyordu. Oda başına en az meyve
de 30'dan 55'e çıktı — üç odalı bir tahta 111 meyveyle çıkıyordu ve odalar
odadan çok koridor gibi duruyordu.

### Bölüm geçişindeki GPU işi

Üç bağlam kaybının üçü de bölüm geçişinde geldi — 5, 7 ve 9. bölümler, üçü de
"Next"e basıldıktan hemen sonra. Reklamla ilgisi yok: reklam üç bölümde bir
çıkıyor ve yalnızca 7'de vardı.

O anda yapılan iki gereksiz iş bulundu ve kaldırıldı:

**Delik her bölümde yeniden kuruluyordu** ve dokuz geometri üretip eskisini
atıyordu. Bunun bir sebebi yoktu: hepsi `BASE_HOLE_R`'den üretiliyor, kaplama
yalnızca **malzemenin** rengini değiştiriyor, yani üretilen şey her bölümde
birebir aynıydı. Daha önce bu geometriler bırakılmadığı için sayı tırmanıyordu
(1. bölümde 13, 30'da 282, 60'ta 572) ve o sızıntı kapatılmıştı — ama doğru
çözüm bırakmak değil, hiç üretmemekmiş.

**Boyut yayı oynarken kırk kez geometri üretip atıyordu.** Yayın kırk bir hâli
artık bir kez kurulup saklanıyor; hepsi yedi bin köşe, yani bellekte durmaları
bedava.

### Sızıntı sanılan şey sızıntı değil

Ölçüm sırasında geometri sayısı 1. bölümde 41, 19'da 318 çıktı ve bu ilk
bakışta sızıntı gibi okundu. Değil: kaybolan geometriler silindir, koni ve
küreydi — yani **nesnelerin** parçaları. Nesneler şablondan klonlanıyor ve
klon geometriyi şablonla paylaşıyor, yani tahta değişince klon sahneden
çıkıyor ama geometri şablonda duruyor. Sahnede görünmemesi bırakılmış olduğu
anlamına gelmiyor.

Uzun ölçüm bunu doğruluyor — sayı bir yerde duruyor:

```
bölüm 20 · 178      bölüm 34 · 272      bölüm 64 · 323
bölüm 24 · 248      bölüm 40 · 272      bölüm 72 · 348
bölüm 28 · 272      bölüm 56 · 272      bölüm 80 · 348
```

Temalar ilerledikçe yeni nesneler tanıtılıyor, hepsi bir kez görülünce sayı
sabitleniyor. Yani bu bir önbellek, ve 348 küçük geometri hiçbir şeyi
zorlamıyor.

### Ayak izi: sebep bellek değil

Bağlam kaybının sebebi olarak bugüne kadar iki kez belleğe bakıldı — önce
geometri sızıntısına, sonra en ağır tahtaların yüküne. İkisi de yanlıştı.
Ölçüldü:

```
geometri   348 (80. bölümde sabitleniyor, hepsi küçük)
doku       sahnede 12 · GPU'da 23 · toplam 3.9 MB
           (7 × 256², 3 × 128², 1 × 64², 1 × 512²)
```

Dört megabayt doku ve üç yüz küçük geometri hiçbir cihazda bağlam düşürmez.
Yani kaybın kaynağı oyunun kendi ayak izi değil — dışarıdan geliyor: WebView'in
yüzeyinin geri alınması, uygulamanın arka plana düşmesi, ya da cihaza özgü bir
davranış.

Bu, o yöne bir daha bakılmaması için yazıldı. Bir sonraki adım tahmin değil,
defterin bir sonraki kaydı: artık kuruluştan kaç ms geçtiğini, oyunun hangi
hâlde olduğunu ve reklamın açık olup olmadığını da yazıyor.

### İlk bulmaca öğretiyor, sınamıyor

18. bölüm telefonda ilk kez oynandı ve oyuncu 161 meyvenin 102'sini yedikten
sonra sıkıştı. Sistem doğru çalıştı — tahta gerçekten bir soru sormuştu ve
cevap yanlıştı — ama kuralı ilk karşılaştığı tahtada, üç dakikasını
harcadıktan sonra öğrenmiş oldu.

Bir mekaniğin ilk örneği onu **göstermeli**. 18. bölümün kapıları artık bandın
izin verdiği kadar geniş: kapan yok, hangi sırayla gidilirse gidilsin bitiyor.
Oyuncu duvarları, kapıları, şeritleri ve deliğin büyüdüğünü görüyor ama bunun
bedelini ödemiyor. Sınav 28'den itibaren.

Önce paylı bir hesap denendi (`PUZZLE_MARGIN` 0.22 yerine 0.9) ve yetmedi:
altı sıradan beşi yürüyor, biri düşüyordu. "Her sıra yürüsün" demek "en geniş
delik her kapıdan geçsin" demek, o da kapının bandın tamamı olması demek —
arada bir pay yok.

`holepuzzle.mjs` ikisini ayrı ölçüyor: ilk bölümde **bütün** sıraların
yürüdüğünü, sonrakilerde tembel sıranın düştüğünü. Kapan ve sıkışma ölçümleri
de 18'den 28'e taşındı — olmaması gereken bir şeyi orada aramak yanlış olurdu.

## Şerit tahtaları

Kaan oynadıktan sonraki tek cümlesi: *"oyunu sıkıcı yapan şey çok fazla küçük
meyve olması ve her bölümde yan yana diziliyor olmaları."*

Doğru gözlem, ve rakiplerin ekran görüntülerinde tam tersi var. Orada parçalar
hücre hücre **doldurulmuyor**, çizgiler boyunca **diziliyor**: sarmal, iç içe
halkalar, yılan, zikzak, mandala. Aralarında boş toprak var ve her şerit **tek
renk** — okunmasını sağlayan şey bu. Üstüne bir de iri meyveler konuyor, yani
bakılacak bir yer oluyor.

Bizim ızgaramız her hücreyi dolduruyor ve renkleri karıştırıyordu: ortaya bir
şekil değil bir doku çıkıyor, ve doku her bölümde aynı dokuya benziyor. Düzen
değişiyor, **diziliş** değişmiyor. Yirmi dört düzen yazmak bunu çözmüyor.

Şerit tahtası bir eğri ailesi seçip boncukları eğrilerin üstüne diziyor:

```
spiral      doğuştan dışarı açılan tek sarmal, her tur başka renk
rings       iç içe halkalar
serpentine  uçlarda dönen yatay şerit
chevron     zikzak sıralar
loops       dağınık halkalar, her birinin ortasında iri meyve
web         merkezden ışınlar + üstlerinden geçen halkalar (mandala)
```

Bölümler: 6, 16, 26, 36, 46, 56… Parça sayısı ızgaradan az (266-386'ya karşı
300-550) ama ekranda daha çok şey var, çünkü **boşluk da bir şey**.

Ölçüler şunlar ve keyfî değil:

* **Boncuk yarıçapı 0.30.** Izgaranın en küçük meyvesi 0.46'ydı ve tahtayı
  halıya çeviren de oydu.
* **Boncuklar arası 0.68.** Bitişik olsalardı şerit düz bir çubuk olurdu;
  aradaki boşluk diziyi boncuk boncuk okutuyor.
* **Şeritler arası 1.9.** Deliğin açılış çapı 1.1, yani iki şeridin arasından
  geçiyor ama ikisini birden yutamıyor. Oyuncunun şeridi **takip etmesi**
  bundan çıkıyor.

Adım dünya biriminde sabit tutuluyor, eğri üstünde değil: eşit olmasaydı
sarmalın içi tıkanır dışı seyrelirdi.

Izgara için yazılmış üç kural buraya uygulanmıyor ve sebebi her testte yazılı —
şerit tahtasında kaya yok (şeridi keserdi), dev yok (aynı sebep), ve iri meyve
payı düşük olduğu için "halı" sayılmıyor (şeridi okutan şey boncukların
eşitliği).

## Izgara tahtası da düzene girdi

Şerit tahtaları onda bir bölümde; kalan dokuzu hâlâ ızgaraydı ve telefondan
gelen cümle onlar içindi: *"cisimler hâlâ düzensiz diziliyor."* 24. bölümün
ekran görüntüsünde karpuz, muz, elma ve çilek hücre hücre birbirine karışmış,
aralarına varil ve kasa serpilmiş, her yerde tek tük yüksek sütunlar duruyordu.

Dört sebep vardı ve dördü de mekânsal olmayan rastgelelikti.

**Renk bölgeleri çok küçüktü.** `blob`un ikinci oktavı (2.7 katı frekans)
bölgelerin kenarını didikliyor, ortaya üç-dört hücrelik benekler çıkıyordu —
uzaktan bakınca karışık renkli kum. Artık tek oktav ve yarı ölçek: bölgeler
iki kat büyük, kenarları hâlâ dalgalı. Rakiplerin tahtasında renk alan alan
duruyor ve göz o zaman bir şekil görüyor, doku değil.

**Rastgele kuleler.** Hücrelerin %7'si, hiçbir şekle bağlı olmadan, üç-altı
katlı bir sütuna dönüyordu: yukarıdan bakınca tahtanın her yerine serpilmiş
dikitler. Kaldırıldı. Desenin kendi kuleleri (`stack`) duruyor — onlar şeklin
parçası — ve blob kümesi de duruyor, çünkü o mekânsal: bir köşede duvar gibi
bir kütle oluşturuyor, serpinti değil.

**İri meyve serpiliyordu.** `scatter` saf rastgeleydi, yani boy farkı düzen
değil gürültü üretiyordu. Mekânsal bir eşik onları öbek öbek topluyor: bir
yerde iri meyve tarlası, başka yerde küçükler.

**Nesneler de serpiliyordu.** Altı hücreden biri, tahtanın her yerine eşit
dağılmış varil, kasa, dirgen. Ekranda bunun adı kalabalık. Aynı sayıda nesne,
birkaç noktada toplanınca "şurada bir şey var" oluyor.

Ortak ders: **rastgeleliğin mekânsal olması gerekiyor.** Hücre başına atılan
zar düzensizlik üretiyor; aynı zar bir gürültü alanından okunduğunda desen
üretiyor.

### Daire tam daire olmalı

Kaan bir rakip ekran görüntüsü attı ve tek cümlesi "bak aşağıdaki gibi circle
yapmıyor" oldu. Karede küçük meyvelerden kusursuz bir çember, içinde daha iri
armutlar, ortada elmalar vardı.

Üç fark bulundu:

**Dairelerimiz daire değildi.** Kamera eğik diye z ekseninde 0.92 ile
eziliyorlardı. Ekrandaki karşılığı elips, ve eğri boyunca eşit aralıklı dizilen
boncuklar elipste eşit aralıklı durmuyor — yanlarda sıkışıp uçlarda açılıyor.
Çarpan kaldırıldı.

**Her şey aynı boydaydı.** Rakipte dıştan içe parçalar büyüyor ve halkaları
birbirinden ayıran şey bu. Artık iç içe halkalarda boncuk 0.30'dan 0.46'ya
çıkıyor: boy farkı süs değil, hangi halkanın ne olduğunu söyleyen şey.

**Halkalarımız boştu.** Rakipte halkanın işi bir şeyi **çevrelemek**. Dağınık
halkaların ortasına artık üç iri meyve konuyor.

### Piramit

Bir rakip ekran görüntüsü daha geldi: tek bir meyveden (çilek), sıkı dizilmiş,
ortaya doğru katlanan basamaklı bir blok — ve etrafı bomboş.

Üç özelliği var ve üçü de kasıtlı:

* **Tek meyve.** Karışık renkli bir yığın piramit değil, yığın olur. Tek renk
  olunca göz katları görüyor.
* **Sıkı dizili.** Şerit tahtalarının aksine parçalar birbirine değiyor;
  aradaki boşluk burada şekli bozuyor.
* **Etrafı boş.** Piramit tahtanın ortasında tek başına duruyor. Tahtanın
  geri kalanını doldurmak, piramidi de doku yapardı.

Ölçüler ekrandan geliyor, tahtadan değil. İlk denemede piramit tahtanın enini
kaplıyordu (13×17 hücre) ve ekranda basamak değil düz bir halı olarak
okunuyordu: şekli görmek için onu bütün olarak görmek gerekiyor, ve kamera
10.8 birim gösteriyor. Şimdi 9×11.

Basamaklar da iki hücre eninde. Tek hücre olduğunda kat farkı bir sıra boncuk
kadar oluyor ve yukarıdan bakınca seçilmiyor — basamağın basamak olması için
üstünde durulabilecek kadar geniş olması lazım.

Doğuştan piramide giden tek sıra meyve var: nereye gideceğini söyleyen şey.
İki yanda da birer halka, tahtanın geri kalanı tamamen boş kalmasın diye.

### Halkanın ortasındaki şey

Bir rakip karesi daha: süt kutularından bir sarmal ve tam ortasında iri, dik
duran bir kahve makinesi. Halkanın işi bir şeyi çevrelemek ve **çevrelediği
şey görünür olmalı**.

Bizim halkalarımızın ortasına önce üç normal iri meyve konmuştu ve yetmedi:
orta dolu görünüyordu ama "bir şeyin etrafı" gibi durmuyordu. Ortadaki nesne,
çevresindekilerin dört-beş katı olmalı.

Sonra dev meyve kondu ve o da tam olmadı: dev meyve de iri ama yine meyve —
yirmi boncuğun ortasındaki yirmi birinci meyve, göz için aynı şeyin büyüğü.
Rakibin karesinde ortada duran şey bir kahve makinesiydi, yani **başka
türden** bir şey.

Artık temanın kendi eşyaları duruyor: kar tahtasında penguen, fincan, eldiven,
iglo; sahilde kova; uzayda roket. Boyut dev meyvenin boyutu (1.34, boncuğun
4.5 katı) ama cinsi başka, ve "burada bir şey var" diyen şey o fark.

İki yan kazanç:

* **Koleksiyon.** Nesneler zaten sayılıyordu ("41/63 buldun") ama tahtaya
  serpiştirilmiş küçük şeylerdi. Şimdi halkanın ortasında duran, gidip alınan
  şeyler.
* **Hedef.** Delik onları ancak tahtanın yarısını süpürdükten sonra yutabiliyor
  (`f.r <= holeRadius * 0.92`), yani halkanın ortasındaki şey hem bakılacak yer
  hem beklenecek şey.

#### "Görünüşleri bi tuhaf"

Nesne konduktan sonra tahta ilk bakışta doğru ama yakından yanlış duruyordu.
Üç ayrı sebep vardı ve üçü de ölçüden:

**Halka nesneden küçüktü.** Yarıçap 1.9 ile 3.1 arasında rastgele seçiliyordu,
dev nesnenin görsel yarıçapı ise 1.94. Dar halkalarda nesne boncukların
üstüne taşıyordu: ekranda çalı halkayı yutmuş, kutup ayısı komşu halkanın
içine girmiş görünüyordu. Yarıçap artık elle seçilmiyor, nesneden çıkıyor —
`GIANT_R * 1.45 + RIBBON_R + 0.3`. Aynı hesap ağ tahtasının ortası için de
geçerli: ışınlar merkezden 1.6'da başlıyordu, yani ilk boncukları ortadaki
nesnenin içinden çıkıyordu.

**Halkalar rastgele yerleşiyordu.** Merkez x rastgele olunca iki halkanın
çakışmaması için satır aralığı bir çapa eşit tutulmak zorundaydı, ve halkalar
büyüyünce tahta yarı yarıya boşaldı (56. bölümde 277 parçadan 146'ya). Artık
ızgara: enine kaç halka sığıyorsa o kadar sütun, boyuna o kadar satır, her
halka kendi hücresinde küçük bir sapmayla. Komşu satırlar yan yana kaydığı
için aralık çaptan küçük olabiliyor — 305 parça.

**Her halkaya ayrı nesne düşüyordu.** On halka, on ayrı nesne, ve nesneler çok
parçalı: her parça bir çizim çağrısı, tek kopyanın yığını da kimseyle
paylaşılmıyor. 56. bölüm 66 çizim çağrısına çıkmıştı. Havuzdan artık **en çok
üç** tane seçiliyor ve bütün tahta o üçünü paylaşıyor: 32 çağrı. Gözle ilgili
tarafı da var — on ayrı nesne tahtayı hurdalığa çeviriyor, üçü tekrar edince
düzen oluyor.

#### Boncuk sekizgen görünüyordu

Şerit tahtası resim tahtasının boncuğunu ödünç almıştı ve o boncuk sekiz
dilimli. Resimde doğruydu: 1848 parça, her biri ekranda birkaç piksel, dokusu
zaten görünmüyor. Şeritte 300 parça var ve her biri ekranda 20-25 piksel — o
boyutta sekiz dilim siluetten okunuyor, boncuklar top değil sekizgen
duruyordu. Kaan'ın sorusu "çözünürlükleri mi düştü bunların" idi ve düşen şey
çözünürlük değil dilim sayısıydı.

Şeridin boncuğu artık ayrı (`BEAD_GEO`), resmin boncuğu olduğu gibi kaldı.

Enine ve boyuna dilim ayrı seçildi, çünkü kamera tepeden bakıyor: siluet
ekvator, yani görünen köşeleri **enine** dilimler veriyor, boyuna dilimler
sadece gölgeyi yumuşatıyor. 18×12 ile 18×8 ekranda ayırt edilmiyor ama biri
396 diğeri 252 üçgen — tahta başına 136 bine karşı 89 bin. Eskisi 30 bindi;
yuvarlak boncuğun bedeli bu ve resim tahtasının zaten çizdiği 149 binin
altında.

Bir de iri meyveler şeritlerin **üstüne** biniyordu: halkanın yarıçapı neyse
iri meyve de oraya konuyordu, yani bir sıra boncuğu eziyordu. Hepsi şeritler
arasına alındı (`+ RIBBON_GAP * 0.5`); şeritler arası 1.9, iri meyve 1.44
eninde, tam ortaya sığıyor.

### Dağılım ölçümü tasarımın kendisini hata sayıyordu

`holedagilim.mjs` tahtayı 3×5 bloğa bölüp "bir blok dengeli payın 2.5
katından çoğunu taşımasın" diyordu. Elli beş desenin altısı düşüyordu:
Pyramid (3.4x), Island (3.3x), Circuit (2.9x), Bubbles (3.5x), Checkers
(3.9x), Blast (2.9x).

Altısı da **siluetli** desen. Pyramid bir kademeli piramit — karşı ucu
tanımı gereği boş, kütlesi tanımı gereği tabanda. O tahtaların boş köşesi
kusur değil, şeklin kendisi. Ve altı satır FAIL yazan bir ölçüm, bir satır
daha FAIL yazdığında kimsenin dikkatini çekmiyor: Kaan'ın şikâyet ettiği
gerçek yığın da aynı listede saklanıyordu.

Eşiği yükseltmek çözüm değildi (Checkers 3.9 ile geçsin diye sınırı 4'e
çekmek, gerçek bir yığının da altına girmesi demek). Ölçümün tasarımı
görmesi gerekiyordu, ve bunun için yeni bir hook: `fruitHoleDesignCells` —
tahtanın kurulduğu siluet ve desenin her hücrede istediği kat sayısı. "Oyun
şekli bozdu mu" ile "şekil böyle" ancak ikisi yan yana konunca ayrılıyor.

**Sonra üç istatistik denendi ve üçü de ölçülüp bırakıldı.** Hepsi dosyanın
başında yazılı, denenmemiş gibi yeniden denenmesinler diye:

| istatistik | ölçülen | neden olmadı |
|---|---|---|
| blok başına `olan / tasarım`, en yüksek ÷ ortanca | 0.85 – **161** | tasarımın tek hücre koyduğu bloğa oyun bir dev koyarsa oran dokuz katı — bu bir yığın değil, bir devin boyu |
| pay farkı ve toplamı (`tv`) | %5 – %55 | oyun tasarımın dediği yerden kütlenin yarısını zaten taşıyor: kaya alıyor, dev birleştiriyor, dolgu seyreltiyor |
| tasarıma göre yoğunluk | 0.85 – 2.33 | dağılım güzel toplandı ama **sahte yığınla denenince kör çıktı**: 49 tahtanın 31'i, kütlesinin dörtte biri bir bloğa yığıldığı hâlde geçti |

Üçünün ortak cevabı: desenin siluetı, oynanan tahtanın kütlesini ±20 puandan
daha iyi tahmin etmiyor. Bu oyunda tasarım bir taslak; tahtayı kuran şey
onun üstündeki beş katman. "Tasarıma uy" diye bir kapı kurulamıyor — kurulsa
ya hiçbir şeyi yakalamaz ya her şeyi yakalar.

Üçüncüsünün körlüğü nasıl görüldü: ölçüm, tahtanın kütlesinin dörtte birini
bir bloğa taşıyan bir **sahte yığın** modu kazandı. Eski ölçümün hatası tam
buydu — eşiği siluetli desenlerin üstüne kurmuş ve o eşiğin bir yığını
yakalayıp yakalamadığı hiç denenmemişti. *Geçmesi gereken yerde geçmek
yetmez.*

Kalan kapı tek ve iddiası dar: **tasarımın kayda değer doldurduğu bir blokta
oyunda o payın onda biri bile yoksa**, şeklin bir parçası ekranda yok. Onun
da kendi denemesi var (`holedagilim.mjs bosalt`, tasarımın en dolu bloğunu
ölçümde boşaltıyor) ve o deneme kapının ilk hâlini de yakaladı: "tasarım
payının %10'undan çoğu" diyen mutlak eşik, on beş blok arasında eşit dağılan
bir tasarımda en dolu bloğu bile göremiyordu — 49 tahtanın 45'i boşaltılmış
hâlde geçiyordu. İki yan da oransal oldu.

Geri kalan sayılar tabloya yazılıyor, kapıya değil: değişiklik öncesi/sonrası
karşılaştırmak için duruyorlar.

#### Ve ölçüm dört hata uydurdu

İlk koşuda on tahta "tasarımın parçası ekranda yok" dedi. Üçü gerçek değildi
ve sebebi hook'un kendisiydi: `sonSiluet`, resim ve şerit tahtalarında da
desenin siluetini bildiriyordu. O iki tahtada hücre döngüsü hiç çalışmıyor —
tahtayı harita kuruyor — yani ölçüm, tahtanın hiç bakmadığı bir şekle "bu
tahtanın tasarımı" diyordu. 36. bölüm (Anchor) bir **şerit** tahtası ve
"dört blok boş" denen bloklar hiç var olmamış bir şeklin blokları.

Düzeltme hook'ta: siluet yalnızca kullanıldığı tahtalarda bildiriliyor.
Bulmaca tahtaları da ölçümün dışında — siluetı kullanıyorlar ama sonra taş
duvarlarla odalara bölünüyorlar, yani düzeni veren şey desen değil odalar.

Kalanı da yalan çıktı: üç tahtada (`halka` biçimi) bir bölgenin silinmesine
karşı yerel bir onarım yazıldı — tahta 3×5 bloğa bölünüp, siluetin kayda
değer doldurduğu bir blokta hücrelerin beşte birinden azı sağ kalıyorsa o
blok seyreltmeden muaf. Sonra ölçüldü: onarımlı ve onarımsız hâl **birebir
aynı**. Otuz dört ızgara tahtasında öyle bir blok yok. Kod geri alındı ve
yerine sebebi yazıldı; canlı bir oyunun tahta kurulumunu, hiçbir ölçümün
göstermediği bir ihtimal için değiştirmek kötü bir takas.

Bugünkü hâli: otuz dört ızgara tahtası, üç tohum, yoğunluk oranı 0.86 – 1.75
ve boşalan blok yok. Yani oyun tahtayı tasarımının yoğunluğunda kuruyor.

### Bombanın nereye düştüğü ölçülmüyordu

`holebomb.mjs` bombanın **yerini** üç kez ölçüyordu: hücresinin tepesinde mi,
kuleyi paylaşıyor mu, önü açık mı. Dağılımını hiç ölçmüyordu, ve eksik olanın
ne olduğu seçim satırı değiştirilirken görüldü.

Kapanma sorusu "daha büyük z'de önünü aşan bir şey var mı" demek, ve kamera
+z'de duruyor. Yani o soruya **hayır** diyen hücrelerin tarlanın ön bandı
olması akla yatkın: "önü açık hücreleri küme olarak ayır" kuralı bombaları
deliğin önüne bir duvar hâlinde dizebilirdi — ve bu dosyadaki ölçümlerin
hepsi geçerdi, çünkü duvarın her bombasının önü açık.

Ölçüldü ve öyle değil: derinlik bantlarına dağılım 0.67 – 1.55 katı, yani
bombalar meyveyi izliyor. Kod masum çıktı; ölçümün olmaması değil.

Bu arada bir de alternatif denendi ve ölçüm geri çevirdi: **turnuva seçimi**
(üç aday çek, en açığını koy). Gerekçesi yukarıdaki korkuydu. Dağılım iki
seçimde aynı çıktı (0.48 – 1.33 karşı 0.67 – 1.55) ama kapanma turnuvayla
%0'dan %25'e çıkıyor — yani turnuva hiçbir şey kazanmadan görünürlüğü
bozuyordu. Geri alındı.

Yeni ölçü iki yönlü (bir bandın şişmesi de, boşalması da aynı bozulma) ve
kendi denemesi var: `holebomb.mjs duvar` bombaların hepsini son banda taşıyor
ve iki kontrolün de düşmesini bekliyor — 0.00 – 4.65 katı, düşüyor.

## Dizilerin geçtiği dört yer

Kaan "ünlü dizilerden bir şey ekleyebilir miyiz" dedi. Kısa cevap: diziden
değil, **türden**. Uzun cevabı bir kural:

> Bir ödünç parça sorun değil, **tanınır takım** sorun.

Yeşil eşofman tek başına kimseye ait değil. Yeşil eşofman + göğüste numara +
pembe maskeli muhafız + dev bebek, o dizinin kimliği. Aynı şey yerler için de
geçerli: oyun parkı bir yer, salıncak bir salıncak. Bir diziyi o dizi yapan
şey tek parça değil, parçaların bir araya gelişi — ve o bir araya geliş burada
hiç kurulmuyor. Ülke adları serbest ama lig adları değil; oradaki ayrım da
buydu (bkz. "Beş lig ve bir kupa gecesi").

Pratikte riskin adı mahkeme değil: şikâyet gelince Google'ın yayındaki
uygulamayı kaldırması. O yüzden sınır, "dava açılır mı" değil, "bakan biri
hangi diziyi gördüğünü söyleyebilir mi".

Dört tür, dört yer, dört düzen:

| Yer | Tür | Düzen |
|---|---|---|
| 🛝 **Playground** | ölümcül çocuk oyunları | Seksek |
| 🚲 **Suburb Night** | 80'ler kasaba / doğaüstü | Ev silueti |
| 🏚️ **Overgrown** | salgın sonrası | Çatlak |
| 🕯️ **Academy** | gotik yatılı okul | Anahtar |

Yirmi üç nesne geldi (fern yeniden kullanıldı), toplam 260'tan **283**'e;
düzen sayısı 44'ten **48**'e. Yani her yerin tam bir düzeni var: kırk sekiz
yer, kırk sekiz düzen.

### Kare ancak kare kadar olunca kare

Seksek ilk yazışta sekiz kareydi ve yukarıdan bakınca tek bir blok
okunuyordu. Sebep hücre ölçüsü: tahta 13 sütun, 34 satır. Sekiz kare, kare
başına 2.7 satır demek; aralarındaki derz de yarım satır, yani derz hiç
çıkmıyor. Kareleri kare yapan şey derz, ve derz ancak bir satırdan **kalın**
olunca görünüyor.

Beş kare oldu: beş sütun eninde, dört satır boyunda, arasında bir buçuk satır
boşluk. Ev (yarım daire) ile ilk kare arasına da derz kondu — bitişikken
ikisi tek kütle oluyordu.

Aynı hesap Anahtar'da da çıktı, ama ters yönde: halka 0.38 yarıçapındaydı ve
tahta eninde 0.317 kapsıyordu — `holeyamuk.mjs`'in "bir noktaya çöktü"
sınırının (0.35) altında. Anahtar uzun ve ince bir şey, ama tahtası olmak için
bir eni olmak zorunda. Halka büyütüldü, dişler uzatıldı: 128 parçadan 287'ye.

Kuleler de yamukluk üretti. Seksek'in kuleleri eve doğru yükseliyordu ve kütle
tahtanın bir ucuna yığıldı (0.34, sınır 0.35); Anahtar'ın kuleleri halkada en
yüksekti ve aynı şeyi yaptı (0.32). İkisi de aynı şekilde çözüldü: yükseklik
**boy boyunca** değil parça parça değişiyor — Seksek'te kare kare, Anahtar'da
iki uç yüksek arası alçak. Uzun bir tahtada boy boyunca artan bir kule,
zorunlu olarak yamukluk demek.

### Zemin düzenle yarışmamalı

Oyun parkı zeminine seksek çizilmişti. Doku 3'e 3 tekrar ediyor, yani yerde
dört seksek varken meyveden bir seksek daha: ne biri ne öteki okunuyordu.
Boya kaldı ama **başka bir oyunun** boyası oldu — daire, yay, düz çizgiler.

### Kontak sayfası yalan söyleyebiliyor, harita söylemiyor

Ev düzeni render'da tanınmıyordu ve düzeltmeye başlamadan önce bir adım daha
gerekti: **düzen gerçekten bozuk muydu?**

Değildi. Tahtanın harfli haritası (`window.fruitHoleCellMap`,
`scratchpad/holemap.mjs`) çatıyı, bacayı, kapı oyuğunu ve iki pencereyi
yerli yerinde gösterdi. Ekranda delik deşik duran şey düzen değil **devlerin
ayak izi**: her dev çevresindeki meyveyi siliyor ve bir tahtada üç ile altı
tane var, kimi zaman üçerli öbekler hâlinde.

Gerçek kusur başkaydı: çatı çok yavaş açılıyordu. Tepedeki sekiz satır tek
sütun genişliğindeydi — üçgen değil iğne. Üçgenin üçgen okunması için
tepesinin de bir eni olmalı.

Bu, kontak sayfasının ikinci yanıltması oldu (birincisi: küçültülen kareler
zemin şeritlerini çapraz gösteriyordu, yani aranan hatanın taklidini
üretiyordu). Bir şeklin okunup okunmadığına bakmanın yalan söylemeyen yolu
hücreleri saymak.

### Bölüm sırası araya sıkıştırılmadı, yeniden kuruldu

Yeni düzen eklemenin bilinen yolu sıraya araya serpiştirmek. Ama araya
eklemek şunu yapıyor: eklenen noktadan sonraki her düzenin numarası kayıyor ve
kayanların bir kısmı **gizli yuvaların** altına düşüyor — resim (3, 13, 23…),
şerit (6, 16, 26…) ve bulmaca (18, 28, 38…) bölümleri tahtayı desenden değil
bölüm numarasından alıyor, yani altlarına düşen düzen ilk turda hiç
görünmüyor.

Dördü de araya serpildiğinde ilk turda görünürlüğünü kaybeden eski düzen
sayısı **sekiz** çıktı: dört şekil kazanmak için sekiz şekil kaybetmek.

Yeniden kurmak bedava, çünkü artık her yerin tek düzeni var. "Aynı yer arka
arkaya iki bölümde çıkmasın" kuralı hangi sırada olursa olsun kendiliğinden
tutuyor, yani sıra serbest. Serbest olunca da şu yapılabildi: bugün gizli olan
on iki düzen bulunduğu numarada bırakıldı, dört yeni düzen görünür yuvalara
yayıldı (11, 22, 32, 44), ve gizliye düşen eski düzen yalnızca **iki** oldu —
Spiral ile Walls.

### Patron testi kart bölümünde başka bir şey ölçmeye başladı

`holeboss.mjs` yıllardır şunu soruyordu: aynı bölüm, aynı tohum, bir kolosla
bir de kolossuz — saat değişiyor mu? Cevap ±2 saniye olmalıydı.

Hedef kartları gelince o soru kendiliğinden bozuldu ve bu dört yerden önce de
bozuktu (kartlar geldiği gün düşmüş, bu çalışmada görüldü). Bölümün saati
artık tahtanın süpürülmesinden değil **kartların istediğinden** çıkıyor, ve
kartlar kolos yerleştikten sonra seçiliyor: kolos tahtadan meyve alınca
kartlar başka renkler ve başka sayılar isteyebiliyor. Saatin 88'den 75'e
inmesi bir hata değil, "daha az iş var" demek.

Kart bölümünde korunması gereken şey başka: saat kartların işine oranlı
kalsın. Kolos `pickCards`'tan **sonra** yerleştirilse kartlar tahtada
kalmayan meyveyi isterdi ve bölüm hiç bitmezdi. Test artık onu ölçüyor —
saat/iş oranı iki hâlde de aynı mı, ve iki hâlde de kartlar ulaşılabilir mi.

### Mağaza açıklaması Play'e sığmıyor

`holelisting.mjs` uzun süredir şunu söylüyor: tam açıklama 4000 karakter
sınırının üstünde. Bu çalışmadan önce 6830'du, dört yer eklenince 7344 oldu.
Yani `listing-en.md` bugün Play Console'a **yapıştırılamıyor** — Play uzun
metni sessizce kesmiyor, kaydetmiyor.

Kesilmedi, çünkü neyin çıkacağı içerik kararı: metnin yarısını atmak Kaan'ın
vereceği bir karar, benim değil. Burada durduğu yer bu: sayı ölçüldü,
yazıldı, ve yükleme gününden önce kesilmesi gerekiyor.

## Diken: üçüncü engel

Kaan "bir engel koyacağız, delik ona çarpınca küçülecek" dedi. Oyunda iki
engel vardı ve üçü birlikte artık üç ayrı şeyi alıyor:

| | ne yapıyor | ne alıyor |
|---|---|---|
| 💣 bomba | yutuluyor | **saatten** — beş saniye |
| 🪨 kaya | yutulmuyor, geçirmiyor | **yoldan** |
| ✴️ diken | geçiriyor | **boydan** — bir kademe |

Dikeni kayadan ayıran şey tam olarak **geçirmesi**. `pushOutOfRocks` deliği
her kayadan dışarı itiyor, yani bir kayaya "çarpmak" diye bir şey yok —
değdiğin an duruyorsun. Diken itmiyor: üstünden geçiyorsun ve bedelini
ödüyorsun. İkisi aynı tahtada durabiliyor çünkü biri duvar, öteki tuzak.

### Ceza görünmüyorsa ceza değil

İlk ölçü meyve cinsindendi: "altı meyvelik büyüme geri alınsın". Ölçülünce
görünmez çıktı — 300 parçalık bir tahtada bir meyve 0.0042 büyütüyor, altı
meyve 0.025, yani yarıçapın %1'i. Rozet hiç kıpırdamıyor, oyuncu bir şey
olduğunu anlamıyor.

Bedel artık **bir boy**: `Size 5` rozeti `Size 4`e düşüyor. Rozetin kademesi
(`SIZE_STEP`) dikenin aldığı şeyle aynı sabitten okunuyor — iki yerde ayrı
sayı yazsaydı gösterilen şeyle alınan şey birbirinden bağımsız kayardı.
Rozet küçülürken **kısılıyor**, büyürken şişiyor: tek bir animasyon olsaydı
dikene çarpmak ekranda kutlama gibi görünürdü.

`BASE_HOLE_R`'nin altına inmiyor. İnseydi en küçük meyve bile yutulamaz
olurdu ve bölüm sessizce bitirilemez hâle gelirdi — oyun bunu hata olarak
göstermez, saat dolar ve sebep görünmez. Kayanın kenar payında öğrenilen
şeyin aynısı.

### Kopyalanan kural, kopyalandığı yerdeki sebebiyle gelmiyor

Diken yazılırken kayanın kenar payı (`rockEdge`) olduğu gibi alınmıştı ve
sonucu ölçüldü: altı uygun tahtanın **beşinde hiç diken çıkmadı**.

Sebep şu: kaya kenara yaklaşamıyor, çünkü arkasında — kenarla arasında —
ağzın giremeyeceği bir şerit bırakıyor ve oradaki meyveye hiç ulaşılamıyor.
Diken hiçbir şeyi kapatmıyor, yani böyle bir şerit üretmiyor. Payı
kopyalamak dikeni kayalarla aynı dar orta koridora sıkıştırmıştı, üstüne bir
de kayadan uzak durması gerekiyordu, ve yer kalmamıştı.

Aynı hata bir kez daha çıktı: altındaki meyveleri alan döngü **devleri**
atlıyor (bir devi silmek tahtanın en büyük hedefini yok etmek olurdu) ve
atlayınca diken devin gövdesinin içinde kalabiliyordu — 31. bölümde dev
dikenin 0.5 birim yanındaydı, yani diken hiç görünmüyordu. Doğrusu devi
silmek değil, dikeni başka yere koymak.

### Sayı satır sayısından değil, tahtanın verebileceğinden

Diken sayısı önce yalnızca satır sayısına bağlıydı ve satır sayısı tahtanın
**boyu**, doluluğu değil. Ölçüldü: 47. bölüm (Dial) seyrek bir kutupsal
tahta ve oradaki iki diken, tahtanın geri verebileceği büyümenin %26'sını
istiyordu — aynı iki diken kalabalık bir tahtada %6. Aynı ceza, tahtaya göre
dört kat ağırlaşıyordu ve bunu söyleyen hiçbir şey yoktu.

Tavan artık cezanın kendisinden okunuyor (`SPIKE_SHARE`): dikenler, tahtanın
geri verebileceğinin beşte birinden fazlasını isteyemiyor. Seyrek tahtada bu
kendiliğinden bir dikene iniyor. Altmış bölümün 31'inde diken var, en kötü
tahta %20 istiyor.

### Nerede yok

- **Devler görevinde.** O bölümün bitiş şartı "her devi yut" ve devi yutmak
  bir boy işi: küçülten bir şeyle, küçük kalmanın kaybettirdiği bir bölümü
  aynı tahtaya koymak oyuncuya kendi cezasıyla bölümü kaybettirmek olurdu.
  Öteki görevlerde böyle bir bağ yok — mayında saat, siparişte renk.
- **Resim, şerit ve bulmaca tahtalarında.** Üçü de tahtayı desenden değil
  kendi kuralından kuruyor; kaya, dev, bomba ve kolos için zaten böyle.
- **Günlük koşuda.**
- **Deliğin doğduğu yerde ve kolosun önünde.**

### Anlatılması gereken tek engel

Bomba ile kaya hiç tanıtılmamıştı ve ikisi de kendini anlatıyor: bomba
patlıyor, kaya geçirmiyor. Diken anlatmıyor — üstünden geçiyorsun, bir şey
patlamıyor, ve ekranın altındaki sayı bir azalıyor. Bunu ilk kez gören biri
ne olduğunu anlamıyor.

O yüzden ipucu satırı dikenin ilk çıktığı bölümde (12) bir kez şunu diyor:
*"SPIKES: they do not stop you — running over one costs you a size"*. Ayrı
bir ekran açmak oyunu bir kurala durdurmak olurdu; ipucu satırı zaten her
koşu başında görünüp ilk dokunuşta sönüyor. İkinci kez söylemek, söylenen
şeyi gürültüye çevirir.

12 bilerek seçildi: görev bölümü değil (5, 15, 25…), resim değil (3, 13…),
şerit değil (6, 16…), bulmaca değil (18, 28…). Yeni bir şeyin tanıtıldığı
bölüm, tahtası da kuralı da sıradan olan bir bölüm olmalı. Bomba 6, kaya 9,
diken 12 — üçü de üçer bölüm arayla.

### Görünürlüğü cihazda bakılmalı

İlk çizimde diken yarıçapı 0.5'ti, gövdesi de uçları da koyuydu ve ekran
görüntüsünde kumun üstünde bir leke gibi duruyordu: kayanın yarısı kadar, ve
bir meyveden yalnızca bir tık geniş. Üç şey değişti — yarıçap 0.66 (kayanın
0.62'sine yakın), uçlar açık ve biraz kendi ışığını veriyor (kırk sekiz yerin
zemini kırk sekiz renk: içinde kendi karşıtlığını taşıyan bir nesne hepsinde
duruyor), ve uçlar düz yana değil yukarı açılıyor, yani gölge veriyor.

Yine de konteyner ekran görüntüsünde koyu bir yıldız olarak okunuyor.
Telefonda bakılması gereken şey bu; gerekirse gövde açılır.

### Bir sayı daha eskidi

`holebomb.mjs` "6. bölümden sonra her tahtada bomba var" diyordu ve 6. bölüm
bir **şerit** tahtası. Resim, şerit ve bulmaca tahtalarına rastgele hiçbir
şey konmuyor; test bunu hiç bilmiyordu ve şerit tahtaları eklendiğinde
sessizce yanlış olmuştu. Bugün diken eklenirken düştü. Artık tahtanın türünü
oyundan soruyor.

## Mancınık: tahtanın sana attığı şey

Kaan "bir şey bomba atsın, ondan kaçarak meyveleri yutalım" dedi. Oyunun
dördüncü engeli, ve öteki üçünden ayrılan tek yanı **aktif** olması:

| | ne yapıyor | ne alıyor |
|---|---|---|
| 💣 bomba | yerde bekliyor, yutuluyor | saatten, 5 sn |
| 🪨 kaya | duruyor, geçirmiyor | yoldan |
| ✴️ diken | değince kırılıyor | bir boy |
| 🎯 mancınık | **atış yapıyor** | saatten, 3 sn |

Üçü de oyuncunun gittiği yerde duruyor. Bu, oyuncunun **durduğu** yerde
patlıyor — yani ilk kez tahtada, hiçbir şeye çarpmasan bile ceza alabildiğin
bir şey var, ve kaçınmanın yolu yön değiştirmek. Cezalandırdığı şey
beceriksizlik değil **kamp**: sürekli hareket eden oyuncu neredeyse hiç
yemiyor, bir öbeğin üstünde durup süpüren yiyor.

### İşaret, bu özelliğin tamamı

Yere düşeceği yer 1.25 saniye önceden kırmızı bir halkayla gösteriliyor.
Halka içeri doğru kapanıyor, yani kalan süre de ekranda.

Bu tek parça, aynı olayı iki ayrı oyuna çeviriyor: **işaretsiz** bir isabet
"oyun beni cezalandırdı" diye okunuyor, **işaretli** bir isabet "kaçmadım"
diye. O yüzden ekranda görünen daire ile vuran daire birebir aynı yarıçapta
(`SHOT_R`), ve isabet deliğin **merkezine** bakılarak ölçülüyor: kenarla
ölçseydik geniş bir ağız aynı işaretten daha çok yerdi, yani büyümenin cezası
olurdu.

Kestirme yok — hedef, atış anındaki delik konumu. Oyuncunun gideceği yere
atmak kaçmayı imkânsız yapardı ve halka da yalan söylerdi.

1.25 saniyenin yettiği ölçüldü, tahmin edilmedi: yükseltmesiz en yavaş delik
o sürede **4.25 birim** gidiyor, patlama yarıçapı 1.5. Yani en yavaş oyuncu
bile işaretin çapının üç katını aşıyor.

### İki sabitin oranı bütün tahtaların cevabı

Hiç kaçmayan bir oyuncunun kaybettiği pay `SHOT_COST / SHOT_EVERY` — ve bu
oran bölümün saatinden **bağımsız**: saat T ise atış sayısı T/arası, kayıp
(T/arası)×bedel, T sadeleşiyor.

İlk ölçü 4.2 saniyede bir, 5 saniyelik bombaydı: **%119**. Yani mancınık tek
başına bölümü bitirebiliyordu, oyuncu tahtayı kusursuz süpürse bile. Bir
engelin bölümü kazanılamaz yapması, engel değil duvar demek.

6.5 ve 3 ile pay **%46**, ve en kısa saatli tahtada bile 11 atış geliyor:
hissediliyor ama bölümü belirlemiyor.

Bedelin yerdeki bombadan ucuz olması da bilerek. İkisi aynı şey değil:
yerdeki bombayı **sen yutuyorsun**, bu sana atılıyor. Seçtiğin bir hatanın,
sana yapılan bir şeyden pahalı olması doğru olan — oyuncunun kendi kararının
ağırlığı, tahtanın ona yaptığı şeyden fazla kalmalı.

### Kopyalanan kural, üçüncü kez

Diken yazılırken kayanın kenar payı kopyalanmış ve altı tahtanın beşinde
diken çıkmamıştı. Mancınıkta aynı şey, bu sefer kaya-kaya mesafesiyle oldu:
"aradan en geniş ağız geçebilsin" (iki ağız boyu artı iki yarıçap) kuralı
kopyalandı ve **altmış bölümün hiçbirinde mancınık çıkmadı.**

Sebep yine kuralın gereğinden katı olması. Tahtayı açık tutan şey iki engelin
arası değil, **kenar payı**: her katı, kenardan bir ağız boyu artı kendi
yarıçapı kadar uzakta duruyor, yani her engelin iki yanında geçilecek bir
şerit hep kalıyor. Kaya ile mancınığın arasından geçmek zorunda değilsin,
etrafından dolaşıyorsun.

Kalan tek şart ikisinin birbirine yapışıp tek bir kütle okunmaması — bir ağız
boyu yetiyor. Testteki şart da değişti ve doğru olanı ölçüyor: "aralarından
geçilebiliyor mu" değil, "her engelin iki yanında şerit var mı".

### Bir tane, ve sayı satır sayısına bağlı değil

Kaya ve diken satır sayısına bağlı, çünkü ikisi de durdukları yerde
rahatsız ediyor: uzun tahta daha çok kaya istiyor. Mancınık tahtanın her
yerine atıyor, yani sayısı tahtanın boyuyla değil **oyuncunun ne sıklıkta
kaçmak zorunda kalacağıyla** ilgili — o da zaten `SHOT_EVERY`. İkinci bir
mancınık aynı ayarı ikinci bir yerden yapmak olurdu.

### Nerede yok

- **Görev bölümlerinde.** Her görevin kendi kuralı var ve üstüne atış
  koymak iki kuralı aynı anda öğretmek olurdu. Rush'ta saat on iki
  saniyeden başlıyor, yani bir isabet bölümün dörtte biri; mayında tahta
  zaten bomba dolu.
- **Resim, şerit ve bulmaca tahtalarında**, ve günlük koşuda.
- **Deliğin doğduğu yerde ve kolosun önünde.**

### Küçük tuzaklar

- `g.add()` **grubu** döndürüyor, eklenen parçayı değil. Dönüşü ona
  zincirlemek (`g.add(part(...)).rotation.z = ...`) bütün makineyi çeviriyor.
  `ROCK_GEO` bu yüzden parçayı önce bir değişkene alıyor.
- Klonlanan bir grubun `userData`'sı kopyayla geliyor ama içindeki nesne
  **şablonunkini** gösteriyor. Mancınığın kolu o yüzden kopyanın kendi
  çocuklarından bulunuyor; `userData.kol` kullanılsaydı bütün mancınıklar
  tek bir kolu çevirirdi.
- İşaret halkası her atışta yeniden kuruluyor, yani her birinin kendi
  geometrisi var. `fieldGroup.clear()` onları sahneden çıkarıyor ama
  geometrilerini bırakmıyor — `clearCatapults()` dört çağrı yerinin hepsinde
  onu yapıyor. Bulmaca kapılarında öğrenilen şeyin aynısı.

## Silindir: hiçbir şey almayan engel

Beşinci engel, ve ilk **hareketli** olanı. Öteki dördü bir kaynaktan alıyor —
saatten, yoldan, boydan. Bu hiçbir şey almıyor: yalnızca orada duruyor, ve
durduğu yer değişiyor.

| | ne yapıyor | ne alıyor |
|---|---|---|
| 💣 bomba | yerde bekliyor | saatten, 5 sn |
| 🪨 kaya | duruyor | yoldan |
| ✴️ diken | değince kırılıyor | bir boy |
| 🎯 mancınık | atış yapıyor | saatten, 3 sn |
| 🛞 silindir | **gidip geliyor** | hiçbir şey — yalnızca **zaman** |

Sebebi şu: beşinci bir "şu kadar götürür" eklemek zorluk değil **tekrar**
olur. Silindirin eklediği şey bir kaynak değil bir eksen: zamanlama. Tahtanın
neresinin geçilebilir olduğu artık saniyeden saniyeye değişiyor, ve rota
seçmek ilk kez bir karar.

Deliği yutmuyor, itiyor — kayanın kuralı (`itOut`) olduğu gibi geçerli.
Merdane yaklaşırken delik kenarından kayıyor, yani "ezildim" diye bir şey
yok: sıkıştın, geç kaldın.

### Çıplak şerit uyarının kendisi

Merdanenin geçtiği yerde meyve yok — yerleşirken şeridini açıyor. Bu hem
görüntü meselesi (taş merdanenin içinden çilek görünmesi) hem de tasarım:
mancınığın kırmızı halkası ne işe yarıyorsa çıplak şerit de o. Oyuncu
tahtaya bakınca nereye girmeyeceğini görüyor.

### Şeridin boyu tahtanın eninden çıkıyor

İlk ölçü 8.4 birimdi ve **hiçbir tahtada silindir çıkmadı**. Yarım boy 4.2,
tahtanın yarı eni 6.825: şeridin ucuyla kenar arasında 2.6 birim kalıyor, en
geniş ağız 2.75, ve yerleştirme daha ilk satırda vazgeçiyordu.

Şart, sıkışmanın tahtayı bozmaması: şeridin ucundaki merdaneyle kenar
arasında **en geniş ağzın merkezi** durabilmeli. Duramazsa delik merdaneyle
kenar arasında kalıyor ve `itOut` onu tahtanın dışına itiyor. 6.4 ile aradaki
boşluk 2.85, ağız 2.75.

Merdane zaten bir duvar değil: tek bir nesne, ve tahtanın geri kalanı hep
açık. Oyuncu onun önünden ya da arkasından geçiyor; şeridin boyu yalnızca ne
kadar enini taradığını söylüyor. Hız da deliğinkinden düşük (2.6'ya karşı
3.4), yani kaçmak her zaman mümkün — hızlı olsaydı sıkışmak oyuncunun hatası
olmaktan çıkardı.

### Tanıtım bölümü artık ölçülüyor

`ROLLER_FROM` önce 26 yazılmıştı ve 26 bir **şerit** tahtası: şerit
tahtasına rastgele hiçbir şey konmuyor, yani silindirin tanıtıldığı bölümde
silindir olmayacaktı ve ipucu satırı olmayan bir şeyi anlatacaktı.

Aynı hesap dikende (12) ve mancınıkta (20) elle yapılmıştı. Üçüncüsünde
yanlış yapıldı, o yüzden artık `holeroller.mjs` ölçüyor: tanıtım bölümü
sıradan bir ızgara tahtası olmak zorunda. Bomba 6, kaya 9, diken 12,
mancınık 20, silindir 24.

## Çamur: bir an değil, bir süre

Altıncı engel, ve engellerin en yumuşağı: durdurmuyor, almıyor, kırılmıyor.
Yalnızca **yavaşlatıyor** — içindeyken hız yarıya iniyor.

Listeye girme sebebi de o. Beş engel vardı ve beşi de bir **an**: çarptın,
yedin, değdin, vuruldu, sıkıştın. Çamur bir süre. İçindeyken her şey uzuyor
ve uzayan şey saatin kendisi; ne kadar kaybettiğini söyleyen bir sayı yok,
ekranda hiçbir şey çakmıyor. Yalnızca geç kalıyorsun.

İkinci sebep tahtanın şekliyle ilgili. Kaya "buradan geçme" diyor, çamur
"buradan geçebilirsin ama pahalı" diyor — ve bu, oyuncunun ilk kez iki yol
arasında **hesap** yapması demek.

### Sessiz olması, nasıl bozulacağını da söylüyor

Çamurun tek gerçek riski görünmemesi: bölümün saati tahtanın süpürülmesinden
hesaplanıyor ve o hesap çamuru bilmiyor. Pay büyüdükçe **bütün bölümler
sessizce zorlaşıyor** — hiçbir test düşmüyor, hiçbir sayı kıpırdamıyor,
oyuncu yalnızca yetişemiyor.

O yüzden sınır sayıda değil **alanda**: üç büyük leke, beş küçüğünden çok
yer kaplıyor. Tahtanın en fazla %8'i çamur olabiliyor (`MUD_SHARE`), ve
bugünkü en çamurlu tahta %7.1.

### Merkez mi kenar mı, üçüncü kez

Yavaşlatma deliğin **merkezine** bakıyor. Kenarla ölçseydik geniş bir ağız
aynı lekede daha uzun süre yavaş kalırdı — yani büyümenin cezası olurdu.
Aynı karar mancınığın isabetinde ve dikenin kırılmasında da verildi; üçünde
de sebep aynı: bu oyunda büyümek ödül, ve bir kuralın onu cezaya çevirmesi
kazara olmamalı.

Lekenin çizilen kenarı ±%12 oynuyor ve daha fazlası kasten verilmedi: kural
"merkez lekenin içinde mi" diye ölçüyor, yani çizilen kenarla kuralın kenarı
ayrılırsa oyuncu kenarda neden yavaşladığını (ya da neden yavaşlamadığını)
anlayamaz.

### Engel dizisi

Bomba 6 → kaya 9 → diken 12 → mancınık 20 → silindir 24 → çamur 29.

| | ne yapıyor | ne alıyor |
|---|---|---|
| 💣 bomba | yerde bekliyor | saatten, 5 sn |
| 🪨 kaya | duruyor | yoldan |
| ✴️ diken | değince kırılıyor | bir boy |
| 🎯 mancınık | atış yapıyor | saatten, 3 sn |
| 🛞 silindir | gidip geliyor | zamandan |
| 🟤 çamur | yerinde duruyor | **hızdan** |

## Rakip delik: tahtayı eksilten şey

Yedinci engel, ve ilk kez bir **rakip**: tahtadaki meyveyi senden önce
yiyor.

Öteki altısı tahtanın sana yaptığı şeyler — bir şey alıyorlar ya da yolunu
kapatıyorlar. Bu tahtayı eksiltiyor. Kaybettiğin şey saat ya da boy değil,
**toplayacak meyve**: geç kaldığın her saniye tahtada daha az şey var.

Sana çarpmıyor, seni yemiyor, büyümüyor. Ona engel olmanın yolu onu
kovalamak değil, hızlı olmak.

### Tek gerçek riski kaybettirmek değil, bitirilemez yapmak

Kart "otuz muz topla" diyorsa ve rakip muzları yiyip tahtada yirmi tane
bıraktıysa bölüm kaybedilmiştir — ve oyun bunu hata olarak göstermez. Saat
dolar, sebep görünmez.

Güvence `RIVAL_MARGIN`: rakip, her kart için tahtada **gerekenden altı fazla**
meyve bırakmak zorunda. Sıfır olsaydı oyuncu son muzu rakiple tam aynı anda
kovalamak zorunda kalırdı ve bu bir yarış değil piyango olurdu. Ölçüldü:
iki dakika boyunca oyuncu hiç kıpırdamasa bile her kartta kalan, gerekenden
tam altı fazla kalıyor.

Rakip ayrıca bombayı, nesneyi, devi ve kolosu hiç yemiyor. Nesne
koleksiyonun parçası — bulunacak bir şeyi bulunamaz yapmak; dev ve kolos
tahtanın hedefi — bölümün tek büyük işini oyuncunun elinden almak.

### Kartsız tahtada rakip olamaz

Kartsız bir tahtanın bitiş şartı `eatenCount >= levelGoal` ve `levelGoal`
tahta kurulurken sayılıyor. Rakibin yediği her meyve o hedefi **ulaşılmaz**
yapıyor, çünkü yenen sayacı yalnızca oyuncu yerken artıyor.

Bugün her ızgara tahtasının kartı var, yani şart kendiliğinden tutuyor. Ama
"kendiliğinden tutuyor" bir gün tutmaz: `holerival.mjs` bunu ayrı bir kural
olarak ölçüyor.

### Asimetri hızda değil, ısırıkta

İlk ölçüde rakip ağzına gelen her şeyi aynı anda yutuyordu: saniyede altı
meyve, on saniyede altmış bir. Tahtanın yarısı oyuncunun gözünün önünde yok
oluyordu ve bunun adı yarış değil seyretmek.

Asimetri şurada durmalı: oyuncu bir geçişte bütün kuleyi alıyor, rakip
teker teker (`RIVAL_BITE`, çeyrek saniyede bir). Yani oyuncu ondan
**iyi**, yalnızca daha hızlı değil (2.45'e karşı 3.4).

Ayarlanacak sayı burası: rakip iki dakikada 190 meyveye kadar çıkabiliyor,
yani hiç oynanmayan bir tahtanın yarısı. Oynanışta fazla geliyorsa ilk
düşürülecek şey `RIVAL_BITE`, sonra hızı.

### Engel dizisi

Bomba 6 → kaya 9 → diken 12 → mancınık 20 → silindir 24 → çamur 29 →
rakip 31.

## Rüzgâr: doğrultuyu bozan şey

Sekizinci ve son engel. Bir şey almıyor, yol kapatmıyor, tahtayı
eksiltmiyor — **doğrultunu bozuyor.**

Ötekilerin hepsi "nereye gideceğine" karışıyor: kaya bir yeri kapatıyor,
çamur pahalı yapıyor, silindir zamanlıyor, rakip eksiltiyor. Rüzgâr "nereye
gittiğine" karışıyor: parmağın kuzeyi gösteriyor, delik kuzeydoğuya gidiyor.
Bu oyunda ilk kez sürmek bir **düzeltme** işi.

Şerit tahtanın eni boyunca uzanıyor, derinliği 5.2 birim — en geniş ağzın
iki katı. İçinden geçmek bir karar, ama içinde yaşamak zorunda değilsin.

### En pahalı yanlış anlama

Rüzgârın bütün hataları "kontroller bozuk" diye okunuyor, ve bir oyuncunun
verebileceği en kötü karar bu. O yüzden burada üç şey var ve üçü de aynı
şeyi söylüyor:

- **Şeridin iki kenarı çizili** — nerede başlayıp bittiği.
- **Sürüklenen çizgiler** — hangi yöne estiği.
- **İpucu satırı**, tanıtım bölümünde bir kez.

Çizgilerin opaklığı ve kalınlığı ölçülerek arttırıldı: ilk değerlerde (0.32
opaklık, 0.16 kalınlık) ekran görüntüsünde çizgi meyvenin arasında
kayboluyordu. Tahtanın kendisi kalabalık ve renkli; üstüne konan bir
işaretin fark edilmesi için soluk olmaması gerekiyor.

### Hızı, deliğinkinin yarısının altında

1.5'e karşı 3.4. Rüzgâra karşı gidilebiliyor, yalnızca yavaş gidiliyor.
Hızına yaklaşsaydı şeridin bir yarısı ulaşılmaz olurdu — ve **görünmez bir
duvar**, duvarların en kötüsü. Test sınırı deliğin %60'ı, yani bir gün
rüzgâr güçlendirilirse orada durur.

Sürükleme hareket bloğunun **dışında** uygulanıyor: parmağını kaldırmak
rüzgârı durdurmuyor. Durdursaydı rüzgârdan kaçmanın yolu hiç hareket
etmemek olurdu, yani bu oyunun tam tersi.

### Sekiz engel, sekiz ayrı şey

| | ne yapıyor | ne alıyor | bölüm |
|---|---|---|---|
| 💣 bomba | yerde bekliyor | saatten, 5 sn | 6 |
| 🪨 kaya | duruyor | yoldan | 9 |
| ✴️ diken | değince kırılıyor | bir boy | 12 |
| 🎯 mancınık | atış yapıyor | saatten, 3 sn | 20 |
| 🛞 silindir | gidip geliyor | zamandan | 24 |
| 🟤 çamur | yerinde duruyor | hızdan | 29 |
| 🕳️ rakip | meyve yiyor | **tahtadan** | 31 |
| 🌬️ rüzgâr | sürüklüyor | **doğrultudan** | 34 |

Sekizinin ortak kuralları: hiçbiri görev, resim, şerit ve bulmaca
tahtalarında yok; hiçbiri günlük koşuda yok; hiçbiri deliğin doğduğu yerde
yok; ve her birinin tanıtıldığı bölüm sıradan bir ızgara tahtası olmak
zorunda — bu sonuncusu silindirde yanlış yapıldı ve artık her biri için
ölçülüyor.

## Saat, yapması gereken işin üç buçuk katı

`levelTime`in yanındaki yorum bir söz veriyordu: *"2.6x leaves roughly a
third of the clock unused on a clean run and none at all on a wandering
one."* O cümle bir ölçümden gelmişti ama ölçüm bir dosyada durmuyordu — yani
bugün hâlâ doğru olup olmadığını kimse bilmiyordu. Bu deponun en sık tekrar
eden hata cinsi, ve bu sefer en pahalısı.

`scratchpad/holesaat.mjs` artık onu ölçüyor: her bölümde bot sonuna kadar
oynuyor, kalan saatin payı yazılıyor. Kırk bölüm:

| ölçü | sonuç |
|---|---|
| botun bitirdiği bölüm | 35 / 36 |
| sıradan bölümde kalan saat payı | %59 – %90 |
| bütün bölümlerde ortanca pay | %69 |
| **üç yıldız alan sıradan bölüm** | **23 / 23** |
| saat / botun gerçek işi | **3.3 kat** |

Bot kusursuz bir oyuncu değil — en yakın meyveye gidiyor, plan yapmıyor.
Yani payının "üçte bir"den **yüksek** olması beklenmez; ölçülen %69.

Üç yıldız `timeLeft / levelTime() >= 0.45` istiyor. Yani bugün oyunun yıldız
ekonomisinin tamamı — sandık, görev sayacı, başarımlar — bedava: her bölüm üç
yıldızla bitiyor. Aynı sebeple **"+15 saniye" ödüllü reklamı hiç çıkmıyor**,
çünkü kimsenin on beş saniyeye ihtiyacı olmuyor. İki yıl önce 2.6 kat sayısı
tam bu hâli düzeltmek için konmuştu ("the old formula left 42-82% spare
everywhere: no level could be lost, every level scored three stars").

### Önce bir hata çıktı: yıldızın böleni koşu boyunca küçülüyordu

Saati ölçerken yıldızın kendisine bakıldı ve orada bir denge sorusu değil
düpedüz bir hata vardı. `liveStars` oranı şöyle hesaplıyordu:

```js
timeLeft / Math.max(1, levelTime())
```

`levelTime()` bir sabit değil: tahtanın **o anki** hâlinden hesaplanıyor.
Süpürme modeli deliğin şimdiki yarıçapını okuyor (delik büyüdükçe tahmin
kısalıyor), kartlı bölümde ise kalan kartların turunu ölçüyor — kartlar
bitince o tur sıfıra iniyor ve `levelTime()` tabana, otuz saniyeye düşüyor.

Yani oran, bölümü bitirdiğin anda **en küçük** bölenine bölünüyordu:

| bölüm | verilen saat | bitişte `levelTime()` | oran: verilen → bitişteki |
|---|---|---|---|
| 19 | 239 | 186 | %90 → %116 |
| 37 | 156 | 30 | %61 → **%315** |
| 61 | 219 | 30 | %63 → **%458** |
| 97 | 103 | 58 | %83 → %147 |

Üç yıldız %45 istiyor. Yani kartlı bir bölüm — ve sıradan ızgara
bölümlerinin **hepsi** kartlı — saatin yarısını harcasan da üç yıldız
veriyordu. Oyuncunun koşu boyunca HUD'da gördüğü yıldız da aynı sebeple
şişiyordu: tahta boşaldıkça yıldız kendiliğinden üçe çıkıyor.

Bölen `timeFull` oldu — bölümün **verdiği** saat, ve tanımı da zaten öyle
yazılı ("the clock the level was handed, before any of it ran"). Hazır
duruyordu, kullanılmıyordu.

Bir de saat güçlendiricisi: `timeLeft += 15` yapıyordu, artık `timeFull` da
artıyor. Yoksa güçlendirici yıldız satın almaya dönüyor — on beş saniye
ekleyip oranı yükseltmek, bölümü hızlı bitirmişsin gibi görünmek demek.
Güçlendiricinin işi bölümü bitirtmek; hızlı bitirdiğini söyleyen şey yıldız.

Bu hata saati **bollaştırmıyordu**, saatin bolluğunu **görünmez**
kılıyordu: yıldız hep üç olduğu için kimse saate bakmıyordu. Düzeltildikten
sonra ölçüm hâlâ "her bölüm üç yıldız" diyor (bkz. yukarıdaki tablo) — ama
artık doğru sebepten, ve kararı verilecek sayı tek: kat sayısı.

### Model suçlu değil, kat sayısı suçlu — ve bu ölçülerek anlaşıldı

İlk tahmin modeldeydi, çünkü ölçüm modelin **tek bir sayı** verdiğini
gösterdi: yirmi ızgara bölümünün hepsinde `sweepSeconds()` 103.9 saniye.
Sebebi aritmetik — büyüme `fruits.length`e bölünüyor (`growthUnit`),
süpürülen miktar `levelGoal` ile çarpılıyor, ikisi sadeleşiyor. Yani saat,
tahtanın ne istediğini hiç bilmiyor.

Düzeltme yazıldı: süpürülecek alan, meyvenin gerçekten durduğu hücrelerin
payıyla ölçeklendi (seyrek tahtada oyuncu boş bölgeleri atlıyor). Sonra
mayın bölümleri ölçüldü — ve düzeltme geri alındı:

| bölüm | parça | botun süpürme işi | eski saat | doluluk ölçeklemeli saat |
|---|---|---|---|---|
| 35 | 596 | ~69 sn | 297 | **510** |
| 75 | 229 | ~60 sn | 277 | 166 |
| 115 | 249 | ~62 sn | 255 | 230 |

Botun tarlayı süpürme süresi üç tahtada da 60-70 saniye — 596 parçalıkta da,
229 parçalıkta da. Yani süpürme süresi parça sayısına değil **alana** bağlı,
tam da eski modelin dediği gibi. Ölçekleme 35. bölümün saatini neredeyse iki
katına çıkardı ve o bölüme kaybettirmesi gereken üç yıldızı geri verdi.
Gerekçe doğru, tahmin yanlıştı; ikisi aynı şey değil.

Geriye duran şey kat sayıları: süpürmede 2.6, kartlı bölümde 2.8
(`CARD_SLACK`). Ve sıradan ızgara bölümlerinin **hepsi** kartlı, yani
oyuncunun gördüğü saati asıl veren sayı ikincisi.

### Neden bu gece düzeltilmedi

Kat sayısını kısmak canlı bir oyunu herkes için zorlaştırmak demek, ve
dayanağı bir bot. Bot sweep işinde fena değil ama telefonda parmakla oynayan
birinin yerine geçmiyor; %60 kısılmış bir saat, bugün üç yıldız alan
oyuncunun yarın bölümü kaybetmesi olabilir. Bu bir hata düzeltmesi değil, bir
denge kararı — ve kararın sahibi Kaan.

`holesaat.mjs` o yüzden **kırmızı duruyor** ve çıktısında bunu kendi
söylüyor: "bu kırmızı bir arıza değil, verilmemiş bir karar". Kararın iki
sayısı hazır: süpürme 2.6 ve kart 2.8. Ölçüm, yeni sayılarla tek komutta
tekrar koşuyor (155 saniye) ve hem yıldızı hem bitirilebilirliği birden
söylüyor — yani denemesi pahalı değil, sonucu geri almak da.

### Bu ölçüm ancak çizim kapatılınca mümkün oldu

Bot oynatan ölçümler konteynerde saatler sürüyordu: `holemayin` toplu koşuda
3483 saniye, `holeorderplay` 1282. Kare başına 300-450 ms, ve ölçülen şeyin
çizimle ilgisi yok. `fruitHoleDrawOff` yalnızca `renderer.render`ı atlıyor —
fizik, çarpışma, saat, büyüme aynen işliyor.

Kullanmadan önce denendi: aynı tohumlu tahta, 600 kare, çizimli ve çizimsiz —
yenen parça, kalan bomba, saat, deliğin yeri ve yarıçapı **birebir aynı**;
süre 366 saniyeden 1.1 saniyeye indi. İki dosya artık 44 ve 24 saniye, ve
kırk bölümü bot oynatan yeni ölçüm iki buçuk dakika.

Ekrana bakan ölçümler (görüntü alan, piksel sayan, kare süresi ölçen) bu
bayrağı açmıyor.

### Yan ürün: bağlam kaybı "oyuncu kaybetti" diye okunuyordu

`holemayin`in on iki koşusu tek sayfayı paylaşıyordu ve altıncıdan sonra
WebGL bağlamı düşüyordu. Oyun bunu doğru karşılıyor — saati durduruyor,
`pauseGame` — ama ölçüm bunu bilmiyordu: bot boşluğa oynuyor, tablo "0 yenen,
paused" yazıyor, ve dosya "12 koşunun 5'i kazandı" diye **olmayan bir oyun
hatası** anlatıyordu. Ölçülebilen beş koşunun beşi de kazanmıştı.

Artık her koşu kendi sayfasında (çizim kapalı olduğu için bedeli saniyenin
altında) ve bağlamı düşen bir koşu "ölçüm yapılamadı" diye ayrı yazılıyor.

## İlk otuz saniye

TikTok panelindeki *"çoğu izleyici 0:01'de bıraktı"* yıllardır bu depoda
yazılı ve hiç ölçülmemişti. `scratchpad/holefirst.mjs` yeni bir oyuncunun ilk
dakikasını açıyor ve üç şey çıktı — üçü de gözle bakınca görünmeyen, sayıyla
bakınca tartışılmayan cinsten.

### 1. Oyunun söylediği ilk şey "bu sende yok" idi

Açılış ekranının **üst yarısında altı kilitli öğe** vardı: bir kilit rozeti,
"Time booster unlocks at level 4" yazısı, ve dört gri raf yuvası (Lvl 4, 7,
10, 13). Yeni oyuncunun gördüğü ilk ekran, oyunun ne olduğunu değil neyin
olmadığını anlatıyordu.

Artık hiçbir booster açılmamışken raf hiç kurulmuyor ve banner **gidilecek
yeri** yazıyor — "🐪 Valley of Kings". Bu oyunun en satan tarafı kırk sekiz
ayrı mekân olması ve yeni oyuncunun bunu bilmesinin tek yolu oynayıp
görmekti; banner artık ilk ekranda söylüyor, ve her bölümde değiştiği için
"burası değişiyor" fikrini de öğretiyor. İlk booster açılınca raf beliriyor
ve o an bir ödül gibi duruyor — kilitliyken sürekli görünmesi o anı çoktan
harcıyordu.

Bu satırı yazarken bu dosyadaki tuzağa **yedinci** kez düşüldü: banner
`themeForLevel()` çağırıyor, o da `PATTERNS`'i okuyor, ve `refreshMenuLevel`
modül kurulurken bir kez çalışıyor — desen tablosu o an henüz yok ve oyun hiç
açılmıyor. `_patternsReady` bayrağı zaten bunun için vardı.

### 2. İlk on saniyede ekranda hiçbir şey olmuyordu

Ölçüm: yeni oyuncu on saniyede tahtanın **%6'sını** yiyor ve delik **%4**
büyüyor. Yarıçap 0.554'ten 0.629'a çıkıyor, rozet hâlâ "Size 1" diyor.
Bırakma kararının verildiği yer tam orası.

Sebep aritmetik: büyüme aralığı tahtanın tamamına bölünüyor (`GROW_SWEEP`),
yani 300 parçalık bir tahtada bir meyve yarıçapın 0.0042'si. Rozetin bir
kademesi 0.2 — ilk kademeyi görmek için 48 meyve gerekiyor.

Çözüm: ilk lokmalar fazladan büyütüyor. **Üç kez yanlış ayarlandı** ve
üçünü de ölçüm yakaladı:

| deneme | rozet dönüyor mu | deve yetişme payı |
|---|---|---|
| 45 lokma, 3× | hayır (0.744, kademe 0.75'te) | %25-29 |
| 45 lokma, 4× | evet | **%9** — dev bedavaya geldi |
| 15 lokma, 5× | evet | büyük tahtada %20, **küçükte %6** |
| `EARLY_CAP` 0.2 yarıçap | evet, 5. saniyede | %13-20, her tahtada tutarlı |

Üçüncü denemenin dersi birim seçiminde: fazlalık `growthUnit` cinsindendi ve
o birim tahtanın parça sayısıyla **ters orantılı**, yani tahtadan tahtaya on
kat değişiyor. 167 parçalık bir tahtada on beş hızlandırılmış lokma, büyüme
aralığının neredeyse tamamıydı.

Doğrusu fazlalığı **yarıçapla** sınırlamak: `EARLY_CAP` kadar, tahta ne
olursa olsun. Oyuncu her bölümde tam bir rozet kademesi hediye alıyor —
büyük tahtada dokuz meyvede, küçükte dörtte — ve devin bedeli her tahtada
aynı miktarda ucuzluyor.

`holebalance.mjs`'in modeli de düzeltildi. Doğrusaldı ve öne yüklenen eğri
onu sessizce yanlış yaptı: hata oyuncunun **lehine** olduğu için hiçbir sınır
düşmüyordu, yani test doğru cevabı vermeyi bırakmıştı ve bunu söylemiyordu.

### 3. İlk bölümün zorluğu yazı tura idi

Ölçüm: 1. bölümün kartı koşudan koşuya **14 ile 54** arasında değişiyordu,
yani tahtanın %5'i ile %20'si. Rastgelelik oyunun her yerinde iyi; kendini
tanıttığı yerde değil.

İlk üç bölümün kartı artık sabit (`CARD_OPENING`, 38/44/50) ve **en bol
türden**: o meyve tahtanın her yerinde, yani oyuncu nereye giderse gitsin
sayacın ilerlediğini görüyor. İlk sayı 12 denendi ve bölüm yedi buçuk
saniyede bitti — oyunun ne olduğunu göremeden. 38 ile 1. bölüm 25 saniyede
bitiyor.

### Önce ve sonra

| | önce | sonra |
|---|---|---|
| açılış ekranında kilitli öğe | 6 | 0 |
| 5. saniyede rozet | Size 1 | **Size 2** |
| 10. saniyede büyüme | %4 | **%14** |
| 30. saniyede rozet | Size 2 | Size 3 |
| 1. bölümün bitişi | 30 saniyede bitmiyor | **24.6s** |
| 1. bölümün kartı | 14–54 | **38** |

## Bir nesneyi yutmak oyunu öldürüyordu

Tanıtım klibi üretilirken çıktı: dokuz klibin **altısında** tahta hiç
kıpırdamıyordu. Dokuz saniye boyunca donmuş bir tarla kaydedilmişti ve araç
hiçbir şey dememişti — kareler çekiliyordu, video çıkıyordu, dosya oradaydı.

### Hata

On beş nesne `currency: 'apple'` diyordu. **`apple` diye bir para birimi
yok.** Dördü var: `berry`, `lychee`, `banana`, `melon` — ve elma olan
`lychee`, "Apple" onun etiketi. Birisi kimlik yerine etiketi yazmış, on dört
kez daha kopyalanmış, ve bugün ben dördünü daha ekledim.

Sonucu şu: o nesnelerden biri yutulduğunda `eatFruit` → `burst` →
`fleckMaterial` zincirinde `TYPE_BY_ID['apple']` undefined çıkıyor ve istisna
atılıyor. Ve `tick`'in son satırı `requestAnimationFrame(tick)`:

```js
function tick(now) {
  ...
  requestAnimationFrame(tick);   // ← en son satır
}
```

Yani kare içinde atılan bir istisna **bir sonraki kareyi hiç planlamıyor.**
Oyun donuyor ve bir daha açılmıyor. Tek bir yutma, koşunun sonu.

Nesneler hücrelerin %17'si ve bu on beşi on beş ayrı temada — yani oyuncunun
bunlardan birine rastlaması an meselesi. Telefonda "oyun dondu" diye
görünüyor.

### Neden hiçbir test görmedi

Çünkü **testlerin hepsi tahtayı kuruyor, oynamıyor.** `holeboot` bölüm açıyor
ve Play düğmesini arıyor; `holetheme`, `holecard`, `holeyamuk` tahtayı kurup
ölçüyor. Yutma yolundan geçen bir test yoktu.

Yakalayan şey bir test değil, **çıktıya bakmak** oldu: klip dosyalarının
boyutu. Donmuş bir klip 363 KB, çalışan bir klip 4 MB — video sıkıştırması
değişmeyen kareyi neredeyse bedavaya alıyor.

### Üç yerden birden kapatıldı

1. **Kimlikler düzeltildi** — on beş nesne `lychee` oldu. Yan fayda:
   o nesneler artık gerçekten para ödüyor; `bumpCurrency('apple', …)` de
   sessizce hiçbir şey yapmıyordu.
2. **Aramalar savunmaya alındı** — `fleckMaterial` ve kart satırı bilinmeyen
   bir kimlikte ilk para birimine düşüyor. Bir daha olursa görüntü yanlış
   renkte olsun, oyun durmasın.
3. **Üç yeni ölçüm:**
   - `holetheme.mjs`: her nesnenin para birimi gerçek bir para birimi mi, ve
     hiçbir tahtada bilinmeyen tipte parça var mı.
   - `holeboot.mjs`: altmış bölümün hepsi **oynanırken** hata atmıyor mu —
     sahte saatle gerçekten sürülüyor ve yutuluyor, ve istisna yutulmuyor
     sayılıyor.
   - `make-clips.mjs`: kaydın başındaki ve sonundaki yenen meyve sayısı ile
     saat. İkisi de kıpırdamadıysa kaydedilen şey bir fotoğraf, ve araç
     artık hata veriyor.

### Ders

Bu hatanın bir test tarafından yakalanmaması tesadüf değil: testler oyunun
**kurulumunu** ölçüyordu, **oynanışını** değil. Kurulum ölçmek kolay olduğu
için oraya yığılmışız.

İkincisi: donmuş bir oyun, açılmayan bir oyundan daha tehlikeli. Açılmayan
oyun ilk denemede görülüyor; donan oyun oyuncunun elinde, yirminci saniyede,
ve geriye "bu oyun bozuk" diye bir izlenim bırakıyor.

### 19-22 birbirinden ayrıldı (9 Aralık)

Kaan dört bölümü daire içine alıp "hep aynı düzen var gibi" dedi. Dördü de
(Ladder, Stairs, Heart, Zone) oynarken aynı şeydi: dar tahtada karışık
meyveli, yüksekliği hücreden hücreye değişen dikey kuleler. Şekiller tahta
ölçeğindeydi, ekrana ise enine sekiz-dokuz hücre sığıyor; oyuncu şekli değil
yerel karışıklığı görüyordu. Üstüne bir de dolgu biçimi biniyordu.

Her birine **ekran ölçeğinde** bir motif verildi — her parça tek meyve, tek
yükseklik, aralarında temiz boşluk, dolgu biçimi yok (`noFill`):
merdivende enine raflar, basamakta zikzak kayan bloklar, kalpte üst üste
dokuz hücrelik kalpler, bölgede tek meyveli halkalar. Heart ve Zone
kalınlaştırmadan da çıkarıldı (`kalinlastir: false`): kalınlaştırma halka
aralarını doldurup dört halkayı tek bir karışık kütleye çeviriyordu.

### 14, 15, 17, 24, 25, 29 da motife geçti (9 Aralık)

Aynı yol altı bölüme daha: Blast'ta sağa sola kayan patlama yıldızları,
Flipper'da üç tampon ve iki kanatlı masa parçaları, Ribs'te omurga ve
basamak basamak inen kaburgalar (balık kılçığı), Arrow'da iki sütun yol
oku, Lanes'te üç tek renkli şerit ve enine geçitler. Whirl kutupsal kaldı
(mağaza metni kutupsal desenleri sayıyor), kolları dolgusuz ve her kol tek
yükseklik. Kod `scratchpad/dizilis-yama2.mjs`.

İki ders çıktı:

- **Tek hücre kalınlığında eğik çizgi ekranda serpinti.** İlk yazışta
  patlamanın ışınları, kaburgaların yayı ve kanatlar tek hücreydi; yandan
  bakan kamerada çapraz komşular birbirine değmiyor. Düz tek sıra okunuyor,
  eğik olan en az iki hücre olmalı.
- **Motifi çizen desen değil, üstüne konanlar bozuyordu.** Dev meyve, kule
  ve simge (`placeGiants`, `placeTowers`, `placeLandmarks`) rastgele bir
  meyveyi tohum alıp çevresini siliyordu. Sayıldı: 14'te devler 51, 29'da
  simgeler 43 parça siliyordu — motif doğru çizilmiş ama üstü delinmişti,
  harita da ekran da delik deşikti. Motifli desenler (`motif: true`, on
  tane: bu altısı ve 19-22) için tohum artık boş zemin: `motifTohum` yirmi
  dört hücre deniyor, çevresinde en az meyve olanı seçiyor, türü en yakın
  meyveden alıyor. Öteki desenler eskisi gibi.

Bunun bir yan etkisi `holemix`te çıktı: devler artık merdiveni silmediği
için küçük parça arttı ve Ladder'ın iri payı %7.8'e indi (sınır %8).
Dikmedeki iri parça on iki satırda birden sekizde bire indi, pay %12.2.

### 27, 30, 31, 32, 34, 35 da motife geçti (9 Aralık)

Üçüncü tur, aynı kurallarla (`scratchpad/dizilis-yama3.mjs`): Cubes'ta
üçe üç tek renkli bloklar, Star'da kare çerçeveli yıldız karoları (Şöhret
Kaldırımı), Horseshoe'da ağzı aşağıda, sağa sola kayan nallar, Ring'de iki
sütun hedef tahtası (tek büyük halka 22'deki Zone ile aynı şeydi),
Diamond'da iki iç içe kafeste beş hücrelik baklavalar, Maze'de iki sıra
kalın, tek renkli duvarlar. Altısı da `motif: true`.

Diamond'ın ilk hâli dörtlük dönmüş bir damaydı ve baklavalar üç hücrelik
artılara indi — ekranda baklava değil serpinti. Beş hücreye çıkınca okundu.

### 37-55 arası da motife geçti (9 Aralık)

Dördüncü tur (`scratchpad/dizilis-yama4.mjs`), on dört bölüm: Comb'da
taraklar, Lens'te yatay mercekler, Onion'da çizgili soğan kubbeler, Gate'te
torii kapıları, Bolt'ta testere dişi iki yıldırım, Track'te sol-sağ
dinozor izleri, Boomerang'da yön değiştiren kalın yaylar, Hourglass'ta kum
saatleri, Key'de dikey anahtarlar, Cross'ta iç içe iki kafes artı, Walls'da
mazgallı kar surları. Kutupsal üçü (Bloom, Cogs, Dial) kutupsal kaldı:
dolgusu kapandı ve her kol ya da halka tek yükseklik oldu.

Resim, şerit ve bulmaca tahtalarına (38, 43, 46, 48, 53) dokunulmadı;
onların düzeni zaten haritanın kendisi. Böylece ilk turdaki ızgara
bölümlerinin hepsi ekrana sığan motiflerle dizili.

`holeekran` ilk ölçümde bu turdan dördünü düşürdü: Bolt ile Cross
ekranda yalnızca iki meyve gösteriyordu, Hourglass iki meyve ve %89 tek
kat, Lens %93 tek kat. Motif kuralı bozulmadan düzeldi — her parça yine
tek meyve ve tek yükseklik, ama komşu parçalar ayrı: yıldırımın dişleri
sırayla iki meyve, artılar kafes başına iki meyve, kum saatinde çerçeve
üç kat ve hazneler bir-iki kat, merceklerin gövdesi dönüşümlü bir ve iki
kat. Şimdi 37-55'in hepsi geçiyor.

Aynı ölçüm önceki turlardan beşini de düşürüyordu ve aynı yolla düzeldi:
Maze'de her duvar kendi yüksekliği (bir-iki-üç), Blast'ta ve Horseshoe'da
gövde yıldızdan yıldıza, naldan nala bir ve iki kat, Lanes'te şeritler
sekiz satırlık parçalara bölünüp her parça bir sonraki meyveye kayıyor
(tek renk şerit boyu ekranda iki meyveydi). Ladder'ın direkleri iki
basamakta bir parça, sol ve sağ ayrı meyve, bir ve üç kat.

Ladder'ın asıl sorunu desen değildi: motifli desenler arasında
`kalinlastir: false` eksik olan tek oydu. Kalınlaştırma direklerin yanını
ve raf aralarını ilk meyveyle dolduruyordu; ekranın %66'sı tek meyveydi ve
o meyvenin yarısı desende yoktu. Kapatılınca %40'a indi.

Şimdi `holeekran` 39/39 ve 39/39; `holemix` de geçiyor (Ladder iri payı
%14.8). `holeekran` yükleme öncesi takımda değil — bu dört turun hiçbirini
o yüzden yakalamadı.

### Takım Windows'ta da koşuyor; koşunca üç hata çıktı (9 Aralık)

`npm run test:fruithole` Kaan'ın makinesinde ilk betikte düşüyordu:
betikler konteyner yollarıyla yazılı. Bunu yapan ayrı bir `kosu-win.mjs`
vardı ama hiçbir yerde geçmiyordu ve listeyi kendisi tutuyordu. Çeviri
`kosu.mjs`'e alındı ve o dosya kaldırıldı; aynı komut iki yerde de
çalışıyor. `holeekran` yükleme öncesi listeye girdi (yukarıdaki dört turu
hiç görmemişti) ve artık 55. bölümü de ölçüyor.

Windows'ta ilk koşu 18/22 geçti. Düşen dördünden biri ölçüm hatasıydı,
üçü oyunla ilgili:

- **`holelisting` — ölçüm hatası.** `core.autocrlf` yüzünden mağaza
  metinleri CRLF'li geliyor ve her satır sonu iki karakter sayılıyordu:
  uzun açıklama 4079/4000. Play satır sonunu tek sayıyor. Aynı hata
  `store-paste.mjs`'te de vardı (Windows'ta yanlış "UZUN" derdi); ikisi de
  okurken CRLF'yi indiriyor.
- **`holeaudit` — artık kod.** `glassHalf` ve `halkaTip` motif turlarından
  sonra hiçbir yerde kullanılmıyordu; silindi.
- **`holediag` — gerçek hata.** "Graphics restarting…" şeridi (`#glBar`,
  bottom 96px) sürüm yazısının (navPad 96 + 10px) tam üstündeydi: bağlam
  her kaybolduğunda teşhis ekranının beş dokunuşluk kapısı da kapanıyordu.
  Konteynerde bağlam o anda düşmediği için görülmemişti; Windows'taki
  Chrome ilk sayfada düşürdü. Şerit artık `adPad + navPad + 44px`'te, ve
  `holediag` şeridi elle açıp ölçüyor — hata geri konunca üç kez düştü.
- **`holetop` — gerçek hata, düzeltilmedi.** Beş ve altı haneli bakiyede
  menünün dördüncü sayacı cüzdandan taşıyor (360 ve 412 px). Konteynerin
  yazı tipi telefonunkinden dar olduğu için orada geçiyordu. Makinedeki
  Roboto Light ile (rakamlar kalınlıktan bağımsız aynı genişlikte) 360 px'te
  dördüncü sayaç 176-230, cüzdan 222'de bitiyor: 8 px taşma.

`holeglback` bu makinede bağlamı düşüremiyor ve düşüyor; değişiklikten
önce de öyleydi, yükleme öncesi takımda değil.

## Yutulurken esneme (10 Aralık)

Yutulan bir parça eskiden kayıp dönerek ve eşit küçülerek deliğe
giriyordu; şekli hiç değişmiyordu. Şimdi kenarda bir an **basılıyor**
(yassı ve geniş), sonra içe çekilirken **boyuna uzayıp inceliyor**. Süre
aynı, yani bitişe bağlı hiçbir şey (bölüm sonu, sayaç) kaymıyor.

İlk sürüm esnemeyi parçanın kendi ekseninde yapıyordu ve parça dönerken
o eksen yatıyor: ince bir muz dilimi yutulurken kalın bir davula
dönüşüyordu. Görüntüde hemen göründü (süre geçici olarak 15 katına
çıkarılıp çekildi). Esneme artık **dünyanın dikeyinde**: `fruitFlush`
matrisin satırlarını ölçekliyor, öteleme dokunulmuyor.

Aynı turda iki öneri daha vardı ve ikisi de **yapılmadı**, çünkü daha önce
denenip bilerek geri alınmışlar — gerekçeleri kodda yazılı:

- **Ton eşleme (ACES):** bütün paleti soldurdu (`WebGLRenderer`ın
  altındaki not).
- **Kombo kamera sarsıntısı:** ekranı tam oyuncu iyi oynarken titretti
  (`eatFruit`in üstündeki not).

Yeni bir görsel öneri getirmeden önce bu iki notun bulunduğu yerlere
bakılmalı.

## Ağzın iç kenarı (10 Aralık)

Yakanın kuyuya düştüğü yere, kaplamanın kendi renginde **ince bir simit**
kondu. İki eksiği birden kapatıyor:

- **Kenar yoktu.** Açık yaka birden karanlığa düşüyordu; ağız bir kenar
  değil iki rengin sınırı gibi okunuyordu.
- **Kaplama bölüm başında görünmüyordu** ("Görülen ama düzeltilmeyen"):
  rengi yalnızca boyut yayındaydı ve yay bölüm başında boş. Halka her boyda
  orada, yani satın alınan renk ilk saniyeden görünüyor.

İlk deneme düz bir halkaydı (`RingGeometry`) ve büyük delikte yakanın
içinde üçüncü bir renk şeridi oldu — bu yaka tam o yüzden değiştirilmişti
("basılmış bir hedef tahtası"). Simit ve inceltme (`BASE_HOLE_R * 0.03`)
onu bir şerit değil bir kenar yaptı. Önce/sonra görüntüsü:
`scratchpad/delik-ici-once-sonra.png` (klasik ve okyanus küçükken,
klasik büyükken).

Bir nesne, bir çizim çağrısı. `holeperf`, `holediag`, `holetop` geçti.

## Kralların Vadisi zemini (10 Aralık)

1. bölümün zemini, yani oyunun en çok görülen yüzeyi. Düz bir kum rengiydi,
eşit derzler ve her blokta aynı dört işaret (kutu, daire, çubuk, üçgen);
Kaan "bu zeminden sıkıldım" dedi. Baştan çizildi (`hieroglyphTexture`):

- blokların her biri kendi tonunda ve kenarları **pahlı**, ışık sol üstten;
- yarısında oyulmuş bir pano, içinde ankh, göz, kuş, su, güneş, yılan,
  kamış. Oyma iki katman (koyu dolgu, sağ altında açık kenar), yani işaret
  boyanmış değil kazınmış görünüyor;
- çatlaklar, derzlere birikmiş kum, tane.

Ortalama ton aynı bırakıldı, ışık ve nesneler zemine göre ayarlıydı.
Doku 256'dan 512 piksele çıktı ve rastgelelik tohumlu (her açılışta aynı).
`holeperf`, `holetheme`, `holediag` geçti. Önce/sonra:
`scratchpad/zemin-hiyeroglif-once-sonra.png`.

## Menü sıradaki bölümün yerinde (10 Aralık)

Kaan: "her yerde kum zemin var gibi". Ölçüldü ve bölümler değildi — ilk 55
bölümün ~12'sinin zemini bej, kalanı yeşil, gri, koyu, kırmızı, mor
(`fruitHoleZemin().renk`). Kum **menüydü**: her bölümden sonra dönülen
ekran ve hep kumsal (`MENU_THEME`), rozet "Valley of Kings" derken bile.

Menünün kumsala sabitlenmesinin sebebi duruyor ve korundu: son bölümün
temasını aldığı zaman koyu temalarda ilk ekran neredeyse siyaha dönmüştü.
Artık menü **sıradaki** bölümün temasında, ama yalnızca zemini açıksa
(`menuTemaId`): zemin dokusunun ortalama parlaklığı (Rec. 709, 0-255)
`MENU_ACIKLIK = 140`ın üstündeyse. Koyu bir yer gelirse kumsal.

Eşik dağılıma bakılarak kondu (`fruitHoleMenuTema()` hepsini sıralıyor):
kar 244 … Mısır 178 … Frontier 150, İspanya 144, ev 144 | Suburb 135, Drop
Zone 133, Tikal 120 … Arcade 19. Doğal bir boşluk yok; 140, yeşil sahaları
ve ahşap güverteyi içeride, gece temalarını ve fırtınalı adayı dışarıda
bırakan yer. 53 temanın 20'si menüye geliyor. Görüntüler:
`scratchpad/menu-temalar.png`.

Eşyalar da temadan: kumsalın on iki yeri aynı, iki büyük yere temanın
`hero`su, kalanlara eşya havuzu.

Aynı bakışta eski bir hata görüldü: rozet `themeForLevel()` okuyordu, o da
`currentPattern`e bakıyor — menüde son oynanan bölüm. 1. bölüm bitince 2.
bölüm için rozet "Valley of Kings" diyordu (2. bölüm Neon Night). Rozet ve
sahne artık aynı satırdan, `themeIdForLevel(level)`.

Mağaza görselindeki menü 12. bölümden çekiliyor (Playground, açıklık 85):
kumsal kalıyor, görsel değişmiyor.

## Bitiş perdesinde yıldızlar (10 Aralık)

Kazanılan yıldızlar perdede küçük bir "★★☆" hapıydı, meyve sayısı ve
süreyle aynı boyda — bölümün karnesi istatistiklerin arasında. Şimdi
başlığın altında üç büyük yıldız (`#winStars`): ortadaki büyük ve yukarıda,
kazanılanlar 0.38 saniye sonra başlayıp 0.32 arayla, birer zıplamayla ve
her biri bir ton yukarıda (`sfx.star`) doluyor. Boşlar koyu duruyor ki
kaçırılan yıldız da görünsün. Sıfır yıldızda (kayıp, günlük) satır yok.

"Next"e yıldızlar dolmadan basılırsa ses yeni bölüme sızmasın diye her
yıldız perde açıksa doluyor. Ölçerken bir yıldız yine dolmuş göründü;
gözlemciyle bakıldı ve doğruydu: kanca tahtayı tek karede yediği için perde
583. ms'de açılıyor, yıldız 662'de, tıklama 712'de — yıldız perde açıkken
dolmuş. Görüntü: `scratchpad/bitis-yildizlar.png`.

`holedil`, `holediag`, `holechest`, `holeawards`, `holeaudit`,
`holegeri` geçti.

## Le Jardin ve Arena zeminleri (10 Aralık)

Bej zeminler yan yana konunca en düz duran ikisi bunlardı (öteki bejlerin
— Frontier, Savanna, Nazca, Outback, Gold Coast — kendi deseni var ve
dokunulmadı). İkisinde de sebep aynıydı: desen 0.18-0.3 saydamlıkta tek
renk ince çizgilerdi ve bu kameradan görünmüyordu.

- **Le Jardin (çakıl):** karo dört pafta, aralarında derzli kesme taş
  bordür; komşu paftalar ters yöne taranmış ve her oluk koyu iz + açık
  sırt. Çakıl tek tek taş, gölgeli.
- **Arena (kum):** her karoda tekrar eden soluk halka kalktı. Yerine
  tekerlek izleri (karo dikişinde kesilmeyen dalgalı çift oluk), sandal
  izleri, dövülmüş koyu lekeler ve taşlar.

İkisi de tohumlu (`Math.random` değil), yani her açılışta aynı desen.
Görüntü: `scratchpad/jardin-arena-once-sonra.png`. `holeekran`,
`holediag`, `holedil`, `holeperf`, `holefirst`, `holetop` geçti. Slice
Rush ve Motor Works gizlilik sayfaları aynı gün yayında doğrulandı;
"Motor Works" Play'de arandı, aynı adlı oyun yok.

## Menüde öteki oyunlar (23 Aralık)

Menünün sağında, sandığın karşısında bir **Oyunlar** düğmesi: Slice Rush ve
Motor Works, her biri mağaza sayfasına gidiyor. Kapalı testteki bir oyunun
sayfası testçi olmayana "bulunamadı" dediği için bir oyun ancak üretimde
açıldıktan sonra görünüyor.

**Açmak:** oyun üretimde yayına girince `docs/oyunlar.json` içinde onun
`false`unu `true` yap ve gönder (GitHub Pages'e çıkıyor). Fruit Hole'a yeni
sürüm gerekmiyor; oyuncular bir sonraki açılışta görüyor. İkisi de `false`ken
düğme hiç yok. Önce mağaza sayfasını testçi olmayan bir hesapla ya da gizli
pencerede aç ve göründüğüne bak.

Dosya okunamazsa son bilinen cevap geçerli. Hiç bölüm bitirmemiş oyuncuya
gösterilmiyor. Basışlar `cross_promo` olayı; kurulumlar Play Console'da
`utm_source=fruithole` ile geliyor.

**Ölçen dosya `scratchpad/holediger.mjs`.**

## İlk açılış doğrudan ilk bölüm (24 Aralık)

Hiç bölüm geçmemiş oyuncu menüyü görmüyor: oyun açılınca ilk bölüm
kendiliğinden başlıyor. Sebep analitikteki iki kurulum: 3 ve 27 saniyede,
hiç bölüm başlatmadan silinmişler (zayıf bir ipucu, kanıt değil).

- **Saat ilk hamleyi bekliyor.** Oyuncu "Oyna"ya basmadı; ekrana bakarken
  süre kaybetmiyor. Yeniden denemede ve sonraki bölümlerde saat eskisi gibi.
- Menü duraklat ekranında ve bölüm sonunda. İlk bölüm geçildikten sonra her
  açılış yine menüyle; ilerlemesi olan oyuncu için hiçbir şey değişmedi.
- Banner reklam katmanının hazır olmasını bekliyor (`_adsHazir`): bölüm artık
  sayfayla aynı anda başlıyor.
- Bulut kayıt açıldığında, telefon değiştiren oyuncunun kaydı bu ilk bölümün
  başında da yerine konabiliyor (`rahat`).
- `level_start` artık dokunuşsuz gidiyor; oynamaya başlayanı `first_move`
  sayıyor (bkz. ANALITIK.md).

**Ölçen dosyalar `scratchpad/holeaudit.mjs` (1. bölüm) ve `holefirst.mjs`.**

## Yol gösteren ok bütün bölümlerde (26 Aralık)

Ekranda gidilecek meyve kalmadığında kenarda bir ok çıkıyor: ortasında
aranan meyvenin rengi (kartın noktasıyla aynı), ucunda yönü. Eskiden
yalnızca devler görevinde vardı.

Sebep ölçüldü. Oyunun bütün botları tahtanın tamamını biliyordu; bu kez
**yalnızca kadrajı gören** bir bot 1-60'ı oynadı. Hedef tahtada olup
ekranda olmadığında tahtayı yukarı aşağı geziyor:

| bölüm | saat | oksuz | hedefsiz geçen | okla |
|---|---|---|---|---|
| 1 (kart) | 73 | 48 | 17 | 16 |
| 5 (sipariş) | 51 | **127, kayıp** | 92 | 26 |
| 6 (şerit) | 126 | **145, kayıp** | 44 | 102 |
| 16 (şerit) | 165 | **182, kayıp** | 50 | 138 |
| 59 (kart) | 121 | 103 | 59 | 44 |

5. bölüm en kötüsü ve sebebi ekran görüntüsünde görünüyor: "her karpuzu
ye" diyor, açılışta kadrajda tek karpuz yok.

- **Ekranda yenebilir hedef varken ok yok**; 0.4 saniye bekliyor ki
  meyveler arasında yanıp sönmesin.
- Önce **şimdi yutulabilen** en yakın hedefi gösteriyor. Yalnızca büyükler
  kaldıysa ok soluk: önce büyü.
- Bulmacada yok (sırayı söylerdi). Günlük koşuda var, herkese aynı.
- Ok saatleri ve yıldız eşiklerini değiştirmedi.

**Ölçen dosyalar `scratchpad/holeok.mjs` ve `holedevok.mjs` (devler).**

## 6, 16 ve 56'ya ek süre (26 Aralık)

Şerit tahtasında kart yok, her şey yenmek zorunda. Aynı bot çubuğu %70
itince (yavaş oyuncu) okla bile kaybediyordu; komşu bölümler 20 saniyede
bitiyor. Kaan üç tahtaya ek süre verdi (`SERIT_EK`, ×1.35):

| bölüm | önce | bot | şimdi |
|---|---|---|---|
| 6 | 126 | 134 | 170 |
| 16 | 165 | 170 | 223 |
| 56 | 153 | 158 | 207 |

Öteki şeritler (26, 36, 46) aynı saatle rahat bitiyor, onlara ve kartlı
bölümlerin 1.6 kararına dokunulmadı. **Ölçen dosya
`scratchpad/holeok.mjs`** (yavaş koşu).

**31 Aralık: 6. bölüm kısaldı.** Firebase'de Fruit Hole'un gerçek kurulumu
yedi taneydi ve bölümü bilinen iki oyuncu da 5'te bırakmıştı (1.18, ok
yokken). 5'i ok çözüyor; hemen arkasındaki 6 ise çevresinin üç katı uzundu.
Tahta 26 sıradan 14'e indi (`ILK_SARMAL_SIRA`), payı 1.6 oldu
(`ILK_SERIT_EK`); yalnızca 6. bölüm, 106 ve 206 eskisi gibi:

| çubuk | önce | şimdi |
|---|---|---|
| %85 | 102 sn, saatin %60'ı | 56 sn, %52 |
| %70 | 134 sn, %79 | 71 sn, %66 |
| %55 | 163 sn, %96 | 87 sn, %80 |

Parça 427'den 228'e indi ve sarmalın tamamı artık ilk karede görünüyor.

**27 Aralık: ek süre artık bölüme değil şekle bağlı.** Aynı yavaş bot
60'tan sonra da kaybediyordu; şekiller 100 bölümde bir dönüyor:

| bölüm | önce (saat) | bot | şimdi (saat 223) |
|---|---|---|---|
| 66 halkalar | 153 | 166 | %75 |
| 76 yılan | 153 | 163 | %73 |
| 86 kama | 153 | 160 | %72 |
| 96 ağ | 153 | 146 | %65 |
| 106 spiral | 153 | 164 | %73 |
| 156 gül | 142 | 156 | %70 |
| 176 yılan | 130 | 163 | %73 |
| 206 spiral | 130 | 164 | %73 |

Rozet, piramit ve yıldız (126, 136: %57, %27) olduğu gibi. Ek süreli
şekillerde tur sıkıştırması da yok; bu yüzden 56'nın saati 207'den 223'e
çıktı.

## Etkinlikler: tek tablo (31 Aralık)

Sevgililer Günü (1-15 Şubat) kendi adıyla yazılmıştı; ikincisi, Çiçek
Günleri (20 Mart – 4 Nisan), gelince ikisi `ETKINLIKLER` tablosuna taşındı.
Takvim, sayaç, menü bandı, harita rozeti, mağaza satırı, resim bölümü ve
bildirim oradan okuyor. Kural ikisinde de aynı: 3, 7, 11 … bölümler etkinlik
yerinde, beş **ayrı** bölüm kazanan kaplamayı hep saklıyor.

- Adı "bahar" değil: oyuncunun bir kısmı güney yarıkürede, orada mart
  sonbahar.
- Sevgililer'in kayıt anahtarı (`fruithole_sevgi`) değişmedi, değişseydi
  sayaçlar sıfırlanırdı.
- Tarayıcıda erken bakmak için: `window.fhBahar = true`.
- Saatler `holekartsaat`in botuyla ölçüldü (1-330 arası 49 kartlı etkinlik
  bölümü): 49'u da bitti, ortanca %44, en sıkısı 271. bölüm %74. Kapı %90.

**Ölçen dosyalar `scratchpad/holesevgi.mjs` ve `holenotif.mjs`.**

## Hata avı (31 Aralık 2026)

Oyunun akışı baştan sona okundu. Buradakilerin çoğu `holehata`da kapıda
(~1 dakika); betik eski kodda koşturuldu ve on dört başlığın hepsi düştü.
Kapısı olmayanların yanında **(ölçülmedi)** yazıyor.

- **Harita.** Eski bir bölümü tekrar oynayıp menüye dönen oyuncu o bölümde
  kalıyordu: sonrası kilitleniyor, OYNA eski bölümü açıyordu.
- **Günlük koşu menüde bitmiyordu.** Mağaza bütün yükseltmeleri sıfır gösterip
  dolmuşu bir daha satıyordu.
- **Son meyve** deliğe düşerken saat biterse bölüm kayıp sayılıyordu; o anda
  duraklatılırsa bölüm hiç bitmiyordu.
- **Devam reklamı** yüklenirken Tekrar'a basanın yeni turu 15 saniyeye
  iniyordu. İki katı düğmelerinde aynı bekleyiş ödülü iki kez veriyordu.
- **Ara reklam** ilk yüklemede düşerse bütün oturum gelmiyordu; açıkken oyun
  arkada akıyordu.
- **Satın alımları geri yükle** cevabını hiç göstermiyordu.
- **Gün değişimi.** Oyunu kapatmayana ertesi gün ödül gelmiyordu; yaz
  saatinin bittiği gece seri kırılıyordu; gece yarısını geçen günlük koşu
  ertesi güne yazılıyordu.
- **Sayaçlar.** Kaybedilen turda yenen meyveler, oyun kapanınca görevlerden
  siliniyordu.
- **Güçlendiriciler** işe yaramayacağı yerde de harcanıyordu, mıknatısın süresi
  duraklamada akıyordu, yazıları her dilde İngilizceydi.
- **Üst üste binenler.** Puan sorusu sonraki bölümün üstüne açılıyordu.
- **Tahta.** Ulaşılmayan meyveyi ayıklama önceki bölümün deliğiyle
  yapılıyordu; aynı tohum iki tahta verebiliyordu. Bulmacadan çıkınca menü
  bulmacanın kadrajında kalıyordu.
- **(ölçülmedi)** Merdane düşüş sırasında yanlış yerde duruyordu; mıknatısın
  çektiği meyve yerinde görünüyordu; ücretsiz sandığın sayacı açıkken
  ilerlemiyordu; reklam kaldırma alınırken açılan banner kalıyordu.
