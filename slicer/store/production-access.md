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

---

## Gönderildi — 17 Aralık 01:07

Kaan "Evet, başvur" dedi. Play: "Üretim erişimi başvurunuzu aldık",
inceleme genelde 7 gün. Sonuç hesap sahibine e-postayla gelir.

**Form yukarıdaki dört soruyu sormuyor.** Gerçek form dört adım, sekiz
alan, her metin **en fazla 300 karakter**; önceki başvurunun cevapları
taslak olarak dolu geliyor. Yukarıdaki uzun cevaplar kısaltılarak
girildi; gönderilen metinler:

1. *Testçileri nereden buldunuz?*
   Developer test-exchange groups on Telegram, where independent Android developers test each other's apps, plus friends in Turkey I asked directly. All joined through the Google Group linked to the closed test and installed from Play. Twelve have stayed opted in since the last review.
   *Testçi bulmak ne kadar kolaydı?* Ne zor ne de kolay (eski seçim).
   *Etkileşim beklentiyle tutarlı mı?*
   Less than we hoped: most testers opened the game once or twice and did not return, so later levels, blades and goals saw little use. We expected daily play. Builds since then rework the first levels, show the next goal after each level and add an optional daily reminder.
   *Geri bildirim ve nasıl toplandı?*
   Via direct messages with screenshots, Play Console engagement data and my own play on a phone. Testers liked the controls and visuals; Turkish players asked for their language. The game is now in nine languages, levels 1-2 teach the core move and there is a daily reward reminder.
2. *Hedef kitle*, *sizi ayıran ne*, *ilk yıl yükleme (Bilmiyorum)*: eski
   cevaplar, hâlâ doğru, değiştirilmedi.
3. *Ne değiştirdiniz?*
   Testers opened it once and left, so builds since then target the first minutes: levels 1-2 teach sliding, the clear screen shows the next goal or blade, an optional daily reminder, nine languages (many testers were Turkish), a snowy seasonal event, and anonymous analytics.
   *Üretime hazır olduğuna nasıl karar verdiniz?*
   It is complete and stable: endless levels with new obstacles up to 28, six blades, six settings, nine goals, offline play. Every build passes 27 automated checks on the packaged game before upload. Rewarded video only, no purchases. Analytics will now show whether retention improved.
4. *Bu sefer neleri farklı yaptınız?*
   Since the 1 Dec review three builds shipped (6-8): the game now speaks nine languages instead of English only, a snowy seasonal event runs to January 7, and anonymous analytics show where players stop, so after launch I can fix the exact level where people leave.

## Üçüncü ret — 17 Aralık (Perşembe) 19:15

Yine "daha fazla test". 21 Aralık'ta sayaç "12 test kullanıcısı
kesintisiz olarak 3 gündür kayıtlı"; düğme en erken **1 Ocak** civarı
açılır. Üç retin ortak noktası 16 Aralık'taki "Risk" maddesi: aylık etkin
cihaz 3, yani testçiler kayıtlı ama oyunu açmıyor. Cevapları yeniden
yazmak bunu değiştirmez; bir sonraki başvurudan önce testçilerin oyunu
gerçekten açması gerekiyor (`testers.md`, "oyunu aç" mesajı).

## Dördüncü başvuru — 25 Aralık'ta hazırlandı, gönderilmedi

Düğme en erken **1 Ocak** civarı açılıyor; Kaan "başvur" demeden
gönderilmiyor. Seçimler eskisi gibi: "Ne zor ne de kolay", "Bilmiyorum".
Hedef kitle ve "sizi ayıran ne" cevapları değişmiyor. Eski taslaktaki
**"no purchases" artık yanlış**: 9'dan beri iki ürün var.

**28 Aralık:** cevaplar kapalı testteki son sürüme (12) göre yenilendi.
Son 28 günün etkin cihazı bugün **2**; kullanıcının gördüğü çökme yok.

`[N]` başvuru günü Play Console'dan okunacak (son 28 günün aylık etkin
cihazı). 16 Aralık'ta 3'tü. Hâlâ 3 civarındaysa başvuru büyük ihtimalle
yine döner ve sayaç 14 gün daha başa sarar; önce bunu Kaan'a söyle.

*Testçileri nereden buldunuz?* (283 karakter)
```
Developer test-exchange groups on Telegram, where independent Android developers test each other's apps, plus friends in Turkey I asked directly. All joined through the Google Group linked to the closed test and installed from Play. Twelve have stayed opted in since the last review.
```

*Etkileşim beklentiyle tutarlı mı?* (267 karakter)
```
[N] devices were active in the last 28 days. Before the last review most testers opened the game once or twice and left, which was below what we expected. That is why the newest build adds a reason to come back every day: a daily course that is the same for everyone.
```

*Geri bildirim ve nasıl toplandı?* (276 karakter)
```
Via direct messages with screenshots, Play Console engagement data and my own play on a phone. The clearest finding was that people did not return after the first session; Turkish players also wanted their own language. The game is now in nine languages and has daily content.
```

*Ne değiştirdiniz?* (290 karakter)
```
Levels 1-2 teach sliding, the clear screen shows the next goal, and there is an optional daily reminder. Builds 9-12 added a daily challenge, a leaderboard and 11 blade looks, put gates in every level from 3 to 17, and gave players more time to react between gates that come close together.
```

*Üretime hazır olduğuna nasıl karar verdiniz?* (287 karakter)
```
Complete and stable: endless levels, six blades, nine goals, a daily challenge, offline play. Each release goes through 33 automated check scripts on the packaged game. Rewarded video is always optional, and two one-time purchases (remove ads, starter pack) are never needed to progress.
```

*Bu sefer neleri farklı yaptınız?* (258 karakter)
```
Since the 17 December review, builds 9 to 12 shipped to testers: a daily challenge, a leaderboard, more to collect, and early levels that no longer clear by holding still. I also simulated a slow player and removed difficulty jumps at levels 18-26 and 30-33.
```

### 1 Ocak 2027: düğme açık, cevaplar 14'e göre yenilendi

Üç şart da tikli, "Üretime başvur" basılabiliyor. 14 (1.0) kapalı testte
yayında (31 Aralık 02:15). Son 28 gün: aylık etkin cihaz **3** (%0 değişim),
edinme, ilk açılış ve 7 gün elde tutma için veri yok. Yani üç rette de duran
tablo değişmedi. Kaan "gönder" demeden gönderilmiyor. Aşağıdakiler yukarıdaki
28 Aralık metinlerinin yerine geçer; gönderilen gün "3" yeniden okunur.

*Testçileri nereden buldunuz?* (292 karakter)
```
Developer test-exchange groups on Telegram, where independent Android developers test each other's apps, plus friends in Turkey I asked directly. All joined through the Google Group linked to the closed test and installed from Play. At least twelve have stayed opted in since the last review.
```

*Etkileşim beklentiyle tutarlı mı?* (289 karakter)
```
No, it was lower. Play Console shows 3 monthly active devices in the last 28 days: most testers opened the game once or twice and left. We expected people to return. So the builds since then work on the first minutes and add a daily course, the same for everyone, as a reason to come back.
```

*Geri bildirim ve nasıl toplandı?* (276 karakter)
```
Via direct messages with screenshots, Play Console engagement data and my own play on a phone. The clearest finding was that people did not return after the first session; Turkish players also wanted their own language. The game is now in nine languages and has daily content.
```

*Ne değiştirdiniz?* (278 karakter)
```
New players now start right in level 1, and the course waits until they learn to steer. Carrying on after a crash is free in the first three levels. We added a daily challenge, a leaderboard and a 7-day reward, and gave more time to react between gates that come close together.
```

*Üretime hazır olduğuna nasıl karar verdiniz?* (268 karakter)
```
It is complete: endless levels, six blades, nine goals, a daily challenge, offline play. Automated checks play the packaged game before each release. Rewarded video is always optional, and two one-time purchases (remove ads, starter pack) are never needed to progress.
```

*Bu sefer neleri farklı yaptınız?* (241 karakter)
```
Since the 17 December review, builds 9 to 14 shipped to testers: a daily challenge, a leaderboard, more blade looks to collect and a gentler first minute. I also simulated a slow player and removed difficulty jumps at levels 18-26 and 30-33.
```

Başvurudan önce:

- [ ] `[N]` doldurulmuş, cümle o sayıyla hâlâ doğru.
- [ ] Sayaç 14 günü geçmiş, düğme açık.
- [ ] Üretime terfi günü: Play Oyun Hizmetleri yayınlanmamışsa liderlik
      tablosu test kullanıcısı olmayan oyuncuda açılmaz
      (`leaderboard-setup.md`, "Kalan" 2). Yayın Kaan'ın onayıyla.
