# Kapalı test için testçi çağrısı — Motor Works

Yapısı Fruit Hole'unkinin aynısı (`fruithole/store/production-access.md`
→ "Ne yazılacak"): kısa, İngilizce, karşıdakine ne yapacağını söyleyen,
ve **bağlantı vermiyor, adres istiyor**.

Uygulama kimliği: `com.kaancetinkaya.motorworks`

Bir farkı var ve çağrıya giriyor: boşta çalışan bir oyunda testçiden
istenen şey "yarım saat oyna" değil, **kapatıp ertesi gün aç**. Çevrimdışı
kazanç, günlük ödül ve bildirim ancak öyle denenir, ve bugüne kadar
yakalanan hataların ikisi tam oradaydı.

---

## r/alphaandbetausers

Başlık:

```
[Android] Motor Works - an idle car factory where the bottleneck is the puzzle, looking for closed testers
```

Gövde:

```
I've been building this on my own. It's an idle factory: four stations
in a line — press, paint, assembly, delivery — and parts move down the
chain. The whole game is finding which station everything else is
waiting on and spending there, because upgrading any other one buys you
nothing. The game names it for you, so it is a decision rather than a
guessing game.

Every station doubles at 10, 25, 50, 100 levels and so on, and the
factory visibly re-fits itself as it passes them: iron, steel, polished
steel, chrome, gold. When a branch stops paying you hand it over and
start a new one with a permanent multiplier.

It's on Google Play's closed test, which means I have to add people by
hand. Comment or DM me the Gmail address you use on your phone and I'll
put you on the list tonight. It has to be the account your phone's Play
Store is signed in to, otherwise the invite just 404s for you.

What I actually need from an idle game is the thing a single session
cannot show: play for ten minutes, close it, and open it again the next
day. Offline earnings, the daily reward and the notification only get
tested that way. If a number looks wrong when you come back, screenshot
it — that is exactly how the last two bugs here were found.

Free, no signup, works offline.
```

## r/TestMyApp

Aynı metin, **ilk iki paragraf atılarak**.

## r/AndroidGaming

**Önce kuralları oku** — çoğu büyük oyun alt forumu kendi oyununu
tanıtmayı yasaklıyor ya da haftanın bir gününe bağlıyor.

## r/incremental_games

Bu oyunun asıl kitlesi burası ve Reddit'teki en bilgili geri bildirim
oradan geliyor — ama o kitle dengeyi ilk yarım saatte okuyor, yani
övgü de eleştiri de sert olur. Kuralları yine önce oku; birçok alt
forumun tanıtım için ayrı bir günü var.

---

## Telegram, karşılıklı test grupları ve Türkçe tanıdıklar

İkisi de iki testi birden kapsıyor, o yüzden tek yerde duruyor:
`slicer/store/testers.md` → "Telegram / karşılıklı test grupları".

## Sorun bildiren birine ne söylenecek

Aynı sebeple o dosyada: `slicer/store/testers.md` → "Sorun bildiren
birine ne söylenecek". Kısası — menüdeki sürüm yazısına beş hızlı
dokunuş teşhis ekranını açıyor, **Copy** hepsini panoya alıyor.

## 9 Kasım: durum

Motor Works için **henüz testçi aranmadı**. Kapalı testte sürüm var
(alpha) ama 12 testçi / 14 gün sayacı başlamadı; 28 günde oyunu açan 2
cihaz büyük ihtimalle Kaan'ın kendi cihazları. Önceki notlarda geçen
"12 testçi kayıtlı" ve "5 Kasım'da üretime başvuruldu" yanlıştı
(`fruithole/store/ads.md`, 9 Kasım düzeltmesi).

Slice Rush'tan çıkan ders bu teste baştan girmeli: kayıt yetmiyor,
testçinin **14 gün boyunca** dönmesi gerekiyor ve test içinde en az bir
güncelleme yüklenmeli.

## 21 Aralık: inceleme sırasında "oyunu aç" mesajı

Üretim başvurusu 21 Aralık'ta gönderildi; inceleme ~7 gün. Google
testçilerin oyunu gerçekten oynayıp oynamadığına bakıyor — Slice Rush üç
kez bundan döndü (aylık etkin cihaz 3). Motor Works'te durum iyi (12),
ama inceleme süresince açık kalması işe yarar. Bu mesaj yeni testçi
aramıyor, **kayıtlı olanlardan** oyunu açmalarını istiyor. Kaan atıyor;
kimlere, onun kararı.

Yabancı testçilere (Telegram'da karşılıklı test yapılanlar):

```
Hey! Thanks again for testing Motor Works 🙏 Google is reviewing it for
release this week and it looks at whether testers actually play. Could
you open it in the next few days and collect your factory's earnings?
It's an idle game, so even a minute counts.
https://play.google.com/store/apps/details?id=com.kaancetinkaya.motorworks
Happy to do the same for your app anytime — just send the link.
```

Türkçe tanıdıklara:

```
Selam! Motor Works'ü test ettiğin için tekrar sağ ol 🙏 Google bu hafta
yayına alıp almayacağına bakıyor ve testçilerin oyunu gerçekten açıp
açmadığına bakıyor. Önümüzdeki birkaç gün bir açıp fabrikanın
kazancını toplar mısın? Boşta çalışan bir oyun, bir dakika bile yeter.
https://play.google.com/store/apps/details?id=com.kaancetinkaya.motorworks
```

Bağlantı mağaza sayfası, testçi zaten kayıtlı. Puan ya da yorum
istenmiyor (Play kuralına aykırı).

## 28 Aralık: ikinci başvurudan önce "oyunu aç" mesajı

Düğme ~4 Ocak'ta açılıyor. Aynı kural: kayıtlı testçilere, Kaan atıyor,
puan ya da yorum istenmiyor.

Yabancı testçilere:

```
Hey! Thanks for testing Motor Works 🙏 A new build is on its way with three
new cars. It's an idle game, so short visits are perfect: could you open it
on 2-3 different days this week and collect your earnings? Three things I'd
love your honest take on:
1) opening a new branch: is it clear why you'd do it?
2) which car are you building now?
3) any moment where you had nothing to do
Just reply here, one line is fine.
https://play.google.com/store/apps/details?id=com.kaancetinkaya.motorworks
Send me your app too and I'll open it on several days as well.
```

Türkçe tanıdıklara:

```
Selam! Motor Works'ü test ettiğin için sağ ol 🙏 Üç yeni araçlı sürüm yolda.
Boşta çalışan bir oyun, kısa girmek yeter: bu hafta 2-3 ayrı gün açıp
kazancını toplar mısın? Üç şeye bak:
1) yeni şube açmak: neden açtığın anlaşılıyor mu?
2) şu an hangi aracı üretiyorsun?
3) yapacak bir şey bulamadığın an oldu mu?
Buraya tek satır yazman yeter.
https://play.google.com/store/apps/details?id=com.kaancetinkaya.motorworks
```

## 2 Ocak 2027: ikinci başvurudan önceki son mesaj

Düğme 5 Ocak civarı açılıyor. Kayıtlı testçilere, Kaan atıyor; puan ya da
yorum istenmiyor. 23 yayında.

Yabancı testçilere:

```
Hey! Thanks for testing Motor Works 🙏 The new build is live: special orders,
a weekend race and a gift when you come back after a few days. Could you
update it and open it on 2-3 different days this week? A minute is enough,
it's an idle game.
One question: was there a moment where you had nothing to do?
https://play.google.com/store/apps/details?id=com.kaancetinkaya.motorworks
Send me your app too and I'll open it on several days as well.
```

Türkçe tanıdıklara:

```
Selam! Motor Works'ü test ettiğin için sağ ol 🙏 Yeni sürüm geldi: özel
siparişler, hafta sonu yarışı ve birkaç gün sonra dönene hediye. Güncelleyip
bu hafta 2-3 ayrı gün açar mısın? Bir dakika bile yeter.
Tek sorum: yapacak bir şey bulamadığın an oldu mu?
https://play.google.com/store/apps/details?id=com.kaancetinkaya.motorworks
```
