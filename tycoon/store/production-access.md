# Üretim erişimi başvurusu — Motor Works, ilk deneme

Play Console → Motor Works → **Kontrol paneli → Üretime başvur**. Cevaplar
İngilizce, form İngilizce soruyor. Depodan ve Play Console'dan okunanlarla
yazıldı; göndermeden önce Kaan 1. cevaba bir baksın, kanallar ona ait.

> **Forma girilecek güncel metin en altta: "2 Ocak 2027".** Bu notla
> o başlık arasındaki her şey 21 Aralık'ta reddedilen ilk başvurunun kaydı
> (sürüm 11, yedek kodu, 43 denetim) ve yeniden girilmez.

## Durum (16 Aralık okundu)

- İlk başvuru; daha önce ret yok.
- Sayaç: "12 test kullanıcısı kesintisiz olarak **12 gündür** kayıtlı".
  Düğme **18 Aralık**'ta açılıyor.
- Son 28 gün: aylık etkin cihaz **11** (+%267), edinme 11, ilk açılış 11.
  Slice Rush'ta aynı sayı 3'tü ve iki kez "daha fazla test" ile döndü;
  Motor Works'ün tablosu çok daha iyi.
- Test içinde güncelleme var: 9 (1 Aralık), 10 (15 Aralık), 11 (16
  Aralık, analitik).

## Karar

Slice Rush için Kaan "sayaç dolar dolmaz hemen gönder" dedi; Motor Works
de aynı.

---

## 1. How did you recruit your testers?

```
Through mutual closed-testing exchange groups for independent Android
developers on Telegram, where developers install and test each other's
apps, and by messaging developers there directly. Testers joined through
the Google Group linked to the closed test and installed the build from
the Play Store. Twelve testers have been continuously opted in since
the test began.
```

## 2. How did you gather feedback from your testers?

```
Testers reported problems to me directly in messages, usually with
screenshots. I also watched what they did rather than only what they
said: the Play Console engagement charts, and how far into the game
players got. I played each closed-test build on a physical phone, and
every build is checked before upload by an automated test suite that
plays the packaged game, including balance simulations of the first
hours of play.
```

## 3. How did you act on the feedback? What changed?

```
Three builds went to the closed test during the testing period.

1. The tutorial stopped too early. It taught the first carry and then
told players to spend money they did not have yet. It now walks the
whole production line and asks for the first upgrade only once the
bottleneck station is affordable.

2. On small phones in Turkish the cash counter was cut off, and a pile
of goods could get stuck at a fraction below one item and refuse to be
picked up. Both are fixed and covered by automated checks.

3. The game now opens in the player's language: Turkish, Spanish,
Portuguese, Indonesian, Russian, Hindi, German and French as well as
English, switchable in the menu.

4. A seasonal event (a snowy factory until January 7) and anonymous
usage statistics (Firebase Analytics, disclosed in the privacy policy
and Data safety form), so that after launch I can see where players
stop instead of guessing.
```

## 4. Why is your app ready for production?

```
The game is complete and stable: a four-station car factory with
upgrades, managers, research, daily tasks, goals, offline earnings and
new branches to restart in, in nine languages. It runs fully offline
and keeps progress on the device, with a backup code the player can
copy. Every build passes 43 automated checks on the packaged game
before upload, covering the tutorial, saving, offline earnings, ads and
economy balance.

Monetisation is an optional rewarded video (for example a temporary
income boost), always the player's choice, and three one-time
purchases: double income, all four managers, and twelve hours of
production. There are no interstitials and nothing is needed to finish
the game. Engagement during the test grew steadily and I now need
real players to see whether the first hours hold them.
```

---

## Göndermeden önce

- [x] Veri güvenliği formu (16 Aralık, Kaan onayladı): "Uygulama
      işlemleri" ve "İşlem geçmişi" eklendi (toplanıyor, paylaşılmıyor,
      zorunlu, amaç Analiz); "Cihaz kimlikleri"nin toplama amaçlarına
      Analiz eklendi. Üç satın alma ürünü aynı gece Play'de açıldı (`iap.md`).
- [x] Paket `npm run release:tycoon` ile: `REKLAMLAR GERÇEK`, analitik
      açık. **11 (1.0)** 16 Aralık'ta kapalı teste yüklendi, Veri güvenliği
      formuyla birlikte incelemeye gönderildi. Üretim izni gelince bu
      sürüm terfi ettirilir.
- [ ] Terfi ederken sürüm notlarını üretim sürümüne yeniden gir:
      kapalı test sayfasında JS ile girilen not kaydedilmedi, klavyeyle
      girilince tuttu. Slice Rush 8'de de düşmüş olabilir.

## Forma girilecekler — 17 Aralık hazırlandı

Gerçek form dört adım, sekiz alan, her metin **en fazla 300 karakter**
(Slice Rush başvurusundan öğrenildi). Yukarıdaki uzun cevaplar yalnızca
kaynak; forma **bunlar** girilir. Sayılar 17 Aralık'ta doğrulandı:
sayaç 13/14 (düğme 18 Aralık'ta açılıyor), 11 aylık etkin cihaz (3'ten),
`npm run test:tycoon` 43/43, değişiklikler 1 ve 15 Aralık commit'lerinden.
"Testçilerin çoğu öğreticiyi geçti" gibi Play'in göstermediği şeyler
bilerek yazılmadı.

Alanlara JS ile değer verme, Angular almıyor: alanı odakla, `ctrl+a`,
klavyeyle yaz. Sonunda **Uygula**.

### 1. Kapalı testiniz hakkında

*Testçileri nereden buldunuz?*
```
Closed-testing exchange groups for independent Android developers on Telegram, where developers install and test each other's apps, and direct messages to developers there. All joined via the Google Group linked to the test and installed from Play. Twelve have stayed opted in throughout.
```
*Testçi bulmak ne kadar kolaydı?* **Ne zor ne de kolay**

*Testçilerden nasıl bir etkileşim aldınız (beklentiyle tutarlı mı)?*
```
11 devices opened it in the last 28 days, up from 3. Idle games are played in short visits, so that matched my expectation. What testers could not show is the branch restart loop, which takes days of play; that is what I need real players for, and analytics now measure it.
```
*Geri bildirimi özetleyin, nasıl topladınız?*
```
Via direct messages with screenshots, Play Console engagement data and my own play on a phone. The main problems: the tutorial stopped before the first money, the cash counter was cut off on small screens in Turkish, and a pile of goods could get stuck unpicked. All fixed.
```

### 2. Oyununuz hakkında

*Hedef kitle?*
```
Idle-game players who like short check-ins: a few minutes of decisions, then the factory runs offline. Teens and adults worldwide, in nine languages. Not made for children; no chat, no user-generated content.
```
*Oyununuzu diğerlerinden ayıran ne?*
```
The puzzle is the bottleneck: four stations in a line and only the slowest one is worth upgrading, and the game names it, so spending is a decision, not a guess. Stations double at milestones and the factory visibly re-fits itself: steel, chrome, gold.
```
*İlk yıl kaç yükleme?* **Bilmiyorum**

### 3. Üretime hazırlık durumunuz

*Kapalı testten öğrendiklerinizle ne değiştirdiniz?*
```
The tutorial now walks the whole line and asks for the first upgrade only when it is affordable; the cash counter fits small screens; stuck piles are fixed; nine languages; a snowy seasonal event; anonymous analytics to see where players stop. Fixes are covered by automated checks.
```
*Üretime hazır olduğuna nasıl karar verdiniz?*
```
Complete and stable: four stations, upgrades, managers, research, daily tasks, goals, offline earnings and branches, offline play with a backup code. Every build passes 43 automated checks on the packaged game, including economy balance. Optional rewarded video and three one-time purchases.
```

### 4. Ek test

*Bu sefer neleri farklı yaptınız?* (ilk başvuru; form bu adımı
göstermezse atla)
```
This is the first application. During the test three builds shipped (9-11): the tutorial and small-screen fixes, eight more languages, a seasonal event, and analytics so that after launch I can see which station or hour loses players and fix that.
```

## Gönderildi — 21 Aralık

Kaan "Evet, başvur" dedi. Play: "Üretim erişimi başvurunuzu aldık",
inceleme genelde 7 gün, sonuç e-postayla. Form **üç adım, yedi alan**
çıktı (ilk başvuruda "Ek test" adımı yok, yani 8. cevap girilmedi).
Seçimler: "Ne zor ne de kolay", "Bilmiyorum". Metinler yukarıdakilerle
aynı, bir farkla: etkileşim cevabının ilk cümlesi 21 Aralık'taki Play
sayısına göre "12 devices were active in the last 28 days, up from 4."
oldu (17 Aralık'ta 11 ve 3'tü). Play Console hesabı artık `/u/0/`.

## İlk ret — 21 Aralık (Pazartesi) 19:52

"Oyununuzun daha fazla test edilmesi gerekiyor." 25 Aralık'ta panelde
sayaç "12 test kullanıcısı kesintisiz olarak 3 gündür kayıtlı"; inceleme
tarihinden 14 gün sonrası, yani düğme en erken **4 Ocak** civarı açılır.
Kapalı teste 25 Aralık'ta sürüm 12 gönderildi. Slice Rush'ın reddi
(17 Aralık) ayrı: `slicer/store/production-access.md`.

## İkinci başvuru — 25 Aralık'ta hazırlandı, gönderilmedi

Düğme en erken **4 Ocak** civarı açılıyor; Kaan "başvur" demeden
gönderilmiyor. Seçimler, hedef kitle, "ayıran ne" ve "testçileri nereden
buldunuz" cevapları ilk başvurudakiyle aynı. Bu sefer **"Ek test" adımı
çıkar** (Slice Rush'ta retten sonra çıktı).

**29 Aralık:** cevaplar sürüm 20'ye göre okundu (bulut kayıt, özel
siparişler, 48 denetim). 17 yalnızca dahili testteydi, o yüzden "12 to 20"
yerine "up to 20". Hafta sonu yarışı 20'de **yok**, cevaplarda geçmiyor;
21 kapalı teste çıkmadan eklenmez. Son 28 günün etkin cihazı 28 Aralık'ta
**12**.

`[N]` başvuru günü Play Console'dan okunacak; 21 Aralık'ta 12'ydi.

*Etkileşim beklentiyle tutarlı mı?* (251 karakter)
```
[N] devices were active in the last 28 days. Idle games are played in short visits, so that matched my expectation. What a small group could not show is the branch restart loop, which takes days of play; analytics now measure how far each player gets.
```

*Geri bildirim ve nasıl toplandı?* (275 karakter)
```
Via direct messages with screenshots, Play Console engagement data and my own play on a phone. The problems found: the tutorial stopped too early, the cash counter was cut off on small screens in Turkish, goods could get stuck, and the first minutes were too slow. All fixed.
```

*Ne değiştirdiniz?* (267 karakter)
```
The first shipment pays a big bonus and the first manager costs only 5K, so the factory gets going sooner. The game now says when a new branch is worth opening, and three new cars extend the late game. Earlier builds fixed the tutorial, small screens and stuck goods.
```

*Üretime hazır olduğuna nasıl karar verdiniz?* (282 karakter)
```
Complete and stable: four stations, upgrades, managers, research, daily tasks, offline earnings and branches, with cloud save. Each release goes through 48 automated check scripts on the packaged game, including economy balance. Optional rewarded video and three one-time purchases.
```

*Bu sefer neleri farklı yaptınız?* (294 karakter)
```
After the 21 December review, new builds up to 20 went to the closed test: a quicker start, reachable final milestones, a clear cue for when to open a new branch, less waiting on short daily visits, three new cars, a button that spends all research points, timed special orders, and cloud save.
```

### 2 Ocak 2027: sayaç 11/14, cevaplar 23'e göre yenilendi

Play'de okundu: "12 test kullanıcısı kesintisiz olarak **11 gündür**
kayıtlı", yani düğme **5 Ocak** civarı açılır. 23 (1.0) kapalı testte yayında
(1 Ocak 13:29). Son 28 gün: aylık etkin cihaz **12** (+%20), ilk açılış 4
(-%50), edinme 3 (-%67), 7 gün elde tutma 1.

**Risk:** analitikte (5 Aralık - 1 Ocak) Kaan'ın telefonu ve otomatik test
cihazları (OnePlus8Pro, sdk_gphone64) çıkınca **4 cihaz** kalıyor. Biri müdür
aldı ve toplam 25 seviyeyi geçti, biri üç ayrı gün girdi, ikisi yalnızca ilk
açılış. Analitik 11'den beri var, daha eski sürümde kalan testçi görünmez. Ret
"daha fazla test" diyordu; cevaplar bunu değiştirmez, testçilerin başvurudan
önce oyunu birkaç gün açması değiştirir.

Aşağıdakiler 25-29 Aralık metinlerinin yerine geçer. Seçimler, hedef kitle ve
"ayıran ne" aynı. Gönderilen gün "12" yeniden okunur. Kaan "gönder" demeden
gönderilmiyor.

*Testçileri nereden buldunuz?* (299 karakter)
```
Closed-testing exchange groups for independent Android developers on Telegram, where developers install and test each other's apps, and direct messages to developers there. All joined via the Google Group linked to the test and installed from Play. Twelve have stayed opted in since the last review.
```

*Etkileşim beklentiyle tutarlı mı?* (297 karakter)
```
Partly. Play Console shows 12 monthly active devices, but most visits were short and few people came back after a week. An idle game should be opened for a minute on many days, so that was below what I hoped. The newest builds work on exactly this: reasons to return, even after several days away.
```

*Geri bildirim ve nasıl toplandı?* (299 karakter)
```
Via direct messages with screenshots, Play Console engagement data, in-game analytics and my own play on a phone. The problems found: the tutorial stopped too early, the first minutes were slow, text was cut off on small screens, and there was no reason to come back after a few days. All addressed.
```

*Ne değiştirdiniz?* (295 karakter)
```
The first shipment pays a big bonus and the first manager is cheap, so the factory gets going in the first minute. Added timed special orders, a weekend race, three new cars, cloud save and a gift for players who return after days away. Fixed daily reward, boost and ad bugs; no alerts at night.
```

*Üretime hazır olduğuna nasıl karar verdiniz?* (292 karakter)
```
Complete and stable: four stations, managers, research, daily tasks, offline earnings and branches, in nine languages, with cloud save. More than 50 automated check scripts play the packaged game before release, including economy balance. Optional rewarded video and three one-time purchases.
```

*Bu sefer neleri farklı yaptınız?* (294 karakter)
```
Since the 21 December review the closed test moved from build 11 to 23. Instead of only fixing reports, I looked at where players stop: a faster first minute, a clear cue for opening a new branch, orders and a weekend race to play for, and a welcome-back gift with reminders on days 2, 3 and 7.
```

Başvurudan önce:

- [ ] `[N]` doldurulmuş, cümle o sayıyla hâlâ doğru.
- [ ] Sayaç 14 günü geçmiş, düğme açık.
- [ ] Üretime terfi günü: liderlik tablosu için Play Oyun Hizmetleri
      yayınlanmış olmalı (`BULUT.md`). Yayın Kaan'ın onayıyla.
