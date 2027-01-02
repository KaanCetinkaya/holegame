# Sosyal medya: Slice Rush

**Oyun üretime çıkmadan atılmaz.** Kapalı testteki oyunun bağlantısı izleyene
"bulunamadı" gösterir. Genel kurallar (ses, saat, hesaplar)
`fruithole/store/social.md`'de; burada yalnızca Slice Rush'a ait olan var.

Klipler `store/clips/` altında, 1080×1920, saniyede 60 kare, **sessiz**. Ses
yüklerken uygulamanın kendi kütüphanesinden ekleniyor. Üretim:
`node slicer/make-clips.mjs`.

| sıra | klip | süre | ne gösteriyor | ilk saniye yazısı |
|---|---|---|---|---|
| 1 | `kesim.mp4` | 9.1 sn | 1. bölüm, hiç kaçırmadan; ilk ve son karpuz ağır çekimde | `Don't miss a single one 🍉` |
| 2 | `bicak.mp4` | 9.3 sn | on iki bıçak görünümü, altı yer | `Pick your blade 🔪` |
| 3 | `demir.mp4` | 8.5 sn | 36. bölüm, beş kapı, ikisi yukarı aşağı kayıyor | `The gap is moving 😳` |

## Açıklamalar

### 1. kesim.mp4
```
One finger. Everything in half. How long can you go without a miss? 🍉🔪

#satisfying #oddlysatisfying #slicing #mobilegame #indiedev
```

### 2. bicak.mp4
```
12 blades in 9 seconds. You unlock them by playing. Which one would you pick? 🔪👇

#satisfying #mobilegame #slicing #indiedev #gaming
```

### 3. demir.mp4
```
Level 36. The gates stop waiting for you. Would you make it through? 🔴🔪

#mobilegame #satisfying #gaming #indiedev #slicing
```

## Sözlerin dayanağı

- "Everything in half": klipteki her nesne kesiliyor, kaçan yok; araç
  kaçırılan bir tur bulursa dosyayı yazmıyor.
- "You unlock them by playing": görünümler satılmıyor, günün parkuru ve
  yıldızla açılıyor. Görünüm tur içinde değişmiyor; klip on iki turdan kesildi.
- "12 blades in 9 seconds" klipte görünenleri sayıyor, oyundakilerin hepsini
  değil: ejderha bıçağı (7 gün ödülü) klipten sonra eklendi.
- Klipler mevsimsiz çekiliyor (yılbaşı koridoru kapalı), yani ne zaman
  atılırsa atılsın oyunla uyuşuyor.
