// Bulut kayıt — üç oyunun ortak katmanı (Fruit Hole, Slice Rush, Motor Works).
//
// İlerleme yalnızca `localStorage`'daydı: telefon değişince ya da oyun
// silinince gidiyordu. Burası onu Play Games "Kayıtlı Oyunlar"a kopyalıyor.
//
// Tek dosya, çünkü en tehlikeli yeri — hangi kaydın hangisinin üstüne
// yazılacağı — üç kopyada ayrı ayrı bozulabilecek bir karar. Kaynakta
// `<script src>` ile geliyor, `build-www.mjs` pakete gömüyor.
//
// Kurallar:
//   1. Yerel kayıt esas. Bulut hiç yoksa oyun aynen oynanıyor.
//   2. İlerlemesi olan bir kaydın üstüne, oyuncuya sormadan yalnızca o
//      kayıt buluttakinin **eski hâli** ise yazılıyor. İki telefonda ayrı
//      ayrı ilerlenmişse seçimi oyuncu yapıyor.
//   3. Yerine başkası geçen kayıt silinmiyor, `bulut_onceki`nde duruyor
//      ve perdeden geri alınabiliyor.
//   4. Yazmadan önce hep okunuyor, ve çevrimdışıyken hiç yazılmıyor:
//      eklenti çakışmada "en son yazan kazanır" diyor, yani kuyrukta
//      bekleyen eski bir yazma öteki telefonun kaydını ezebilirdi.
//
// Bu dosya <head>'de, oyunun modülünden **önce** çalışıyor. Buluttan gelen
// kayıt da o yüzden doğrudan yazılmıyor: `bulut_bekleyen`e konup sayfa
// yenileniyor ve burada, oyun daha hiçbir şey okumamışken yerine geçiyor.
// Doğrudan yazılsaydı `pagehide`da kaydeden oyun eskisini üstüne basardı.
(() => {
  'use strict';
  const META = 'bulut_meta', BEKLEYEN = 'bulut_bekleyen';
  const ONCEKI = 'bulut_onceki', HABER = 'bulut_haber';
  const SURUM = 1, AD = 'save';

  const oku = k => { try { return localStorage.getItem(k); } catch { return null; } };
  const yaz = (k, v) => { try { localStorage.setItem(k, v); return true; } catch { return false; } };
  const sil = k => { try { localStorage.removeItem(k); } catch {} };
  const nesne = k => {
    try { const v = JSON.parse(oku(k)); return v && typeof v === 'object' ? v : null; }
    catch { return null; }
  };

  // ---- Bekleyen kaydı yerine koy (oyun açılmadan) ----
  (() => {
    const b = nesne(BEKLEYEN);
    if (!b || !b.kv || !Array.isArray(b.sil)) { sil(BEKLEYEN); return; }
    const eski = {};
    for (const k of new Set([...b.sil, ...Object.keys(b.kv)])) eski[k] = oku(k);
    let tamam = true;
    for (const k of b.sil) sil(k);
    for (const k in b.kv) if (!yaz(k, b.kv[k])) { tamam = false; break; }
    if (!tamam) {
      // Depo dolu: yarım bir kayıt, eski kayıttan kötü. Geri al.
      for (const k in eski) sil(k);
      for (const k in eski) if (eski[k] !== null) yaz(k, eski[k]);
    } else {
      if (b.meta) yaz(META, JSON.stringify(b.meta));
      yaz(HABER, '1');
    }
    sil(BEKLEYEN);
  })();

  // ---- Yazılar (sıra oyunlarınkiyle aynı: en tr es pt id ru hi de fr) ----
  const Y = {
    btn: ['☁️ Cloud save', '☁️ Bulut kayıt', '☁️ Guardado en la nube', '☁️ Salvar na nuvem', '☁️ Simpan di cloud', '☁️ Облачное сохранение', '☁️ क्लाउड सेव', '☁️ Cloud-Speicher', '☁️ Sauvegarde cloud'],
    acik: ['Sign in with Google Play Games and your progress comes back on a new phone or after a reinstall.',
      'Google Play Games ile giriş yap; telefon değişse de oyun silinse de ilerlemen geri gelsin.',
      'Inicia sesión con Google Play Juegos y tu progreso volverá en un teléfono nuevo o al reinstalar.',
      'Entre com o Google Play Games e seu progresso volta em um celular novo ou ao reinstalar.',
      'Masuk dengan Google Play Game agar progresmu kembali di ponsel baru atau setelah instal ulang.',
      'Войди через Google Play Игры, и прогресс вернётся на новом телефоне или после переустановки.',
      'Google Play Games से साइन इन करो, नए फ़ोन पर या दोबारा इंस्टॉल करने पर प्रगति वापस मिलेगी।',
      'Melde dich mit Google Play Spiele an, dann ist dein Fortschritt auf einem neuen Handy oder nach einer Neuinstallation wieder da.',
      'Connecte-toi avec Google Play Jeux et ta progression reviendra sur un nouveau téléphone ou après une réinstallation.'],
    giris: ['Sign in', 'Giriş yap', 'Iniciar sesión', 'Entrar', 'Masuk', 'Войти', 'साइन इन करो', 'Anmelden', 'Se connecter'],
    girisOlmadi: ['Sign-in did not finish.', 'Giriş tamamlanmadı.', 'No se completó el inicio de sesión.', 'O login não foi concluído.', 'Proses masuk belum selesai.', 'Вход не завершён.', 'साइन इन पूरा नहीं हुआ।', 'Anmeldung nicht abgeschlossen.', 'La connexion n’a pas abouti.'],
    surer: ['Syncing…', 'Eşitleniyor…', 'Sincronizando…', 'Sincronizando…', 'Menyinkronkan…', 'Синхронизация…', 'सिंक हो रहा है…', 'Wird synchronisiert…', 'Synchronisation…'],
    tamam: ['Saved to the cloud: {0}', 'Buluta kaydedildi: {0}', 'Guardado en la nube: {0}', 'Salvo na nuvem: {0}', 'Tersimpan di cloud: {0}', 'Сохранено в облаке: {0}', 'क्लाउड में सेव हुआ: {0}', 'In der Cloud gespeichert: {0}', 'Sauvegardé dans le cloud : {0}'],
    bos: ['Nothing to save yet. It starts by itself as you play.', 'Henüz kaydedilecek bir şey yok. Oynadıkça kendiliğinden başlar.', 'Aún no hay nada que guardar. Empezará solo cuando juegues.', 'Ainda não há nada para salvar. Começa sozinho quando você jogar.', 'Belum ada yang disimpan. Akan mulai sendiri saat kamu bermain.', 'Пока нечего сохранять. Начнётся само, когда ты поиграешь.', 'अभी सेव करने को कुछ नहीं है। खेलने पर अपने आप शुरू होगा।', 'Noch nichts zu speichern. Es startet von selbst, wenn du spielst.', 'Rien à sauvegarder pour l’instant. Cela démarrera tout seul en jouant.'],
    yok: ['No connection. Your progress is safe on this phone.', 'Bağlantı yok. İlerlemen bu telefonda duruyor.', 'Sin conexión. Tu progreso sigue en este teléfono.', 'Sem conexão. Seu progresso está neste celular.', 'Tidak ada koneksi. Progresmu aman di ponsel ini.', 'Нет связи. Прогресс хранится на этом телефоне.', 'कनेक्शन नहीं है। प्रगति इस फ़ोन में सुरक्षित है।', 'Keine Verbindung. Dein Fortschritt liegt auf diesem Handy.', 'Pas de connexion. Ta progression reste sur ce téléphone.'],
    hata: ['The cloud did not answer. Your progress is safe on this phone.', 'Bulut cevap vermedi. İlerlemen bu telefonda duruyor.', 'La nube no respondió. Tu progreso sigue en este teléfono.', 'A nuvem não respondeu. Seu progresso está neste celular.', 'Cloud tidak merespons. Progresmu aman di ponsel ini.', 'Облако не ответило. Прогресс хранится на этом телефоне.', 'क्लाउड से जवाब नहीं मिला। प्रगति इस फ़ोन में सुरक्षित है।', 'Die Cloud antwortet nicht. Dein Fortschritt liegt auf diesem Handy.', 'Le cloud ne répond pas. Ta progression reste sur ce téléphone.'],
    yeni: ['The cloud save is from a newer version. Update the game first.', 'Buluttaki kayıt daha yeni bir sürümden. Önce oyunu güncelle.', 'La partida en la nube es de una versión más nueva. Actualiza el juego.', 'O save na nuvem é de uma versão mais nova. Atualize o jogo.', 'Simpanan cloud berasal dari versi lebih baru. Perbarui game dulu.', 'Сохранение в облаке из новой версии. Сначала обнови игру.', 'क्लाउड सेव नए वर्शन का है। पहले गेम अपडेट करो।', 'Der Cloud-Stand stammt aus einer neueren Version. Aktualisiere das Spiel.', 'La sauvegarde cloud vient d’une version plus récente. Mets le jeu à jour.'],
    simdi: ['Sync now', 'Şimdi eşitle', 'Sincronizar ahora', 'Sincronizar agora', 'Sinkronkan sekarang', 'Синхронизировать', 'अभी सिंक करो', 'Jetzt synchronisieren', 'Synchroniser'],
    kapat: ['Close', 'Kapat', 'Cerrar', 'Fechar', 'Tutup', 'Закрыть', 'बंद करो', 'Schließen', 'Fermer'],
    sonra: ['Decide later', 'Sonra karar ver', 'Decidir luego', 'Decidir depois', 'Putuskan nanti', 'Решить позже', 'बाद में तय करो', 'Später entscheiden', 'Décider plus tard'],
    ikiB: ['Two different saves', 'İki farklı kayıt var', 'Dos partidas distintas', 'Dois saves diferentes', 'Dua simpanan berbeda', 'Два разных сохранения', 'दो अलग सेव', 'Zwei verschiedene Stände', 'Deux sauvegardes différentes'],
    iki: ['Which one do you want to go on with? The other one is kept on this phone.', 'Hangisiyle devam edelim? Öteki bu telefonda saklanır.', '¿Con cuál quieres seguir? La otra se guarda en este teléfono.', 'Com qual você quer continuar? O outro fica guardado neste celular.', 'Mau lanjut dengan yang mana? Yang lain tetap disimpan di ponsel ini.', 'С каким продолжить? Другое останется на этом телефоне.', 'किससे आगे बढ़ना है? दूसरा इस फ़ोन में रखा रहेगा।', 'Mit welchem willst du weiterspielen? Der andere bleibt auf diesem Handy.', 'Avec laquelle continuer ? L’autre est gardée sur ce téléphone.'],
    buTel: ['📱 This phone', '📱 Bu telefon', '📱 Este teléfono', '📱 Este celular', '📱 Ponsel ini', '📱 Этот телефон', '📱 यह फ़ोन', '📱 Dieses Handy', '📱 Ce téléphone'],
    bulut: ['☁️ Cloud', '☁️ Bulut', '☁️ Nube', '☁️ Nuvem', '☁️ Cloud', '☁️ Облако', '☁️ क्लाउड', '☁️ Cloud', '☁️ Cloud'],
    ileri: ['further ahead', 'daha ileride', 'más avanzada', 'mais avançado', 'lebih maju', 'дальше', 'ज़्यादा आगे', 'weiter', 'plus avancée'],
    geldi: ['☁️ Your progress is back', '☁️ İlerlemen geri geldi', '☁️ Tu progreso ha vuelto', '☁️ Seu progresso voltou', '☁️ Progresmu sudah kembali', '☁️ Прогресс восстановлен', '☁️ प्रगति वापस आ गई', '☁️ Dein Fortschritt ist zurück', '☁️ Ta progression est de retour'],
    onceki: ['Go back to the other save', 'Öteki kayda dön', 'Volver a la otra partida', 'Voltar ao outro save', 'Kembali ke simpanan lain', 'Вернуть другое сохранение', 'दूसरे सेव पर लौटो', 'Zum anderen Stand zurück', 'Revenir à l’autre sauvegarde'],
    emin: ['Tap again: {0}', 'Tekrar dokun: {0}', 'Toca otra vez: {0}', 'Toque de novo: {0}', 'Ketuk lagi: {0}', 'Нажми ещё раз: {0}', 'फिर से दबाओ: {0}', 'Nochmal tippen: {0}', 'Touche encore : {0}'],
  };
  const DIL = ['en', 'tr', 'es', 'pt', 'id', 'ru', 'hi', 'de', 'fr'];

  let c = null;                 // oyunun verdiği ayarlar
  let meta = nesne(META) || {}; // { hesap, id, rev, hash, imza, an, deneme }
  let girisVar = false, hesap = '';
  let mesgul = false, tekrar = false, kilit = false, taze = false;
  let karar = null, ertelendi = false;   // oyuncunun seçmesi gereken bulut kaydı
  let durum = 'giris', sonHata = '';
  let temel = null;                      // öne geldiğimiz andaki kayıt
  let perde = null, eminMi = false;

  const dil = () => { const d = c.dil(); return d >= 0 && d < DIL.length ? d : 0; };
  const t = (k, a) => Y[k][dil()].replace('{0}', () => (a === undefined ? '' : a));
  const saat = an => new Date(an).toLocaleString(DIL[dil()],
    { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
  const cevrimdisi = () => navigator.onLine === false;

  function topla() {
    const kv = {};
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k && c.anahtar(k)) kv[k] = localStorage.getItem(k);
      }
    } catch {}
    return kv;
  }
  function metinHash(s) {
    let h = 2166136261;
    for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return (h >>> 0).toString(36) + '.' + s.length;
  }
  // `sade`: oynanmasa da değişen alanı (Motor Works'ün `seen`i) çıkarıyor.
  // Çıkarılmazsa oyunu yalnızca açmak "bu telefonda ilerlenmiş" sayılırdı.
  const hash = kv => metinHash(Object.keys(kv).sort()
    .map(k => k + '\u0000' + (c.sade ? c.sade(k, kv[k]) : kv[k])).join('\u0001'));
  // { puan, metin } ya da null: kaybedilecek bir ilerleme yok.
  const ilerleme = kv => { try { return c.ilerleme(kv) || null; } catch { return null; } };
  // Oyuncunun **yaptıklarının** imzası. Kendi kendine kazanan bir oyunda
  // kasa, son eşitlemeden bir saniye sonra bile farklı; ona bakılsaydı her
  // ikinci telefon "iki ayrı kayıt var" diye sorardı.
  const imza = kv => { try { return c.imza ? metinHash(c.imza(kv)) : hash(kv); } catch { return ''; } };
  const metaYaz = m => { meta = m; yaz(META, JSON.stringify(m)); };

  // Google'ın cevabı hiç gelmezse `mesgul` sonsuza kadar açık kalmasın.
  const sureli = p => Promise.race([p,
    new Promise((_, r) => setTimeout(() => r(new Error('zaman aşımı')), 30000))]);

  function coz(s) {
    const ham = s && s.data;
    if (!ham) return null;
    let o;
    try { o = JSON.parse(ham); } catch { return null; }
    if (!o || typeof o !== 'object' || !o.kv || typeof o.kv !== 'object') return null;
    if (!(o.v <= SURUM)) return { yeni: true };
    if (o.oyun !== c.oyun) return null;
    const kv = {};
    for (const k in o.kv) if (c.anahtar(k) && typeof o.kv[k] === 'string') kv[k] = o.kv[k];
    return { id: String(o.id), rev: +o.rev || 0, an: +o.an || 0, kv };
  }

  async function yukle(kv, h, rev) {
    const id = Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
    const an = Date.now();
    const p = ilerleme(kv);
    // Kimlik yazmadan **önce** saklanıyor: yazma başarılı olup cevabı
    // gelmeden oyun kapanırsa, sonraki açılışta kendi kaydımızı
    // başkasınınki sanıp oyuncuya sormayalım.
    metaYaz({ ...meta, deneme: id, denemeHesap: hesap });
    await sureli(c.eklenti.saveSnapshot({ name: AD,
      data: JSON.stringify({ v: SURUM, oyun: c.oyun, id, rev, an, kv }),
      description: p ? p.metin : '' }));
    metaYaz({ hesap, id, rev, hash: h, imza: imza(kv), an });
    durum = 'tamam';
  }

  const sakla = kv => { if (ilerleme(kv)) yaz(ONCEKI, JSON.stringify({ kv, an: Date.now() })); };

  // Kaydı değiştir ve yenile. Asıl yazma bir sonraki açılışın başında.
  function yerineKoy(kv, yeniMeta) {
    const simdi = topla();
    if (!yaz(BEKLEYEN, JSON.stringify({ sil: Object.keys(simdi), kv, meta: yeniMeta }))) {
      durum = 'hata'; sonHata = 'depo dolu'; return false;
    }
    sakla(simdi);
    kilit = true;
    location.reload();
    return true;
  }
  const buluttanAl = b => yerineKoy(b.kv,
    { hesap, id: b.id, rev: b.rev, hash: hash(b.kv), imza: imza(b.kv), an: b.an });

  async function esitle() {
    if (!c || !girisVar || kilit) return;
    if (mesgul) { tekrar = true; return; }
    if (cevrimdisi()) { durum = 'yok'; ciz(); return; }
    mesgul = true; durum = 'surer'; ciz();
    try {
      const p = await sureli(c.eklenti.getPlayer());
      hesap = String((p && p.playerId) || '');
      if (!hesap) throw new Error('oyuncu kimliği yok');
      const r = await sureli(c.eklenti.loadSnapshot({ name: AD }));
      if (kilit) return;
      await kararVer(coz(r && r.snapshot));
      sonHata = '';
    } catch (e) {
      durum = 'hata';
      sonHata = String((e && (e.message || e.errorMessage)) || e).slice(0, 120);
    } finally {
      mesgul = false;
      ciz();
      if (tekrar) { tekrar = false; esitle(); }
    }
  }

  async function kararVer(b) {
    karar = null;
    if (b && b.yeni) { durum = 'yeni'; return; }
    if (c.yaz) c.yaz();
    const yerel = topla(), yp = ilerleme(yerel), h = hash(yerel);
    const bizim = meta.hesap === hesap ? meta : {};
    const bp = b && ilerleme(b.kv);

    if (!b || !bp) {                       // bulutta kaybedilecek şey yok
      if (yp) { await yukle(yerel, h, (b ? b.rev : 0) + 1); taze = true; }
      else durum = 'bos';
      return;
    }
    const bh = hash(b.kv);
    const devami = b.id === bizim.id
      || (meta.denemeHesap === hesap && b.id === meta.deneme);
    if (bh === h) {
      metaYaz({ hesap, id: b.id, rev: b.rev, hash: h, imza: imza(yerel), an: b.an });
      durum = 'tamam'; taze = true; return;
    }
    if (devami && yp) {                    // buluttaki bizim eski hâlimiz
      await yukle(yerel, h, b.rev + 1); taze = true; return;
    }
    // Bulutta başka bir kayıt var. Buradaki, son eşitlemeden beri
    // değişmediyse o kaydın eskisidir; hiç ilerleme yoksa yeni kurulumdur.
    const tp = ilerleme(temel);
    const oynanmadi = !!yp && !!bizim.imza && imza(temel) === bizim.imza
      && (c.imza ? imza(yerel) === bizim.imza : !!tp && tp.puan === yp.puan);
    if (!yp || oynanmadi) {
      if (serbest()) buluttanAl(b);
      else { karar = { b, sessiz: true }; durum = 'surer'; }
      return;
    }
    karar = { b, sessiz: false };
    durum = 'iki';
    if (!ertelendi && serbest()) perdeAc();
  }

  // Oyuncunun önüne perde çıkarmak ya da sayfayı yenilemek için uygun an:
  // menü, ya da zaten bizim perdemiz açık. Tur ortasında asla.
  const serbest = () => perdeAcik() || !!c.rahat();

  // ---- Perde ----
  const el = (tag, cls, txt) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (txt !== undefined) e.textContent = txt;
    return e;
  };
  const perdeAcik = () => !!perde && perde.classList.contains('show');
  function perdeAc() { eminMi = false; perde.classList.add('show'); ciz(); c.degisti && c.degisti(); }
  function perdeKapat() {
    if (durum === 'iki') ertelendi = true;
    perde.classList.remove('show');
    c.degisti && c.degisti();
  }
  function kur_() {
    const s = el('style');
    s.textContent = `
#bulutPerde { position: fixed; inset: 0; z-index: 9000; display: none; overflow-y: auto; touch-action: pan-y;
  flex-direction: column; align-items: center; justify-content: safe center; padding: 24px; box-sizing: border-box;
  background: rgba(16,14,32,.96); color: #fff; pointer-events: auto; font-family: inherit; }
#bulutPerde.show { display: flex; }
#bulutPerde > div { width: 100%; max-width: 340px; display: flex; flex-direction: column; gap: 12px; }
#bulutPerde h2 { margin: 0; font-size: 25px; text-align: center; color: #fff; }
#bulutPerde p { margin: 0; font-size: 15px; line-height: 1.45; text-align: center; color: #fff; }
#bulutPerde button { display: block; width: 100%; box-sizing: border-box; border: 0; border-radius: 16px; padding: 14px;
  font: inherit; font-size: 17px; font-weight: 800; color: #12304a; background: #8fd6ff; cursor: pointer; }
#bulutPerde button.sade { background: rgba(255,255,255,.18); color: #fff; }
#bulutPerde button.kayit { text-align: left; }
#bulutPerde button.kayit span { display: block; font-size: 15px; font-weight: 600; margin-top: 4px; }
#bulutPerde button[disabled] { opacity: .5; }
#bulutHaber { position: fixed; left: 50%; top: 14%; transform: translateX(-50%); z-index: 9001; max-width: 86vw;
  background: #12304a; color: #fff; border: 2px solid #8fd6ff; border-radius: 999px; padding: 10px 18px;
  font-weight: 800; font-size: 16px; text-align: center; pointer-events: none; }`;
    document.head.appendChild(s);
    perde = el('div');
    perde.id = 'bulutPerde';
    document.body.appendChild(perde);
    if (oku(HABER)) {
      sil(HABER);
      const h = el('div', '', t('geldi'));
      h.id = 'bulutHaber';
      document.body.appendChild(h);
      setTimeout(() => h.remove(), 4000);
    }
  }
  const dugme = (metin, cls, f, id) => {
    const b = el('button', cls, metin);
    b.type = 'button';
    if (id) b.id = id;
    b.onclick = f;
    return b;
  };
  function ciz() {
    if (!perde) return;
    if (c.dugme) { c.dugme.style.display = ''; c.dugme.textContent = t('btn'); }
    if (!perdeAcik()) return;
    const k = el('div');
    if (durum === 'iki' && karar) {
      const yerel = topla(), yp = ilerleme(yerel), bp = ilerleme(karar.b.kv);
      k.append(el('h2', '', t('ikiB')), el('p', '', t('iki')));
      const satir = (ad, p, o, f, id) => {
        const b = dugme(ad + (p && o && p.puan > o.puan ? ' · ' + t('ileri') : ''), 'kayit', f, id);
        b.append(el('span', '', p ? p.metin : '—'));
        return b;
      };
      const bs = satir(t('bulut'), bp, yp, () => { if (karar) buluttanAl(karar.b); }, 'bulutBulut');
      bs.append(el('span', '', saat(karar.b.an)));
      k.append(satir(t('buTel'), yp, bp, telefonuSec, 'bulutTelefon'), bs,
        dugme(t('sonra'), 'sade', perdeKapat, 'bulutKapat'));
    } else {
      k.append(el('h2', '', t('btn')));
      k.append(el('p', '', !girisVar ? (durum === 'girisOlmadi' ? t('girisOlmadi') : t('acik'))
        : durum === 'tamam' ? t('tamam', saat(meta.an)) : t(durum === 'giris' ? 'surer' : durum)));
      if (!girisVar) k.append(dugme(t('giris'), '', girisYap, 'bulutGiris'));
      else {
        const b = dugme(t('simdi'), '', () => { ertelendi = false; esitle(); }, 'bulutSimdi');
        b.disabled = mesgul;
        k.append(b);
      }
      const o = nesne(ONCEKI), op = o && o.kv && ilerleme(o.kv);
      if (op) k.append(dugme(eminMi ? t('emin', op.metin) : t('onceki'), 'sade', () => {
        if (!eminMi) { eminMi = true; ciz(); return; }
        // Soy bağı duruyor, içerik değişiyor: açılışta "bizim devamımız"
        // olarak buluta da çıkıyor.
        if (!mesgul) yerineKoy(o.kv, meta);
      }, 'bulutOnceki'));
      k.append(dugme(t('kapat'), 'sade', perdeKapat, 'bulutKapat'));
    }
    perde.replaceChildren(k);
  }
  async function telefonuSec() {
    if (!karar || mesgul) return;
    const b = karar.b;
    mesgul = true; karar = null; durum = 'surer'; ciz();
    try {
      if (c.yaz) c.yaz();
      const kv = topla();
      sakla(b.kv);
      await yukle(kv, hash(kv), b.rev + 1);
      taze = true;
    } catch (e) { durum = 'hata'; sonHata = String((e && e.message) || e).slice(0, 120); }
    mesgul = false; ciz();
  }
  async function girisYap() {
    durum = 'giris';
    let oldu = false;
    try {
      if (c.giris) oldu = await c.giris();
      else { const r = await c.eklenti.signIn({ silent: false }); oldu = !!(r && r.signedIn); }
    } catch (e) { sonHata = String((e && e.message) || e).slice(0, 120); }
    if (oldu) girisOldu(); else { durum = 'girisOlmadi'; ciz(); }
  }
  function girisOldu() {
    if (girisVar) return;
    girisVar = true;
    esitle();
  }

  function kur(ayar) {
    if (c || !ayar.acik || !ayar.eklenti) return false;
    c = ayar;
    temel = topla();
    kur_();
    ciz();
    if (c.dugme) c.dugme.addEventListener('click', perdeAc);

    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) { temel = topla(); esitle(); return; }
      // Arka plana giderken okumadan yazılıyor: burada bir tur daha
      // beklemeye süre yok. Güvenli, çünkü bulut bu öne gelişte okundu.
      if (!taze || mesgul || karar || kilit || cevrimdisi()) return;
      taze = false;
      if (c.yaz) c.yaz();
      const kv = topla(), h = hash(kv);
      if (h === meta.hash || !ilerleme(kv)) return;
      mesgul = true;
      yukle(kv, h, (meta.rev || 0) + 1)
        .catch(e => { durum = 'hata'; sonHata = String((e && e.message) || e).slice(0, 120); })
        .then(() => {
          mesgul = false;
          if (tekrar) { tekrar = false; esitle(); }
        });
    });
    window.addEventListener('online', esitle);
    setInterval(() => { if (!document.hidden && !karar) esitle(); }, 180000);
    // Tur ortasında gelen karar menüyü bekliyor. Menüye dönülünce baştan
    // okunuyor: arada oyuncu ilerlemiş olabilir.
    setInterval(() => {
      if (karar && !mesgul && !kilit && !perdeAcik() && !ertelendi && c.rahat()) esitle();
    }, 2000);

    try {
      const l = c.eklenti.addListener && c.eklenti.addListener('signInStateChanged',
        e => { if (e && e.signedIn) girisOldu(); });
      if (l && l.catch) l.catch(() => {});
    } catch {}
    Promise.resolve().then(() => c.eklenti.isSignedIn())
      .then(r => { if (r && r.signedIn) girisOldu(); })
      .catch(e => { sonHata = String((e && e.message) || e).slice(0, 120); });
    return true;
  }

  window.Bulut = {
    kur,
    // Teşhis ekranlarının ve ölçümün okuduğu yer.
    durum: () => ({ acik: !!c, giris: girisVar, durum, hata: sonHata, karar: !!karar,
                    son: meta.an || 0, rev: meta.rev || 0 }),
    esitle,
    ciz,                        // dil değişince düğmenin yazısı için
  };
})();
