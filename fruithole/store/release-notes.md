# Sürüm notları

Play Console > Release > "What's new in this release" kutusuna yapıştırılan
metin. Sınır **500 karakter** ve Play boşlukları da sayıyor: uzunsa kutu
kırmızıya dönüyor ve sürüm kaydedilmiyor. Metni yazdıktan sonra sayılıyor,
tahmin edilmiyor.

Kural: oyuncunun **göreceği** şey yazılıyor. Çizim çağrısının 1299'dan 130'a
inmesi buraya girmiyor, "daha akıcı" giriyor. Düzeltilen hatalardan da yalnızca
oyuncunun başına gelmiş olanlar — beyaz ekran gibi.

Her sürümün metni burada kalıyor, çünkü bir sonrakini yazarken "geçen sefer
neyi duyurmuştuk" sorusunun tek cevabı bu dosya: Play Console eski notu
gösteriyor ama ikisini yan yana koymuyor.

---

## 37 (1.13) — 492 karakter (eski hâli, hiç kullanılmadı)

```
New in this update:

- Twenty-three new places: Hawaii, Manhattan, Dubai, Tokyo, Rio, Istanbul, Egypt and more, each with its own ground, light and objects.
- Five football leagues, and a cup final: sweep the pitch, then take the giant trophy at the far end.
- Puzzle levels: rock walls split the board into rooms.
- New boards drawn in fruit: pictures, spirals, rings and webs.
- Fixed mission levels that could not be beaten.
- Fixed a white screen after the app had been in the background.
```

37 henüz Play'e gönderilmedi (`app-version.json` > `uploaded` 36'da bitiyor),
yani not yeniden yazıldı — ayrı bir 38 notu değil. Aradaki fark, eskisinin
yazıldığı günden sonra gelen iki şey: **hedef kartları** (bölümün ne istediğini
değiştiren en büyük oynanış değişikliği, yani listenin başına geçmesi gereken
madde) ve dört yer daha.

## 39 (1.13) — 491 karakter

```
New in this update:

- Cards at the top now say which fruit to collect and how many, instead of sweeping the whole field.
- Twenty-seven new places, each with its own ground, light and objects.
- Five football leagues and a cup final, with a giant trophy at the far end.
- Puzzle levels, picture boards, and new shapes to clear.
- Spikes: they do not stop you - running over one costs you a size.
- Fixed unbeatable mission levels and a white screen after the app had been in the background.
```

Bu not bir kez yeniden yazıldı. İlk hâli 36'dan sonra yapılan işin yarısını
anlatıyordu — bulmaca, resim, şerit — çünkü o gün iş orada bitmişti. Sonra
yirmi üç yer, beş lig ve bir final eklendi ve not eskidi: 37 hâlâ
yüklenmemişti, yani oyuncunun göreceği değişikliklerin çoğu notun dışında
kalacaktı.

Ders, notu bir sürümün sonunda yazmak değil, **yüklemeden hemen önce**
okumak: aradaki her commit notu biraz daha eskitiyor.

İlk taslak 559, ikincisi 518 karakterdi. Kırpılan yerler: bulmacanın kapı
genişliği ve "saat yok" cümlesi (deliğin küçülmemesi zaten kuralı söylüyor),
şeridin ayrı satırı (resimle tek satırda birleşti), "ızgara tahtaları artık
karışık durmuyor" ve "eski telefonlarda daha akıcı" — ikisi de bir önceki
sürümün yanında küçük kalıyor.

Yirmi üç sayısı elle sayılmadı: `THEMES` tablosu bugün 34 yer (artı `mixed`),
36 yüklenirken 11'di.

---

## 37 ve 38 nereye gitti

Bu notun başlığı önce 37'ydi, sonra 39 oldu ve arada yazılmamış iki sürüm
var. Sebebi burada dursun, çünkü aynı hata `1.10 / versionCode 31` notunda
da yazılı ve ikinci kez oldu.

37 ve 38 Play'e yüklendi, ama yükledikten sonra `npm run uploaded:fruithole`
çalıştırılmadı. Depo hâlâ "son yüklenen 36" sanıyordu, yani bir sonraki
derleme 38'i **ikinci kez** üretti ve Play reddetti: *"38 sürüm kodu daha
önce kullanıldı."*

İki sürüm kodu yandı ve hangi notun hangi pakete gittiği kayboldu: 37 ile
38'in "What's new" kutusuna ne yazıldığı artık bilinmiyor. Sürüm kodunu
Play sayıyor, notu depo tutuyor, ve ikisini birbirine bağlayan tek şey o
komut.

Doğrusunun tek kaynağı **Play Console > Sürüm > Uygulama paketi gezgini**.
Oraya bakıldığında 38 (1.13) bugün 14:11'de kapalı teste yayınlanmış
durumdaydı; kayıt ona göre düzeltildi.

---

## 40 (1.13) — 466 karakter

```
New in this update: five new things on the board.

- A rival hole. The red one eats the crop too, and everything it takes is something you will not. It never takes the last of what your cards need.
- Catapults throw a bomb at wherever you are standing. A red ring marks where it lands.
- Rollers are stone drums running back and forth across a bare lane.
- Mud. You can cross it at half speed, or go round.
- Wind. Inside the marked band you drift, so steer into it.
```

39 yüklendikten sonra yazıldı, yani ayrı bir not: 39'un kutusunda mancınık
yoktu ve o sürüm testçilere gitti. Aynı notu ikinci kez göndermek, oyuncuya
zaten oynadığı şeyi yeni diye anlatmak olurdu.

## 41 (1.13) — 467 karakter

```
New in this update: five new things on the board.

- A rival hole. The red one eats the crop too, and everything it takes is something you will not.
- Catapults throw a bomb at wherever you are standing. A red ring marks where it lands.
- Rollers are stone drums running back and forth across a bare lane.
- Mud. Cross it at half speed, or go round.
- Wind. Inside the marked band you drift, so steer into it.
- Fixed a freeze that could stop the game on some levels.
```

40 ile aynı beş madde, artı bir satır: **donma**. O satır 40'ın notunda
yoktu, çünkü not 40 yüklenmeden önce yazılmıştı ve donmanın sebebi
(gerçek olmayan bir para birimi isteyen on beş nesne) daha bulunmamıştı.
Testçiler 39'u oynadı ve 39 donuyordu — yani bu, listedeki tek madde
arasında **başlarına gelmiş olanı**, ve dosyanın kuralı da o: oyuncunun
göreceği şey yazılıyor.

Rakip maddesinden "It never takes the last of what your cards need" cümlesi
düştü. Doğru bir cümle — `rivalCanEat` tam olarak bunu garanti ediyor — ama
oyuncu daha rakibi görmeden ona bir güvence vermek, olmayan bir korkuya
cevap vermek. Kalan yer de bir karakter kalmamıştı.

## 42 (1.13) — 486 karakter

```
New in this update: five new things on the board.

- A rival hole. The red one eats the crop too, and everything it takes is something you will not.
- Catapults throw a bomb at wherever you stand. A ring marks where it lands.
- Rollers are stone drums running across a bare lane.
- Mud. Cross it at half speed, or go round.
- Wind. In the marked band you drift, so steer into it.

Whatever costs you time or size now says so, where it happened.

Fixed a freeze that could stop the game.
```

41'in notu hiç kullanılmadı: paket yüklendi ama sürüm yayına alınmadı, yani
testçilere gitmedi. Kod yandı, not yanmadı — buradaki tek fark, 41'in
maddelerinin aynen 42'ye geçmesi, çünkü oyuncu ikisinin arasındaki hiçbir
şeyi görmedi.

Eklenen tek satır **bedel etiketleri**. Kaan 45. bölümü oynadı ve "bir şeye
dokununca süreden gidiyor ama neye anlayamadım" dedi; artık bomba kendi
üstünde `−5s`, mancınık `−3s`, diken `−1 SIZE` yazıyor. Tek satırda
duruyor, çünkü oyuncunun göreceği şey üç ayrı özellik değil tek bir
değişiklik: "ne oldu" sorusu artık cevaplanıyor.

Yerden kazanmak için üç madde kırpıldı ("wherever you are standing" →
"wherever you stand", "back and forth across" → "across", donmanın "on some
levels"ı). İlk hâli 531'di.

## 44 (1.13) — 386 karakter

```
What changed:

- The badge at the top now names the place you are in, not just the shape of the board. There are forty-six places and not one of them said its name.
- Every place has its own two obstacles, chosen by the ground you are standing on: wind on sand, mud on grass, rollers on pavement, catapults on pitches. Arriving somewhere now changes how you play, not only how it looks.
```

İki madde de aynı cümleden çıktı. Kaan 55. bölüme kadar oynadı ve "o
kadar şehir ekledik ama hep aynı bölümü oynuyormuşum gibi" dedi; ondan
önce de "bu yeni ülkeleri bir türlü bulamadım" demişti — dördünden de
geçmiş olduğu hâlde.

Ölçüm ikisini tek bir sebebe indirdi: kırk sekiz yer, kırk sekiz düzen,
**dört meyve**, ve engeller yalnızca bölüm numarasına bağlı. Yani yer ne
adıyla görünüyordu ne de oynanışta bir şey değiştiriyordu.

Notta **olmayan** şey: meyvenin rengini yerden türetme denemesi. Ölçüldü
ve düştü (kırk beş tonun en uzak ikisi 441 üzerinden 6), geri alındı. Bu
kutu oyuncunun gördüğü şeyi yazıyor; görünmeyen bir deneme buraya girmez.

Yıldızların üst satırdan çıkması da yazılmadı. Oyuncu için bir kayıp
değil — yıldızlar bölüm haritasında ve bitiş ekranında duruyor — ve yer
adının sığması için gereken şeydi. Bir satırlık yer açmayı duyurmak,
duyurunun kendisini ucuzlatır.

## 43 (1.13) — 399 karakter

```
What changed:

- Bombs sit on open ground now instead of buried in a stack of fruit, so you can see one coming and go round it.
- Anything that costs you says so where it happened - a bomb, a catapult hit, a spike.
- Mud and wind turn up on mission levels too.
- Past level 48 the clock gets tighter each time round.
- Fixed a giant that could end up inside a catapult, where nothing could reach it.
```

Bu notun tamamı **Kaan'ın oynamasından** çıktı, bir plandan değil. 45.
bölümde "bir şeye dokununca süreden gidiyor ama neye anlayamadım" dedi —
bedel etiketleri oradan. 55'te çilek kulesinin **altında** bir bomba
gördü, düzeltildi; 45'te karpuz kulesinin **üstünde** gördü, ve ikisinin
aynı şey olduğu anlaşıldı: kule tek hamlede iniyor, bomba nerede olursa
olsun kulenin bedeli oluyor. Bomba artık kulede değil.

"Turların sıkılaşması" ölçüden çıktı: dört tur boyunca kart/saniye oranı
1.10, 1.19, 1.16, 1.14 — yani düzdü, ve 55. bölümdeki oyuncu 10.
bölümdekiyle aynı sıkışıklıkta oynuyordu.

Mancınığın içindeki dev notta duruyor çünkü oyuncunun **başına gelen** bir
şey: devler görevinde o devi yutmak zorundasın ve yutamıyorsun. Nasıl
bulunduğu (tahta değişmezlerinin taranması) buraya girmiyor — bu kutu
oyuncunun göreceği şeyi yazıyor.

Yazılmayanlar: ölçüm dosyaları, mağaza metninin üretilmesi, botun sıkışma
kurtarması. Hiçbiri oyuncunun gördüğü bir şey değil.

## 40 ve 41 nereye gitti

40, yarım kalmış bir merge'in içindeki ağaçtan derlendi ve yüklendi; sonra
depo `git reset --hard` ile temizlenince "40 yüklendi" kaydı da silindi ve
bir sonraki derleme 40'ı ikinci kez üretti. Play reddetti: *"40 sürüm kodu
daha önce kullanıldı."*

Bu, 37/38 ile aynı hatanın **üçüncü** tekrarı değil — sebebi başka.
Orada `npm run uploaded:fruithole` hiç çalıştırılmamıştı; burada
çalıştırıldı ama commit edilmedi, ve commit edilmemiş bir kayıt bir
`reset --hard`'a dayanmıyor. Ders, komutun kendisi değil **komut + commit +
push**'un tek bir iş olduğu: kayıt diskte değil, uzakta durursa yaşıyor.

41 de yüklendi ve yine testçilere gitmedi, ama bu sefer sebep başka:
paket Play'e çıktı, sürüm **yayına alınmadı**. Kapalı testin son
yayınlanan sürümü 40'ta kaldı.

Buradan çıkan ayrım, bu dosyanın bundan sonra ayrı tutması gereken şey:
**yüklemek ile yayınlamak aynı iş değil.** `uploaded` listesi sürüm
kodunun harcandığını söylüyor — o kadar. Testçinin telefonunda ne olduğunu
söylemiyor, ve iki soru tek bir listeden okunamaz.

Bir de yanlış bir teşhis: kitaplık listesinde en yüksek kod 40 görünüyordu
ve buradan "41 hiç yüklenmemiş" sonucu çıkarıldı. Yanlıştı — Play yükleme
kutusunda "41 sürüm kodu daha önce kullanıldı" dedi. Kitaplık listesi
sürüm kodlarının tamamını göstermiyor, yani **bir şeyin yokluğu** o
listeden okunamaz. Doğrunun tek kaynağı yükleme kutusunun kendisi ve
uygulama paketi gezgini.

## 45 (1.13) — 211 karakter — **ilk açık test**

```
First public test build.

- The catapult was missing from more than half the boards that are meant to have one - Drive-In, Fiesta, Rangoli. It now turns up every time, so a place plays the way it is supposed to.
```

Sürüm adı (yalnızca panoda görünür, oyuncuya gösterilmez): `45 (1.13)`

Bu not öncekilerden iki yerde ayrılıyor, ve ikisinin de sebebi aynı:
**kutuyu ilk kez yabancılar okuyacak.**

Birincisi, ilk satır. 41-44 doğrudan *"What changed"* ile başlıyordu ve
doğruydu — okuyan herkes bir önceki sürümü oynamıştı. Açık testte okuyanın
çoğu oyunu hiç görmedi, ve değişiklik listesiyle başlayan bir kutu onlara
hiçbir şey söylemiyor. *"First public test build"* ikisine birden çalışıyor:
yeni gelen nerede olduğunu anlıyor, kapalı testteki on iki kişi de
güncellemenin ne olduğunu.

İkincisi, tek madde. Dört sürümdür listeler uzuyordu çünkü her biri Kaan'ın
oynamasından çıkan birkaç düzeltme taşıyordu. 44'ten beri oyuncunun
gördüğü **tek** değişiklik var: mancınık, zemininin onu çağırdığı
tahtalarda gerçekten çıkıyor. Ölçüldü — Drive-In'de kırk tohumun
on yedisinde çıkıyordu (%43), şimdi kırkında. Yani "yerin kendi engeli"
sözü, oyuncuların yarısında tutulmuyordu.

Nota **girmeyenler**: ızgara taramasının kendisi (oyuncu yerleştirme
algoritmasını görmüyor), kaya payının yarıya inmesi (aynı şeyin içi),
mayın saatindeki yorum düzeltmesi (davranış değişmedi, yalnızca yanlış
yazılmış bir sayı düzeldi), ve klip aracının tamamı. Bu kutu oyuncunun
gördüğü şeyi yazıyor.

---

## 46 (1.13)

```
The camera sits closer, so everything reads at its proper size.

- Towers and landmarks: things too big to swallow until you grow into them
- Big fruit no longer overlaps
- Eleven new layouts and five new places
```

207 karakter (sınır 500).

Sürüm adı (yalnızca panoda görünür): `46 (1.13)`

İlk yazışta altı maddeydi ve Kaan "fazla uzunmuş" dedi. Haklı, ve sebebi
sınır değil: 426 karakter sınırın altında kalıyordu ama kutu **okunmak**
için var. Oyuncu orada "ne değişmiş" sorusunun cevabını arıyor, değişiklik
envanteri değil. Altı maddelik bir liste okunmuyor, üçü okunuyor.

Çıkanlar: bölüm açılışı, dev oku, beyaz ekran düzeltmesi. Üçü de gerçek ve
üçü de oynarken kendini gösteriyor — kutuda yer kaplamalarının karşılığı
yok. Kalan üçü kalma sebebi, oyuncunun **tahtaya bakınca** fark edeceği
şeyler olması.

Birinci satır yine kamera, aynı sebeple: oyunu açan birinin ilk saniyede
gördüğü tek şey o.

İkincisi ilk satır. Kamera mesafesi başa alındı çünkü oyunu açan birinin
**ilk saniyede** fark edeceği tek şey o: tahta aynı tahta, ekran yakın.
Öteki beş madde oynadıkça çıkıyor.

Nota **girmeyenler**: iri parçaların dama ızgarasına oturması (oyuncu
kuralı değil sonucunu görüyor — "çakışma bitti" maddesi o), tür desenleri
(şerit, dama, halka — tahtaların tek renk görünmemesinin sebebi ama
oyuncunun okuyacağı bir cümle değil), boy merdiveninin basamakları,
`HIDDEN_SHAPES` bekçisi, ve bütün ölçüm betikleri.

---

## 51 (1.13) — 464 karakter

```
Picture levels are shapes you can actually read, and the daily is one board for everyone again.

- Puzzle boards are filled in, not outlines
- The back button closes what you opened, instead of the game
- Bombs sit where you can see them, not behind the fruit in front
- The daily challenge hands every player the same board, and the same clock
- A damaged save no longer keeps the game from opening
- Bigger buy buttons, and the level map opens where you left off
```

### 51 yüklenmeden önce iki madde daha girdi

Not yazıldıktan sonra sürüm hâlâ gönderilmemişti ve araya oyuncunun
**başına gelen** iki şey girdi, yani bu dosyanın kuralı ikisini de içeri
alıyor:

- **Donanım geri tuşu** oyundan çıkarıyordu. Android'de WebView'ın geçmişi
  boşsa geri tuşu uygulamayı kapatıyor, ve bu oyun tek sayfa: dükkânı
  kapatmak için geri tuşuna basan oyuncu oyundan çıkıyordu, tur
  ortasındaysa turu da gidiyordu.
- **Bomba önündeki meyvenin arkasında kalıyordu.** Kaan'ın cümlesi: "bir
  şeye dokununca süreden gidiyor ama neye anlayamadım." Ölçüldü,
  bombaların %63'ünün önünde onu aşan bir parça vardı; şimdi %0.

### Nota **girmeyen** bir düzeltme, ve sebebi

Kayıt yazması da sarıldı: `localStorage.setItem` dolu bir telefonda
istisna atıyordu ve o istisna, çağrıldığı akışı (bölüm sonu ekranı, kasa
yazımı) orada kesiyordu. Artık yutuluyor, sayılıyor ve teşhis ekranında
duruyor.

Bu nota **girmiyor**, çünkü dosyanın kuralı şu: düzeltilen hatalardan
yalnızca oyuncunun başına gelmiş olanlar yazılıyor. Bunun geldiğine dair
tek bir kayıt yok — kodu okurken bulundu. Oyuncunun görmediği bir
düzeltmeyi "yeni neler var" kutusuna yazmak, o kutuyu okunmaz yapan
şeydir. Bir gün "ilerlemem kaydolmuyor" diyen biri çıkarsa, bakılacak
sayı teşhis ekranında duruyor ve o gün yazılır.

Yerlerini ikisi açtı: "nothing is left sitting where the hole cannot reach
it" (47-50 arasında yüklenmişti ve oyuncu için görünmez) ve dördüncü
sayacın menü satırına sığması — onun yerine aynı satırda bölüm haritası
duruyor, çünkü haritanın kaldığın yerde açılması her oyuncunun her
açılışta göreceği şey.

Nota girmeyen ikinci şey, ve bu yönü ters: **süre takviyesi yıldız
kazandırıyordu**. Yıldız "kalan sürenin tamamına oranı"ndan çıkıyor ve
takviye payı bölene eklenmiyordu, yani +30 saniye alan oyuncu aynı tahtada
daha yüksek bir oran görüyordu. Düzeltildi — takviye artık böleni de
büyütüyor. Oyuncunun göreceği şey "yıldız zorlaştı", ve not yazmak için
yanlış bir cümle: zorlaşan bir şey yok, ölçü doğrulandı. Takviyesiz oynayan
için hiçbir şey değişmiyor.

Nota girmeyen, ama bu sürümde olan: bir turun **finali** hiç çıkmayabiliyordu
(55 bölümde bir gelen Cup Night bir bulmaca ya da görev bölümüne denk
gelirse o turda final yok — 56-110 turu böyleydi). 90'ın üstündeki bir
oyuncu için gerçek bir eksikti ama notun beş satırında kendine yer
açamadı: oyuncuların çoğu ilk turda ve orada final yerinde.

Sürüm adı (yalnızca panoda görünür): `51 (1.13)`

47-50 arası notsuz yüklendi; bu metin 46'dan beri biriken on sekiz
değişikliğin oyuncunun göreceği kısmı.

Dört madde, çünkü ikisi **oyuncunun başına gelmiş** şeyler ve bu dosyanın
kuralı onları içeri alıyor:

- **Günlük meydan okuma** 1 Ekim'den beri herkese aynı tahtayı vermiyordu.
  3. bölümdeki oyuncu 274 meyve görüyordu, 44. bölümdeki 240 — aynı gün,
  aynı tohum. Günlüğün tek vaadi buydu ve tutulmuyordu. Saat de öyle:
  aynı tahtaya 291, 271 ve 250 saniye veriliyordu, ve o skor liderlik
  tablosuna yazılıyor.
- **Bozuk kayıt** oyunu hiç açtırmıyordu: tek bir anahtarın bozulması
  betiği yüklenirken patlatıyor, ekran siyah kalıyordu. Kalıcı, çünkü
  kayıt her açılışta yeniden okunuyor.

Nota **girmeyenler**: iri parçaların kutup tahtalarında sırayla
dizilmesi, dolgu stillerinin elle seçilebilmesi, büyüme yayının rayı,
ölçüm betiklerinin parça payını oyunun kendi bayrağından okuması. Hiçbiri
oyuncunun bakıp "bu değişmiş" diyeceği şey değil.

İlk satır bulmaca tahtaları, çünkü oyunu açan birinin ilk fark edeceği
görsel değişiklik o: aynı desenler, artık içi dolu.

## 55 (1.13) — 464 karakter

```
The whole game now speaks Turkish, and levels look like what they are called.

- Turkish players see the game itself in Turkish, not just the menus
- Levels 14 to 55 are laid out as shapes you can read on screen: combs, gates, hourglasses, keys and more
- Peelo's journey: a short story every ten levels
- New beach sand, richer grounds and remodeled props
- The hole sends out a wave when it grows
- All four fruit counters fit on the menu, even with big balances
```

53 ve 54 derlendi ama **hiç yüklenmedi** (Kaan, 10 Aralık). Yani Play'deki
son sürüm 52 ve bu not 52'den beri oyuncunun göreceği her şeyi sayıyor —
başta Türkçe: 54'ün asıl işi oydu ve hiç yayına girmedi. Reklam kampanyası
da onu bekliyor.

İlk taslak 54'ü yayında sanıp Türkçe'yi dışarıda bırakmıştı; oyuncunun
göreceği en büyük değişiklik nottan düşmüştü. Çevrilmemiş yedi etiket ayrı
madde değil, Türkçe maddesinin içinde.

Nota girmeyen: grafik şeridinin sürüm yazısını örtmesi (oyuncu yalnızca
grafik çöktüğünde görür ve teşhis ekranı zaten gizli bir kapı).

Sürüm adı (yalnızca panoda görünür): `55 (1.13)`

Play bu uygulamada iki dil istiyor (en-US ve tr-TR) ve dosyada Türkçe not
yoktu. 10 Aralık'ta Console'a girilen Türkçe metin:

```
Oyun artık baştan sona Türkçe, bölümler de adlarına benziyor.

- Yalnızca menüler değil, oyunun kendisi de Türkçe
- 14-55. bölümler ekranda okunan şekillerle dizildi: taraklar, kapılar, kum saatleri, anahtarlar ve dahası
- Peelo'nun yolculuğu: her on bölümde kısa bir hikâye
- Yeni kumsal kumu, daha zengin zeminler ve yenilenen nesneler
- Delik büyüdüğünde bir dalga yayıyor
- Dört meyve sayacı da menüye sığıyor, bakiye büyük olsa bile
```

55, 10 Aralık'ta üretime %100 olarak incelemeye gönderildi. Kanalda 1
Aralık'tan kalma boş bir taslak vardı; 55 onun içine kondu.

## 57 (1.13) — 361 karakter (Türkçe 346)

```
A polish update: new grounds and a livelier hole.

- Swallowed fruit squashes and stretches as it drops in
- The hole has a thin rim around its mouth
- New grounds: carved sandstone in the Valley of Kings, fresh gravel in Le Jardin, sand in the Arena
- The menu shows the ground of your next level and names the right place
- Stars fill up big on the win screen
```

Türkçe (tr-TR):

```
Cila güncellemesi: yeni zeminler, daha canlı bir delik.

- Yutulan meyve deliğe düşerken esneyip yayvanlaşıyor
- Deliğin ağzında ince bir kenar var
- Yeni zeminler: Krallar Vadisi'nde oyma kumtaşı, Le Jardin'de yeni çakıl, Arena'da kum
- Menü sıradaki bölümün zeminini gösteriyor ve yerin adını doğru yazıyor
- Kazanınca yıldızlar kocaman doluyor
```

55'ten sonra gelen her oyuncuya görünen değişiklik. Nota girmeyen: grafik
şeridinin Türkçe konuşması (yalnızca grafik çöktüğünde görünüyor).

Sürüm adı (yalnızca panoda görünür): `57 (1.13)`

56 da derlendi ve Play'e taslak olarak yüklendi, ama `npm run aab:fruithole`
ile, yani **test reklamlarıyla**: üretimdeki oyuncu test reklamı görür ve
gelir sıfır olur. İncelemeye gönderilmeden fark edildi, taslakta 57 ile
değiştirildi. Üretime giden derleme `npm run release:fruithole`.

## 58 (1.14) — 343 karakter (Türkçe 323)

```
Holiday Lights is here! 🎄

- Until January 7, every fourth level is a snowy holiday field with golden sparkles in the air
- New things to swallow: gift boxes, baubles, gingerbread men, stockings and a giant decorated tree
- Find them all: they get their own page in your collection
- The level tag now always names the place you are really in
```

Türkçe (tr-TR):

```
Yılbaşı geldi! 🎄

- 7 Ocak'a kadar her dört bölümden biri karlı, altın yaldızlı bir yılbaşı tahtası
- Yutacak yeni şeyler: hediye paketi, yılbaşı topu, zencefilli kurabiye, çorap ve dev bir süslü çam
- Hepsini bul: koleksiyonunda kendi sayfaları var
- Bölüm etiketi artık her zaman gerçekten bulunduğun yerin adını yazıyor
```

Mevsim telefonun tarihiyle açılıyor: 1 Aralık – 7 Ocak (`yilbasiMi`). Sonra
kendiliğinden kapanıyor; turların tema dönüşü ve finaller hiç kaymıyor.
Yılbaşı nesneleri koleksiyonun sayısına (298) ve "hepsini bul"a girmiyor.

Sürüm adı (yalnızca panoda görünür): `58 (1.14)`

## 59 (1.15) — 289 karakter (Türkçe 281)

```
Peelo now speaks your language!

- The whole game is now in Spanish, Portuguese, Indonesian, Russian, Hindi, German and French, as well as English and Turkish
- It opens in your phone's language; tap the language button on the menu to switch
- Holiday Lights is still on until January 7 🎄
```

Türkçe (tr-TR):

```
Peelo artık senin dilini konuşuyor!

- Oyunun tamamı artık İspanyolca, Portekizce, Endonezce, Rusça, Hintçe, Almanca ve Fransızca; İngilizce ve Türkçe de duruyor
- Telefonunun dilinde açılıyor; menüdeki dil düğmesiyle değiştirebilirsin
- Yılbaşı tahtaları 7 Ocak'a kadar sürüyor 🎄
```

Çeviri `CEVIRI` tablosunda (239 anahtar × 7 dil), `holedil` "7) Öteki yedi
dil" ölçüyor. Mağaza sayfalarının son paragrafı da "oyun <bu dilde>" oldu
(`listing-translations.md`) — sürümle birlikte Play'de güncellenmeli, yoksa
sayfa hâlâ "oyun İngilizce ve Türkçe" der.

Sürüm adı (yalnızca panoda görünür): `59 (1.15)`

## 60 (1.16) — 78 karakter (Türkçe 83)

```
Small fixes and improvements.

- Holiday Lights is still on until January 7 🎄
```

Türkçe (tr-TR):

```
Küçük düzeltmeler ve iyileştirmeler.

- Yılbaşı tahtaları 7 Ocak'a kadar sürüyor 🎄
```

Oyuncunun göreceği bir değişiklik yok: bu sürümün tek işi analitik
(Firebase, `ANALITIK.md`). Kural gereği nota girmiyor — oyuncu görmüyor.
Gizlilik sayfası ve Play'deki Veri güvenliği formu bu sürümle birlikte
güncellendi; analitikli ilk paket bu.

Sürüm adı (yalnızca panoda görünür): `60 (1.16)`

## 61 (1.17) — en 179 karakter, en uzunu es 213

Tek blok, on dil etiketi: Play etiketleri kendisi dağıtıyor, "10/10 dil"
demeli. Klavyeyle gir — JS ile girilen not kaydedilmiyor (Motor Works 11'de
düştü). 7 Ocak'tan sonra yüklenirse son satırı her dilden sil.

Oyuncunun göreceği değişiklik saat: sıradan ve süpürme bölümlerinde kat
sayısı 2.8/2.6'dan 1.6'ya indi (Kaan, 21 Aralık; `scratchpad/holesaat.mjs`
"Deneme tablosu"). Bot ilk 120 bölümde hepsini bitiriyor, kalan payın
ortancası %73'ten %56'ya indi. "Yine bol vakit var" cümlesi bu ölçümden.
Görünmeyen değişiklik: `level_end`'e `time_given`/`time_used`/`time_pct`
(ANALITIK.md); Firebase'de özel metrik olarak sürümle aynı gün kaydedilmeli.

```
<en-US>
Stars mean something now!

- Levels have a tighter clock: three stars take a quick, clean run
- Still plenty of time to finish every level
- Holiday Lights is on until January 7 🎄
</en-US>
<tr-TR>
Yıldızlar artık bir şey ifade ediyor!

- Bölümlerin süresi kısaldı: üç yıldız için hızlı ve temiz bir koşu gerekiyor
- Her bölümü bitirmek için yine bol vakit var
- Yılbaşı tahtaları 7 Ocak'a kadar sürüyor 🎄
</tr-TR>
<es-419>
¡Ahora las estrellas importan!

- Los niveles tienen menos tiempo: tres estrellas piden una partida rápida y limpia
- Sigue habiendo tiempo de sobra para terminar cada nivel
- Luces navideñas hasta el 7 de enero 🎄
</es-419>
<es-ES>
¡Ahora las estrellas importan!

- Los niveles tienen menos tiempo: tres estrellas piden una partida rápida y limpia
- Sigue habiendo tiempo de sobra para terminar cada nivel
- Luces navideñas hasta el 7 de enero 🎄
</es-ES>
<pt-BR>
Agora as estrelas valem algo!

- As fases têm menos tempo: três estrelas pedem uma partida rápida e limpa
- Ainda sobra tempo para terminar todas as fases
- Luzes de Natal até 7 de janeiro 🎄
</pt-BR>
<id>
Sekarang bintang benar-benar berarti!

- Waktu tiap level lebih ketat: tiga bintang butuh permainan yang cepat dan rapi
- Masih ada banyak waktu untuk menyelesaikan setiap level
- Lampu Liburan sampai 7 Januari 🎄
</id>
<ru-RU>
Теперь звёзды что-то значат!

- На уровнях меньше времени: три звезды — только за быстрое и чистое прохождение
- Времени на прохождение любого уровня по-прежнему хватает
- Новогодние огни до 7 января 🎄
</ru-RU>
<hi-IN>
अब सितारों का मतलब है!

- लेवल का समय कम हुआ: तीन सितारों के लिए तेज़ और साफ़ खेल चाहिए
- हर लेवल पूरा करने के लिए अब भी काफ़ी समय है
- छुट्टियों की रोशनी 7 जनवरी तक 🎄
</hi-IN>
<de-DE>
Sterne zählen jetzt wirklich!

- Die Level haben weniger Zeit: drei Sterne gibt es nur für einen schnellen, sauberen Lauf
- Für jedes Level bleibt trotzdem genug Zeit
- Festtagslichter bis zum 7. Januar 🎄
</de-DE>
<fr-FR>
Les étoiles comptent enfin !

- Moins de temps par niveau : trois étoiles demandent une partie rapide et propre
- Il reste largement le temps de finir chaque niveau
- Lumières des fêtes jusqu'au 7 janvier 🎄
</fr-FR>
```

Sürüm adı (yalnızca panoda görünür): `61 (1.17)`

**Gönderildi — 21 Aralık:** üretim kanalı, tam kullanıma sunma, notlar
klavyeyle (Play "10/10 dil"). Tek uyarı "kod gösterme dosyası yok" (R8
bilerek kapalı); desteklenen cihaz sayısı değişmedi (telefon 12.708).
Firebase'de `time_pct` (standart) ve `time_used` (saniye) özel metrik
olarak aynı gün kaydedildi.

## 62 (1.18)

Tek blok, on dil etiketi; klavyeyle gir (61'deki kural). 7 Ocak'tan sonra
yüklenirse son satırı her dilden sil.

Oyuncunun göreceği iki şey: kart saatinin tabanı (`CARD_SWEEP_FLOOR` 0.7;
198 kartlı bölümün 36'sında süre uzadı, 57/124/172 artık kaybettirmiyor) ve
dar telefonlarda menüde kesilen dördüncü meyve sayacı. Nota **yazılmayanlar**:
"Oyunlar" düğmesi (`docs/oyunlar.json` ikisini de `false` tutuyor, görünmüyor),
bulut kayıt (`play-games.json` kapalı), analitikte boyutların metin gitmesi
ve ödeme sırasının düzeltilmesi (başlangıç paketi ödenip oyun o an kapanınca
meyve kaybolmuyor; eski kayıpları geri getirmiyor).

```
<en-US>
Fairer clocks!

- Some card levels gave too little time: they now give you more
- All four fruit counters fit in the menu on narrow phones again
- Holiday Lights is on until January 7 🎄
</en-US>
<tr-TR>
Daha adil süreler!

- Bazı kartlı bölümlerde süre çok azdı: artık daha fazla vaktin var
- Dar telefonlarda menüdeki dört meyve sayacı yeniden tam görünüyor
- Yılbaşı tahtaları 7 Ocak'a kadar sürüyor 🎄
</tr-TR>
<es-419>
¡Tiempos más justos!

- Algunos niveles con tarjetas daban muy poco tiempo: ahora tienes más
- Los cuatro contadores de frutas vuelven a caber en el menú en teléfonos angostos
- Luces navideñas hasta el 7 de enero 🎄
</es-419>
<es-ES>
¡Tiempos más justos!

- Algunos niveles con tarjetas daban muy poco tiempo: ahora tienes más
- Los cuatro contadores de frutas vuelven a caber en el menú en móviles estrechos
- Luces navideñas hasta el 7 de enero 🎄
</es-ES>
<pt-BR>
Tempos mais justos!

- Algumas fases com cartões davam pouco tempo: agora você tem mais
- Os quatro contadores de frutas voltaram a caber no menu em celulares estreitos
- Luzes de Natal até 7 de janeiro 🎄
</pt-BR>
<id>
Waktu yang lebih adil!

- Beberapa level kartu memberi waktu terlalu sedikit: sekarang waktunya lebih banyak
- Keempat penghitung buah kembali muat di menu pada ponsel sempit
- Lampu Liburan sampai 7 Januari 🎄
</id>
<ru-RU>
Время стало честнее!

- На некоторых уровнях с карточками времени было слишком мало: теперь его больше
- Все четыре счётчика фруктов снова помещаются в меню на узких телефонах
- Новогодние огни до 7 января 🎄
</ru-RU>
<hi-IN>
अब समय ज़्यादा सही!

- कुछ कार्ड वाले लेवल में समय बहुत कम था: अब ज़्यादा समय मिलेगा
- पतले फ़ोन पर मेनू में चारों फल काउंटर फिर से पूरे दिखते हैं
- छुट्टियों की रोशनी 7 जनवरी तक 🎄
</hi-IN>
<de-DE>
Fairere Zeiten!

- Manche Kartenlevel gaben zu wenig Zeit: jetzt hast du mehr
- Alle vier Fruchtzähler passen auf schmalen Handys wieder ins Menü
- Festtagslichter bis zum 7. Januar 🎄
</de-DE>
<fr-FR>
Des chronos plus justes !

- Certains niveaux à cartes laissaient trop peu de temps : tu en as maintenant plus
- Les quatre compteurs de fruits tiennent à nouveau dans le menu sur les téléphones étroits
- Lumières des fêtes jusqu'au 7 janvier 🎄
</fr-FR>
```

Sürüm adı (yalnızca panoda görünür): `62 (1.18)`

**Derlendi, 24 Aralık; 25 Aralık'ta dahili teste
yüklendi, Kaan telefonda denedi ve aynı gün üretim incelemesine gönderildi (%100).** `release:fruithole`, gerçek
reklamlar, `aeaa72b` üstünden (PR 17 ve sonrası içinde değil). 26 yükleme
öncesi ölçüm geçti. Paketin kopyası: `paketler/fruithole-62-1.18.aab`.

## 63 (1.19)

Tek blok, on dil etiketi; klavyeyle gir (61'deki kural). 7 Ocak'tan sonra
yüklenirse son satırı her dilden sil.

Tek değişiklik: henüz bölüm geçmemiş oyuncu menüyü görmeden ilk bölümle
açılıyor, saat ilk hamleyi bekliyor ve `first_move` olayı gidiyor (PR 20).
Eski oyuncu için bir şey değişmediğinden kart süreleri satırı 62'den
taşındı: 62'yi atlayan oyuncu onu burada görüyor.

```
<en-US>
Straight into the game!

- New players now start right in the first level, and the clock waits for your first move
- Some card levels gave too little time: they now give you more
- Holiday Lights is on until January 7 🎄
</en-US>
<tr-TR>
Doğrudan oyuna!

- Yeni oyuncular artık doğrudan ilk bölümde başlıyor, saat ilk hamleni bekliyor
- Bazı kartlı bölümlerde süre çok azdı: artık daha fazla vaktin var
- Yılbaşı tahtaları 7 Ocak'a kadar sürüyor 🎄
</tr-TR>
<es-419>
¡Directo al juego!

- Quien juega por primera vez empieza directo en el primer nivel, y el reloj espera tu primer movimiento
- Algunos niveles con tarjetas daban muy poco tiempo: ahora tienes más
- Luces navideñas hasta el 7 de enero 🎄
</es-419>
<es-ES>
¡Directo al juego!

- Quien juega por primera vez empieza directamente en el primer nivel, y el reloj espera tu primer movimiento
- Algunos niveles con tarjetas daban muy poco tiempo: ahora tienes más
- Luces navideñas hasta el 7 de enero 🎄
</es-ES>
<pt-BR>
Direto para o jogo!

- Quem joga pela primeira vez já começa na primeira fase, e o relógio espera seu primeiro movimento
- Algumas fases com cartões davam pouco tempo: agora você tem mais
- Luzes de Natal até 7 de janeiro 🎄
</pt-BR>
<id>
Langsung bermain!

- Pemain baru kini langsung mulai di level pertama, dan waktu menunggu gerakan pertamamu
- Beberapa level kartu memberi waktu terlalu sedikit: sekarang waktunya lebih banyak
- Lampu Liburan sampai 7 Januari 🎄
</id>
<ru-RU>
Сразу в игру!

- Новые игроки начинают прямо с первого уровня, а время ждёт вашего первого хода
- На некоторых уровнях с карточками времени было слишком мало: теперь его больше
- Новогодние огни до 7 января 🎄
</ru-RU>
<hi-IN>
सीधे खेल में!

- नए खिलाड़ी अब सीधे पहले लेवल से शुरू करते हैं, और घड़ी आपकी पहली चाल का इंतज़ार करती है
- कुछ कार्ड वाले लेवल में समय बहुत कम था: अब ज़्यादा समय मिलेगा
- छुट्टियों की रोशनी 7 जनवरी तक 🎄
</hi-IN>
<de-DE>
Direkt ins Spiel!

- Neue Spieler starten jetzt direkt im ersten Level, und die Uhr wartet auf deine erste Bewegung
- Manche Kartenlevel gaben zu wenig Zeit: jetzt hast du mehr
- Festtagslichter bis zum 7. Januar 🎄
</de-DE>
<fr-FR>
Directement dans le jeu !

- Les nouveaux joueurs commencent directement au premier niveau, et le chrono attend ton premier geste
- Certains niveaux à cartes laissaient trop peu de temps : tu en as maintenant plus
- Lumières des fêtes jusqu'au 7 janvier 🎄
</fr-FR>
```

Sürüm adı (yalnızca panoda görünür): `63 (1.19)`

**Yüklenmedi, yerini 65 aldı** (aşağıda). 25 Aralık'ta derlenmişti; 62 aynı gün yayına girdi, birkaç
gün çökmesine bakılıp sonra gönderilecek. `release:fruithole`, gerçek
reklamlar. 26 yükleme öncesi ölçüm geçti; dördü ilk koşuda makine yükünden
düştü, tek başına geçti (`holeboot`un açılış kısmı). Paketin kopyası:
`paketler/fruithole-63-1.19.aab`.

## 65 (1.19)

63 ve 64 hiç yüklenmedi; bu paket ikisini de içeriyor ve onların yerine
gidiyor. Ekler: 6, 16 ve 56. bölümlere ek süre (64'te yoktu), ve ekranda gidilecek meyve kalmayınca yol gösteren ok, bütün bölümlerde
(README, "Yol gösteren ok bütün bölümlerde"). 7 Ocak'tan sonra yüklenirse
son satırı her dilden sil.

```
<en-US>
Straight into the game!

- Can't see the fruit you need? An arrow now points the way
- New players now start right in the first level, and the clock waits for your first move
- Some levels gave too little time: they now give you more
- Holiday Lights is on until January 7 🎄
</en-US>
<tr-TR>
Doğrudan oyuna!

- Aradığın meyve ekranda yok mu? Artık bir ok yolu gösteriyor
- Yeni oyuncular artık doğrudan ilk bölümde başlıyor, saat ilk hamleni bekliyor
- Bazı bölümlerde süre çok azdı: artık daha fazla vaktin var
- Yılbaşı tahtaları 7 Ocak'a kadar sürüyor 🎄
</tr-TR>
<es-419>
¡Directo al juego!

- ¿No ves la fruta que buscas? Ahora una flecha te muestra el camino
- Quien juega por primera vez empieza directo en el primer nivel, y el reloj espera tu primer movimiento
- Algunos niveles daban muy poco tiempo: ahora tienes más
- Luces navideñas hasta el 7 de enero 🎄
</es-419>
<es-ES>
¡Directo al juego!

- ¿No ves la fruta que buscas? Ahora una flecha te muestra el camino
- Quien juega por primera vez empieza directamente en el primer nivel, y el reloj espera tu primer movimiento
- Algunos niveles daban muy poco tiempo: ahora tienes más
- Luces navideñas hasta el 7 de enero 🎄
</es-ES>
<pt-BR>
Direto para o jogo!

- Não vê a fruta que procura? Agora uma seta mostra o caminho
- Quem joga pela primeira vez já começa na primeira fase, e o relógio espera seu primeiro movimento
- Algumas fases davam pouco tempo: agora você tem mais
- Luzes de Natal até 7 de janeiro 🎄
</pt-BR>
<id>
Langsung bermain!

- Buah yang kamu cari tidak terlihat? Kini ada panah penunjuk arah
- Pemain baru kini langsung mulai di level pertama, dan waktu menunggu gerakan pertamamu
- Beberapa level memberi waktu terlalu sedikit: sekarang waktunya lebih banyak
- Lampu Liburan sampai 7 Januari 🎄
</id>
<ru-RU>
Сразу в игру!

- Не видно нужного фрукта? Теперь дорогу показывает стрелка
- Новые игроки начинают прямо с первого уровня, а время ждёт вашего первого хода
- На некоторых уровнях времени было слишком мало: теперь его больше
- Новогодние огни до 7 января 🎄
</ru-RU>
<hi-IN>
सीधे खेल में!

- ज़रूरी फल नहीं दिख रहा? अब एक तीर रास्ता दिखाता है
- नए खिलाड़ी अब सीधे पहले लेवल से शुरू करते हैं, और घड़ी आपकी पहली चाल का इंतज़ार करती है
- कुछ लेवल में समय बहुत कम था: अब ज़्यादा समय मिलेगा
- छुट्टियों की रोशनी 7 जनवरी तक 🎄
</hi-IN>
<de-DE>
Direkt ins Spiel!

- Gesuchte Frucht nicht im Bild? Jetzt zeigt dir ein Pfeil den Weg
- Neue Spieler starten jetzt direkt im ersten Level, und die Uhr wartet auf deine erste Bewegung
- Manche Level gaben zu wenig Zeit: jetzt hast du mehr
- Festtagslichter bis zum 7. Januar 🎄
</de-DE>
<fr-FR>
Directement dans le jeu !

- Le fruit cherché n'est pas à l'écran ? Une flèche t'indique le chemin
- Les nouveaux joueurs commencent directement au premier niveau, et le chrono attend ton premier geste
- Certains niveaux laissaient trop peu de temps : tu en as maintenant plus
- Lumières des fêtes jusqu'au 7 janvier 🎄
</fr-FR>
```

Sürüm adı (yalnızca panoda görünür): `65 (1.19)`

**Gönderildi, 26 Aralık:** üretim kanalı, tam kullanıma sunma, "10/10 dil". `release:fruithole`, gerçek
reklamlar. 27 yükleme öncesi ölçümün hepsi geçti. Telefonda denenmedi.
Tam takımdaki `holesaat` bir kapıda düşüyor (saat yayılımı ×4.2, sınır ×3):
7. bölüm fazla kolay, bot 60 saniyenin 10'unda bitiriyor. Bu sürümden önceki
oyunda da aynı sayı.
**28 Aralık:** yalnızca kadrajı gören yavaş botla (`holeok`'un botu, 1-13)
ölçüldü: 7. bölüm saatin %28'ini kullanıyor, komşuları %20-60. Yani oyuncu
için 7. bölüm ayrıksı değil; saati kısaltılmadı.
Paketin kopyası: `paketler/fruithole-65-1.19.aab`.

## 66 (1.19) — kapalı test

Şerit bölümlerinin ek süresi şekle bağlandı (`scratchpad/holeok.mjs`).
Üretime gitmedi; oraya giderse on dilde not gerekir.

```
<en-US>
• Ribbon levels after 60 gave too little time: now you have more
• Same board, same fruit, a fairer clock
</en-US>
<tr-TR>
• 60'tan sonraki şerit bölümlerinde süre azdı: artık daha çok vaktin var
• Tahta aynı, meyveler aynı, saat daha adil
</tr-TR>
```

## 67 (1.20) — Sevgililer Günü

**Gönderildi, 30 Aralık:** üretim kanalı, tam kullanıma sunma, "10/10 dil".
`release:fruithole`, gerçek reklamlar. 29 yükleme öncesi ölçümün hepsi geçti.
Telefonda denenmedi. Paketin kopyası: `paketler/fruithole-67-1.20.aab`.

Etkinlik telefonun tarihiyle **1 Şubat**'ta açılıp **15 Şubat** gece yarısı
kapanıyor (`sevgiMi`). Üretimde olması gereken son gün ocak sonu: inceleme
birkaç gün sürebiliyor, yani **en geç 25 Ocak'ta** gönderilmeli. Aşağıdaki
notlar üretim için, on dilde.

```
<en-US>
Valentine's Day is coming to Peelo! 💖

- February 1 to 15: every fourth level turns into a pink heart field
- New things to swallow: hearts, roses, love letters, chocolate boxes and a giant heart cake
- Win 5 heart levels to earn the Sweetheart hole. It can only be earned during the event, and it's yours to keep
</en-US>
<tr-TR>
Peelo'ya Sevgililer Günü geliyor! 💖

- 1-15 Şubat: her dört bölümden biri pembe, kalpli bir tahta
- Yutacak yeni şeyler: kalpler, güller, aşk mektupları, çikolata kutuları ve dev bir kalp pasta
- 5 kalpli bölüm kazan, Kalpli delik senin olsun. Yalnızca etkinlikte kazanılıyor ve hep sende kalıyor
</tr-TR>
<es-419>
¡San Valentín llega a Peelo! 💖

- Del 1 al 15 de febrero, uno de cada cuatro niveles es un campo rosa de corazones
- Cosas nuevas que tragar: corazones, rosas, cartas de amor, cajas de bombones y una tarta gigante
- Gana 5 niveles de corazones y consigue el agujero de corazones. Solo durante el evento, y es tuyo para siempre
</es-419>
<es-ES>
¡San Valentín llega a Peelo! 💖

- Del 1 al 15 de febrero, uno de cada cuatro niveles es un campo rosa de corazones
- Cosas nuevas que tragar: corazones, rosas, cartas de amor, cajas de bombones y una tarta gigante
- Gana 5 niveles de corazones y consigue el agujero de corazones. Solo durante el evento, y es tuyo para siempre
</es-ES>
<pt-BR>
O Dia de São Valentim chega ao Peelo! 💖

- De 1 a 15 de fevereiro, um em cada quatro níveis vira um campo rosa de corações
- Novidades para engolir: corações, rosas, cartas de amor, caixas de bombons e um bolo gigante
- Vença 5 níveis de corações e ganhe o buraco de corações. Só durante o evento, e é seu para sempre
</pt-BR>
<id>
Hari Valentine hadir di Peelo! 💖

- 1-15 Februari: satu dari empat level menjadi ladang hati merah muda
- Hal baru untuk ditelan: hati, mawar, surat cinta, kotak cokelat, dan kue hati raksasa
- Menangkan 5 level hati untuk mendapat lubang hati. Hanya selama acara, dan jadi milikmu selamanya
</id>
<ru-RU>
День святого Валентина в Peelo! 💖

- С 1 по 15 февраля каждый четвёртый уровень превращается в розовое поле с сердечками
- Новые предметы: сердечки, розы, любовные письма, коробки конфет и гигантский торт
- Пройди 5 уровней с сердечками и получи дыру с сердечками. Только во время события, и она останется у тебя навсегда
</ru-RU>
<hi-IN>
Peelo में वैलेंटाइन डे! 💖

- 1 से 15 फ़रवरी: हर चौथा लेवल गुलाबी दिलों का मैदान
- निगलने के लिए नई चीज़ें: दिल, गुलाब, प्रेम पत्र, चॉकलेट के डिब्बे और एक विशाल दिल केक
- 5 दिल वाले लेवल जीतो और दिल वाला छेद पाओ। सिर्फ़ इवेंट के दौरान, और हमेशा तुम्हारा
</hi-IN>
<de-DE>
Valentinstag bei Peelo! 💖

- 1. bis 15. Februar: Jedes vierte Level wird zum rosa Herzchenfeld
- Neues zum Verschlucken: Herzen, Rosen, Liebesbriefe, Pralinenschachteln und eine riesige Herztorte
- Gewinne 5 Herz-Level und hol dir das Herzchen-Loch. Nur während des Events, und es bleibt für immer deins
</de-DE>
<fr-FR>
La Saint-Valentin arrive dans Peelo ! 💖

- Du 1er au 15 février, un niveau sur quatre devient un champ rose rempli de cœurs
- À avaler : des cœurs, des roses, des lettres d'amour, des boîtes de chocolats et un gâteau géant
- Gagne 5 niveaux à cœurs pour obtenir le trou à cœurs. Seulement pendant l'événement, et il est à toi pour toujours
</fr-FR>
```

Kalpler koleksiyonun sayısına (298) ve "hepsini bul"a girmiyor, yılbaşı
nesneleri gibi. Resim bölümleri (3, 23, 43) etkinlikte kalp çiziyor.

Aynı sürümde bir düzeltme: her bölüm sonunda üç WebGL bağlamı açılıp
bırakılmıyordu (`renderIcons`). Art arda kazanılan beş bölümde tarayıcı en
eski bağlamı, yani oyunun kendisini düşürüyordu; oyun duraklıyordu.

## 68 (1.21) — kısa 6. bölüm  *(31 Aralık'ta üretimde yayına girdi, %100)*

6. bölümün tahtası 26 sıradan 14'e indi, saati bollaştı (README, "31 Aralık:
6. bölüm kısaldı"). 29 yükleme öncesi ölçümün hepsi geçti, telefonda
denenmedi. Etkinlik satırı duruyor: 67'yi atlayan oyuncu onu da görsün.
Paketin kopyası: `paketler/fruithole-68-1.21.aab`. On dilde:

```
<en-US>
- Level 6 is shorter and easier to read: the whole spiral now fits on the first screen
- Coming February 1 to 15: Valentine's Day levels with hearts, roses and a hole you can only earn during the event 💖
</en-US>
<tr-TR>
- 6. bölüm kısaldı: sarmalın tamamı artık ilk ekranda görünüyor
- 1-15 Şubat'ta geliyor: kalpli, güllü Sevgililer Günü bölümleri ve yalnızca etkinlikte kazanılan bir delik 💖
</tr-TR>
<es-419>
- El nivel 6 es más corto y claro: ahora ves toda la espiral desde el principio
- Del 1 al 15 de febrero: niveles de San Valentín con corazones, rosas y un agujero que solo se gana durante el evento 💖
</es-419>
<es-ES>
- El nivel 6 es más corto y claro: ahora ves toda la espiral desde el principio
- Del 1 al 15 de febrero: niveles de San Valentín con corazones, rosas y un agujero que solo se gana durante el evento 💖
</es-ES>
<pt-BR>
- O nível 6 ficou mais curto e claro: agora você vê a espiral inteira desde o início
- De 1 a 15 de fevereiro: níveis de São Valentim com corações, rosas e um buraco que só dá para ganhar durante o evento 💖
</pt-BR>
<id>
- Level 6 lebih pendek dan jelas: seluruh spiral kini terlihat sejak awal
- 1-15 Februari: level Valentine dengan hati, mawar, dan lubang yang hanya bisa didapat selama acara 💖
</id>
<ru-RU>
- Уровень 6 стал короче и понятнее: вся спираль видна с самого начала
- С 1 по 15 февраля: уровни ко Дню святого Валентина с сердечками, розами и дырой, которую можно получить только во время события 💖
</ru-RU>
<hi-IN>
- लेवल 6 अब छोटा और साफ़ है: पूरा सर्पिल शुरू से ही दिखता है
- 1 से 15 फ़रवरी: दिलों और गुलाबों वाले वैलेंटाइन लेवल, और एक छेद जो सिर्फ़ इवेंट में मिलता है 💖
</hi-IN>
<de-DE>
- Level 6 ist kürzer und klarer: Die ganze Spirale ist jetzt von Anfang an zu sehen
- 1. bis 15. Februar: Valentinstag-Level mit Herzen, Rosen und einem Loch, das es nur während des Events gibt 💖
</de-DE>
<fr-FR>
- Le niveau 6 est plus court et plus lisible : toute la spirale est visible dès le début
- Du 1er au 15 février : des niveaux de Saint-Valentin avec des cœurs, des roses et un trou à gagner uniquement pendant l'événement 💖
</fr-FR>
```

## 70 (1.23) — oyun içi puan kartı  *(2 Ocak 2027: derlendi, 31/31 test geçti, gönderilmedi)*

Oyuncunun gördüğü tek fark: puan istemi artık Google'ın kendi kartı, oyundan
çıkmadan açılıyor. Kendi başına duyurulacak bir şey değil, o yüzden not olarak
**aşağıdaki 69'un metni aynen** kullanılıyor; etkinlik tarihleri hâlâ ileride.

## 69 (1.22) — Çiçek Günleri  *(1 Ocak 2027'de üretim incelemesine gönderildi, %100)*

Etkinlik telefonun tarihiyle **20 Mart**'ta açılıp **4 Nisan** gece yarısı
kapanıyor (`baharMi`). İnceleme birkaç gün sürebiliyor: **en geç 12 Mart'ta**
üretime gönderilmeli. Daha erken giderse zararı yok, tarih gelene kadar
oyunda görünmüyor. 1 Şubat'tan önce giden bir sürümün notuna Sevgililer
satırı da eklenmeli. Telefonda denenmedi. Paketin kopyası: `paketler/fruithole-69-1.22.aab`.
1 Ocak'ta içine gelmeyen oyuncunun 3. ve 7. gün haberi ve dönüş hediyesi de girdi. Sevgililer satırı eklendi; 500 sınırı için es, pt, ru ve fr'de "hata düzeltildi" satırı çıktı. On dilde:

```
<en-US>
Blossom Days are coming to Peelo! 🌸

- Coming February 1 to 15: Valentine's Day levels with hearts, roses and a hole you can only earn during the event 💖
- March 20 to April 4: every fourth level turns into a flower meadow
- New things to swallow: ladybugs, butterflies, bees, frogs and a giant blossom tree
- Win 5 blossom levels to earn the Blossom hole. It can only be earned during the event, and it's yours to keep
- Been away for 3 days or more? A gift is waiting
- Many bug fixes
</en-US>
<tr-TR>
Peelo'ya Çiçek Günleri geliyor! 🌸

- 1-15 Şubat'ta geliyor: kalpli, güllü Sevgililer Günü bölümleri ve yalnızca etkinlikte kazanılan bir delik 💖
- 20 Mart - 4 Nisan: her dört bölümden biri çiçekli bir çayır
- Yutacak yeni şeyler: uğur böcekleri, kelebekler, arılar, kurbağalar ve çiçek açmış dev bir ağaç
- 5 çiçekli bölüm kazan, Çiçekli delik senin olsun. Yalnızca etkinlikte kazanılıyor ve hep sende kalıyor
- 3 gün ya da daha uzun yoksan seni bir hediye bekliyor
- Birçok hata düzeltildi
</tr-TR>
<es-419>
¡Llegan los Días de flores a Peelo! 🌸

- Del 1 al 15 de febrero: niveles de San Valentín con corazones, rosas y un agujero que solo se gana durante el evento 💖
- Del 20 de marzo al 4 de abril, uno de cada cuatro niveles es un prado de flores
- Cosas nuevas que tragar: mariquitas, mariposas, abejas, ranas y un árbol gigante en flor
- Gana 5 niveles de flores y consigue el agujero de flores. Solo durante el evento, y es tuyo para siempre
- ¿3 días o más sin jugar? Te espera un regalo
</es-419>
<es-ES>
¡Llegan los Días de flores a Peelo! 🌸

- Del 1 al 15 de febrero: niveles de San Valentín con corazones, rosas y un agujero que solo se gana durante el evento 💖
- Del 20 de marzo al 4 de abril, uno de cada cuatro niveles es un prado de flores
- Cosas nuevas que tragar: mariquitas, mariposas, abejas, ranas y un árbol gigante en flor
- Gana 5 niveles de flores y consigue el agujero de flores. Solo durante el evento, y es tuyo para siempre
- ¿3 días o más sin jugar? Te espera un regalo
</es-ES>
<pt-BR>
Os Dias floridos chegam ao Peelo! 🌸

- De 1 a 15 de fevereiro: níveis de São Valentim com corações, rosas e um buraco que só dá para ganhar durante o evento 💖
- De 20 de março a 4 de abril, um em cada quatro níveis vira um campo de flores
- Novidades para engolir: joaninhas, borboletas, abelhas, sapos e uma árvore gigante em flor
- Vença 5 níveis de flores e ganhe o buraco de flores. Só durante o evento, e é seu para sempre
- Ficou 3 dias ou mais sem jogar? Um presente espera você
</pt-BR>
<id>
Hari Bunga hadir di Peelo! 🌸

- 1-15 Februari: level Valentine dengan hati, mawar, dan lubang yang hanya bisa didapat selama acara 💖
- 20 Maret-4 April: satu dari empat level menjadi padang bunga
- Hal baru untuk ditelan: kepik, kupu-kupu, lebah, katak, dan pohon bunga raksasa
- Menangkan 5 level bunga untuk mendapat lubang bunga. Hanya selama acara, dan jadi milikmu selamanya
- Tidak bermain 3 hari atau lebih? Ada hadiah menunggu
- Banyak perbaikan bug
</id>
<ru-RU>
Дни цветения в Peelo! 🌸

- С 1 по 15 февраля: уровни ко Дню святого Валентина с сердечками, розами и дырой, которую можно получить только во время события 💖
- С 20 марта по 4 апреля каждый четвёртый уровень превращается в цветочный луг
- Новые предметы: божьи коровки, бабочки, пчёлы, лягушки и гигантское цветущее дерево
- Пройди 5 уровней с цветочками и получи дыру с цветочками. Только во время события, и она останется у тебя навсегда
- Не играли 3 дня или больше? Вас ждёт подарок
</ru-RU>
<hi-IN>
Peelo में फूलों के दिन! 🌸

- 1 से 15 फ़रवरी: दिलों और गुलाबों वाले वैलेंटाइन लेवल, और एक छेद जो सिर्फ़ इवेंट में मिलता है 💖
- 20 मार्च से 4 अप्रैल: हर चौथा लेवल फूलों का मैदान
- निगलने के लिए नई चीज़ें: लेडीबग, तितलियाँ, मधुमक्खियाँ, मेंढक और फूलों वाला विशाल पेड़
- 5 फूल वाले लेवल जीतो और फूल वाला छेद पाओ। सिर्फ़ इवेंट के दौरान, और हमेशा तुम्हारा
- 3 दिन या ज़्यादा बाद लौटे? एक तोहफ़ा इंतज़ार कर रहा है
- कई गड़बड़ियाँ ठीक की गईं
</hi-IN>
<de-DE>
Blütentage bei Peelo! 🌸

- 1. bis 15. Februar: Valentinstag-Level mit Herzen, Rosen und einem Loch, das es nur während des Events gibt 💖
- 20. März bis 4. April: Jedes vierte Level wird zur Blumenwiese
- Neues zum Verschlucken: Marienkäfer, Schmetterlinge, Bienen, Frösche und ein riesiger Blütenbaum
- Gewinne 5 Blüten-Level und hol dir das Blüten-Loch. Nur während des Events, und es bleibt für immer deins
- 3 Tage oder länger weg? Ein Geschenk wartet
- Viele Fehler behoben
</de-DE>
<fr-FR>
Les Jours fleuris arrivent dans Peelo ! 🌸

- Du 1er au 15 février : niveaux de Saint-Valentin avec cœurs, roses et un trou à gagner uniquement pendant l'événement 💖
- Du 20 mars au 4 avril, un niveau sur quatre devient une prairie fleurie
- À avaler : coccinelles, papillons, abeilles, grenouilles et un arbre en fleurs géant
- Gagne 5 niveaux à fleurs pour obtenir le trou à fleurs. Seulement pendant l'événement, et il est à toi pour toujours
- Absent 3 jours ou plus ? Un cadeau t’attend
</fr-FR>
```
