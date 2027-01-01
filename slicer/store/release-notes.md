# Slice Rush — sürüm notları

Play Console'a yapıştırılacak metin burada. Not alanının sınırı dil
başına **500 karakter**; karakter sayıları başlıkların yanında.

Sürüm 1 ve 2 yüklendiğinde burası yoktu ve not yazılmadı. Oyun o günden
beri değişti, ve kapalı testteki kişinin neye bakacağını söyleyen tek
şey bu metin.

---

## Bu sürüm (sürüm kodu 16) — 2 Ocak 2027'de kapalı test incelemesine gönderildi

Günler sonra dönen oyuncu
(`scratchpad/sldonus.mjs`, README "Günler sonra dönen oyuncu").

### İngilizce — `en-US` (255 karakter)

```
• A gift is waiting when you come back after 3 days or more: half of the daily rewards you missed
• A reminder on day 3 and day 7 when your gift is ready, and never more than one a day
• Skipping days still costs you nothing on the way to the Dragon blade
```

### Türkçe — `tr-TR` (246 karakter)

```
• 3 gün ya da daha uzun yoksan dönünce seni bir hediye bekliyor: kaçırdığın günlük ödüllerin yarısı
• Hediyen hazır olunca 3. ve 7. gün haber geliyor, günde en fazla bir tane
• Gün atlamak Ejder bıçağına giden yolda yine hiçbir şey kaybettirmiyor
```

## Önceki sürüm (sürüm kodu 15) — 1 Ocak 2027'de kapalı testte yayına girdi

4. bölümden sonrası (`scratchpad/slorta.mjs` ve `scratchpad/slgec.mjs`, README
"4-15. bölümler" ve "16. bölüm ve sonrası") ve hata avı
(`scratchpad/slhata.mjs`, README "Hata avı").

### İngilizce — `en-US` (486 karakter)

```
• Fairer from level 4 on: more time to react between gates and after a mine
• Later levels get harder step by step, not all at once
• Fewer long stretches with nothing to do
• Every new obstacle now shows up in the level that introduces it
• Carrying on after a crash gives you a clear start
• Fixed: coins lost when closing the game on the result screen
• Fixed: a second finger on the screen threw the blade off
• Fixed: stuck ad buttons, and the daily reward not showing the next day
```

### Türkçe — `tr-TR` (466 karakter)

```
• 4. bölümden sonrası daha adil: kapılar arasında ve mayından sonra tepki zamanı var
• İleri bölümler birden değil, adım adım zorlaşıyor
• Hiçbir şey olmayan uzun aralar azaldı
• Her yeni engel, tanıtıldığı bölümde mutlaka çıkıyor
• Çarpınca devam edenin önü bir süre açık
• Düzeltildi: bitiş ekranında kapatınca altınlar kayboluyordu
• Düzeltildi: ekrana değen ikinci parmak bıçağı savuruyordu
• Düzeltildi: takılan reklam düğmeleri, ertesi gün çıkmayan günlük ödül
```

## Önceki sürüm (sürüm kodu 14)

Yeni oyuncunun ilk dakikası (`scratchpad/slilk.mjs`, README "Yeni oyuncunun
ilk yarım dakikası").

### İngilizce — `en-US` (153 karakter)

```
• New players start right in the first level, and the course waits until you learn to steer
• Carrying on after a crash is free in the first three levels
```

### Türkçe — `tr-TR` (134 karakter)

```
• Yeni oyuncu doğrudan ilk bölümle başlıyor, parkur kaydırmayı öğrenene kadar bekliyor
• İlk üç bölümde çarpınca devam etmek reklamsız
```

## Önceki sürüm (sürüm kodu 13)

Günlük ödül seri olmaktan çıktı, yedi ayrı günün sonunda Ejder görünümü var
(`scratchpad/slyedi.mjs`).

### İngilizce — `en-US` (134 karakter)

```
• New: the Dragon blade! Collect the daily reward on 7 different days to unlock it
• Skipping a day no longer resets your daily reward
```

### Türkçe — `tr-TR` (109 karakter)

```
• Yeni: Ejder bıçağı! Günlük ödülü 7 ayrı gün al, senin olsun
• Gün atlayınca günlük ödül artık başa dönmüyor
```

## Önceki sürüm (sürüm kodu 12)

30-33. bölümlerdeki duvar indirildi: 30'dan sonraki tepki payı 0.1 saniyeden
0.2'ye çıktı (`scratchpad/slyavas.mjs`).

### İngilizce — `en-US` (139 karakter)

```
• Levels 30-33 were harder than the ones after them: gates there now leave you more time to react
• Later levels are still a real challenge
```

### Türkçe — `tr-TR` (143 karakter)

```
• 30-33. bölümler kendilerinden sonrakilerden bile zordu: artık kapılar arasında tepki verecek daha çok zaman var
• Sonraki bölümler hâlâ zorlu
```

## Önceki sürüm (sürüm kodu 11)

İki engel arasına tepki payı eklendi (`scratchpad/slyavas.mjs`).

### İngilizce — `en-US` (156 karakter)

```
• Fairer gates: when two gates come back to back, you now get time to react between them
• The sudden jump in difficulty around levels 18-26 is smoothed out
```

### Türkçe — `tr-TR` (143 karakter)

```
• Kapılar daha adil: arka arkaya gelen iki kapı arasında artık tepki verecek zamanın var
• 18-26. bölümlerdeki ani zorluk sıçraması yumuşatıldı
```

## Önceki sürüm (sürüm kodu 10)

3-17. bölümlerde her tahtada en az bir üstten, bir alttan demir var.
Önceden bölümlerin bir kısmı dokunmadan ya da parmağı tek uçta tutarak
bitiyordu (`scratchpad/slsabit.mjs`). Günün parkuru değişmedi.

### İngilizce — `en-US` (168 karakter)

```
• Early levels got livelier: gates now come from above and below, so waiting in one spot no longer works
• Empty courses without a single gate are gone from levels 3-17
```

### Türkçe — `tr-TR` (155 karakter)

```
• İlk bölümler canlandı: kapılar artık hem üstten hem alttan geliyor, tek yerde beklemek işe yaramıyor
• 3-17. bölümlerde kapısız, boş geçen parkur kalmadı
```

---

## Sürüm kodu 9

### İngilizce — `en-US` (255 karakter)

```
• Daily Challenge: a new course every day, the same for everyone
• Leaderboard: cut fruit through the middle, keep your combo and climb the ranking
• 11 new blade looks to collect: ice, katana, flame, rainbow and more
• The blade now points where it flies
```

### Türkçe — `tr-TR` (240 karakter)

```
• Günün Parkuru: her gün yeni bir parkur, herkese aynısı
• Liderlik tablosu: meyveyi ortadan kes, komboyu bozma, sıralamada yüksel
• Toplanacak 11 yeni bıçak görünümü: buz, katana, alev, gökkuşağı ve dahası
• Bıçak artık uçtuğu yöne bakıyor
```

---

## Sürüm kodu 8 — üretime giden ilk paket

Oyuncuya görünen tek fark yok; eklenen şey analitik (`ANALITIK.md`).
Üretimde ilk kez görülecek not bu, yani "küçük düzeltmeler" yerine
oyunun mevsimlik olayını söylüyor.

### İngilizce — `en-US` (86 karakter)

```
Small fixes and improvements.

• Holiday Lights: snowy night levels until January 7 🎄
```

### Türkçe — `tr-TR` (87 karakter)

```
Küçük düzeltmeler ve iyileştirmeler.

• Yılbaşı: 7 Ocak'a kadar karlı gece bölümleri 🎄
```

---

## Sürüm kodu 7

### İngilizce — `en-US` (210 karakter)

```
• Holiday Lights: until January 7, every third set of levels is a snowy night with baubles, gifts and candy to cut 🎄
• The game now speaks Spanish, Portuguese, Indonesian, Russian, Hindi, German and French too
```

### Türkçe — `tr-TR` (214 karakter)

```
• Yılbaşı: 7 Ocak'a kadar her üç bölüm grubundan biri karlı bir gece; kesilecek süs topları, hediyeler ve şekerler 🎄
• Oyun artık İspanyolca, Portekizce, Endonezce, Rusça, Hintçe, Almanca ve Fransızca da konuşuyor
```

---

## Sürüm kodu 6

### İngilizce — `en-US` (94 karakter)

```
• The game now speaks Turkish on Turkish phones
• Switch language any time from the pause menu
```

### Türkçe — `tr-TR` (108 karakter)

```
• Oyun artık Türkçe telefonlarda Türkçe açılıyor
• Dili duraklatma menüsünden istediğin an değiştirebilirsin
```

---

## Sürüm kodu 5

### İngilizce — `en-US` (120 karakter)

```
• Levels 1 and 2 now teach you to slide
• The clear screen shows your next goal
• Optional reminder for the daily reward
```

### Türkçe — `tr-TR` (124 karakter)

```
• İlk iki bölüm artık kaydırmayı öğretiyor
• Bölüm sonunda sıradaki hedefin görünüyor
• İstersen günlük ödül için hatırlatma
```

---

## Kısa sürüm (tek satır isteyen yerler için)

```
Levels 1 and 2 teach you to slide, and the clear screen shows your next goal.
```

```
İlk iki bölüm kaydırmayı öğretiyor, bölüm sonunda sıradaki hedef görünüyor.
```

---

## Bu sürümde ne var (iç liste — Play'e girmiyor)

Kapalı testte bakılacak şeyler (4'te çıkanlar; 5'in yenileri 8-10):

1. **Manzaralar** — 1-4 alacakaranlık, 5-8 çöl, 9-12 buz, 13-16 orman,
   17-20 volkan, 21-24 gece, sonra başa dönüyor. Gökyüzü, tepeler, sis,
   raylar ve koridorun tonu değişiyor.
2. **Dokuma** (23. bölüm) — arka arkaya iki pencere, farklı
   yüksekliklerde. **Kapan** (28) — dar pencere, hemen arkasında aynı
   hizada mayın. **Kayan pencere** (36) — açıklık yerinde durmuyor,
   yukarı aşağı salınıyor; cevap bir yükseklik değil bir an. Genlik
   36'da 1.05, 48'de 1.25; açıklık 2.45'ten 1.90'a iniyor.
3. **Mengene** (12) — açıklık 12'de 2.15, 22'de 1.6. İlk karşılaşma
   yumuşadı, geç bölümler aynı kaldı.
4. **Kayıt** — bozuk tek bir anahtar oyunu açılmaz hâle getiriyordu
   (`slicerush_blade` aralık dışıysa siyah ekran, kalıcı). Denemek için:
   tarayıcıda `localStorage.setItem('slicerush_blade','99')` ve yenile.
5. **17 sonrası** — karışım bölümle sertleşiyor: tur başına ortalama
   demir 15-18. bölümlerde 4.1, 47-50'de 9.0 (üç koşuda ×2.19 ile ×2.52
   arası). Kolay parçaların ağırlığı 32. bölümde ×0.45'e iniyor, zor
   olanlarınki ×1.80'e çıkıyor.

6. **Arkadan ölüm** — çarpışma, geçilen engele altmış yedi milisaniye
   daha bakıyordu ve bir sonraki boşluğa inerken öldürüyordu. Ölçüldü:
   234 turun 85'i böyle bitiyordu, yani her beş ölümün dördü. Denemek
   için: bir demiri temiz geç ve hemen öteki uca kaç.

7. **Teşhis perdesi** — menüdeki sürüm yazısına beş hızlı dokunuş tam
   ekran bir liste açıyor: sürüm, kayıt (okunamayan anahtar dahil),
   bölüm/yıldız/para/bıçak, reklam durumu, ve son beş hata. Altındaki
   **Copy** düğmesi hepsini panoya alıyor. Testçiye söylenecek tek
   cümle bu: *"bir sorun olursa sürüm yazısına beş kez dokun, Copy'ye
   bas, bana yapıştır."* Oyunun kendisi bozukken de açılıyor.

8. **İlk iki bölüm** — 1. bölüm dokunmadan bitiyor ama yıldız vermiyor;
   2. bölümde tek ve geniş bir demir var. 3. bölüm zor geliyor mu?

9. **Sıradaki hedef** — bölüm sonundaki kart hazırsa basılıyor ve turun
   parasını yazıp ilgili ekranı açıyor.

10. **Hatırlatma** — üçüncü bölüm geçilince izin bir kez soruluyor, 19:00'a
    tek bildirim kuruluyor. Telefonda henüz denenmedi (1 Aralık).

Ölçümler: `npm run test:slicer` (39 ölçüm betiği).
