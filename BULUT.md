# Bulut kayıt

İlerleme eskiden yalnızca telefondaydı: telefon değişince ya da oyun silinince
gidiyordu. Üç oyunda da (Fruit Hole, Slice Rush, Motor Works) ilerleme artık
Google Play Games'in "Kayıtlı oyunlar" özelliğine kopyalanabiliyor. Sunucu yok,
ücret yok; kayıt oyuncunun kendi Google hesabında duruyor.

Kod hazır ama **kapalı geliyor**. Bir oyunda açmak için önce aşağıdaki Play
Console adımları, sonra `play-games.json`'da o oyunun `bulutKayit` değeri
`true`. Kapalıyken düğme görünmüyor ve oyunda hiçbir şey değişmiyor.

## 1. Play Console

### Fruit Hole (Play Oyun Hizmetleri zaten kurulu)

1. Play Console → **Peelo: Fruit Hole** → **Kullanıcı sayısını artırın**
   (Grow users) → **Play Oyun Hizmetleri** → **Kurulum ve yönetim** →
   **Yapılandırma** → **Özellikleri düzenle** (Edit properties).
2. **Kayıtlı oyunlar** (Saved Games) → **AÇIK** → **Kaydet**.
3. **Önce** telefonda test hesabıyla dene, **sonra** yayınla. Yayınlamak
   herkese açıyor ve "Kayıtlı oyunlar" ondan sonra bir daha kapatılamıyor.
   (23 Aralık: açıldı ve kaydedildi, yayınlanmadı.)

### Slice Rush ve Motor Works (baştan)

**Durum (24 Aralık):** üç oyunda da "Kayıtlı oyunlar" açık ve üç imza
anahtarının üçü de kimlik bilgisi olarak bağlı, ama yeni değişikliklerin hiçbiri
**yayınlanmadı**. Slice Rush ve Motor Works'te izin ekranı, test hesabı ve test
kanalları (alpha, internal) da tamam; ikisinde de yalnızca telefonda deneme
ve 6 kaldı.

**Üç oyunda da üç imza anahtarı var.** Play'in "Kuantum uyumlu" imzası açık:
Google'ın belgesine göre Android 17 ve üstünde yeni klasik + kuantum sonrası
(PQC), daha eskilerde önceki klasik anahtar kullanılıyor ve **üçünün de**
kaydedilmesi gerekiyor. Her parmak izi için ayrı OAuth istemcisi ve ayrı kimlik
bilgisi. Hepsi: **Uygulama imzalama → Tüm sertifika parmak izlerini kopyala →
SHA-1**. Kaynak: support.google.com/googleplay/android-developer/answer/9842756

| Oyun | Android 16 ve altı | Android 17+ klasik | Android 17+ PQC |
|---|---|---|---|
| Fruit Hole | `82:0F:5B:…:E8:F4` (taslak) | `57:9D:CB:…:E7:A5` (yayında) | `1F:F2:DA:…:EC:9F` (taslak) |
| Slice Rush | `2B:BE:F0:…:85:C6` (taslak) | `2C:04:5A:…:AD:A5` (taslak) | `7F:C6:8D:…:BC:9F` (taslak) |
| Motor Works | `DC:56:D9:…:F1:E7` (taslak) | `07:48:12:…:AC:76` (taslak) | `28:C9:17:…:29:1A` (taslak) |

Dikkat: yayındaki Fruit Hole'da yalnızca Android 17+ klasik anahtar vardı.
Belge doğruysa Android 16 ve altındaki oyuncular liderlik tablosuna giriş
yapamıyor olabilir; bu telefonda **denenmedi**, belgeden çıkarıldı. Düzelme,
yapılandırma yayınlanınca oyunculara ulaşır, ve o yayın "Kayıtlı oyunlar"ı da
kalıcı yapar.

Her oyunun **kendi** Google Cloud projesi var, çünkü bir bulut
projesi tek bir Play Oyun Hizmetleri projesine bağlanabiliyor; "Peelo Games"
Firebase'in projesi, oyuna bağlanmaz.

Her oyun için ayrı ayrı:

1. Play Console → oyun → **Kullanıcı sayısını artırın** → **Play Oyun
   Hizmetleri** → **Kurulum ve yönetim** → **Yapılandırma** → **"Hayır, oyunum
   Google API'lerini kullanmıyor"** → oyunun adını yaz → **Oluştur**.
2. **Özellikleri düzenle** → görünen ad, **Kayıtlı oyunlar: AÇIK** → **Kaydet**.
   Yayınlamak için açıklama, kategori ve görseller de isteniyor; mağazadakileri
   kullan.
3. **Kimlik bilgileri** (Credentials): OAuth izin ekranı istenirse
   **Yapılandır**; kapsamlar `games` ve `games_lite`. Sonra **Kimlik bilgisi
   ekle** → **Android** → **OAuth istemcisi oluştur**. Google Cloud'da tür
   **Android**, ve:
   - Slice Rush paket adı `com.kaancetinkaya.slicerush`
   - Motor Works paket adı `com.kaancetinkaya.motorworks`
   - SHA-1: Play Console → **Uygulama bütünlüğü** → **Uygulama imzalama**
     sayfasındaki **uygulama imzalama anahtarlarının** SHA-1'leri (üç tane,
     her biri ayrı istemci; yukarıdaki tablo). Kendi keystore'unun
     **değil**: Play paketi yeniden imzalıyor.

   Play Console'a dön, oluşan istemciyi seç, **Değişiklikleri kaydet**.
4. **Test kullanıcıları** (Testers): kendi Gmail'ini ekle, **Sürüm kanalları**
   sekmesinden kapalı test kanalını ekle. Erişimin açılması birkaç saat sürebilir.
5. **Yapılandırma** sayfasının üstündeki **Proje kimliği** (yalnızca rakam)
   → `play-games.json`'da o oyunun `gamesId` değeri.
6. Denedikten sonra Play Oyun Hizmetleri yapılandırmasını **yayınla**.
   Aynı yayın o oyunun skor tablosunu da herkese açıyor (Motor Works:
   "Lifetime earned", taslak).
   Yayınlanmadan yalnızca test kullanıcıları girebiliyor.

"Kayıtlı oyunlar"ın açılması **24 saate kadar** sürebiliyor. Beklemeden denemek
için telefonda Ayarlar → Uygulamalar → Google Play Hizmetleri → depolama →
tüm verileri temizle.

### Veri güvenliği formu (açılan her oyun için)

Oyuncunun ilerlemesi ve Play Games kimliği artık Google'a gidiyor, yani formu
bulut kaydı açan sürümle birlikte güncelle. Son karar formu dolduranın; benim
okumam şöyle:

- **Kişisel bilgiler → Kullanıcı kimlikleri**: toplanıyor, **isteğe bağlı**,
  amaç uygulama işlevselliği. (Play Games oyuncu kimliği)
- **Uygulama işlemleri → Diğer işlemler**: toplanıyor, isteğe bağlı, uygulama
  işlevselliği. (Oyun ilerlemesi)
- Aktarımda şifreli: **evet**. Silme: oyuncu Google Play Games profilinden
  silebiliyor.

Google'ın kendi listesi:
<https://developer.android.com/games/pgs/data-collection>. Gizlilik
sayfalarına (`docs/`) bulut kayıt eklendi.

## 2. Oyunda aç

`play-games.json`:

```json
"fruithole": { "gamesId": "501004425745", "bulutKayit": true }
```

Sonra her zamanki derleme. Çıktıda `fruithole: bulut kayıt AÇIK.` yazmalı.

```
cd C:\Users\HP\holegame
npm install
npm run release:fruithole
```

## 3. Dene

Konteynerde gerçek Google yok; `scratchpad/bulut.mjs` sahte bir bulutla
ölçüyor. Şunlar telefonda, Play'den kurulan paketle görülmeli (`dev:` paketi
olmaz, paket adı farklı olduğu için giriş yapamaz):

1. Oyunu aç, ☁️ **Bulut kayıt** → giriş yap → "Buluta kaydedildi: …".
   - Fruit Hole: Hedefler ekranının altında
   - Slice Rush: ana menüde
   - Motor Works: ☰ → YEDEK
2. Birkaç bölüm oyna, ana ekrana dön, birkaç saniye bekle.
3. Oyunu sil, yeniden kur, aç: "İlerlemen geri geldi" çıkmalı.

Olmazsa sürüm yazısına beş kez dokun (teşhis). **bulut**
satırında Google'ın kendi hatası yazıyor.

**Durum (28 Aralık):** Motor Works 17 dahili test kanalında, bulut kayıt açık,
reklamlar **test** (`aab:`; Kaan kendi telefonunda deneyecek). Yalnızca deneme:
`play-games.json` depoda `false`, 17 kapalı teste ya da üretime çıkarılmaz.

**Telefonda denendi, çalışıyor (29 Aralık, Galaxy A17):** giriş yapıldı,
"Buluta kaydedildi" çıktı, oyun silinip Play'den yeniden kuruldu, fabrika
buluttan geri geldi. Beklenmeyen tek şey: "İlerlemen geri geldi" yerine
**iki kayıt sorusu** çıktı, çünkü Android'in kendi yedeği (`allowBackup`)
yeniden kurulumda daha eski bir kaydı telefona geri koymuştu (12/15/15/15).
Bulut "daha ileride" diye işaretliydi, seçilince geldi.

Kaan'ın kararı (29 Aralık): elle yedek kodu yok, yedek yalnızca Google Play
ile. **Motor Works 20 ile yapıldı:** kod ekranı kalktı, `bulutKayit` açık,
Play Games yapılandırması ve skor tablosu yayınlandı ("Kayıtlı oyunlar"
yayından sonra kapatılamıyor), veri güvenliği formuna kullanıcı kimlikleri
ve diğer işlemler eklendi. Oyunun başka yedeği yok, o yüzden bulutun
yapımda açık olduğunu `tyyedek` ölçüyor.

Dahili kanala katılım:
<https://play.google.com/apps/internaltest/4701523233805409218>

## Nasıl karar veriyor

| Bu telefon | Bulut | Ne oluyor |
|---|---|---|
| ilerleme var | boş | buluta yazılıyor |
| yeni kurulum | ilerleme var | sormadan geri geliyor |
| son eşitlemeden beri oynanmamış | başka telefonda ilerlenmiş | sormadan yetişiyor |
| ayrı ilerlenmiş | ayrı ilerlenmiş | **oyuncu seçiyor**, öteki saklanıyor |

- Yerine başkası geçen kayıt silinmiyor; bulut perdesindeki **Öteki kayda dön**
  onu geri getiriyor.
- Çevrimdışıyken buluta hiç yazılmıyor. Eklenti çakışmada "en son yazan
  kazanır" diyor; kuyrukta bekleyen eski bir yazma öteki telefonu ezebilirdi.
- Eşitleme oyun öne gelince, üç dakikada bir ve oyun arka plana giderken.
- Tur ortasında soru çıkmıyor, sayfa yenilenmiyor; menü bekleniyor.
- Satın almalar buluta **gitmiyor**: sahibi Play, "Satın alımları geri yükle"
  getiriyor. Dil, ses ve bildirim izni de telefonda kalıyor.

Bilinen sınır: iki telefon **aynı anda** açıkken en son yazan kazanıyor.
