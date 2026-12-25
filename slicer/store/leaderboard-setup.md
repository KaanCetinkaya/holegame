# Liderlik tablosu — durum ve kalan adımlar

Oyun tarafı hazır (README, "Puan ve liderlik tablosu"). Kurulumun genel
açıklaması ve eski arızalar: `fruithole/store/leaderboard-setup.md`.

| | |
|---|---|
| Oyun Hizmetleri projesi | Slice Rush, `1086038553044` (`play-games.json`) |
| Tablo | `Daily Challenge`, `CgkI1OPE580fEAIQAw` (`index.html`, `LEADERBOARD_ID`) |
| Ayarlar | tam sayı, önce en büyük, hile koruması açık, en yüksek skor 10.000 |
| Durum | **taslak** (24 Aralık 2026), yayınlanmadı |

Sıralama yönü ve en yüksek skor **yayınlandıktan sonra değiştirilemiyor**.
Puanın tavanı değişecekse (`PUAN_TAVAN`) önce burası.

## Kalan

1. **Telefonda dene.** Sürüm 9 kapalı teste çıkınca, test kullanıcısı
   hesabıyla: günün parkurunu bitir → bitiş ekranında **Puan** satırına
   dokun → giriş → tabloda kendini gör. Açılmazsa sürüm yazısına beş kez
   dokun, **LİDERLİK** bölümü sebebi yazıyor (kod 10 imza, 4 giriş yok).
2. **Yayınla**, üretimden önce. Taslakta yalnızca test kullanıcıları
   girebiliyor; ötekiler düğmeyi görür ama açamaz. Yayın bütün Oyun
   Hizmetleri yapılandırmasını kapsıyor ve "Kayıtlı oyunlar"ı **kalıcı**
   yapıyor (`BULUT.md`), o yüzden 1. adımdan ve Kaan'ın onayından sonra.
3. ~~Veri güvenliği formu~~: 25 Aralık 2026'da oyuncu kimliği ve puan
   eklendi, incelemeye gönderildi (`listing.md`, "Veri güvenliği formu").
