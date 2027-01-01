# Slice Rush

Bir bıçak koridorda kendi ilerliyor; parmak yalnızca **yüksekliğini**
ayarlıyor. Değdiği her şey gerçekten ikiye bölünüyor, kesik yüzü görünüyor,
parçalar savruluyor.

    slicer/index.html          oyunun tamamı
    slicer/make-assets.py      ikon ve açılış görselleri
    slicer/store/              mağaza görselleri ve metni

Tarayıcıda denemek için `slicer/index.html`'e çift tıkla. Paketlenmiş sürüm
için `node build-www.mjs` → `www-slicer/`.

## Kesme gerçek

Önceden kırılmış bir modelle değiştirmiyoruz. Nesne iki kez kopyalanıyor ve
her kopya bıçağın bulunduğu yükseklikteki bir **kırpma düzlemiyle** budanıyor:
tepesinden kesilen bir karpuz bir kapak ve bir kâse veriyor, her seferinde
aynı iki yarım değil.

Üç ayrıntı bunu ayakta tutuyor:

- **Kesik yüz kırpılmıyor.** Kabuğu budayan düzlemin tam üstünde duruyor ve
  "bu yüzey düzlemin hangi tarafında" sorusunun cevabı orada kayan noktaya
  kalıyor — ilk sürüm her karpuzu kesiyordu ama hiç kırmızı göstermiyordu.
- **Kesik yüzün yarıçapı kesme yüksekliğine göre hesaplanıyor.** Kutbuna
  yakın kesilen bir küre küçük bir disk bırakır; tam genişlikte bir disk
  koymak kesik değil, çıkartma gibi duruyor.
- **Kırpma düzlemi parçayla birlikte taşınıyor.** Kırpma düzlemleri dünya
  uzayında yaşıyor; kesildiği yerde bırakılan bir düzlem, parça savrulurken
  onu budamaya devam edip yiyor.

## Parkur ekranın içine doğru gidiyor

İlk deneme yandan görünümdü ve dikey telefonda yaşamadı: görüş alanı dikey
olduğu için 46 derece ve on bir birim mesafede ekran dünya uzayında yalnızca
iki birim genişliğinde kalıyor — bıçak sol kenarın dışında duruyordu ve
gelecek şeyi koyacak yer yoktu. Parkuru ekranın içine çevirmek uzun ekseni
**mesafeye** harcıyor, yani asıl ihtiyaç duyulan eksene: altı engel ileriyi
görebiliyorsun.

Bıçak +X'e bakacak şekilde kuruluyor ve bir sarmalayıcı Group ile -Z'ye
çevriliyor. Tek Euler'de hem çevirip hem eğemezsin: `'XYZ'` sırası nesneyi
eğmeden önce çeviriyor, dolayısıyla bıçağı parkura nişanlayan tek bir
dönüş onu artık burnundan aşağı yukarı oynatamıyor.

## Çarpışma

Bıçak bir nokta değil, bir **parça**. Saniyede on beş birimde bir kare yarım
hücre ediyor ve nokta testi nesnelerin içinden geçip gidiyor. Bu yüzden
bıçağın o karede hizasına geldiği her şey, geçtiği andaki yüksekliğiyle
kontrol ediliyor.

## Para ve bıçaklar

Kesilen her nesne para veriyor, kombo büyüdükçe fazlası: `1 + kombo/4`.
Kombo, oyunda güvenli sürmeyi değil **iyi sürmeyi** ödüllendiren tek şey.

Para altı bıçağa gidiyor. Tek özellik `reach` — bıçağın merkezinin ne kadar
önünde kestiği. Renkten ibaret bir dükkân için para biriktirilmez; iki
özellik olsaydı her bölümü her bıçak için ayrı dengelemek gerekirdi.

Para **tur sonunda** banka yazılıyor, kesildikçe değil: çarpınca turun
kazancı gidiyor, devam etmediğin sürece. Bitiş ekranından çıkan bütün yollar
(sonraki bölüm, tekrar, ana menü) önce parayı yatırıyor — bunu yalnızca
"×2 al" düğmesine bırakmak, menüye çıkanın kazancını sessizce çöpe atıyordu.
Bitiş ekranı açıkken kapatılan oyun da kaybetmiyor: kayda turun parası
eklenmiş hâli yazılıyor (`kasaYaz`), ×2 alınırsa üstüne yazılıyor.
`paidOut` bayrağı ikinci ödemeyi engelliyor; onsuz hızlı iki dokunuş iki kez
ödüyordu.

## Reklamlar

Yalnızca **ödüllü video**, iki yerde, ikisi de oyuncunun istemesiyle:

- **Çarpınca devam et** — tur başına bir kez. Çarpılan demir parkurdan
  siliniyor ve bıçak durduğu yerin biraz ilerisine bırakılıyor: aynı engelin
  önüne aynı yükseklikte düşürmek devam etmek değil, aynı kazayı tekrar
  yaşamaktır. Önündeki 1.3 saniyenin engelleri de kalkıyor (`DEVAM_SANIYE`):
  parmak düğmeden ekrana dönene kadar bıçağı kimse yönetmiyor. İki hak vermek de bölümü sürüş değil sabır meselesine
  çeviriyor.
- **Bölüm sonunda ×2 para.**

Bölüm arası geçiş reklamı **bilerek yok** — bu tür bir oyunda en bariz yer
orası, ve oyuncuların uygulamayı sildiği reklam tam olarak o.

Reklam yüklenip gösterilemezse eklenti ne dönüyor ne hata veriyor, yalnızca
`onRewardedVideoAdFailedToShow` yolluyor. Sürüm 14'e kadar dinlenmiyordu ve
düğme "REKLAM AÇILIYOR…" yazısında kilitli kalıyordu. Yükleme saniyeler
sürdüğü için reklam, onu isteyen ekran hâlâ duruyorsa gösteriliyor: beklerken
"tekrar" ya da "menü" diyen oyuncunun yeni turuna dokunmuyor
(`scratchpad/slreklam.mjs`).

## Satın alma

Bıçaklar ekranının altında iki paket, ikisi de kalıcı ve bir kez alınıyor:

| paket | ne veriyor |
|---|---|
| **Reklamları kaldır** | "devam et" ve "×2 al" videosuz çalışıyor |
| **Başlangıç paketi** | 3.000 altın + reklamları kaldır |

Zorunlu reklam olmadığı için "reklamları kaldır" bir şeyi susturmuyor,
videoyu atlatıyor; mağaza satırı da tam bunu yazıyor. Tur başına bir devam
hakkı aynı kalıyor. Reklamları ayrıca kaldırmış oyuncuya başlangıç paketi
gösterilmiyor: yarısını ikinci kez ödemiş olurdu. **Bıçak görünümleri
satılmıyor**, yalnızca oynayarak açılıyor.

Ürün kimlikleri, fiyat önerisi ve Play Console adımları `store/iap.md`'de.
Ürünler açılana kadar satırlar fiyatsız ve kapalı duruyor.

Altın onaydan **önce** yazılıyor ve eklentinin kendiliğinden onayı kapalı:
uygulama tam arada kapanırsa alım "onaylanmamış" kalıyor ve bir sonraki
açılış altını veriyor. `restorePurchases` bu yüzden çağrılmıyor, Android'de
her alımı onaylayıp o işareti siliyor.

Cihaz dışında `showRewarded()` `true` dönüyor, yani tarayıcıda akış
yürünebiliyor. Şu an Google'ın herkese açık test birimi kullanılıyor; yayından
önce `AD_UNITS` ve `ADS_TESTING` değişmeli.

## Bölümler ve set parçaları

Parkur her bölümde yeniden üretiliyor: 24 + 2×bölüm yuva, en fazla 48.

Yuva yuva rastgele yükseklik seçiliyordu ve bu her bölümü birbirinin aynısı
yapıyordu — hep aynı dağınık yığın, hatırlanacak hiçbir an yok. Artık parkur
**elle kurulmuş parçalardan** diziliyor:

| parça | ne yapıyor | açılış |
|---|---|---|
| **run** | 5-8 nesne aynı hizada — kombonun kurulduğu yer | 1 |
| **stair** | tek yönde düzenli tırmanış/iniş | 1 |
| **rest** | kısa boşluk; her yuvası dolu parkur okunmuyor | 1 |
| **gate** | bir demir, ardından boşluk hizasında meyveler | 2 |
| **zig** | yukarı-aşağı, her adım bıçağın yetişebileceği kadar | 3 |
| **tunnel** | iki demir aynı taraftan, arada uzun düz koşu | 5 |
| **mine** | hattın üstünde kesilmemesi gereken şey; hat bırakılıyor | 8 |
| **squeeze** | karşılıklı iki demir, aralarında dar pencere | 12 |
| **sweep** | sırayla tavandan ve yerden üç kapı | 18 |
| **weave** | arka arkaya iki pencere, farklı yüksekliklerde | 23 |
| **gauntlet** | dar pencere, hemen arkasında aynı hizada mayın | 28 |
| **drift** | pencere duruyor değil: açıklık yukarı aşağı salınıyor | 36 |

Her parça nereden başladığını ve nerede bittiğini biliyor, bir sonraki
oradan devam ediyor. Yeni bir parça türünün açılması da bir ilerleme
biçimi: zikzak 3., tünel 5., kapan 28., kayan pencere 36. bölümde giriyor.

`drift`e kadar on bir parçanın hepsinin cevabı bir **yükseklikti**: "şu
hizaya git", "öteki uca kaç", "tam ortada ol". Hepsi tahtaya bakarak
okunuyor ve bıçak oraya varınca iş bitiyor. Kayan pencerede cevap bir
yükseklik değil bir **an** — pencere, oyuncu ona varana kadar başka bir
yerde olacak. Yeni olan şey bir parça değil bir eksen: zaman.

Bu tablo elle yazılıyor ve iki kez bayatladı — mayın, mengene ve salınım
eklendiğinde kimse buraya dokunmadı. `scratchpad/slbelge.mjs` artık
kodda olup burada yazmayan bir parça kalırsa hata veriyor.

Parçalar `c` kalemiyle çiziyor — `fruit`, `bar`, `skip`, `clamp`, `reach`.
Yuva sayacı ve engel aralığı kuralı orada tutuluyor, yani bir parça
kurallara aykırı bir şey yazamıyor: `bar()` yerleştiremezse `false` dönüyor
ve parça meyveye düşüyor.

Açılış hep dört meyve: tur kesmekle başlamalı, yoksa oyunun öğrettiği ilk
şey kaybetmek oluyor.

**Engeller arası aralık zorunlu.** Yerleştirmede hiç aralık kuralı yoktu ve
iki zıt engel yan yana yuvalara düşebiliyordu. Bir yuva bölüm 1'de 0.42
saniye, bölüm 15'te 0.24 saniye; bıçağın şeridi bir uçtan diğerine geçmesi
ise yaklaşık 1 saniye sürüyor. Yani dizi zor değil, **geçilemezdi** — bölüm
1'in bile çarpma sebebi buydu.

Artık her engel, bir öncekinin bıraktığı boşluktan oraya varılacak parkur
var mı diye kontrol ediliyor; yoksa o yuvaya engel yerine meyve konuyor.
`scratchpad/slicegaps.mjs` her bölümü on iki kez üretip en dar geçişi
ölçüyor.

**Geçilen engel öldürmüyor.** Çarpışma, kareyi başlatan noktanın bir
birim gerisindeki her şeye de bakıyordu ve geride kalanı o karenin
başındaki yükseklikle yargılıyordu. Onbeş birim hızda bir birim altmış
yedi milisaniye: temiz geçtiğin demir, sen bir sonraki boşluğa inmeye
başlarken arkandan öldürüyordu — ve oyuncunun bundan öğreneceği hiçbir
şey yok, çünkü ekranda görünen şey engelin geçilmiş olması.

Geriye bakış meyvede kaldı (biraz geç kesilen meyve hediyedir), demirle
mayında kalktı. Ölçüldü (`scratchpad/slsurucu.mjs`): 234 turluk bir
taramada 85 tur geride kalmış bir engelle bitiyordu, yani her beş
ölümün dördü; aynı tarama eski kuralla turların %55'ini, yenisiyle
%92'sini bitiriyor.

O ölçüm aynı zamanda **bölümün bitirilebilirliğini** soruyor.
`slicegaps.mjs` parkurun geometrisine bakıyor — iki demir arası yetişilir
mi, pencere bıçağa yer bırakıyor mu — ama geometrinin tamamı doğruyken
bölüm yine de bitirilemeyebilir, çünkü engeller tek tek değil arka
arkaya çözülüyor.

## Uzun bıçak bölümü geçilemez yapıyor mu

Dükkân bıçağın **menzilini** satıyor, ve aynı menzil mayına da erken
değdiriyor: yükseltme saf kazanç değil, takas. Dükkân bunu artık
söylüyor da — eskiden yalnızca "daha erken ulaşır" yazıyordu, yani
oyuncuya satılan şeyin yarısı gizliydi. Takasın bilerek olması
bölümü geçilemez yapmadığı anlamına gelmiyor, ve bütün ölçümler yeni
bir tarayıcıda — yani en kısa bıçakla — koşuyordu.

Ölçüldü (`scratchpad/slsurucu.mjs`, 3. bölüm): mayınlı on bir bölümde
Steel 59/66, Obsidian 56/66. Fark üç koşuda +5, +3 ve **-3** puan, yani
gürültünün içinde. Menzil 0.9'a çıkarıldığında oran hâlâ %82 — bugünkü
0.22 sınırın çok altında. 2.0'da ölçüm düşüyor: 60. bölüm hiç bitmiyor.

## Dükkân kaç bölümde bitiyor

Altı bıçak satılıyor — 0, 300, 900, 2200, 5000, 11000 — ve bir turun kaç
para verdiği fiyatlarla hiç karşılaştırılmamıştı. Ölçüldü
(`scratchpad/slekonomi.mjs`): oyunun kendi sürücüsü her bölümü bir kez
oynuyor, hedef ödüllerini de alıyor.

| bıçak | fiyat | alınabildiği bölüm |
|---|---|---|
| Copper | 300 | 1 |
| Emerald | 900 | 2 |
| Sapphire | 2200 | 7 |
| Gold | 5000 | 19 |
| Obsidian | 11000 | 94 |

Kuyruğun uzunluğu kasadan okunuyor: 30. bölümde 7100, 60'ta 9495,
120'de 12592. Yani **hedefler bitince tur başına gelir ~50 paraya
düşüyor** ve en pahalı bıçak oradan sonra 180 tur uzakta. Üstelik bu
sayı iyimser — sürücü hiçbir şey satın almıyor, oysa gerçek oyuncu
ondan önce 8400 para harcamış oluyor.

Sürücü temkinli oynuyor: demirden kaçmayı meyve kesmeye tercih ediyor
ve tarlanın yaklaşık %60'ını kesiyor. İyi bir oyuncu tur başına iki-üç
kat kazanır, yani Obsidian onda 60 tur civarı. İki ucu da uzun.

Ölçüm bir fiyat önermiyor; ulaşılamaz bir şey kalmadığını ve dükkânın
ilk beş bölümde bitmediğini kontrol ediyor. Eğri burada yazılı olduğu
için fiyat değişince nereye oturduğu da görülüyor.

## İlk bölümler ne kadar bağışlayıcı — ve neden ölçüsü yok

Fruit Hole'da yeni oyuncunun ilk altmış saniyesi ölçülmüş ve orada
gerçek bir hata çıkmıştı: tasarlanan zorluk birinci bölüme uygulanınca
oyuncu parmağını nasıl süreceğini öğrenmeden kaybediyordu. Aynı soru
burada da soruldu, ve **sorulamadı**.

İki acemi modeli denendi, ikisi de hiçbir şey ölçmedi:

- **Tepki gecikmesi** (sürücü her karede değil, k karede bir karar
  versin). 300 ms gecikmeyle 1-5. bölümlerin hepsi 12/12 bitti, ve
  denetim olarak konan 30. bölümde fark 11'e karşı 10 — yani gürültü.
  Sebebi oyunun kendisi: parmağın yaptığı tek şey bir yükseklik
  seçmek, bıçak son verilen hedefe gitmeye devam ediyor ve hedef
  doğruysa seyrek karar vermek bir şey kaybettirmiyor.
- **Nişan hatası** (hedef ±0.5 birim kaydırılsın, altı karede bir
  yenilensin). 30. bölümde 12'ye karşı 11, ve 0.30 sapmada 10,
  0.50'de 11 — sıralama bile tutmuyor.

Yani ilk beş bölüm, kurulabilen her oynayış biçimine açık: kesilen
oran acemide de %90'ın üstünde. Bu iyi haber, ama **ölçü olarak
yazılamaz**: denetimi geçemeyen bir ölçüm, geçtiğinde de bir şey
söylemiyor. Deponun kuralı bunu zaten söylüyor — ölçümü hatayı geri
koyarak çalıştır, düşmesi gereken yerde düşsün. Düşmedi, ve dosya
silindi. Zorluk eğrisinin ölçüsü `slegri`de duruyor.

## Geri tuşu oyundan çıkarıyordu

Android'de geri tuşu, WebView'ın geçmişi boşsa uygulamayı kapatıyor.
Bu oyun tek sayfa ve hiç gezinmiyor, yani geçmiş hep boştu: dükkânı
kapatmak için geri basan oyuncu oyundan çıkıyordu, tur ortasındaysa
turu da gidiyordu.

Eklentisiz çözüm: menüden başka bir yerdeyken geçmişe bir girdi
konuyor. Geri tuşu önce onu açıyor (`popstate`) ve oyun o ekranı
kapatıyor; oynarken duraklatıyor. Menüdeyken girdi yok, yani oradaki
geri tuşu uygulamadan çıkıyor — Android'in beklediği davranış. Ekran
normal yoldan kapatıldığında girdi geri alınıyor, yoksa yığında bize
ait olmayan bir giriş kalıyor ve menüdeki ilk basış yutuluyor.

Geri tuşu `goBack()` çağırmayan bir yapıda hiçbir şey değişmiyor:
`pushState` zararsız, `popstate` hiç gelmiyor, uygulama eskisi gibi
kapanıyor.

Bir tuzak vardı ve ölçüm onu ilk koşuda yakaladı: **bu dosyada
`history` bıçağın iz dizisi**, tarayıcının geçmişi değil
(`const history = []`). `history.pushState` bir dizide tanımsız, çağrı
`TypeError` atıyor ve try/catch onu yutuyordu — yani özellik sessizce
hiç çalışmıyordu. Artık her çağrı `window.history` diyor.

## Telefonu kulağına götürüp geri gelmek

`requestAnimationFrame` arka planda çağrılmıyor, yani oyun orada devam
etmiyor. Sorun dönüşte: bıçak bırakıldığı yerde ve saniyede on beş
birimle **hareket hâlinde** buluyor oyuncuyu. Bir bildirim, bir arama,
bir kapı — hepsi kendi yapmadığın bir hamleyle ölmek demekti.

Artık gizlenince tur duruyor ve duraklat ekranı açılıyor; geri dönüş
kendiliğinden oynatmıyor, RESUME'a basılıyor. Fruit Hole aynı sebeple
duruyor.

`scratchpad/slgizle.mjs` gizlenmeyi taklit ediyor (`document.hidden`
geçersiz kılınıp olay elle gönderiliyor): başsız tarayıcıda sayfa
gerçekten gizlenmiyor ve o hâlde ölçüm hiçbir şey ölçmez. İlk
yazılışında dinleyici `window`daydı ve olay kabarmadığı için hiç
ulaşmıyordu — ölçüm bunu beş düşen kontrolle söyledi.

## Sesi kapatmanın yolu yoktu

`muted` değişkeni vardı, `tone()` ona bakıyordu, kayda yazılıyordu — ve
bütün dosyada başka hiçbir yerde geçmiyordu. Yani kapatma özelliği
yazılmış ve **ona dokunulacak hiçbir şey konmamıştı**. Bu depodaki
tanıdık sınıf: ekranda olmayan ama var sayılan şey.

Menünün sağ üstünde bir tuş, duraklat ekranında da ikizi — sesi
kapatmak isteyen çoğu zaman oynarken istiyor. İkisi aynı duruma
bakıyor, biri çevirince ötekinin yazısı da değişiyor.

Tuş titreşimi de kapatıyor. Kesimde kısa bir tık, çarpmada uzun bir
buzz var (`navigator.vibrate`, Fruit Hole'daki ile aynı biçim) ve
sesi kapatan kişi telefonun sessiz kalmasını istiyor — titremesini
değil.

`scratchpad/slses.mjs` yalnızca simgeye bakmıyor: `AudioContext`in
osilatör üretimini ve `navigator.vibrate` çağrılarını sayıyor. Simge
değişip sesin devam etmesi, düğmenin hiç olmamasından beter olurdu.

## Akşamlar

Koridor her bölümde aynı mordu. Karışım bölümle sertleştikten sonra 30.
bölüm 17'den farklı **oynuyor** ama aynı **görünüyordu**, ve oyuncunun
ilerlediğini ilk hisseden yer göz.

Altı tema, dört bölümde bir değişiyor: alacakaranlık (oyunun bilinen
yüzü, 1. bölüm değişmedi), çöl, buz, orman, volkan, gece. Her biri
gökyüzü gradyanını, tepeleri, diski, sisi, koridorun ötesindeki zemini,
ray rengini ve koridorun kendi tonunu değiştiriyor.

Zemin dokusu mor çizilmiş ve tema başına yeniden çizmek bölüm açılışına
ikinci bir tuval koyardı; malzemenin rengi dokuyla çarpılıyor, tek
satırla aynı iş. İlk denemede bu atlanmıştı ve buz temasında mavi gök
altında mor bir koridor duruyordu — tema oradan çöküyordu.

`scene.environment` yerinde bırakılıyor: her temada PMREM'i yeniden
çalıştırmak bölüm açılışında duraklama demek, yansımadaki ton farkı ise
bıçağın üstünde zar zor görülüyor. Pahalı olan görünmüyor, görünen ucuz.

Gökyüzü dokusu her tema değişiminde yeniden üretiliyor ve eskisi
atılıyor. `scratchpad/sltema.mjs` elli bölüm açılışı yapıp doku sayısının
sabit kaldığını doğruluyor — atılmasa bu tam da `sldon.mjs`'in aradığı
türden sessiz bir birikme olurdu.

## Zorluk eğrisi

`slicewall.mjs` geç bölümlerin erken bölümlerden farklı olduğunu,
`slicegaps.mjs` her engel dizisinin geçilebilir olduğunu söylüyor. İkisi
de "düzgün artıyor mu" sorusunu cevaplamıyor — bir bölüm ötekinin iki
katı zorlaşıyorsa oyuncu orada bırakır ve iki ölçüm de bunu görmez.

`slegri.mjs` her bölümde on altı tur oynatıp kesilen oranını çıkarıyor.

`slyildiz.mjs` aynı sürücüyle otuz bölüm oynayıp **yıldızı** ölçüyor, ve
eşikleri buraya kopyalamıyor: "Earn 30 stars" hedefi toplam yıldızı veriyor,
bölüm başına fark alınıyor. Ölçüldü (üç koşu — parkur `Math.random()` ile
kurulduğu için sayılar oynuyor): 27-30 bölüm bitiyor, kesim oranı %33-100,
üç kademenin üçü de çıkıyor, otuz bölümde ~54 yıldız — yani "Earn 30 stars"
hedefi 17. bölüm civarında doluyor.

Kapılar performans değil **ulaşılabilirlik** soruyor: üç yıldız alınabiliyor
mu, ve üç kademenin üçü de çıkıyor mu. Bir kapı yazılıp geri alındı
("bitirilen her bölüm en az bir yıldız verir") — oyunun iddiası değilmiş:
eşikler 0.9/0.7/0.4, yani meyvenin %40'ından azını keserek bitirmek bilerek
sıfır yıldız veriyor.
Ölçtüğü ilk şey oyunun gerçek duvarıydı ve kimsenin beklediği yerde
değildi: **12. bölüm**, mengenenin girdiği yer. 9-11'de %85, 12-14'te
%42. Oyunun başka hiçbir basamağı bu kadar sert değil.

İki ayar yumuşattı: açıklık 12'de 2.15 ve 22'de eski değeri olan 1.6
(geç bölümler aynı kaldı, yalnızca tanışma yumuşadı), ve ağırlık 12'de
0.6'dan 18'de 2'ye çıkıyor. Bir parkurda bir mengene bir şey öğretir,
üç mengene bir duvardır.

Ölçü **puan farkı**, oran değil. İlk hâli göreliydi ve kuyrukta çöktü:
oran zaten %20'ye inmişken %23'ten %11'e düşmek "−%53" yazıyor, ve üç
koşunun ikisi rastgele düşüyordu. Eşik de seçilerek değil ölçülerek
kondu — aynı yapım üç kez koşturulup gürültünün beş puan olduğu görüldü.

### İki engel arasında tepki payı

Üreteç yalnızca "bıçak yetişir mi" diye soruyordu, yani iki demir tam
yetişme süresi arayla gelebiliyordu. Kusursuz sürücü bunu geçiyor, insan
geçemiyor. `slyavas.mjs` çeyrek saniye geç tepki veren, parmağı sınırlı
hızda giden bir oyuncuyla oynuyor (27 Aralık 2026, 16 koşuda bitirilen):

| bölüm | paysız | 0.3 → 0.1 sn |
|---|---|---|
| 3 | 16 | 16 |
| 18 | 6 | 16 |
| 20 | 7 | 13 |
| 26 | 5 | 14 |
| 30 | 5 | 4 |
| 40 | 5 | 7 |

Pay 3. bölümde 0.3, 30'da 0.2 saniye ve yalnızca boşluğun yeri
değişiyorsa isteniyor. İlk hâli 30'da 0.1'e iniyordu ve kapanın geldiği
28. bölümle birleşince bir duvar kuruyordu (aynı oyuncu, 24 koşu, bitirilen):

| bölüm | 0.1 | 0.2 (seçilen) | 0.25 | 0.3 |
|---|---|---|---|---|
| 28 | %79 | %79 | %83 | %71 |
| 30 | %38 | %63 | %71 | %83 |
| 31 | %54 | %67 | %75 | %71 |
| 33 | %58 | %75 | %83 | %88 |
| 36 | %33 | %88 | %88 | %79 |
| 40 | %54 | %67 | %67 | %79 |

0.2 yeten en küçük değer: çukuru kapatıyor, geç bölümler zor kalıyor. 0.5 → 0.15 bırakıldı: sürücünün kendi bakışıyla
oynayan aynı oyuncu 40. bölümde bile hiç kaybetmiyordu.

Yukarıdaki "ölçüsü yok" bölümüyle çelişmiyor: orada denenen iki acemi
modelinde parmak hızı sınırsızdı. Fark, ikisi birlikte gelince çıkıyor.

## Hızlı yürütme

`sliceStep(dt)` ve `sliceRun()` oyunu kare beklemeden ilerletiyor.
`tick` artık iki parça: `adim(dt)` benzetimin tamamı, `tick` onu çağırıp
çiziyor. Tek kopya olması şart — iki ayrı yürütme yolu olsaydı ölçüm
oyunun yapmadığı bir şeyi ölçerdi.

Sebep: konteynerde GPU yok ve bir kare 300-450 ms sürüyor, yani bir turu
gerçek karelerle oynatmak dakikalar alıyordu; otuz bölümlük bir ölçüm
yarım saati geçiyordu. Şimdi bir tur 200 ms. Üstelik **daha doğru**:
kare beklendiğinde dt 0.05'e dayanıyor (yirmi kare), oysa telefon altmış
kare çeviriyor ve bıçağın hedefi takip hızı dt'ye bağlı.

## Otomatik oyuncu

`sliceAutoPlay()` testlerin oyunu parmaksız oynamasını sağlıyor. İlk hali
sadece **en yakın** nesneye bakıyordu: önünde engelden daha yakın bir meyve
varsa ona yöneliyor, engeli de kaçacak yer kalmayınca fark ediyordu. Turlar
rastgele ölüyordu ve onunla alınan her ölçüm gürültüydü. Artık engellere
öncelik veriyor ve onları daha uzaktan (bıçağın şeridi geçme süresi kadar)
değerlendiriyor.

Yine de mükemmel değil — bir sonraki engele bakıyor, ondan sonrakine değil —
bu yüzden turların bir kısmında çarpıyor. Parkurun geçilebilir olup
olmadığının ölçüsü bu değil, `slicegaps.mjs`.

**Salınan kapıda önüne nişan alıyor.** Kapının `gapY`si o anki yer;
sürücü oraya varana kadar pencere başka yerde olacak. Varış süresi
mesafeden, yeri de salınımın kendi formülünden hesaplanıyor. Bu bir
zorluk ayarı değil **ölçüm aracının düzeltmesi**: insan oyuncu
pencerenin gittiği yönü gözüyle okuyor, sürücü okuyamasaydı ölçülen şey
oyunun zorluğu değil sürücünün körlüğü olurdu — ve aynı hata bu
dosyada iki kez yapıldı (önce "tavandan geliyorsa dibe kaç", sonra
engeli erken geçilmiş saymak).

Yıldızlar kesilen orana göre: %90 / %70 / %40.

## Bölüm haritası

Önceden ileri gitmenin tek yolu "sonraki bölüm" düğmesiydi: yıldızlar
veriliyor ama bir daha görünmüyordu, dolayısıyla hiçbir şey oyuncuyu üçüncü
yıldız için geri çağırmıyordu. Harita ilerlemenin durduğu yer — geçilen her
bölüm ve ne verdiği, ardından **üç kilitli bölüm** daha, ki devamı olduğu
görünsün.

Bu, kayıtta duran sayının ikiye ayrılmasını gerektirdi:

- **`maxLevel`** — oyuncunun geldiği yer, `slicerush_level` olarak kaydediliyor
- **`level`** — şu an ekranda olan bölüm

Tek değişkenle 30. bölümdeki biri üçüncü yıldız için 3'ü tekrar oynadığında
kaydı 4'e geri sarıyordu. Bölüm bitince yalnızca `maxLevel` ilerliyor; `level`
oyuncu "sonraki" dediğinde artıyor.

Harita **gösterildikten sonra** dolduruluyor. Gizli bir eleman sıfır ölçer,
dolayısıyla `display:none` iken hesaplanan kaydırma herkesi 1. bölümde
bırakıyordu — 40. bölümdeki oyuncunun haritası da baştan açılıyordu.

## Günlük ödül

Yedi ayrı gün: 30 / 45 / 65 / 95 / 140 / 200 / 300 para, yedincide
**Ejder** görünümü. Sonrasında her gün 300. Bakır bıçak 300 para, yani
turlardan kazanılanın yerine geçmiyor ama geri gelmeye değiyor.

**Seri değil, ayrı günlerin sayısı.** 29 Aralık'a kadar bir gün atlanınca
başa dönüyordu. Kapalı testte oyuncular oyunu bir kez açıp bırakıyordu ve
ikinci günü kaçırana "baştan başla" demek dönmemesi için sebepti. Eski
serisi olan kaldığı günden devam ediyor (`slicerush_dayStreak` aynı anahtar).

Ekran bıçağı ilk günden gösteriyor; yedinci gün alınınca koleksiyon açılıyor.
Android uygulamayı günlerce açık tuttuğu için gün, uygulamaya geri dönünce ve
menüye varınca da yoklanıyor; eskiden yalnızca ilk yüklemede bakılıyordu.
Ölçümü `slyedi`.

Günler **oyuncunun kendi saat diliminde** sayılıyor; gece 3'te sıfırlanan bir
ödülü kimse planlayamaz.

Gün, para gerçekten **alındığında** yazılıyor. Ekranı açıp uygulamadan
çıkmak günü yakıp hiçbir şey ödememeliydi.

### Günler sonra dönen oyuncu

2 Ocak 2027'ye kadar oyundan çıkana yalnızca **ertesi gün** haber gidiyordu;
o gün gelmeyeni oyun bir daha hiç çağırmıyordu.

- **Haber:** ertesi gün, sonra son ödülden 3 ve 7 gün sonra 19:00, "Hediyen
  hazır". Günde bir haber. 7. günden sonra susuyor.
- **Hediye:** üç gün ve daha uzun gelmeyene, o günün ödülüne ek olarak
  kaçırdığı günlerin ödüllerinin **yarısı**, en fazla bir haftalık. Bir kez
  oynayıp 3 gün sonra dönen 125, 7 gün sonra dönen 595 altın alıyor; her gün
  gelen aynı sürede 205 ve 1145. Yarısı olduğu için beklemek hiçbir seride
  kazanç değil.
- Gün sayısı yine bir artıyor: Ejder'e giden yolu hediye kısaltmıyor.

Haberdeki sayı, ekrandaki ve kasaya giren aynı hesaptan (`gununOdulu`).
Ölçümü `sldonus`; alınan hediye `return_gift` olayıyla sayılıyor.

## Günün parkuru

Günde bir parkur, tarihten tohumlanıyor (`tohumlu`) ve herkeste aynı;
sunucu yok. Kapalı testte oyuncular oyunu bir kez açıp dönmüyordu ve
sonsuz bölüm yarın açmak için sebep değil: yarın değişen tek şey bu.

- **Zorluk haftanın gününden**, oyuncunun bölümünden değil: Pazartesi 4.
  bölüm kadar, Pazar 10. bölüm kadar. Tavan alçak, çünkü testteki
  oyuncuların çoğu ilk bölümlerde.
- **3. bölümde açılıyor**; ilk iki bölüm ders ve o zamana kadar düğme
  menüde hiç yok.
- **İlerlemeye dokunmuyor**: yıldız ve en uzak bölüm yazılmıyor.
- **Seri değil toplam** sayılıyor. Bir gün atlayan hiçbir şey kaybetmiyor;
  günde en çok bir kez artıyor.
- Parkuru kuran zarlar `rast()`tan atılıyor. Yeni bir parça `Math.random`
  yazarsa o gün iki telefonda iki ayrı tahta çıkar; `slgunluk` düşer.

### Puan ve liderlik tablosu

Parkurun puanı 0-10.000: kaç meyve kesildi, kombo kırıldı mı, ve ne kadar
**ortadan** kesildi (puanın yarısı). O parkurda alınabilecek en yükseğe
oranlanıyor, çünkü Play'in haftalık ve tüm zamanlar sekmeleri günleri yan yana
koyuyor ve Pazar'ın parkuru Pazartesi'ninkinden uzun. Uzun bıçağın üstünlüğü
sürücüyle ölçüldü: en iyisi (Obsidyen) başlangıç bıçağından ~%4 fazla.

- Yalnızca **biten** parkur gidiyor, günün en iyisi. Çevrimdışı biten,
  aynı gün içinde bir sonraki açılışta gönderiliyor.
- Kapısı iki yerde: parkur ekranında 🏆 düğmesi, bitiş ekranında puan
  satırı. Giriş yalnızca dokununca soruluyor.
- `LEADERBOARD_ID` boşsa ya da eklenti yoksa hiçbiri görünmüyor.
- Play'in "bugün" sekmesi UTC-7'de dönüyor (Türkiye'de 10:00), parkur
  ise gece yarısı. Arada o sekmede iki günün puanları karışık.
- Kurulum ve durum: `store/leaderboard-setup.md`.

## Bıçak görünümleri

On üç görünüm, yalnızca görünüş: menzil dükkândaki bıçaktan geliyor.
Parayla satılmıyorlar. Sekizi biten günün parkuruyla (1, 2, 4, 7, 10, 14,
21, 30), üçü yıldızla (10, 40, 90), Ejder ise yedi ayrı gün günlük ödülü
alınca açılıyor. Açık olanlar kayda yazılmıyor, bu üç sayıdan hesaplanıyor.

Bölüm sonu kartı günün parkurundan sonra bir sonraki görünüme kaç gün
kaldığını yazıyor; yeni açılan varsa hedeften önce onu gösteriyor.

Görünümler eklenirken bıçağın **ters uçtuğu** görüldü: sarmalayıcının
dönüşü -90 dereceydi, yani uç kameraya, sap parkura bakıyordu. Şimdi uç
parkurda ve yarım radyan yana dönük, yani gövdenin yüzü görünüyor.
Mağaza görselleri ve klipler buna göre yeniden çekildi.

## Puan isteme

Üç yıldızla biten bir turdan sonra Play'in kendi puan kartı isteniyor
(`@capacitor-community/in-app-review`). Şartlar: en az beş bitiş, turda
devam reklamı kullanılmamış, son istekten bu yana otuz gün geçmiş, ve aynı
ekranda bildirim izni sorulmuyor.

[Google'ın kuralları](https://developer.android.com/guide/playcore/in-app-review)
üç şeyi yasaklıyor ya da istemiyor: karttan önce soru sormak ("beğendin
mi?" dahil), kartı bir düğmeye bağlamak, sık istemek. Kartın gösterilip
gösterilmediğini Google söylemiyor; `rate_ask` olayı yalnızca istendiğini
sayıyor. Kapalı testte yazılan yorum herkese açık olmuyor, yalnızca
geliştiriciye gidiyor.

Telefonda denemek için uygulamanın Play'den (test kanalından) kurulmuş
olması gerekiyor. Teşhis perdesindeki "puan isteği" satırı isteğin gidip
gitmediğini yazıyor.

## Kayıt

`slicerush_level`, `slicerush_stars`, `slicerush_combo`, `slicerush_coins`,
`slicerush_blades`, `slicerush_blade`, `slicerush_dayLast`,
`slicerush_dayStreak`, `slicerush_stats`, `slicerush_goals`,
`slicerush_muted`, `slicerush_chal`, `slicerush_look`,
`slicerush_looksSeen`.

Anahtarların ayrı olması bir şans: bozulan biri ötekileri götürmüyor.

### Yazamayan bir telefon artık söylüyor

Okuma sarılıydı; **yazma** `catch {}` idi. Dolu bir telefonda
`localStorage.setItem` istisna atıyor ve o hâlde oyun çalışmaya devam
ediyor ama hiçbir ilerleme kaydolmuyor: oyuncu bunu ancak uygulamayı
kapatıp açınca, bölümünü kaybetmiş olarak anlıyor — ve kimseye
söyleyecek bir şeyi yok.

Üç oyunun üçünde de aynı boşluk vardı ve üçü farklı kapandı: Motor
Works ana kaydı yazamayınca zaten bir şerit gösteriyordu (yan anahtarlar
da artık oraya bağlı), Fruit Hole sayıp teşhis ekranına yazıyor, ve
burada ikisi de yoktu. Slice Rush'ın teşhis ekranı yok, o yüzden en
yalını: sayaç artıyor ve menüde tek satır çıkıyor — *"Progress is not
saving — the phone's storage is full."*

`slkayit` dört şey istiyor: sağlam telefonda satır **yok**, `setItem`
patlatılmışken sayfa hatası yok, oyun ayakta, sayaç arttı ve satır
göründü. Hatayı geri koyarak denendi: `catch {}`'ye dönülünce son ikisi
düşüyor. Her zaman açık bir uyarı, hiç olmayan uyarı kadar işe yaramaz —
ilk kapı onun için.

### Tek bozuk anahtar oyunu öldürüyordu

Okuma tek satırdı: `JSON.parse` patlarsa varsayılan, patlamazsa **ne
gelirse**. Patlamamak yetmiyor — `JSON.parse('"muz"')` sorunsuz çalışıyor.
Ölçüldü (`scratchpad/slkayit.mjs`) ve üç şey çıktı:

- `slicerush_blade: 99` → `BLADES[99]` tanımsız, oyun **hiç açılmıyor**.
  Kayıt her açılışta okunduğu için kendiliğinden de düzelmiyor: siyah
  ekran kalıcı ve oyuncunun yapabileceği tek şey uygulamayı silmek
- `slicerush_level: -5` → hiçbir parça seçilemiyor, bölüm kurma patlıyor
- `slicerush_coins: "muz"` → menüde "🪙 muz", sonraki her hesap NaN

`store.sayi/dizi/nesne` okunan şeyin ne olduğuna da bakıyor ve
olmadığında varsayılana dönüyor: tek alan kayboluyor, ilerlemenin geri
kalanı duruyor. Bıçak kimlikleri `BLADES.length`'e göre kırpılıyor —
elle yazılmış bir "6" yedinci bıçak eklendiği gün yalan olurdu.

## Test

    npm run test:slicer

Bütün `sl*` ölçümlerini sırayla koşturup tek özet yazıyor (`npm test`
ikisini birden). Tek tek de koşturulabilir:

    node build-www.mjs
    node scratchpad/slice.mjs      # açılış + bir turda kesme
    node scratchpad/slicefull.mjs  # üç bölümü baştan sona bitir
    node scratchpad/slicemeta.mjs  # para, çift ödeme, devam etme, dükkân
    node scratchpad/slicegaps.mjs  # engel dizileri geçilebilir mi
    node scratchpad/slicemap.mjs   # harita, ilerleme, günlük ödül serisi
    node scratchpad/slicewall.mjs  # içerik kaçıncı bölümde tükeniyor
    node scratchpad/slicemine.mjs  # mayınlar geçilebilir mi
    node scratchpad/slblade.mjs    # bıçak nasıl görünüyor (kare çeker)
    node scratchpad/slicegoals.mjs # hedefler: sayma, ödeme, zincir, ekran
    node scratchpad/slicecut.mjs   # kesim sayısı: çıkıyor mu, birikiyor mu
    node scratchpad/sldon.mjs      # uzun oynandıkça sahne büyüyor mu
    node scratchpad/sltema.mjs     # bölümler birbirinden farklı görünüyor mu, yılbaşı bölümleri doğru mu
    node scratchpad/sldil.mjs      # dokuz dil: tablo tam mı, ekranda İngilizce kalıyor mu, taşıyor mu
    node scratchpad/slanalitik.mjs # analitik: her bölüm sonu, reklam ve bıçak alımı doğru olayla gidiyor mu
    node scratchpad/slegri.mjs     # zorluk düzgün mü artıyor, uçurum var mı
    node scratchpad/slyavas.mjs    # gözü ve parmağı olan oyuncu nerede takılıyor
    node scratchpad/slkayit.mjs    # bozuk kayıt anahtarı oyunu öldürüyor mu
    node scratchpad/slsurucu.mjs   # bölüm bitirilebiliyor mu, geçilen engel öldürüyor mu
    node scratchpad/slses.mjs      # ses kapatılabiliyor mu, kapanınca susuyor mu
    node scratchpad/slgizle.mjs    # ekran elden gidince tur duruyor mu
    node scratchpad/slekonomi.mjs  # bıçaklar ve hedefler kaç bölümde geliyor
    node scratchpad/slgunluk.mjs   # günün parkuru: herkese aynı mı, her gün geçiliyor mu; görünümler
    node scratchpad/sldonus.mjs    # günler sonra dönen: 3. ve 7. gün haberi, hediye
    node scratchpad/slyedi.mjs     # 7 gün ödülü: atlanan gün, Ejder, uygulama açıkken gün dönmesi
    node scratchpad/sliap.mjs      # satın alma: verilen, onaylanan, yarıda kalan, geri yüklenen
    node scratchpad/sltablo.mjs    # liderlik tablosu: puan adil mi, doğru tabloya mı gidiyor
    node scratchpad/slgeri.mjs     # donanım geri tuşu ekranı mı kapatıyor
    node scratchpad/slekran.mjs    # küçük telefonlarda ekranlar duruyor mu
    node scratchpad/slyildiz.mjs   # yıldız ekonomisi: üç yıldız alınabiliyor mu
    node scratchpad/slparca.mjs    # her parça tahtaya çıkıyor ve engelini koyuyor mu
    node scratchpad/slsabit.mjs   # dokunmadan ya da tek uçta bekleyerek bölüm bitiyor mu
    node scratchpad/slorta.mjs    # 4-17: yavaş oyuncu, düzlük, yeni parça
    node scratchpad/slgec.mjs     # 16 ve sonrası: zorluk kademeli mi, üç kapı üç mü
    node scratchpad/slilk.mjs     # yeni oyuncunun ilk yarım dakikası
    node scratchpad/slipucu.mjs   # tur başındaki satır: doğru anda mı, bir kez mi
    node scratchpad/sltani.mjs    # teşhis perdesi: el hareketi, beş bölüm, oyun bozukken
    node scratchpad/slpuan.mjs    # puan isteği: doğru anda mı, sık mı, turun üstüne biniyor mu
    node scratchpad/slreklam.mjs  # reklam açılmazsa ya da geç açılırsa düğme, tur ve para doğru mu
    node scratchpad/slhata.mjs    # hata avında bulunanlar geri gelmiş mi (aşağıda)
    node scratchpad/slbelge.mjs    # bu dosya oyunla aynı şeyi mi anlatıyor

Sonuncusu belgenin bayatlayan kısımlarını ölçüyor: parça tablosu, betik
listesi, anılan kancalar, tavan ifadeleri, reklam anahtarı — ve iki tanesi
`store/release-notes.md` içinde: notun karakter sayısı (Play'in sınırı 500
ve uzun bir not kaydedilmiyor) ile notun sonundaki betik sayısı. İkincisi
ölçüldüğü gün yanlıştı: "on altı ölçüm betiği" yazıyordu, yirmi bir
tanesi vardı. Tarayıcı açmıyor, bir saniyenin altında bitiyor.

`window.sliceProbe()` durumu döndürür; `sliceMeta`, `sliceMap`, `sliceDaily`,
`sliceStart`, `sliceSetTarget`, `sliceAutoPlay`, `sliceGive`, `sliceRevive`,
`sliceDouble`, `sliceSetDay`, `sliceReset` testlerin oyunu parmaksız
oynamasını sağlar. `sliceMix` karışım eğrisini (başı, sonu, her parçanın
katsayısı), `sliceIpucu` tur başındaki satırı, `sliceTani` teşhis
perdesini (açık mı, kaç satır, hata kutusunda ne var) veriyor.

## Teşhis perdesi

Menüdeki sürüm yazısına **beş hızlı dokunuş** tam ekran bir liste
açıyor: sürüm, native mi, yüklü eklentiler, ekran ölçüsü; kayıt
(kaç anahtar, okunamayan var mı, kaç kez yazılamadı); oyun (bölüm, en
uzak bölüm, yıldız, para, bıçak, ses); reklam (açık mı, test kipinde
mi, son hata); satın alma (kaç fiyat geldi, neye sahip, son hata); ve
yakalanan son beş hata. Altında bir **Copy** düğmesi.

Üç oyundan ikisinde vardı, burada yoktu. Sebebi Fruit Hole'daki ile
aynı (`fruithole/README.md` → teşhis ekranı): kapalı teste yabancı
geliyor ve yabancının elinden gelen tek şey "bir şey oldu" cümlesi —
o cümleyle elde hiçbir sayı kalmıyor.

Slice Rush'a özel iki satırı var ve ikisi de yutulan bir şeyi geri
getiriyor:

- **okunamayan anahtar.** `store.sayi`/`store.nesne` bozuk bir değeri
  yutup varsayılanı veriyor. Doğru davranış — oyun açılıyor, kalan
  ilerleme duruyor — ama kaybolan alanı söyleyen hiçbir şey yoktu.
  Perde bozuk anahtarı **adıyla** yazıyor.
- **son reklam hatası.** `showRewarded` istisnayı yutup `false`
  dönüyordu; "×2 çalışmadı" diyen testçiden geriye sebep kalmıyordu.
- **son yazma.** Kaydın var olup olmadığı değil, **ne zaman**
  yazıldığı. "İlerlemem gitti" cümlesi iki ayrı arızayı aynı
  sözcüklerle bildiriyor: kayıt hiç yazılamadı mı (depo dolu), yoksa
  yazıldı da sonradan mı kayboldu. Satır son başarılı yazmanın
  saatini veriyor ve yazma bozukken **ilerlemiyor** — ölçüm bunu
  ayrıca tutuyor, çünkü ilerleyen bir satır en çok güvenilmesi
  gereken yerde yalan söylerdi.

Gizli olması bir güvenlik değil, menüye oyuncunun işine yaramayan bir
satır eklememek. Pencere 1.2 saniye: araları açılırsa sayaç sıfırlanıyor.
Sürüm yazısı 10px, o yüzden dokunma alanı dolguyla büyütüldü — ölçüm
bunu da tutuyor, dolgu kalkarsa düşüyor.

### Sürüm yazısı bir düğmenin üstünde duruyordu

Dolgu eklenince `slekran`'a "yazı menüdeki hiçbir şeyin üstüne
binmiyor" diye bir kapı yazıldı, ve kapı ilk koşuda düştü — ama
yakaladığı hata **yeni değildi**. Ölçülen sayılar:

| ekran | GOALS düğmesi | eski sürüm yazısı |
|---|---|---|
| 360x568 | y 539..593 | y 544..556 (x 12..52) |
| 360x592 | y 539..593 | y 568..580 |

360x568'de menü ekranın **25 piksel dışına taşıyor**, yani altta boş
yer yok: dolgusuz 40x12'lik eski yazı bile GOALS'un içindeydi.
Konumlanmış bir öğe olduğu için dokunmayı da alıyordu — düğmenin sol
alt köşesinde hiçbir şey yapmayan bir nokta vardı ve bunu ölçen bir
şey yoktu. Dolgu o noktayı büyüttü, yaratmadı.

Yazı **sol üste** taşındı; köşe ölçülerek seçildi, dört boyutta da
`2..62, y 2..34` duruyor ve başlık 74'ten önce başlamıyor, ses tuşu
sağ üstte. Kapı artık düğmelerin yanı sıra başlığa, paragrafa ve
karta da bakıyor: risk oraya taşındı.

**Geri tuşu perdeyi kapatıyor, uygulamayı değil.** Perde bir `.screen`
değil, yani `showScreen`den geçmiyor ve geçmiş girdisi kendiliğinden
konmuyordu: menünün üstünde açık bir perdeyken donanım geri tuşu
doğrudan uygulamadan çıkıyordu — hem de ekranı okumak için açmış olan
testçinin elinde. `geriDerinMi` artık perdeyi de sayıyor, `geriBas`
ilk sırada onu kapatıyor, ve perde açılıp kapanırken `geriGuncelle`
çağrılıyor. `slgeri`'nin altıncı bölümü bunu ölçüyor; hata geri
konunca `goBack()` sayfayı terk ediyor, yani ölçüm telefondaki
davranışın tam karşılığını görüyor.

Perde **oyun bozukken de** açılmalı: beş bölümün her biri kendi içinde
korunuyor, patlayan bölüm kırmızı bir `okunamadı` satırına dönüşüyor ve
kalanlar yazılmaya devam ediyor. Tek parça bir metin üreticisi burada
boş perde veriyordu — yani tam ihtiyaç duyulan anda hiçbir şey
söylemiyor, üstelik "teşhis ekranı var" sanıldığı için bakılmıyordu.

## İçerik 17. bölümde tükeniyordu

Bölüm üretimi sonsuz — `buildCourse(n)` her n için parkur kuruyor. Ama üç
ayarın üçü de sonlu ve `scratchpad/slicewall.mjs` nerede durduklarını ölçtü:

| ölçü | tavana çıktığı bölüm | tavan |
|---|---|---|
| parça havuzu (`PIECES`) | **36** | on iki parça, en yüksek `minLevel` 36 |
| parkur boyu | **12** | `Math.min(24 + n * 2, 48)` yuva → 165.8 |
| hız | **17** | `Math.min(8 + (n - 1) * 0.45, 15)` |
| karışım eğrisi (`sertlik`) | **32** | 17'de 0, 32'de 1 |
| parça eğrileri (`olgun`) | **48** | `drift` 36'da giriyor, 48'de son hâlini alıyor |

Son iki satır sonradan eklendi ve sebebi bir ölçüm hatası: **açılış
bölümü ile olgunluk bölümü ayrı şeyler.** `slicewall` "en geç açılan
parça 28" diye tarıyordu ve orada duruyordu, oysa mengene 22'ye,
karışım 32'ye, kayan pencere 48'e kadar büyümeye devam ediyor. Yani
ölçüm, hâlâ değişen bir bandı "durmuş" ilan ediyordu — tam da sormak
için yazıldığı şeyin tersi. Parçalar artık `olgun` alanıyla kendi
eğrilerinin nerede bittiğini söylüyor ve tarama oraya kadar gidiyor.

Boy ve hız tavanları yerinde: daha uzun bir tur yorucu, daha hızlı bir
bıçak okunmuyor. Yani duvarı iten şey o ikisi olamazdı.

**Havuz.** 5'te doluyordu; mayın (8), mengene (12), salınım (18), dokuma
(23), kapan (28) ve kayan pencere (36) eklendi. Üçü bu türün sorduğu üç
yeni soru:

- **dokuma** — arka arkaya iki pencere, farklı yüksekliklerde. Mengene tek
  pencere, yani "şu yüksekliğe git ve orada kal". Burada ikinci pencere
  başka bir yerde: cevap bir yükseklik değil, bir sıra.
- **kapan** — dar pencere, hemen arkasında aynı hizada mayın. Pencere "tam
  şurada ol", mayın "tam orada kalma" diyor. İkisi tek tek vardı.
- **kayan pencere** — açıklık yerinde durmuyor, yukarı aşağı salınıyor.
  Önceki on bir parçanın hepsinin cevabı bir yükseklikti; burada cevap
  bir **an**, çünkü pencere oyuncu ona varana kadar başka bir yerde
  olacak. Eklenen şey bir parça değil bir eksen: zaman.

**Karışım.** Havuz dolduktan sonra bile bölüm numarasının bir anlamı
olmalı. Ağırlıklar artık bölümle kayıyor: 17'de 0, 32'de 1 olan bir
sertlik katsayısı kolay dolgu parçalarını (`run`, `stair`, `rest`)
seyreltiyor, karar gerektirenleri (`mine`, `squeeze`, `sweep`, `weave`,
`gauntlet`, `drift`) sıklaştırıyor. Hiçbiri sıfıra inmiyor — yalnızca
zor parçalardan kurulu bir parkur okunmuyor.

Eğri `buildCourse`un içindeydi ve dışarıdan okunamıyordu. Bedeli ölçümde
görüldü: `slicewall` "geç bölüm" derken elle yazılmış 30'u kastediyordu,
oysa eğri 32'de bitiyor — rampanın son üçte biri hiç ölçülmüyordu.
`sliceMix()` artık eğrinin başını, sonunu ve her parçanın katsayısını
veriyor; ölçüm pencerelerini oradan alıyor.

Ve katsayıya **pay** ile bakmak yetmiyor. Zor parçaların katsayısı
sıfırlansa bile kolay parçalar seyreldiği için zorun payı yine
yükseliyor, yani paya bakan bir kapı eğrinin yarısının ölmesini
göremiyor. Kapı o yüzden `agirlik / temel` oranına bakıyor — parçanın
kendi bölüm eğrisi çıkarıldıktan sonra geriye kalan katsayıya — ve iki
yönü ayrı ayrı istiyor: kolay seyrelecek, zor sıklaşacak.

### Salınan bir pencere kendiliğinden bir soru değil

`drift` eklendiğinde ilk eğrisi şöyleydi: 36. bölümde genlik 0.45,
açıklık 2.45; ikisi de 48'e kadar büyüyor. Ekranda doğru görünüyordu —
pencere gerçekten salınıyordu. Ama açıklık genliğin iki katından
genişse ortada **hiç kıpırdamadan** geçilebilecek bir şerit kalıyor:
`açıklık − 2×genlik`. 36. bölümde o şerit 1.55 birimdi, yani oyuncu
şeridin ortasında durup pencerenin salınmasını seyredebiliyordu. Parça
on iki bölüm boyunca dekordu.

Bunu yakalayan şey gözle bakmak değil, ölçümün kapısı oldu ve kapı ilk
koşusunda düştü. Eşik seçilmedi: oyunun kendi çarpışma payından geliyor
— demir `half + 0.2` ile ısırıyor, yani iki taraftan 0.4 birim. Sabit
şerit bundan genişse parça o bölümde bir şey sormuyor.

Eğri ona göre yazıldı ve ölçüldü:

| bölüm | genlik | açıklık | sabit şerit |
|---|---|---|---|
| 36 (açılış) | 1.05 | 2.46 | **0.36** |
| 40 | 1.12 | 2.28 | 0.04 |
| 44 | 1.19 | 2.10 | −0.27 |
| 48 (olgun) | 1.25 | 1.90 | **−0.60** |

Yani tanışmada bile sabit şerit çarpışma payının altında — parça ilk
günden bir şey istiyor — ve olgunlukta açıklık salınımın gerisinde
kalıyor. Yirmi beş tahtada kurulamama oranı her bölümde %0.

**Salınımın kendi saati var.** Önce `simdi` kullanıyordu ve `simdi`
duvar saati — `tick` onu her karede `performance.now()`a eşitliyor, yani
duraklatılan süre de içinde akıyor. Pencere, duraklattığın anda durup
beş saniye sonra **başka bir yerde** beliriyordu: oyuncunun az önce
okuduğu hareket, bakmadığı sırada kayıyor. Saat artık yalnızca tur
işlerken ilerliyor, ve tur durumunun yanında duruyor — aşağıda bir `let`
olarak bırakmak bu deponun üç kez yaşadığı hatanın kurulumu olurdu
(açılışta çalışan bir satır, daha aşağıdaki bir bağı okuyor, oyun hiç
açılmıyor).

**Sürücü de öğretildi, ve bu bir oyun değişikliği değil.** Otomatik
oyuncu kapıların `gapY`sine nişan alıyor; salınan bir pencerede o değer
**şu anki** yer ve sürücü oraya varana kadar pencere başka yerde olacak.
Sürücü artık varış süresini mesafeden, yeri de salınımın kendi
formülünden hesaplayıp **önüne** nişan alıyor. Aynı hata bu dosyada iki
kez yapıldı (önce "tavandan geliyorsa dibe kaç", sonra engeli erken
geçilmiş saymak) ve ikisinde de ölçülen şey oyunun zorluğu değil
sürücünün körlüğü olmuştu. Ölçüldü: 36-50 arasında otuz altı turun
yirmi yedisi bitiyor ve **salınan demirde tek ölüm yok** — ölümlerin
hepsi mayın, ki 20. ve 30. bölümlerde de öyle.

### Havuzda olmak tahtada olmak değil

Bu bölümün sayıları havuzun sayıları: "on bir parça, 28'de doluyor". Arada
iki şey var ve ikisi de ölçülmüyordu — **ağırlık** (seçim ağırlıklı kura ve
ağırlıklar bölümle kayıyor) ve **vazgeçme** (parça seçilip hiçbir şey
koymayabiliyor: `bar()` yer bulamazsa false dönüyor, `window()`
ulaşılamaz açıklıkta vazgeçiyor, `mine()` arkasından kaçış hattı
gelemeyecekse hiç konmuyor — üçü de doğru davranış, geçilemez bir tahta
zorluk değil hata).

`slparca` oyunun kendi dökümünü okuyor (`sliceParcalar`: hangi parça
seçildi, kaç meyve/demir/mayın koydu) ve kırk bölüm × otuz tahta kuruyor.
Ölçülen hâli:

| parça | açılış | seçildi | engelsiz geçti |
|---|---|---|---|
| `gate`, `tunnel`, `squeeze`, `sweep`, `weave` | 2-23 | 400-1000 | %0 |
| `mine` | 8 | ~1100 | %15-18 |
| `gauntlet` | 28 | ~280 | %15-23 |

Yani on bir parçanın on biri tahtaya çıkıyor, ve en çok vazgeçen parça
(`gauntlet`: dar pencere, hemen arkasında mayın — en çok yer isteyen dizi)
beşte birden az. Kapı %45'te: ölçülenin iki katına yakın, "parça artık
hiçbir şey koymuyor"u yakalayacak kadar dar.

Ölçümün kendisi bir kez yanlış kuruldu ve bunu **hatayı geri koyma**
denemesi gösterdi: engelli parçalar "hiç engel koymuş olanlar" diye
gözlemden ayrılıyordu, yani `gauntlet` bilerek bozulup hiç engel koymaz
hâle gelince sessizce meyve parçası sayıldı ve kapı geçti. Artık sınıf
oyundan okunuyor — parçanın kodu `c.bar`, `c.window` ya da `c.mine`
çağırıyorsa engel koymayı vaat ediyor demektir (`slicePieces().engel`).

Ölçülen sonuç: 15-18. bölümlerde tur başına ortalama **4.4** demir,
27-30. bölümlerde **9.2** — iki katından fazla. `slicewall.mjs` bunu artık
rapor etmekle kalmıyor, **kontrol ediyor**: fark 1.4 katının altına
düşerse hata veriyor, yani duvar geri gelirse sessiz kalmıyor.

Geçilebilirlik ayrı ölçülüyor ve bozulmadı: `slicegaps.mjs` her engel
dizisini geçilebilir buluyor, `slicemine.mjs` mayınlı bölümlerin
bitirilebildiğini gösteriyor. Buradaki sınır da elle yazılmıştı — önce
15, sonra 30 — ve iki kez yeni bir parçanın altında kaldı; artık eğrilerin
bittiği bölümün dördü ötesine kadar tarıyor. Salınan pencerede
geçilebilirlik tek bir karenin fotoğrafı da değil: boşluğun gezindiği
aralık (`gapY0 ± genlik`) hesaba giriyor ve pencerenin bir anda şeridin
tamamen dışında kalıp kalmadığına ayrıca bakılıyor. Otomatik sürücü o gün 26 ve 30'da
ölüyordu ama bu değişiklikten önce de ölüyordu — ölçüldü, iki sürüm yan yana
koşturuldu.

O satır artık geçerli değil ve sebebi karışım değil **arkadan ölüm**
hatasıydı (`slsurucu.mjs`'in başında yazılı: çarpışma, geçilmiş bir demiri
bıçağın arkasından öldürüyordu). Düzeltildikten sonra ölçüm: her bölüm en az
bir kez bitiyor, turların **%94'ü** bitiyor, 26. bölüm altı koşuda beş.
Bitirme oranı bölümle düşüyor — 40'ta 4/6, 55'te 3/6 — ve zorluk eğrisinin
istediği şey tam olarak bu; kapı "turların çoğu bitiyor" diyor, "hepsi"
demiyor.

## Yeni oyuncunun ilk yarım dakikası

Kapalı teste yabancılar geliyor ve gelen kişi oyunu bir kez açıp
bırakırsa hiçbir şey ölçülmemiş oluyor. Fruit Hole'un bu sorusu vardı
(`holefirst`), Slice Rush'ta yoktu — ve testçi alacak iki oyundan biri
bu. `slice` oyunu açıp bir tur oynatıyor ama **yolu** ölçmüyor.

**30 Aralık 2026'da açılış değişti.** Tertemiz profille ölçülen dört sorun:

| önce | şimdi |
|---|---|
| ilk ekran günlük ödül, sonra menü: oyundan önce 2 dokunuş | oyun doğrudan 1. bölümle açılıyor: 0 dokunuş |
| hiç kaydırmayan oyuncu 1. bölümü 12.3 sn'de "Bölüm tamam!" ile geçiyor | parkur ilk yüksek sıranın önünde yavaşlayıp bekliyor, yazı ve parmak ekranda |
| aynı oyuncu 2. bölümün 4. saniyesinde ilk demire giriyor; demiri anlatan tek cümle menüde | 2. bölümün satırı "Demire çarpma, boşluktan geç" |
| ilk çarpmada en büyük düğme reklam | ilk üç bölümde devam reklamsız (`ad_free`, `where: revive_new`) |

Ders yalnızca 1. bölümü hiç geçmemiş oyuncuda, ve kendiliğinden yukarı
kaydıran hiç beklemiyor. Menüye uğramayan oyuncu günlük ödülü kaçırmasın diye
ödül 2. bölümden sonra çıkıyor, TOPLA 3. bölümü açıyor. Bir bölüm geçmiş
oyuncunun açılışı değişmedi. Bunlar tasarım gerekçeleri, oyuncu verisi değil:
testteki oyuncu sayısı sonuç çıkarmaya yetmiyor. `first_move` olayı bundan
sonrası için.

`scratchpad/slilk.mjs` bunların hepsine kapı kuruyor. Menüden başlaması
gereken ölçümler `sliceMenu()` çağırıyor.

İlk kesim **0.78 sn** (kapı 2 sn).

**Beklenmeyen bulgu: yirmi tahtanın yirmisi de aynı sayıyı veriyor.**
Parkur rastgele ama açılışı değil — `buildCourse` her tahtayı dört
meyveyle açıyor ve bıçak hep şeridin ortasından başlıyor, yani ilk
kesime kadar geçen süre tasarımla sabit: üç koşuda da 0.78 saniye.

Bu yüzden iki ayrı kapı var. Biri oyuncuya verilen söz (ilk kesim hemen
geliyor), öteki o sözün **nasıl** tutulduğu (açılış sabit). İkincisi
olmadan açılış bir gün rastgeleleşirse ortalama yine iyi görünür ve
kötü tahtaya düşen oyuncu kimsenin ölçmediği yerde kaybolur. Hatayı
geri koyarak denendi — açılıştaki dört meyve rastgele yüksekliğe
dağıtılınca ortalama 1.42'ye, en kötü tahta **2.92 saniyeye** çıkıyor
ve iki kapı birden düşüyor.

## 4-15. bölümler

31 Aralık 2026. İlk üç bölümden sonrası iki botla ölçüldü (`scratchpad/slorta.mjs`,
oyuncu verisi değil): sıradan (0.25 sn geç tepki, 6 birim/sn) ve yavaş (0.35 sn,
4.5 birim/sn). Bulunanlar ve düzeltmeler:

| bulgu | düzeltme |
|---|---|
| 9. bölüm 10-13'ten zordu (sıradan bot %80-85, ötekiler %100): zıt iki kapı üç yuva, 0.88 sn arayla gelebiliyordu | tepki payı 3-10'da 0.6 sn, 18'de eski eğriye iniyor (`erkenPay`) |
| 14'te sıradan botun bütün ölümleri mayından 0.74 sn sonraki demirdi | `yetisir` mayının kaçış yüksekliğini de sayıyor |
| 13 saniyelik bölümde parmak 8.9 sn aynı yerde durabiliyordu | uzun düzlükten sonra sıra başka hizada, kapı öbür taraftan (`DUZ_SIRA`, `DUZ_KAPI`) |
| 9 sn'yi aşan engelsiz koşular | dört saniye engelsiz geçince sıradaki parça kapı (`ENGELSIZ`) |
| "Mayınları kesme" diyen 8. bölümün üçte birinde mayın, 12. bölümün %85'inde mengene yoktu; satır bir kez çıkıyor | yeni parça kendi bölümünde her tahtada (18, 23, 28 ve 36 dahil) |

| yavaş botun bitirdiği | önce | sonra |
|---|---|---|
| 4-13 | %83 | %100 |
| 14-15 | %63 | %90-94 |
| 16-17 | %52 | %54-60 |

16-17 o gün bırakıldı, aşağıdaki bölümde düzeltildi. Günün
parkuru değişmedi (42 gün, iki yapımda birebir aynı tahta), tablodaki puanlar
karşılaştırılabilir kalıyor.

Bedeli: parmak daha çok gezdiği için aynı bot meyvenin %71'i yerine %65'ini
kesiyor. Üç yıldız hâlâ alınabiliyor: tahtaların %83-100'ünde meyvenin %90'ına
hızlı parmakla yetişiliyor.

## 16. bölüm ve sonrası

31 Aralık 2026. Aynı iki botla 14-80 ölçüldü (`scratchpad/slgec.mjs`, oyuncu
verisi değil).

| bulgu | düzeltme |
|---|---|
| Zorluk eğri değil tek basamaktı: yavaş bot 15'i bitirip 16'yı yarı yarıya kaybediyor, sonra 80'e kadar aynı yerde kalıyordu. Yuvalar tam sayı, zıt iki kapının arası 16'da beşten dörde düşüyor | her geçiş kendi zarını atıyor (`rahatlik`): 19'a kadar hep geniş pay, 45'te yarı yarıya |
| `sweep` "sırayla üç kapı" ama 27 Aralık'taki tepki payından beri üç yuvalık aralığa sığmıyordu: 300'ü aşkın salınımın hepsi tek kapıydı, yani 18. bölümün yeni parçası oyunda yoktu | yer yetmezse meyveyle açılıyor; dörtte üçü üç kapı |
| sıradan botun geç bölümlerdeki ölümleri: üç yuva sonra gelen pencere, ve mayının hemen ardındaki demir (17'den sonra mayın sayılmıyordu) | mayının kaçış yüksekliği her bölümde sayılıyor, kapanın mayını dahil |
| 18'den sonra parmak 8.8 sn aynı yerde durabiliyordu | `DUZ_SIRA`, `DUZ_KAPI` ve `ENGELSIZ` 17'de bitmiyor |

| yavaş botun bitirdiği (32-60 koşu) | önce | sonra |
|---|---|---|
| 16-20 | %62-64 | %98 |
| 22-28 | %62-69 | %76-88 |
| 36-48 | %67-69 | %57-60 |

Sıradan bot 30'a kadar neredeyse hiç kaybetmiyor, sonrasında %88-100 bitiriyor
(önce %78-98). Geç bölümler yavaş oyuncuya eskisinden biraz zor: `sweep` artık
gerçekten üç kapı. Günün parkuru değişmedi (60 gün, iki yapımda aynı tahta).

48'den sonra yeni bir şey açılmıyor; orası içerik işi, ayar işi değil.

## Tur başındaki satır

Her turun başında 2.6 saniyelik bir şerit çıkıyordu ve hep aynı cümleyi
yazıyordu: *"Slide your finger up and down"*. Birinci bölümde gereken şey,
kırkıncıda gürültü — ve oyuncunun okumayı bıraktığı bir yer, yeni bir şey
söylemek için elverişli değil.

Satır artık üç durumdan birini söylüyor:

- **kontrol satırı**, oyuncu üçüncü bölümü geçene kadar. `level`e değil
  `maxLevel`e bakıyor: birinci bölümü sonradan tekrar oynayan birine
  parmağını nasıl kaydıracağını anlatmak gerekmiyor
- **yeni bir parçanın tanıtımı**, parçanın açılış bölümünde ve **bir kez**
  (`slicerush_hints`). Açılış bölümü buraya yazılmıyor, parçanın kendi
  `minLevel`inden okunuyor
- **hiçbir şey**

Tanıtımı olan altı parça var; kalan altısında (`run`, `stair`, `zig`,
`gate`, `tunnel`, `rest`) yok ve bu bir eksiklik değil bir karar: hepsi
tek kareye bakılınca anlaşılıyor. Tanıtım gerektiren ilk parça
`drift` — pencerenin **hareket ettiğini** görmek için ona bakmayı
sürdürmek gerekiyor, yani kuralı tek karede görünmeyen ilk parça o.

| bölüm | satır |
|---|---|
| 8 | Do not cut the mines |
| 12 | Two bars, one gap — find the height |
| 18 | Gates from the roof and the floor, in turn |
| 23 | Two gaps in a row, at different heights |
| 28 | A mine waits right behind the gap |
| 36 | This window will not hold still |

`scratchpad/slipucu.mjs` üç şeye kapı kuruyor: her tanıtım kendi açılış
bölümünde çıkıyor, ikinci kez çıkmıyor, ve 360 pikselde tek satıra
sığıyor. Ölçülen: otuz sekiz bölümün otuz ikisinde satır hiç çıkmıyor.

Ölçümün kendisi iki kez yanlış kuruldu ve ikisi de aynı cinsten:

- "İkinci kez çıkmıyor" kapısı yalnızca **görünürlüğe** bakıyordu ve
  kontrol satırını tanıtım sanıp altı kez düştü. Karşılaştırma artık
  cümlenin kendisine.
- Sığma kapısı her parça için `sliceStart` çağırıp kutuya bakıyordu, ama
  tanıtım bir kez çıktığı için kutuda **son** yazan cümle kalıyordu: altı
  satırın altısında aynı yazı ölçüldü. Artık yazı doğrudan kutuya
  konuyor — sığmak bir yerleşim sorusu, oyunun o anki hâlinin değil.

Bir de ölçüm oyunu yanlış dünyada denedi: kural `maxLevel`e bakıyor ama
`sliceStart(n)` yalnızca `level`i taşıyor, yani kontrol satırı otuz sekiz
bölümün otuz sekizinde çıkıyordu. Ölçüm artık kaydın sınırını yazıp
sayfayı **yeniden yüklüyor** — `maxLevel` modül yüklenirken bir kez
okunuyor.

**Kayıt sıfırlama da düzeldi.** `sliceReset` anahtarları elle sayıyordu
ve liste bayatlamıştı: `goals`, `stats` ve `muted` içinde yoktu, yani
"sıfırlanmış" bir oyunda hedefler alınmış görünüyor ve ömür boyu sayaçlar
duruyordu — hiçbir hedef bir daha alınamıyordu. Artık `slicerush_`
önekiyle süpürüyor, yani yeni bir anahtar eklendiğinde de doğru kalıyor.

## Kesimin geri bildirimi

Kesmek ekranda iz bırakmıyordu: nesne bölünüyor, bir avuç kıvılcım çıkıyor,
devam. Kombo sayacı vardı ama kesimin **kendisi** hiçbir şey söylemiyordu.

İki ekleme. Her kesimde kesim noktasında **+N** beliriyor (kazanılan para,
komboyla büyüyor) ve kamera küçük bir tepki alıyor — kombo büyüdükçe artan,
0.09'da duran bir sarsıntı. Tavanı var, çünkü oyuncunun yönettiği tek şey
yükseklik ve zıplayan bir kamera o okumayı bozar.

Rakiplerde ("Slice It All", "Slice Master") her kesimde bir sayı fırlıyor ve
tarif edilen "juicy" hissin yarısı bu. Bkz. `PAZAR.md`.

Etiketin iki bozulma yolu `slicecut.mjs` ile kapatıldı, ikisi de Fruit
Hole'da bir kez yaşanmıştı: kadraj dışındaki bir nokta kameranın arkasına
düşünce ekranın ortasına yansıyor, ve silinmeyen etiketler bir turda yüzlerce
birikiyor.

## Arayüz İngilizce

Oyunun yazıları Eylül 2026'da Türkçeden çevrildi. Sebebi mağaza metninde
duruyordu ve kimse yan yana koymamıştı: listeleme İngilizce yazılmıştı, hedef
ülke ABD ve Avrupa, ama oyun açılınca ekranda **BÖLÜM 1** yazıyordu. İndiren
kişi ilk saniyede anladığı şeyin yanlış dilde olduğunu görüyordu.

Değişen yalnızca oyuncunun okuduğu satırlar. Kod yorumları ve bu belgeler
Türkçe kalıyor.

### Türkçe geri geldi, ama cihaza göre (11 Aralık 2026)

İngilizceye geçiş doğruydu ama yarımdı: oyunun geldiği yer TikTok ve
oradan gelenlerin neredeyse hepsi Türkçe konuşuyor, Fruit Hole ve Motor
Works'te Türkçe var, bunda yoktu. Şimdi `METIN` tablosu (Motor Works'ünkiyle
aynı biçim, `T(anahtar, ...)`) ve dil **telefonun dilinden** geliyor:
Türkçe telefonda Türkçe, ötekilerde İngilizce. Yani ABD/Avrupa oyuncusunun
gördüğü hiçbir şey değişmedi. Duraklatma ekranında "DİL: TR" düğmesi var,
seçim `slicerush_lang` anahtarına yazılıyor.

Çevrilenler: bütün ekranlar, HUD, ipuçları, yeni parça tanıtımları, bıçak
ve hedef adları, reklam düğmelerinin durumları, günlük ödül bildirimi.
Çevrilmeyen: teşhis perdesi (oyuncu için değil). Eksik anahtar İngilizceye
düşüyor.

Kapı: `slbelge` ve takımın geri kalanı İngilizce yerelle koşuyor, yani
İngilizce yol aynen ölçülüyor. Türkçe yol elle bakıldı (tr-TR yerelle
menü, hedefler, bıçaklar, bölümler, HUD; sayfa hatası yok).

## Mağazaya derleme

    npm run release:slicer

`aab:slicer` **değil**. Aradaki tek fark `ADS_TESTING`: `release:` olan onu
kapatıyor, öteki test reklamıyla derliyor. İkisi de "başarılı" diyor ve
üretilen `.aab` ikisinde de yükleniyor — fark ancak AdMob panelinde aylar
sonra sıfır görülerek anlaşılır. Bu anahtar eskiden yalnızca Fruit Hole için
çevriliyordu; Slice Rush'ın her derlemesi test reklamı taşıyordu.

Sürüm yazısı menünün sol alt köşesinde. Kaynakta `dev`, gerçek numarayı
`build-www.mjs` `app-version.json`'dan yazıyor — "güncelleme telefona indi
mi" sorusunun tek cevabı o.

## Klipler

    node build-www.mjs
    node slicer/make-clips.mjs                 # hepsi, ~10 dakika
    node slicer/make-clips.mjs --only=kesim    # tek klip
    node slicer/make-clips.mjs --bak           # kurguyu ara, çizme
    node slicer/make-clips.mjs --ornek=20      # yalnızca örnek kareler

Üç klip, `store/clips/` altına 1080×1920, 60 kare: `kesim` (hiç kaçırmadan,
ilk ve son karpuz ağır çekimde), `demir` (kayan kapılar), `bicak` (on iki
bıçak, altı yer). Açıklamaları ve atılma sırası `store/social.md`'de.

- **Önce ara, sonra çiz.** Zar tohumlu, yani aynı tur yeniden oynanabiliyor.
  Araç yüzlerce turu çizmeden oynatıp en iyisini seçiyor, sonra yalnızca onu
  dört sayfada birden çiziyor. Çizilen kare provadan ayrılırsa klip düşüyor.
- **Sert ret.** Klip iddiasını göstermiyorsa dosya yazılmıyor: `kesim`de tek
  bir kaçırma, `demir`de çarpma, `bicak`ta eksik görünüm.
- **Eski klipler iki kat hızlıydı.** İlk araç kare başına oyunu iki kez
  ilerletiyordu (`sliceStep`, ardından `tick`). Eski bıçağı da gösterdikleri
  için `mayin` ve `yer` silindi, öteki ikisi yeniden çekildi.
- **Gök dokusu da zar atıyor.** Tema değişince zar sırası kayıyor ve aynı
  tohum başka tahta kuruyordu; bölüm iki kez başlatılıyor, tohum ikincisinden
  önce veriliyor.
- **Adım 1/1024 ms'nin katı.** Yoksa kayan nokta yuvarlaması turun başladığı
  ana göre değişiyor ve iki sayfa aynı turu ayrı oynuyor.

## Hedefler

Oyunun meta katmanı yoktu: bölüm geçiliyor, para birikiyor, bıçak alınıyor ve
orada bitiyordu. Sayılar zaten tutuluyordu ama hiçbir yerde toplanmıyordu.

Dokuz hedef, her biri bir sayıyı okuyor ve para ödüyor. Ödüller bıçak
fiyatlarına göre ayarlandı (300 / 900 / 2200 / 5000 / 11000): hepsi toplanınca
bir bıçak ediyor — yani hedefler dükkânın yerini almıyor, ona başlangıç
veriyor.

**Zincirin ikinci halkası birincisi alınmadan görünmüyor.** Dokuz satırı
birden göstermek listeyi yapılacaklar listesine çeviriyor; altısı görünüyor,
üçü sırasını bekliyor.

Ömür boyu sayaçlar (`slicerush_stats`) tur içi sayaçlardan ayrı: `cutCount`
bir turun, `stats.cuts` hepsinin.

### Dokuzunun dokuzu da gerçekten alınıyor mu

`slicegoals.mjs` hedeflerin **mekanizmasını** ölçüyor: sayaç artıyor mu, ödül
iki kez ödeniyor mu, zincirin ikinci halkası gizli mi. Bunu değerleri elle
vererek yapıyor — "x12 kombo" yazıp hedefin açıldığını görüyor. Yani bir
oyuncunun x25 komboyu gerçekten yapıp yapmadığı ölçülmüyordu.

Bu depoda iki kez ölü içerik çıkmış bir soru (Motor Works'te beş araç
modelinin ikisi, beş kaplamanın ikisi), ve hedeflerde daha sessiz olurdu:
ulaşılamayan bir hedef ekranda durur ve oyuncuya "yapılabilir" der.
`slekonomi.mjs` artık 120 bölümlük taramasında hangi hedefin **kaçıncı
bölümde** düştüğünü yazıyor:

| hedef | ölçülen bölüm |
|---|---|
| `combo10`, `combo25`, `blades3`, `cut100` | ilk beş |
| `lvl10` | 9 |
| `stars30` | 12-13 |
| `lvl25` | 24-25 |
| `cut1000` | 44-48 |
| `day7` | oynayarak değil: günlük ödülü yedi ayrı gün alınca |

Dokuzu da alınıyor ve kapı bunu koruyor. İki ayrıntı ölçümün kendisinden:
`day7` takvimle geliyor, o yüzden tarama `sliceSetDay` ile yedi günü
kuruyor ve zincirin 1→7 yürüdüğünü görüyor; `blades3` ise sahiplik
istiyor, yani tarama **sonunda** dükkândan bıçak satın alıyor —
`sliceBlade` bir ölçüm kancası ve para almıyor, oyuncunun yaptığı şey
dükkân satırına dokunmak. Satın alma taramanın ortasında yapılsa
"bıçak kaçıncı bölümde alınabilir" ölçüsü bozulurdu; o ölçü harcanmamış
kasayı soruyor.

### Ekranı haritaya eklemeyi unutma

`showScreen` yalnızca `screens` haritasındaki ekranları tanıyor. Haritada
olmayan bir ad verilince **hepsini gizliyor ve hiçbirini göstermiyor** —
düğme çalışıyor gibi görünüp boş bir sahne bırakıyor. Hedef ekranı bir tur
böyle unutuldu ve testler bunu görmedi, çünkü hepsi probe okuyordu.
`slicegoals.mjs` artık DOM'a da bakıyor.

## Hata avı (31 Aralık 2026)

Oyunun betiği baştan sona okundu, şüpheli yerler oyunda denendi. Hepsinin
kapısı `scratchpad/slhata.mjs` (~20 saniye); eski yapımda düşüyorlar. Sürüm
15 ile gidiyor.

- **Para.** Bölüm bitince ya da çarpınca, ekrandan çıkmadan kapatılan oyun
  turun parasını kaybediyordu.
- **Reklamla devam.** Bıçak hemen yola çıkıyor, parmak ise düğmeden dönüyor:
  0.9 saniye dokunmayan oyuncu 26. bölümde 50 devamın 19'unda, 30. bölümde
  53'ün 25'inde hemen yeniden ölüyordu. Yakındaki engeller artık kalkıyor.
- **İkinci parmak.** Ekrana değen ikinci parmak bıçağı şeridin ucuna atıyor,
  kalkınca ilk parmak da bıçağı yönetemiyordu.
- **Geri tuşu** günlük ödül ekranında oyunu kapatıyordu; şimdi ödülü alıyor.
- **Gün değişimi.** Oyunu kapatmayan ve hep "sonraki bölüm" diyen oyuncu
  ertesi günün ödülünü görmüyordu. Gece yarısından sonra "tekrar" dünün
  parkurunu açıyordu. Parkur ekranı dünkü sonucu bugününki diye gösteriyordu.
  Hatırlatma ve çevrimdışı biten parkurun puanı yeni bir açılış bekliyordu.
- **Hedefler.** Kombo yalnızca biten turda sayılıyordu; x10 yapıp çarpan
  hedefi alamıyordu. Reklamla devam edilen turun kesimleri iki kez
  sayılıyordu.
- **Ekran kartı bağlamı** düşünce resim donuyor, tur işlemeye devam ediyordu.
  Şimdi tur duruyor. İlk meyveden önce ya da ilk derste düşerse perde
  çıkmadan bekliyor ve bağlam dönünce kendisi sürüyor; yoksa yeni oyuncunun
  ilk gördüğü ekran basmadığı bir duraklatma oluyordu.
- **Küçükler.** İlk dersi bırakanın yazısı menünün altında kalıyordu; dil
  değişince bölüm etiketi ve kurulu hatırlatma eski dilde kalıyordu;
  duraklatma düğmesi fareyle çalışmıyordu.

Öteki iki oyunda çıkan türlerden burada **olmayanlar**: iki kez verilen reklam
ödülü (`paidOut`), ödenmemiş alımın teslimi (`purchaseState`), pes edilmiş
reklamın yeni tura açılması (sürüm 15'te zaten düzeltilmişti).

## Eksikler

Oyunun kendisinde değil, Play tarafında duranlar:

- **Kapalı test**: 12 test kullanıcısı, 14 gün. Üretime başvurmanın şartı
  bu ve şu an kayıtlı testçi sayısı sıfır
- Gizlilik politikası sayfası **yayında**: 10 Aralık 2026'da
  `kaancetinkaya.github.io/holegame/privacy-slicerush.html` açıldı ve metin
  doğru oyunu anlatıyor.
- "Slice Rush" adı 11 Aralık'ta Play'de arandı: **aynı adla iki uygulama
  var** (`com.techpassion.slicerush`, `com.mohamedzedan.khtbrdhkk`), ikisi
  de puansız, yani küçük; ayrıca "Slice Rush: Ninja Panic" ve "Fruits Cut :
  Slice Rush". Fruit Hole'un çarpıştığı 13 bin yorumlu rakip gibi değil,
  ama aramada tek başına çıkmayacak. Ad değiştirmek Kaan'ın kararı.

AdMob tarafı tamam: kendi ödüllü birimi ve uygulama kimliği 7 Ekim 2026'da
girildi, sürüm 1 ve 2 `release:slicer` ile derlenip yüklendi.
