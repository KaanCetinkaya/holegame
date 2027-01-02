# Play Store Listelemesi — Slice Rush

> Bunları Play Console'a yapıştır. Karakter sınırları yazılı.

**15 Aralık 2026 güncellemesi:** oyun artık dokuz dilde (sürüm 7) ve mağaza
sayfası da öyle — çeviriler `listing-translations.md` içinde, Türkçe dahil.
Aşağıdaki paragraf o günden önceki durumu anlatıyor.

**Oyunun arayüzü İngilizce.** Eylül 2026'da Türkçeden çevrildi: mağaza metni
İngilizceydi ama oyun açılınca "BÖLÜM 1" yazıyordu. Hedef ülke ABD ve Avrupa
(sebebi `fruithole/store/social.md` → "Neden burası": Türkiye'de eCPM beşte
bir). Bu yüzden **Türkçe listeleme açılmıyor** — açılırsa oyun Türkçe
sanılır.

## Uygulama adı (≤ 30 karakter)

```
Slice Rush: Cut It All
```

**Yayına almadan önce Play'de mutlaka arat.** Fruit Hole'da bu kontrol
atlandığı için 13 bin yorumlu bir rakiple aynı ada düşüldü.

## Kısa açıklama (≤ 80 karakter)

```
Steer the blade, cut everything in half, dodge the bars. One finger.
```

## Tam açıklama (≤ 4000 karakter)

```
The blade flies itself. All you do is set its height. 🔪

Slide your finger up and down and cut everything the blade meets as it runs
down the corridor. Melons, apples, oranges, cake, barrels, cans, crates —
all of them really do come apart: you see the cut face, and the two halves
tumble away.

🔪 THE CUT IS REAL
Nothing is swapped for a pre-broken model. The object is split at exactly
the height the blade passed through — cut near the top and you get a cap and
a bowl, cut through the middle and you get two even halves. You cannot cut
the same melon the same way twice.

🔥 COMBO
Every cut in a run grows the combo, and a bigger combo makes each cut pay
more. Playing safe ends the run; playing well pays for it.

⛔ RED BARS
Bars hang from above and stand up from the floor. The gap they leave is
where the blade has to be. Hit one and the run is over — start again, or
watch a short video and carry on from where you were.

💣 MINES, AND WORSE
From the eighth level there is something you must not cut. A mine sits on
the very line the fruit is running along, so the only answer is to leave the
line and come back. Further in, the corridor asks harder questions: a clamp
with one narrow window, three gates alternating floor and ceiling, two
windows at different heights, a window with a mine waiting just past it,
and — last of all — a window that will not hold still, drifting up and
down while you close on it. Everything before it asked you for a height;
that one asks you for a moment.

🌄 SIX EVENINGS
The corridor changes every four levels: twilight, desert, ice, forest,
volcano, night. Sky, hills, fog and the floor under the blade.

🗡️ SIX BLADES
Every cut earns coins. Steel, copper, emerald, sapphire, gold, obsidian —
each reaches a little further than the last. That is worth having in the
tight gaps late on, and it means you meet the mines sooner too.

🎯 GOALS
Nine of them, and every one pays coins: a hundred cuts, an unbroken chain, a
week of coming back. The second half of each pair only appears once you have
taken the first.

⭐ STARS
One, two or three per level depending on how much you cut. Clearing
everything is always possible — the question is the line you take. The level
map keeps every score, so you can go back for a star you left behind.

🎁 A REWARD EVERY DAY
Come back tomorrow and the next reward is bigger — come back on seven days
and it is a blade's worth of coins.

⚡ ONE FINGER, FULLY OFFLINE
One axis, one motion. No connection needed, no account, and your save lives
on your phone. In nine languages.

Pick up the blade.
```

Bu metnin karakter sayısı ~1.700, sınır 4.000. Yeri var; doldurmak zorunlu
değil ve Fruit Hole'un 3.989'u bir erdem değil.

## Kategori / etiketler

- Kategori: **Oyunlar → Aksiyon** (ya da Gündelik; tür Play'de ikisinde de var)
- Etiketler: slicing, knife, reflex, one finger, offline, arcade, satisfying

## İçerik derecelendirmesi

Şiddet yok (kesilen şeyler meyve ve kutu), korku yok, kumar yok, kullanıcılar
arası etkileşim yok. **Reklam içeriyor** (yalnızca ödüllü video). Uygulama içi
satın alma **var** (sürüm 9'dan itibaren, iki kalıcı ürün: `iap.md`).

## Veri güvenliği formu

- İlerleme `localStorage`'da, cihazda kalıyor; forma girmiyor.
- Bulut kayıt açılınca form değişiyor: `BULUT.md`, "Veri güvenliği formu".
- 25 Aralık 2026'da üç satır eklendi ve incelemeye gönderildi; hiçbiri
  paylaşılmıyor:
  - **İşlem geçmişi** (satın alma geçmişinin Türkçe konsoldaki adı): zorunlu,
    amaç Analiz
  - **Kullanıcı kimlikleri** (Play Games oyuncu kimliği): isteğe bağlı, amaç
    uygulama işlevi
  - **Diğer işlemler** (liderlik tablosuna giden puan): isteğe bağlı, amaç
    uygulama işlevi
- Üçüncü taraf: **Google AdMob** (reklam kimliği ve ölçüm verisi)
- Gizlilik politikası: **`docs/privacy-slicerush.html`**
  → `https://kaancetinkaya.github.io/holegame/privacy-slicerush.html`

Fruit Hole'unki kullanılmıyor: o sayfa banner ve geçiş reklamından
bahsediyor, Slice Rush'ta ikisi de yok. Yanlış beyan Play'in veri
güvenliği formunu yalanlar.

## Hazır görseller (bu klasörde)

- `icon-512.png` — mağaza ikonu, tam 512×512 (zorunlu)
- `feature-1024x500.png` — öne çıkan grafik (zorunlu)
- `1-cut.png` — karpuz tam ikiye ayrılırken
- `2-combo.png` — kombo çarpanı ekranda
- `3-bars.png` — kırmızı demirler ve aradaki boşluk
- `4-clear.png` — bölüm sonu, üç yıldız
- `5-blades.png` — bıçak dükkânı
- `6-looks.png` — bıçak görünümleri, yarısı açık
- `7-goals.png` — hedefler, ikisi alınmayı bekliyor
- `8-menu.png` — ana menü

Telefon görüntüleri 1080×1920, `tablet/` içindekiler 1440×2560. Aramada
yalnızca ilk iki kare görünüyor, ve o ikisi oyunun ne olduğunu anlatmalı:
**bir kesme anı, bir kombo.**

Görseller `scratchpad/slshots.mjs` ile üretiliyor; oyun değişince komutu
yeniden çalıştırmak yeterli.

**23 Aralık 2026'da yeniden çekildi**: bıçak artık ucu önde uçuyor ve eski
kareler onu ters gösteriyordu. Play Console'a **henüz yüklenmedi**; sürüm 9
ile aynı gün yüklenmeli, yoksa mağaza oyunda olmayan bir ekranı gösterir.
`clips/` altındaki dört video hâlâ eski bıçakla.

**Kare üstündeki yazıda sayı verme.** Bir tur "on beş bölüm" yazdı; oyunda
öyle bir sınır yok — `buildCourse(n)` her n için parkur üretiyor. Testler
1-15 arasını ölçtüğü için öyle sanılmıştı.

## Yayın öncesi kontrol listesi

0. **Yeni mağaza görsellerini Play Console'a yükle** (telefon, tablet ve öne
   çıkan grafik); sürüm 9 ile birlikte.
1. **`npm run release:slicer`** ile derle. `aab:slicer` değil: `release:`
   olan `ADS_TESTING`'i kapatıyor, öteki test reklamıyla derliyor ve derleme
   yine başarılı olduğu için bu ancak AdMob panelinde aylar sonra sıfır
   görerek fark edilir.
2. ~~`AD_UNITS.rewarded` gerçek AdMob birimiyle değiştirilmeli~~ — **yapıldı**
   (7 Ekim 2026): `ca-app-pub-2542927456156553/6043545961`
3. ~~`patch-manifest.mjs` içindeki `slicer.appId`~~ — **yapıldı**:
   `ca-app-pub-2542927456156553~2923303466`
4. Uygulama adı Play'de tekrar aratılmalı — **hâlâ yapılmadı**
5. `app-version.json` → yükledikten sonra `npm run uploaded:slicer`
6. Gizlilik politikası sayfası yayında mı (`docs/privacy-slicerush.html`)
   — **hâlâ doğrulanmadı**; konteynerden GitHub Pages'e çıkış kapalı,
   tarayıcıdan bakılacak

## Yayın durumu — 7 Ekim 2026

**Sürüm 1 (1.0) derlendi ve yüklendi.** `npm run release:slicer`, yani
reklamlar canlı: `LIVE_ADS=1` `ADS_TESTING`'i kapatıyor ve derlemede
doğrulandı.

Play Console tarafında doldurulanlar: içerik derecelendirmesi (3+, reklam
içerir), veri güvenliği (yalnızca **cihaz kimliği**, toplanıyor + paylaşılıyor,
amaç reklam), hedef kitle **13+**, reklam beyanı evet, kategori Gündelik,
mağaza metni ve on yedi görsel.

**Hedef kitle neden 13+:** 13 altı işaretlenirse oyun "Aileler" programına
giriyor, reklamlar kişiselleştirilemiyor ve tek gelir kalemi düşüyor. Beyan
kaçamak değil — oyun çocuğa özel yapılmadı, çizgi film maskotu ya da "çocuklar
için" dili yok.

**Önce dahili test, sonra kapalı test.** Oyun o güne kadar hiçbir telefonda
çalışmamıştı; dahili test incelemeye girmiyor ve bozuk bir paketi kapalı teste
göndermeden gösteriyor.
