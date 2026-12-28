# Kapalı test için testçi çağrısı — Slice Rush

## 20 Ekim 2026: 12 testçi doldu

Play Console'daki üretim sayfasında ilk iki madde üstü çizili:
kapalı test sürümü yayında, ve **en az 12 test kullanıcısı kaydoldu**.
Kalan tek madde "12 kullanıcıyla en az 14 gün" — yani 3 Kasım civarı.

Bundan sonrası korumak:

- **Tampon.** 12'de durmak riskli; değiş tokuşla gelenin bir kısmı
  birkaç gün sonra siliyor ve sayı 12'nin altına düşerse süre
  ilerlemiyor. Hedef 15-16.
- **Söz verilen testlere gerçekten gir.** Çıkışların bilinen sebebi
  bu: karşılık vermeyeni listeden atıyorlar.
- **Grup üyelerine dokunma.** Testçi listesi bir Google Grubu, üye
  çıkarmak testçi çıkarmak demek.
- **Yeni sürüm yüklemek sayacı sıfırlamıyor** ve iyi oluyor: yeni
  gelen kişinin gördüğü şey v1-2 değil, aradaki düzeltmelerin hepsini
  taşıyan sürüm olsun — kötü bir sürümü silen testçi sayacı düşürür.


Yapısı Fruit Hole'unkinin aynısı ve sebebi orada yazılı
(`fruithole/store/production-access.md` → "Ne yazılacak"): kısa,
İngilizce, ve karşıdakine ne yapacağını söyleyen.

**Metin 19 Ekim'de değişti: artık adres istemiyor, üç bağlantı
veriyor.** Eski hâli "bana Gmail adresini yolla, listeye ben eklerim"
diyordu ve gerekçesi doğruydu — kapalı testin katılma adresi listede
olmayan birinde açılmıyor. Ama 18 Ekim'de testçi listesi **Google
Grubu**'na çevrildi (`fenix-game-testers`), yani yabancı artık kendi
kendine listeye girebiliyor: gruba katılıyor, sonra opt-in çalışıyor.
Elle ekleme adımı ortadan kalktı, ve onunla birlikte "Kaan cevap
yazana kadar bekleyen kişi" de.

Uygulama kimliği: `com.kaancetinkaya.slicerush`

---

## r/alphaandbetausers

Başlık:

```
[Android] Slice Rush - a one-finger blade game, looking for closed testers
```

Gövde:

```
I've been building this on my own. A blade flies down a corridor and
the only thing you control is its height: slide your finger up and
down, cut everything it meets, and miss the bars.

The cut is real. Nothing is swapped for a pre-broken model — the object
is split at exactly the height the blade went through, so cutting near
the top of a melon gives you a cap and a bowl, and you cannot cut the
same melon the same way twice.

It is on Google Play's closed test, so there are three steps and they
have to be in this order:

1. Join the group: https://groups.google.com/g/fenix-game-testers
2. Opt in: https://play.google.com/apps/testing/com.kaancetinkaya.slicerush
3. Install: https://play.google.com/store/apps/details?id=com.kaancetinkaya.slicerush

Use the same Google account your phone's Play Store is signed in to —
with any other account step 2 just 404s, and that is where most people
give up.

I'm in the same boat, so it's mutual: drop your app's links in a
comment and I'll join your test today and actually open it a couple of
times.

What I actually need is people who get past level 12. That is where the
corridor starts asking real questions — a clamp with one narrow window,
then gates alternating floor and ceiling, then a mine sitting on the
line the fruit is running along. If something breaks, freezes or just
feels unfair, tell me which level.

Free, no signup, works offline.
```

**Reddit de karşılıklı.** Bu dosya bir ara "Reddit'te karşılık
beklenmiyor, oradakiler zaten testçi" diyordu; Kaan düzeltti ve o
thread'lerde olan o: r/alphaandbetausers'ın büyük kısmı aynı 12 kişi /
14 gün şartındaki geliştiriciler, yani Telegram'daki kuralın aynısı
orada da geçerli. Gönderi bunu açıkça söylüyor, çünkü söylemeyen
gönderi okunmuyor; ve söz verilen her teste **gerçekten** girilecek.

Takip tek listede, kanal ayırmadan: kime söz verildi, girildi mi.

## r/TestMyApp

Aynı metin, **ilk iki paragraf atılarak**. Orada oyunun ne olduğu değil,
testin ne istediği okunuyor.

## r/AndroidGaming

**Önce kenar çubuğundaki kuralları oku.** Çoğu büyük oyun alt forumu
kendi oyununu tanıtmayı ya tamamen yasaklıyor ya da haftanın belirli bir
gününe bağlıyor. Silinen gönderi + kısıtlanan hesap, oradan gelecek beş
kişiye değmez. İzin varsa metin yukarıdakinin aynısı.

---

## Telegram / karşılıklı test grupları — **iki test için birden**

Bu bölüm Motor Works'ü de kapsıyor: aynı kişi iki listeye birden
girebiliyor, yani tek mesajla iki sayaç birden dolar.

**Hangi kanal? Kayıtta yoktu, bir kez unutuldu.** Depoda bugüne kadar
yalnızca *"Telegram/Discord'da closed testing exchange grupları"* diye
bir **tür** yazılıydı; tek somut şey Fruit Hole'un listesine bağlı
`testers-community@googlegroups.com` ve o bir Google Grubu, Telegram
değil. Aranan kanalın adı hiçbir yere yazılmadığı için kayboldu — bu
dosya onun için var. Aday kanallar, 18 Ekim 2026'da arandı:

| Kanal | Durum |
|---|---|
| `testers-community@googlegroups.com` | **Zaten kullanılıyor** (Fruit Hole'un listesinde bağlı) |
| `t.me/console_testers` | Bir duyurudan geliyor ama duyuru ~923 günlük; yaşıyor mu belirsiz |
| `t.me/GooglePlay20Testers` | ~110 üye, kimin işlettiği doğrulanmadı |

### 2 Aralık 2026: yanlış oyun için çağrı atıldı ve geri alındı

Slice Rush'ın üretim başvurusu (1 Aralık) yine "daha fazla test" ile
döndü. Ama Play Console'da **"en az 12 test kullanıcısı kaydoldu"
maddesi işaretli**: Slice Rush'ın testçi eksiği yok, eksik olan kayıtlı
12 kişinin oyunu 14 gün boyunca **açması**. Bu ekran "iki oyuna da
testçi lazım" diye yanlış okundu ve Telegram'a Slice Rush çağrısı da
atıldı. Kaan durdurdu; o akşam atılan bütün mesajlar (Slice Rush ve
Motor Works) "herkes için sil" ile silindi. **Testçi aranan tek oyun
Motor Works.**

Gruplar hakkında o akşam öğrenilenler:

| Kanal | Ne görüldü |
|---|---|
| `t.me/console_testers` (~477 üye) | Kaan üye. Bağlantılı gönderiler duruyor. |
| `t.me/play_console_closed_testers` (~987 üye) | Kaan üye. Bağlantılı mesaj anında kayboldu, bağlantısız olan durdu: bağlantılar burada özel mesajda verilir. |
| `t.me/google_play_closed_testing` (~166 üye) | Kaan üye. Konulara ayrılmış; ücretsiz olan **"Test 4 Test"** bölümünde bağlantılı gönderiler duruyor. "Guaranteed Testers" bölümü **ücretli testçi satıyor**, dokunulmaz. |
| `t.me/testing_android` (~691 üye) | **Ücretli** (kurucu aylık abonelik istiyor) ve özel mesajı yasaklıyor. Katılınmadı. |
| "Android Closed Testing – Zero Scams Club" (36 üye) | Kaan üye. Bağlantılı gönderiler duruyor. |

Aynı akşam ikinci tur: 20 Ekim'den kalan **eski Slice Rush çağrıları
silindi** (Zero Scams'te çağrı + "Dm me guys", Test 4 Test'te çağrı) ve
yerine **yalnızca Motor Works** atıldı:

| Kanal | Gönderi |
|---|---|
| Zero Scams Club | üç bağlantılı Motor Works, 21:17 |
| google_play_closed_testing → Test 4 Test | üç bağlantılı Motor Works, 21:19 |
| console_testers | üç bağlantılı Motor Works, 21:21 |
| play_console_closed_testers | bağlantısız *"Test for test — Motor Works (idle car factory game), DM me"*, 21:22 |
| `t.me/GooglePlayClosedTesters` (~148 üye; yönetici ücretli testçi satıyor, üyeler karşılıklı yazıyor) | üç bağlantılı Motor Works, 21:30 |
| `t.me/googleplayclosedtest` (92 üye) | üç bağlantılı Motor Works, 21:31 |

console_testers'ta Kaan'ın Ekim'den kalma, oyun adı geçmeyen bir
"test 4 test" mesajı duruyor; grup içi aramada bulunamadığı için
silinmedi.

### 2-3 Aralık 2026: Motor Works 1'den 12'ye

Sayılar Play Console'un kontrol panelinden okundu ("An itibarıyla N test
kullanıcısı kayıtlı"): **1 → 5 → 7 → 9 → 10 → 11 → 12**. 12 olunca o
satır kayboldu ve "en az 12 test kullanıcısı kaydolsun" maddesinin
yanına onay işareti geldi; tam sayı artık gösterilmiyor. 14 günlük süre
3 Aralık'ta başladı, üretime en erken **~17 Aralık**.

Ne işe yaradı:

- Gruplardaki kısa mesaj **"test for test dm me"** (Kaan'ın isteği:
  oyun adı yok). Linkli mesajın olduğu grupta "dm me" yalnızca kısa
  mesaja yazıldı, ikisine birden değil.
- Asıl getiren şey **DM**: gruplarda test linki atan, "dm me" ya da
  "test for test" yazan herkese tek mesajda üç bağlantı (gruba katıl,
  testçi ol, indir). İki turda ~25 kişiye gitti.
- Önceden Slice Rush ya da Fruit Hole için konuşulmuş kişilere "Slice
  Rush doldu / yeni bir oyunum daha var" diye Motor Works atıldı.
- `t.me/googleplaytestrs` (204 üye) yeni eklendi; Kaan üyeydi, hiç
  yazılmamıştı.

Ne işe yaramadı / dikkat:

- **Yabancıya DM'lerin yaklaşık üçte biri gitmiyor** (mesajda hata
  işareti). Hesapta kısıt yok — `@SpamBot` "no limits" dedi; karşı
  taraf yabancıdan mesajı kapatmış. Gruplarda başkaları da "Telegram is
  blocking it" yazıyor. Gitmeyen mesaj yalnız bizim ekranda kalır.
- Atlananlar: para karşılığı testçi satanlar ("5 dollar", "I provide
  20 testers"), **puan/yorum değişimi** isteyenler (Play kuralına
  aykırı), kanal/platform reklamı yapanlar, DevTest Hub gibi bir bota
  yönlendirenler (bot açılmadı, "direkt yapalım" denip bağlantılar
  atıldı).
- E-posta isteyene Kaan'ın adresi verilmedi: Motor Works'te testçi
  Google Grubu üzerinden giriyor, e-posta gerekmiyor.
- Telegram Web'i Kaan aynı anda kullanınca tıklamalar yanlış sohbete
  düşüyor. Sohbeti `appImManager.setInnerPeer({peerId})` ile açıp
  başlığı ve taslağı okumadan göndermemek gerekiyor.

Karşılığını verme borcu Kaan'da: değiş tokuş yapılanların oyunları
telefona kurulacak ve 14 gün silinmeyecek (Enes / FLIP DUEL, "." / My
Perfect Mall, Tsunami / Cat Runner ve link atan diğerleri). Silinirse
karşı taraf da Motor Works'ü siler ve sayı 12'nin altına düşer.

Girmeden önce bakılacak şey: **üyeler gerçek insan mı.** Bu gruplar için
dile getirilen asıl risk bot ağları, ve sahte etkileşim yakalanırsa
ceza uygulamaya değil **geliştirici hesabına** yazılıyor. (Uyarıyı dile
getirenlerin bir kısmı ücretli testçi satan siteler, yani tek taraflı
bir kaynak — ama risk yine de gerçek.)

Uyarı önce: "closed testing exchange" grupları on iki kişiyi hızlı
buluyor ama gelen kişi oyunu **oynamıyor** — kurup bırakıyor. Google'ın
istediği şey gerçek test ve üretim başvurusunda "testçileri nasıl
buldun" diye soruluyor; sahte görünen bir test doğrudan ret sebebi. Bu
kanal kullanılacaksa dürüstçe ve **tek başına değil** kullanılır:
tanıdıklar + TikTok ile karıştır, hepsi buradan gelmesin.

```
Hi — I have two Android games in Google Play closed testing and I need
the 12 testers / 14 days. Happy to join yours back the same day.

  • Slice Rush — one-finger blade game, you set the blade's height and
    cut everything it meets
  • Motor Works — idle car factory, the puzzle is finding the station
    everything else is waiting on

Send me the Gmail address your phone's Play Store is signed in to and
say which one (or both) and I'll add you tonight.

One ask, and I mean it: please actually open it a couple of times
rather than installing and deleting. Google asks how the testers were
found and a test where nobody played reads as exactly that.
```

## Değiş tokuş grubunun kendi biçimi — üç bağlantı

Bu gruplarda herkes aynı kalıbı atıyor ve kalıba uymayan gönderi
okunmuyor. Üç satır, bu sırayla:

```
Join the authorized Google Group: https://groups.google.com/g/<grup-adı>
Opt in: https://play.google.com/apps/testing/<paket>
Install from Google Play with the same Google account: https://play.google.com/store/apps/details?id=<paket>
```

**Üçü de gerekiyor ve sırası önemli.** Sebebi bu dosyanın başka yerinde
zaten yazılı: kapalı testin katılma bağlantısı **listede olmayan birinde
açılmıyor**. Grup o yüzden birinci satırda — yabancı önce gruba
katılıyor, listeye böyle giriyor, ve ancak ondan sonra opt-in
bağlantısı onda çalışıyor. Grubu atlayıp doğrudan opt-in atmak, karşı
tarafa kapalı bir kapı göstermek demek; o kişi bir daha denemiyor ve
grupta itibarın gidiyor.

### Kurulum — 18 Ekim 2026'da yapıldı

Üç oyun da **tek grubu** paylaşıyor:
`fenix-game-testers@googlegroups.com` (grup adı "fenix game", 19 üye).
Ayrı grup kurulmadı; Play Console aynı grup adresini birden çok
uygulamanın testçi listesine kabul ediyor.

Slice Rush ve Motor Works'te yapılan: Kapalı test → **Kanalı yönet** →
Test kullanıcıları → radyo **"Google Gruplar"** → grup adresi → kaydet.
İkisi de önce "E-posta listeleri" kipindeydi ve o kiple değiş tokuş
kalıbı çalışmıyor: yabancı bir e-posta listesine **katılamaz**, ve
grubu bir e-posta listesinin *içine* adres olarak koymak da aynı şey
değil (Console onu tek bir adres sayıyor). Sayfadaki not bunu kendisi
söylüyor: *"Sadece belirlediğiniz Google Grupların üyeleri testinize
katılabilirler."*

Testçiler sekmesindeki iki bağlantıdan kaydolma olanı **"Web'de
katılın"** altında; "Android'de katılın" altındaki mağaza bağlantısı.

### Yapıştırılacak metin — Slice Rush

```
Hi developers, I need 12 testers for my game and I will do the same for
yours — drop your links and I'll join today.

Slice Rush — a one-finger blade game: you set the blade's height, it
cuts everything it meets, and you miss the bars.

Join the authorized Google Group: https://groups.google.com/g/fenix-game-testers
Opt in: https://play.google.com/apps/testing/com.kaancetinkaya.slicerush
Install from Google Play with the same Google account: https://play.google.com/store/apps/details?id=com.kaancetinkaya.slicerush

Please join and I will do the same for your app.
```

### Motor Works

Aynı kalıp, ikinci satır ve bağlantılar değişiyor:

```
Motor Works — an idle car factory: four stations in a chain, and the
whole game is finding the one everything else is waiting on.

Join the authorized Google Group: https://groups.google.com/g/fenix-game-testers
Opt in: https://play.google.com/apps/testing/com.kaancetinkaya.motorworks
Install from Google Play with the same Google account: https://play.google.com/store/apps/details?id=com.kaancetinkaya.motorworks
```

İkisini tek gönderide birleştirme: gruplar tek uygulamalık gönderi
okumaya alışık, iki oyunlu bir gönderide ikincisi atlanıyor. Ayrı ayrı
at, araya biraz zaman koy.

### Karşılığını gerçekten ver

"I will do the same for your app" bir nezaket cümlesi değil, grubun tek
kuralı. Vermeyen atılıyor, ve atılmadan önce senin opt-in'lerinden
çıkılıyor — yani 14 günlük sayaç sıfırlanıyor. Kaç kişiye söz
verdiysen o kadarına gir.

Not: o gruplarda **t.me bağlantısı yasak** (bot otomatik siliyor).
Yukarıdaki üç bağlantının üçü de google.com, sorun çıkmıyor.

## Sorun bildiren birine ne söylenecek

Testçinin elinden gelen tek şey "bir şey oldu" cümlesi ve o cümleyle
geriye hiçbir sayı kalmıyor. İki oyunda da gizli bir teşhis ekranı var,
ve ona yollanacak tek cümle bu:

```
If anything breaks: on the main menu, tap the small version number in
the bottom-left corner five times quickly. A screen of numbers opens —
hit Copy and paste it to me. It tells me your build, your save and the
last errors, and nothing else.
```

Motor Works'te yazı menünün altında ortada, Slice Rush'ta sol alt
köşede; ikisinde de beş **hızlı** dokunuş gerekiyor (araları 1.2
saniyeyi geçerse sayaç sıfırlanıyor).

## Türkçe tanıdıklara

```
Selam, iki Android oyunum Google'ın kapalı testinde ve şartı 12 kişi,
14 gün. Yapman gereken: linkten test kullanıcısı ol, oyunu indir, bir
iki kez aç. Para yok, kayıt yok, internet bile gerekmiyor.

Bana telefonundaki Play Store'un Gmail adresini yollar mısın? Başka bir
adres olursa link sende açılmıyor — en sık buradan patlıyor.

Hangisini istersen: bıçaklı olan (Slice Rush) ya da fabrika olan
(Motor Works). İkisi de olur.
```

## 7 Kasım: üretim başvurusu reddedildi — "daha fazla test"

Başvuru 7 Kasım (Cumartesi) 05:08'de incelendi: *"üretim kanalına
erişebilmeniz için oyununuzun daha fazla test edilmesi gerekiyor."* Yeni
şart: **inceleme tarihinden itibaren** 12 testçiyle 14 gün daha kapalı
test. 9 Kasım'da sayaç "12 test kullanıcısı kesintisiz olarak 2 gündür
kayıtlı" diyor; en erken yeniden başvuru **21 Kasım**.

(Bu ekran önce Motor Works'ün sanıldı ve not onun dosyasına yazılıp geri
alındı. Motor Works'ün başvurusunun cevabı ayrıca bakılacak.)

Sebep Play'in cevabında yazmıyor. Elimizdeki iki sayı:

- 5 Kasım, son 28 gün: 10 edinme, **9 ilk açılış**, 10 aylık etkin
  cihaz. Kayıtlıların çoğu oyunu en az bir kez açmış — yani "kimse
  açmadı" sebebi burada geçerli değil.
- Sayılan 14 günde (20 Ekim'de 12 testçiye ulaşıldı) **güncelleme
  yüklenmedi**. Son sürüm 3 (1.0), 15 Ekim 21:03'te alpha'ya çıkmış —
  Play Console'dan görüldü, 9 Kasım; `app-version.json` bunu bilmiyordu
  ve 3'ü yüklenmemiş sanıyordu, düzeltildi (sıradaki kod 4). Başvuru
  formu "testçi geri bildirimiyle neyi değiştirdiniz" diye soruyor.

Açılış yetiyor gibi görünüyor ama **tekrar** açılış bilinmiyor; 14 gün
boyunca oynanıp oynanmadığı bu sayılardan çıkmıyor. Bu 14 günde:

1. Testçilere oyunu birkaç gün aralıkla açıp oynamalarını isteyen mesaj.
2. Test içinde bir güncelleme: versionCode 4. 15 Ekim'den beri girenler
   (teşhis ekranı, sürüm etiketinin GOALS'tan taşınması, geri tuşu)
   onun içinde.
3. Başvuru cevaplarında güncellemenin neyi değiştirdiği somut yazılır.

### 9 Kasım: "Kullanıcı sayısını artırın" sayfası, son 28 gün (12 Eki - 8 Kas)

| | |
|---|---|
| cihaz gösterimi | 18 (+%20) |
| cihaz edinme | 10 |
| cihaz ilk açılış | 11 |
| aylık etkin cihaz | 12 (+%20) |
| **7 gün cihazı elde tutma** | **1** |

Grafikler (gözle okundu): edinme ve ilk açılış **20 Ekim civarında**
tek bir sıçrama (~5), sonra bir iki tane. Günlük etkin cihaz o gün ~6,
bir hafta boyunca ~2, sonra 0-1; Kasım başında kısa bir ~2, 8 Kasım'a
doğru yine sıfır. Yani testçiler oyunu **bir kez** açmış, ikinci haftada
neredeyse kimse dönmemiş, yedi gün kalan **tek** cihaz.

Bu, yukarıdaki "açılış yetiyor gibi görünüyor ama tekrar açılış
bilinmiyor" sorusunun cevabı: tekrar açılış yok. Ret sebebi büyük
ihtimalle bu, güncelleme eksikliğiyle birlikte. Yeni 14 günde ölçü bu
grafik: günlük etkin cihaz her gün en az birkaç olmalı.

## 16 Aralık: başvurudan önce "oyunu aç" mesajı

Son 28 günde Slice Rush'ı açan cihaz **3**. Testçi kayıtlı, oyun açılmıyor;
iki ret de büyük ihtimalle bundan. Başvuru 17 Aralık'ta (Kaan: "hemen
gönder"). Bu mesaj yeni testçi aramıyor, **kayıtlı olanlardan** oyunu
açmalarını istiyor. Kaan atıyor; kimlere, onun kararı.

Yabancı testçilere (Telegram'da karşılıklı test yapılanlar):

```
Hey! Thanks again for testing Slice Rush 🙏 Google is reviewing it for
release tomorrow and it looks at whether testers actually play. Could
you open it today or tomorrow and play a few levels? Takes 2 minutes.
https://play.google.com/store/apps/details?id=com.kaancetinkaya.slicerush
Happy to do the same for your app anytime — just send the link.
```

Türkçe tanıdıklara:

```
Selam! Slice Rush'ı test ettiğin için tekrar sağ ol 🙏 Google yarın
yayına alıp almayacağına bakıyor ve testçilerin oyunu gerçekten açıp
açmadığına bakıyor. Bugün ya da yarın bir açıp birkaç bölüm oynar
mısın? 2 dakika sürer.
https://play.google.com/store/apps/details?id=com.kaancetinkaya.slicerush
```

Neye dikkat: bağlantı **mağaza sayfası**, testçi zaten kayıtlı. Puan ya
da yorum istenmiyor (Play kuralına aykırı, "puan değişimi" isteyenler
yukarıda atlananlar arasında).

## 21 Aralık: dördüncü başvurudan önce **oynayan** testçi çağrısı

Üç ret, tek sebep: 12 kişi kayıtlı, son 28 günde oyunu açan cihaz 3.
Liste dolu ama ölü. Sayaç 17 Aralık'tan beri yeniden işliyor, düğme ~1
Ocak'ta açılıyor. Bu çağrı yeni kişileri **eskileri silmeden ekliyor**:
grup üyesi çıkarılmıyor, 12'nin altına düşülmüyor, sayaç sıfırlanmıyor;
yalnızca etkin cihaz sayısı artıyor. Hedef: başvuru gününe kadar 5-10
yeni ve **gerçekten açan** kişi.

Eski çağrılardan farkı tek şey ve metnin kalbi o: **bir kez kurup
kapatmak yetmiyor, birkaç farklı gün açmak gerekiyor.** Bunu açıkça
istemeyen çağrı, Slice Rush'ın bugünkü listesini üretti. Karşılık da
aynı ölçüde: söz verilen uygulamaları biz de birkaç gün açıyoruz.

Bağlantılar ve grup değişmedi (`fenix-game-testers`). Kaan paylaşıyor;
Claude hiçbir yere göndermiyor.

### Değiş tokuş grupları (Telegram) — grubun kendi kalıbında

```
Hi developers! Looking for a few testers who will actually open the game
on 3-4 different days this week — and I'll do exactly the same for your
app, not just install it. Drop your links and I'll join today.

Slice Rush — a one-finger blade game: you set the blade's height, it
cuts everything it meets, and you miss the bars. Snowy night levels
until Jan 7, and it's in 9 languages.

Join the authorized Google Group: https://groups.google.com/g/fenix-game-testers
Opt in: https://play.google.com/apps/testing/com.kaancetinkaya.slicerush
Install from Google Play with the same Google account: https://play.google.com/store/apps/details?id=com.kaancetinkaya.slicerush

Please join and I will do the same for your app.
```

(t.me bağlantısı koyma, bot siliyor; üç bağlantı da google.com.)

### r/alphaandbetausers

Başlık:

```
[Android] Slice Rush - one-finger blade game, looking for testers who'll open it a few times this week
```

Gövde:

```
Slice Rush is a small one-finger game I'm building on my own. A blade
flies down a corridor and the only thing you control is its height:
slide your finger up and down, cut everything it meets, miss the bars.
The cut is real — fruit is split exactly where the blade passes.

It's on Google Play's closed test, and Google has turned it down for
release three times for the same reason: testers installed it once and
never came back. So this time I'm asking for something specific: open
it on 3-4 different days over the next week, even for a couple of
minutes. That's the whole ask.

Three steps, in this order, with the Google account your phone's Play
Store uses (any other account makes step 2 a 404):

1. Join the group: https://groups.google.com/g/fenix-game-testers
2. Opt in: https://play.google.com/apps/testing/com.kaancetinkaya.slicerush
3. Install: https://play.google.com/store/apps/details?id=com.kaancetinkaya.slicerush

It's mutual: drop your app's links in a comment and I'll join today and
open it on several days too, not just once.

Free, no signup, works offline, 9 languages, snowy night levels until
January 7.
```

"Google üç kez reddetti" cümlesi bilerek orada: aynı durumdaki
geliştiriciler için ne istediğini en kısa anlatan şey bu, ve doğru.

### Takip

- Söz verilen her uygulamayı **birkaç gün** aç — biz ne istiyorsak onu
  ver; vermeyen atılıyor ve opt-in'lerinden çıkılıyor.
- Başvurudan önce (~29-31 Aralık) Claude "Kullanıcı sayısını artırın"
  sayfasında aylık etkin cihaza bakar. 3'ten belirgin yukarı çıkmadıysa
  başvuruyu birkaç gün ertelemek, dördüncü reddi yemekten iyi: her ret
  sayacı 14 gün geri atıyor.

## 28 Aralık: dördüncü başvurudan önce "oyunu aç" mesajı

Düğme ~1 Ocak'ta açılıyor. Mesaj **kayıtlı testçilere**; yeni testçi
aramıyor, puan ya da yorum istemiyor. Kaan atıyor. Üç küçük iş veriyor,
çünkü "bir aç" denince bir kez açılıp kapatılıyordu.

Yabancı testçilere:

```
Hey! Thanks for testing Slice Rush 🙏 There's a new build with fairer levels.
Could you open it on 2-3 different days this week? A couple of minutes is
plenty. Three things I'd love your honest take on:
1) today's Daily Challenge
2) the furthest level you reach: does it feel fair?
3) anything that looks broken or confusing
Just reply here, one line is fine.
https://play.google.com/store/apps/details?id=com.kaancetinkaya.slicerush
Send me your app too and I'll open it on several days as well.
```

Türkçe tanıdıklara:

```
Selam! Slice Rush'ı test ettiğin için sağ ol 🙏 Yeni sürüm geldi, bölümler
daha adil. Bu hafta 2-3 ayrı gün açıp birkaç dakika oynar mısın? Üç şeye bak:
1) günün parkuru
2) vardığın en ileri bölüm: haksız geliyor mu?
3) bozuk ya da kafa karıştıran bir şey
Buraya tek satır yazman yeter.
https://play.google.com/store/apps/details?id=com.kaancetinkaya.slicerush
```

Gelen cevap başvuru formuna **olduğu gibi** işlenir; gelmeyen cevap
gelmiş gibi yazılmaz.
