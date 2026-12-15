# Üretim erişimi başvurusu — Slice Rush, üçüncü deneme

Play Console → Slice Rush → **Kontrol paneli → Üretime başvur**. Cevaplar
İngilizce, form İngilizce soruyor. `[…]` yerleri yok: hepsi depoda ve Play
Console'da yazılı olanlardan kuruldu. Yine de göndermeden önce Kaan bir
okusun — özellikle 1. cevaptaki kanallar ona ait.

## Durum (16 Aralık okundu)

- İki ret: **7 Kasım** ve **1 Aralık**, ikisi de "daha fazla test".
  Cevaplarda sebep yazmıyor.
- Sayaç: "12 test kullanıcısı kesintisiz olarak **13 gündür** kayıtlı".
  Düğme **17 Aralık**'ta açılıyor.
- **Risk:** son 28 günde aylık etkin cihaz **3**, edinme 1, ilk açılış 1
  ("Kullanıcı sayısını artırın" sayfası). 9 Kasım'da da aynı tablo
  vardı ve ret sebebi büyük ihtimalle bu: testçiler kayıtlı ama oyunu
  açmıyor. Başvuru bu sayıyla üçüncü kez dönebilir ve her ret sayacı
  inceleme gününden yeniden başlatıyor (14 gün daha). Cevaplar bunu
  değiştirmez; değiştiren, başvurudan önceki günlerde testçilerin oyunu
  gerçekten açması.

---

## 1. How did you recruit your testers?

```
Through mutual closed-testing exchange groups for independent Android
developers on Telegram, where developers install and test each other's
apps, plus friends and acquaintances in Turkey whom I asked directly.
Every tester joined through the Google Group linked to the closed test
and installed the build from the Play Store. Twelve testers have been
continuously opted in since the last review.
```

## 2. How did you gather feedback from your testers?

```
Testers reported problems to me directly in messages, usually with
screenshots. Beyond what they told me, I looked at what they did: the
Play Console engagement charts showed that most testers opened the game
once and did not come back, which told me more than any comment did. I
also played each closed-test build on a physical phone, and every build
is checked by an automated test suite that plays the packaged game in a
browser before it is uploaded.
```

## 3. How did you act on the feedback? What changed?

```
The main finding was that players opened the game once and left, so the
updates since the first review are about the first minutes and about
giving a reason to return. Four builds went to the closed test:

1. Level 1 used to award stars without the player ever learning to
slide. Levels 1 and 2 now teach the core move: level 2 opens with a
single wide gate.

2. The level-clear screen now shows the next goal or the next blade to
unlock, so a finished level points at something to come back for.

3. An optional local reminder for the daily reward, at 19:00. Permission
is asked once, only after three cleared levels, never at first launch.

4. Several testers were Turkish speakers and the game was English only.
It now opens in Turkish on Turkish phones, and later builds added
Spanish, Portuguese, Indonesian, Russian, Hindi, German and French, with
a language switch in the pause menu.

5. A seasonal event (snowy night levels until January 7) and anonymous
usage statistics (Firebase Analytics, disclosed in the privacy policy
and Data safety form) so that after launch I can see where players
stop instead of guessing.
```

## 4. Why is your app ready for production?

```
The game is complete and stable: an endless run of levels that keeps
introducing new obstacles up to level 28 (mines, clamps, moving windows),
six blades, six settings, nine goals, daily rewards and a seasonal event,
in nine languages. It runs fully offline and keeps progress on the
device. Every build passes 27 automated checks on the packaged game
before upload, covering level layout, the tutorial, ads, saving and
language.

Monetisation is rewarded video only, always the player's choice
(continue after a crash, or double a level's coins). There are no
interstitials and no purchases. The closed test's main lesson was about
retention, and the changes above address it directly; production data
is now what will tell me whether they worked.
```

---

## Karar (16 Aralık)

Kaan: sayaç dolar dolmaz **hemen gönder**, testçileri beklemeden. 16
Aralık gecesi düğme hâlâ kapalıydı (13/14 gün).

## Göndermeden önce

- [x] Paket `npm run release:slicer` ile: `REKLAMLAR GERÇEK`, analitik
      açık. **8 (1.0)** 16 Aralık'ta kapalı teste (Alpha) yüklendi ve
      incelemeye gönderildi. Üretim izni gelince bu sürüm üretime terfi
      ettirilir; başvuru için yeni paket gerekmiyor.
- [x] Veri güvenliği formu: "Uygulama işlemleri" eklendi (toplanıyor,
      paylaşılmıyor, zorunlu, amaç Analiz); "Cihaz kimlikleri"nin toplama
      amaçlarına Analiz eklendi. 8 ile birlikte incelemeye gitti.
- [x] 4. cevaptaki sayılar depodan okundu: içerik 28. bölümde duruyor
      (`slicer/index.html`, havuz tavanı), altı bıçak, dokuz hedef, dokuz
      dil (`DILLER`), yalnızca ödüllü reklam, satın alma yok.
