# Play Console'daki iki ürün — Slice Rush

**Durum: ikisi de etkin, 25 Aralık 2026.** Satın alma seçeneği kimliği
ikisinde de `buy`, bütün ülkelerde açık.

Aynı gün telefonda, sürüm 9 ve lisans testçisi hesabıyla denendi: iki fiyat
da görünüyor (124,99 ve 184,99 TL), `slicerush_remove_ads` test kartıyla
alındı, oyun kapatılıp açılınca duruyor, ×2 ve "▶ DEVAM ET" videosuz.
Denenmedi: başlangıç paketinin alımı (reklamsızlık alınınca satır bilerek
gizleniyor) ve silip kurunca geri gelmesi (cihazdaki ilerlemeyi siler).

İkisi de **tek seferlik ürün**, kalıcı, abonelik değil.

| Ürün kimliği | Ad | Açıklama | Fiyat |
|---|---|---|---|
| `slicerush_remove_ads` | Remove ads | Carry on after a crash and take double coins without watching a video. | $1.99 |
| `slicerush_starter` | Starter pack | 3,000 coins to spend on blades, and all the rewarded videos are skipped. | $2.99 |

**Kimlikler birebir bu.** Oyun ürünü kimliğiyle arıyor ve Console'da bir
kez kullanılan kimlik geri alınamıyor.

Fiyatların gerekçesi: Fruit Hole'un aynı iki ürünü bu fiyatlarda. Play'in
verdiği TL karşılıkları $1.99 için 124,99, $2.99 için 184,99.

3.000 altın, ilk üç bıçağın ikisini hemen alıyor (Bakır 300 + Zümrüt 900 ya
da tek başına Safir 2.200). Altın (5.000) ve Obsidyen (11.000) hâlâ oynayarak
geliyor.

## Sırası

1. `npm run release:slicer` ile derlenen, satın almalı ilk paketi (9) kapalı
   teste yükle. Faturalandırma izni pakette olmadan Console ürün açtırmıyor.
2. Gizlilik sayfasının yeni hâli yayında olmalı (`docs/privacy-slicerush.html`,
   4. bölüm).
3. Veri güvenliği formuna **Finansal bilgiler → Satın alma geçmişi** ekle:
   toplanıyor, paylaşılmıyor, amaç Analiz (Firebase alımı ürün ve fiyatla
   kaydediyor). Motor Works'teki girişle aynı.
4. İki ürünü yukarıdaki kimliklerle aç ve etkinleştir. Konsolun Türkçe
   arayüzünde fiyat **virgülle** giriliyor: `2.99` yazınca 299 oluyor.
   Satın alma seçeneği kimliği boş kalırsa sebep söylemeden "Değişiklikleriniz
   kaydedilemedi" diyor.
5. Lisans testçisi hesabıyla telefonda dene: Bıçaklar ekranında iki fiyat
   da görünüyor mu, alınca çarpma ekranındaki düğme "▶ DEVAM ET" oluyor mu,
   uygulama silinip kurulunca reklamsızlık geri geliyor mu.

Üretim başvurusunun eski cevaplarında "satın alma yok" yazıyor
(`production-access.md`); yeni başvuruda bu değişmeli.
