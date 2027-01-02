# Analitik (Firebase Analytics)

Üç oyunda da (Fruit Hole, Slice Rush, Motor Works) Firebase Analytics var.
Oyun kodu hazır; çalışması için **bir kez** Firebase'de proje açıp
`google-services.json` dosyasını depo köküne koymak gerekiyor. O dosya
olmadan Play'e gidecek paket (`release:` / `aab:`) bilerek **derlenmiyor**:
eklenti dosyasız da derleniyor ve uygulama açılıyor, yalnızca hiçbir olay
hiçbir yere gitmiyor — ve bu haftalar sonra panelde sıfır görülerek
anlaşılırdı. `apk:` ve `dev:` dosyasız da derleniyor.

Hole'da (kök `index.html`) analitik yok.

## 1. Firebase kurulumu (bir kez, ~15 dakika)

Üç oyun **tek bir Firebase projesinde**. Her oyun Firebase'de ayrı bir
uygulama (ayrı veri akışı), yani raporlar oyun oyun ayrılıyor; ama
`google-services.json` tek dosya ve üçüne birden gidiyor.

1. <https://console.firebase.google.com> → Google hesabınla gir →
   **Proje oluştur** (Create a project).
2. Ad: `Peelo Games` (istediğin olur). Devam.
3. **Google Analytics'i etkinleştir** açık kalsın. Devam.
4. Analytics hesabı: **Default Account for Firebase** (ya da yeni hesap).
   Analytics konumu: **Türkiye**. Kutuları işaretle → **Proje oluştur**.
5. Proje açılınca sol üstte ⚙️ → **Proje ayarları** → **Genel** sekmesi →
   aşağıda **Uygulama ekle** → **Android** simgesi.
6. Paket adı: `com.kaancetinkaya.fruithole`, takma ad: `Fruit Hole`.
   SHA-1 **boş** kalsın. **Uygulamayı kaydet**.
   - "google-services.json'ı indir" adımında **indirme**, İleri de (en
     sonda bir kez indireceğiz).
   - "Firebase SDK ekle" adımı zaten yapıldı: İleri → **Konsola devam et**.
7. 5-6'yı şu beş paket adı için tekrarla (toplam **altı** uygulama):

   | Paket adı | Takma ad |
   |---|---|
   | `com.kaancetinkaya.fruithole` | Fruit Hole |
   | `com.kaancetinkaya.fruithole.dev` | Fruit Hole DEV |
   | `com.kaancetinkaya.slicerush` | Slice Rush |
   | `com.kaancetinkaya.slicerush.dev` | Slice Rush DEV |
   | `com.kaancetinkaya.motorworks` | Motor Works |
   | `com.kaancetinkaya.motorworks.dev` | Motor Works DEV |

   `.dev` olanlar `npm run dev:<oyun>` ile telefona kurulan yan sürüm.
   Firebase'in Gradle eklentisi paket adı dosyada yoksa derlemeyi
   düşürüyor, o yüzden onlar da kayıtlı olmalı. (Eksikse `patch-manifest`
   hangisinin eksik olduğunu yazıp duruyor.)
8. Altısı bitince: **Proje ayarları → Genel** → altı uygulamadan herhangi
   birine tıkla → **google-services.json** indir. Son indirilen dosya
   altısını birden içeriyor.
9. Dosyayı depo köküne taşı (adı tam olarak `google-services.json`
   olmalı; tarayıcı `google-services (1).json` yaptıysa düzelt):

   ```
   cd C:\Users\HP\holegame
   Move-Item $env:USERPROFILE\Downloads\google-services.json .\google-services.json
   ```

   Dosya `.gitignore`'da, depoya girmiyor (depo herkese açık). Kaybolursa
   8. adımdan yeniden indirilir.
10. **Veri saklama süresi**: varsayılanı 2 ay, D7 ve aylık karşılaştırma
    için kısa. <https://analytics.google.com> → sol altta ⚙️ **Yönetici** →
    **Veri toplama ve değiştirme** → **Veri saklama** → **14 ay** → Kaydet.
11. **Özel boyutlar** (raporda "hangi bölüm" diye bölebilmek için):
    aynı Yönetici ekranında **Veri görüntüleme → Özel tanımlar → Özel
    boyut oluştur**. Kapsam **Etkinlik**, her biri için "Etkinlik
    parametresi" aynı ad:
    `level`, `mode`, `success`, `reason`, `where`, `ok`, `product`,
    `branch`, `step`. (Eklendikten sonra gelen veride görünüyor, geriye
    dönük değil.)

## 2. Derleme

```
cd C:\Users\HP\holegame
git pull
npm install
npm run release:fruithole
```

`npm install` şart: yeni eklenti (`@capacitor-firebase/analytics`)
`node_modules`'a girmezse derlemeye de girmez. Çıktıda şu satırı ara:

```
google-services.json kopyalandı -> android-fruithole/app (analitik açık)
```

Diğer ikisi aynı şekilde: `npm run release:slicer`, `npm run release:tycoon`.

Bilerek analitiksiz bir paket gerekirse (Firebase kurulmadan acil bir
düzeltme gibi):

```
cd C:\Users\HP\holegame
$env:ANALITIKSIZ=1
npm run release:fruithole
```

## 3. Çalıştığını görmek

- **Telefonda**: teşhis perdesinde (sürüm yazısına beş dokunuş) yeni
  **ANALİTİK** bölümü: `Firebase: evet/var`, bu açılışta kaç olay gittiği,
  son olayın adı ve varsa son hata.
- **Firebase'de**: Analytics → **Gerçek zamanlı** (Realtime). Bir bölüm
  oynadıktan birkaç dakika sonra `level_start` / `level_end` görünür.
  Günlük raporlar 24 saate kadar gecikiyor.
- **Testler**: `holeanalitik`, `slanalitik`, `tyanalitik` (her biri
  10-60 saniye) olayların doğru anda doğru parametreyle gittiğini ölçüyor;
  `npm test` ve `npm run test:fruithole` içinde.

## 4. Nereye bakılır

- **D1 / D7 geri dönüş**: Firebase → Analytics → **Elde tutma**
  (Retention), ya da GA4 → Raporlar → Elde tutma. `first_open` ve oturum
  olaylarını Firebase kendisi sayıyor, oyunun bir şey göndermesi gerekmiyor.
  Oyun oyun bakmak için üstteki filtreden uygulamayı (veri akışını) seç.
- **Hangi bölümde bırakıyorlar**: GA4 → **Keşfet** → **Hunilik keşif**
  (Funnel exploration). Adımlar `level_end` + `level = 1`, `level = 2`, …
  ya da **Olaylar** → `level_end` → `level` ve `success` boyutlarına göre.
  Kaybedilen ama yeniden denenmeyen bölüm: `level_end success=0`
  sonrası `level_start` gelmeyen oyuncular.
- **Reklam**: `ad_rewarded` → `where` ve `ok` boyutları: hangi teklif kaç
  kez açılmış, kaçında ödül verilmiş (`ok=0` reklam yüklenemedi ya da
  yarıda kapandı).
- **Satın alma**: Play kendi `in_app_purchase` olayını gelirle birlikte
  yazıyor; oyunun `iap_purchase`'ı aynı alımı oyunun anıyla (bölüm, şube)
  bağlıyor. `iap_cancel` satın alma ekranından vazgeçenler.

## 5. Olaylar

Parametre değerleri sayı ya da kısa metin; Firebase boolean kabul etmiyor,
evet/hayır `1`/`0`.

**Özel boyut olan alan Google'a metin gitmeli.** GA4, uygulamadan gelen tam
sayıyı özel boyuta almıyor ve raporda "(not set)" yazıyor (metrikler
etkilenmiyor). 16-23 Aralık verisinde `level`, `success` ve `step` bu yüzden
her olayda boş; o kayıtlar geri gelmiyor. Fruit Hole 62, Slice Rush 9 ve Motor Works 12'den itibaren
`_FA_BOYUT` listesindeki alanlar metne çevriliyor. Yeni bir sayısal alanı
özel boyut yaparsan o listeye de ekle.

### Fruit Hole

| Olay | Ne zaman | Parametreler |
|---|---|---|
| `level_start` | Bölüm başladı (yeniden deneme dahil) | `level`, `mode` (`story`/`daily`), `try` |
| `first_move` | İlk açılışta kendiliğinden başlayan bölümde oyuncu deliği ilk kez oynattı (Fruit Hole 63'ten itibaren) | `level` |
| `level_end` | Bölüm bitti | `level`, `mode`, `success`, `stars`, `reason` (`time`/`stuck`), `revived`, günlükte `score`; hikâyede geçince ve süre bitince `time_given`, `time_used` (sn), `time_pct` (bulmacada yok) |
| `rate_ask` | Play'in puan kartı istendi (70'ten itibaren; gösterildiği ya da puan verildiği bilinmiyor) | `level` (biten bölüm), `mode`, `count` |
| `ad_rewarded` | Ödüllü reklam teklifi | `where` (`revive` ya da düğme kimliği), `ok`, `level` |
| `ad_interstitial` | Geçiş reklamı gösterildi | `level` |
| `iap_purchase` / `iap_cancel` | Satın alma | `product`, `level` |
| `event_skin` | Etkinlik kaplaması kazanıldı (Sevgililer Günü ya da Çiçek Günleri, beşinci etkinlik bölümü) | `where` (`valentine`/`blossom`), `level` |
| `return_gift` | Üç gün ve daha uzun aradan sonra dönüş hediyesi alındı (69'dan itibaren) | `days` (kaç gündür yoktu), `level` |
| `cross_promo` | Menü → Oyunlar'da öteki oyunun **İndir**'ine basıldı | `game` (`slicerush`/`motorworks`), `level` |

**`level_start` ilk açılışta artık "oyuncu başladı" demek değil (24 Aralık).**
Bölüm geçmemiş oyuncuda oyun doğrudan ilk bölümle açılıyor ve olay dokunuş
olmadan gidiyor, yalnızca bakıp çıkan için de. Oynamaya başlayanı
`first_move` sayıyor: `first_open` → `first_move` → `level_end`.

**Saat alanları (16 Aralık, Fruit Hole 61'den itibaren).** `holesaat` bot
oynayarak "saat gereğinin 3.3 katı" diyor ve süreyi kısma kararı Kaan'ın.
Bu alanlar o kararı gerçek oyuncularla vermek için: `time_pct` saatin
yüzde kaçının kullanıldığı (canlanmadan sonrası dahil, yani süre bitince
100'ü geçebilir). Bakılacak: `success=1` bölümlerde `time_pct` dağılımı,
bölüm aralığına göre. Oyuncuların çoğu %30'un altında bitiriyorsa saat
gerçekten bol; %70'in üstündeyse bot yanılıyor. Raporda görmek için
Firebase → Analytics → Özel tanımlar'da `time_pct` ve `time_used` özel
**metrik** olarak kaydedilmeli (kaydedilmeden önce gelen değerler raporlara
geriye dönük girmez — sürümle aynı gün kaydet). Ölçümü
`scratchpad/holeanalitik.mjs` 1b; sayaç bozulunca düşüyor.

### Slice Rush

| Olay | Ne zaman | Parametreler |
|---|---|---|
| `level_start` | Bölüm başladı | `level`, `mode` (`story`/`daily`), `max` (ulaşılan en ileri bölüm) |
| `level_end` | Geçti ya da çarptı | `level`, `mode`, `success`, `revived`, `cut_pct`, kaybedince `reason` (`bar`/`mine`), biten günün parkurunda `score` (0-10.000) |
| `board_open` | Liderlik tablosuna dokunuldu | `ok` (tablo açıldı mı) |
| `first_move` | İlk açılışta kendiliğinden başlayan 1. bölümde oyuncu parmağını ilk kez kaydırdı (Slice Rush 14'ten itibaren; `level_start` o açılışta dokunmadan gidiyor) | `level` |
| `level_quit` | Duraklatıp menüye çıktı | `level`, `mode`, `cut_pct` |
| `ad_rewarded` | `revive` ya da `double` | `where`, `ok`, `level` |
| `ad_free` | Reklamları kaldırmış oyuncu ödülü videosuz aldı; `where: revive_new` ise ilk üç bölümde herkese reklamsız devam | `where`, `level` |
| `iap_purchase` / `iap_cancel` | Satın alma (`iap_cancel` hata ve bekleyen ödemeyi de sayıyor) | `product`, `level` (en ileri bölüm) |
| `blade_buy` | Parayla bıçak alındı | `blade`, `price`, `level` |
| `rate_ask` | Play'den puan kartı istendi (gösterildiği ya da puan verildiği bilinmiyor) | `level`, `mode`, `count` |
| `look_wear` | Koleksiyondan görünüm takıldı | `look`, `level` |
| `daily_claim` | Günlük ödül alındı | `day` (kaçıncı ayrı gün, 1-7; metin, raporda görmek için özel boyut açılmalı), `level` |
| `return_gift` | Üç gün ve daha uzun aradan sonra dönüş hediyesi alındı (16'dan itibaren) | `days` (kaç gündür ödül almamıştı), `level` |

Bölüm hunisine bakarken `mode = story` süz: günün parkurunda `level`
oyuncunun bölümü değil, o günün zorluğu (4-10).

### Motor Works

Bölüm yok; ilerleme istasyon seviyeleri ve şubeler.

| Olay | Ne zaman | Parametreler |
|---|---|---|
| `tutorial_step` / `tutorial_complete` | Öğreticinin adımı geçildi | `step` |
| `first_shipment` | İlk araba sevk edildi, hediye ödendi (yalnız yeni oyuncu) | yok |
| `level_up` | Seviyeler toplamı her 25'i geçince | `level` (25, 50, …), `branch` |
| `manager_hire` | Müdür alındı | `station`, `branch` |
| `order_start` | Sipariş kamyonuna dokunuldu | `branch` |
| `order_end` | Sipariş bitti ya da süresi doldu | `ok` (1 yetişti, 0 yetişmedi), `branch` |
| `race_start` | Hafta sonu yarışı başlatıldı | `branch` |
| `race_end` | Yarış bitti | `ok` (1 birinci oldu), `place` (1-4, metin; raporda görmek için özel boyut açılmalı), `branch` |
| `prestige` | Yeni şube açıldı | `branch`, `points` |
| `goal_claim` / `daily_task_claim` | Ödül alındı | `goal` / `task` |
| `offline_return` | Yokluktan dönüş ekranı | `minutes`, `capped` (tavana değdi mi), `branch` |
| `return_gift` | İki gün ve daha uzun aradan sonra dönüş hediyesi alındı | `days` (2-7), `branch` |
| `ad_rewarded` | `boost` ya da `offline_double` | `where`, `ok`, `branch` |
| `iap_purchase` / `iap_cancel` | Satın alma | `product`, `branch` |

**Not:** çarpan/süresi biten bir bölümde canlanma teklif edilip kabul
edilirse aynı bölüm iki `level_end` üretebilir (ilki `revived=0`, ikincisi
`revived=1`). Bölümün kesin sonucu için son `level_end`'e bak; "kaç kez
öldü" için hepsini say.

## 6. Gizlilik ve Play Data Safety

Gizlilik sayfaları (`docs/privacy*.html`) güncellendi: yeni 3. bölüm
"Usage statistics (Google Analytics for Firebase)". Sayfalar GitHub
Pages'ten yayınlandığı dalda birleşince canlıya çıkar; Play'e analitikli
paket yüklemeden **önce** canlıda olmalı.

Analitik, reklam kişiselleştirmesine kapalı ve reklam kimliğini
toplamıyor (`patch-manifest.mjs` manifest'e iki satır yazıyor). Buna göre
**her üç uygulama için** Play Console → Uygulama içeriği → **Veri
güvenliği** → Düzenle:

- "Uygulamanız gerekli kullanıcı verisi türlerinden herhangi birini
  topluyor veya paylaşıyor mu?" → zaten **Evet** (AdMob yüzünden).
- Şunları işaretle (ya da zaten işaretliyse amacına **Analiz** ekle):
  - **Uygulama etkinliği → Uygulama etkileşimleri**: Toplanıyor,
    paylaşılmıyor, geçici işlenmiyor, **zorunlu**, amaç **Analiz**.
  - **Finansal bilgiler → Satın alma geçmişi** (üç oyun; Slice Rush'ta
    satın almalı ilk sürümle, `slicer/store/iap.md`): Toplanıyor, amaç **Analiz** (Firebase alımları ürün ve
    fiyatla kaydediyor; kart bilgisi değil).
  - **Cihaz veya diğer kimlikler**: zaten var (AdMob); amaçlara **Analiz**
    ekle (Firebase'in uygulama örneği kimliği).
  - **Konum → Yaklaşık konum**: Firebase IP'den ülke/şehir çıkarıyor.
    AdMob için zaten işaretliyse amaçlara **Analiz** ekle.
- "Veriler aktarım sırasında şifreleniyor mu?" → **Evet** (TLS).
- Google, hizmet sağlayıcı olarak senin adına işlediği için bu
  "paylaşma" sayılmıyor.

Kaynak: Google'ın kendi listesi,
<https://support.google.com/analytics/answer/11582702> ve
<https://firebase.google.com/docs/android/play-data-disclosure>. Formdaki
cevapların sorumluluğu geliştiricide; Google sayfası değişirse ona göre.

**Hedef kitle**: uygulamalardan biri 13 yaş altını da hedefliyorsa
(Aileler politikası), Play yalnızca kendi onayladığı SDK'lara izin veriyor
ve Firebase Analytics'in o listedeki durumunu yüklemeden önce kontrol et.

## İlk bakış — 17 Aralık

Veri geliyor (GA4 mülkü `p570061044`, Firebase "peelo-games"; Play
Console hesabı gibi `authuser=1`). Standart raporlar bir gün geriden
geliyor: 17 Aralık'ta en son gün 16 Aralık.

- 16 Aralık: 16 kullanıcı, 17 first_open, ama `level_start` yalnızca
  **1 kullanıcıda**. 16 kullanıcının **15'i aynı cihaz modeli
  `IN2025`** ve hepsi aynı gün geldi: bu, üç oyunun yüklemesinden sonra
  Play'in yayın öncesi raporunu çalıştıran **test robotları**, gerçek
  oyuncu değil. Bir huni okurken `Cihaz modeli = IN2025`'i dışarıda bırak.
- Fruit Hole'un Play tablosu (son 28 gün): 2,09 B gösterim, 7 edinme,
  5 ilk açılış, 7 aylık etkin cihaz. Bölüm bölüm bir huni için **bu sayı
  çok küçük**: 5 kişilik bir huninin "3. bölümde %40 kaybediyoruz"u bir
  kişidir. Darboğaz bugün bölümler değil, **gösterimden yüklemeye**
  geçiş (%0,3); ikon B denemesi (20 Aralık civarı bakılacak) tam oraya
  dokunuyor.
