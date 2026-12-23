#!/usr/bin/env node
// AdMob'un App ID'sini ve faturalandırma iznini native projenin
// AndroidManifest.xml'ine yazar.
//
// Bu satırlar olmadan uygulama açılır açılmaz çöküyor (AdMob) ya da satın
// alma hiç başlamıyor (faturalandırma); ama manifest `cap add` ile
// üretildiği için native proje her yeniden oluşturulduğunda kayboluyor.
// Elle eklemeyi hatırlamak yerine sync'in parçası yapıyoruz — idempotent,
// zaten varsa dokunmuyor.
//
// Faturalandırma izni: Play Billing kitaplığının kendi manifest'i de bu izni
// bildiriyor ve birleştirici onu zaten ekliyor olmalı, ama eklentinin kendi
// AndroidManifest.xml'i bomboş ve iznin gelip gelmediği ancak derlenmiş
// paketi açıp bakarak görülüyor. İki kez bildirilmesi zararsız (birleştirici
// tekilleştiriyor), hiç bildirilmemesi ise satın almanın sessizce
// çalışmaması demek.
//
//   node patch-manifest.mjs            (APP değişkenine göre hedefi seçer)

import { readFileSync, writeFileSync, existsSync, mkdirSync, copyFileSync } from 'fs';
import { createRequire } from 'module';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

const ROOT = dirname(fileURLToPath(import.meta.url));

// Play Games proje kimlikleri tek yerde: build-www.mjs de oradan okuyor.
const PLAY_GAMES = JSON.parse(readFileSync(join(ROOT, 'play-games.json'), 'utf8'));

const APPS = {
  hole: {
    dir: 'android',
    appId: 'ca-app-pub-2542927456156553~3347511713',   // Hole'un AdMob App ID'si
  },
  fruithole: {
    dir: 'android-fruithole',
    // Firebase Analytics (bkz. aşağıda, ve ANALITIK.md).
    analitik: true,
    // AdMob'daki "Peelo: Fruit Hole" (Play'e bağlı, doğrulanmış). 9 Kasım'a
    // kadar ~4653695871'di; ayrıntısı fruithole/index.html `AD_UNITS`.
    appId: 'ca-app-pub-2542927456156553~1831319279',
    // Uygulama içi satın alma yalnızca burada var.
    billing: true,
    // Oyun `navigator.vibrate` çağırıyor (her yutmada kısa bir tık).
    vibrate: true,
    // Play Games Services proje kimliği (Play Console → Play Oyun
    // Hizmetleri → Yapılandırma → "Proje Kimliği").
    gamesId: PLAY_GAMES.fruithole.gamesId,
  },
  slicer: {
    dir: 'android-slicer',
    analitik: true,
    appId: 'ca-app-pub-2542927456156553~2923303466',
    // Kesimde tık, çarpmada buzz.
    vibrate: true,
    // Boşken manifest'e yazılmıyor. Bulut kayıt için gerekli (BULUT.md).
    gamesId: PLAY_GAMES.slicer.gamesId,
  },
  tycoon: {
    dir: 'android-tycoon',
    analitik: true,
    appId: 'ca-app-pub-2542927456156553~3883131532',
    // Uygulama içi satın alma var: çifte gelir, dört müdür, 12 saatlik
    // üretim. İzin olmadan satın alma hiç başlamıyor.
    billing: true,
    // Play Games Services proje kimliği (Play Console → Motor Works →
    // Play Oyun Hizmetleri → Yapılandırma → "Proje Kimliği").
    //
    // `play-games.json`'da **boş.** Skor tablosu kodu yazıldı ama Play Console
    // tarafı henüz kurulmadı. O satır dolana kadar `if (app.gamesId)` atlıyor ve
    // manifest'e hiçbir şey yazılmıyor — oyun da `LEADERBOARD_ID` boş
    // olduğu için 🏆 düğmesini hiç göstermiyor, yani eksik kurulum
    // oyuncuya bozuk bir düğme olarak çıkmıyor.
    //
    // Doldurulduğunda `tycoon/index.html` içindeki `LEADERBOARD_ID` de
    // doldurulmalı; ikisinden biri eksikse giriş sessizce başarısız
    // oluyor ve belirti "hesap test listesinde değil" ile birebir aynı
    // görünüyor.
    gamesId: PLAY_GAMES.tycoon.gamesId,
  },
};

// dev sürümünün ekranda görünen adı. `capacitor.config.js` bunu zaten
// biliyor ama o dosya Capacitor'ün formatında; burada tek bir satırlık
// karşılık yeterli.
const APP_LABEL = { hole: 'Hole', fruithole: 'Fruit Hole',
                    slicer: 'Slice Rush', tycoon: 'Motor Works' };

const app = APPS[process.env.APP || 'hole'];
if (!app) {
  console.error(`Bilinmeyen APP="${process.env.APP}"`);
  process.exit(1);
}

const manifest = join(ROOT, app.dir, 'app', 'src', 'main', 'AndroidManifest.xml');
if (!existsSync(manifest)) {
  console.log(`${app.dir} henüz yok, manifest atlandı.`);
  process.exit(0);
}

let xml = readFileSync(manifest, 'utf8');
let changed = false;

// --- Play Games Services proje kimliği ---
//
// Play Games bu meta-data'yı manifest'te **zorunlu** tutuyor. Yoksa giriş
// sessizce başarısız oluyor: hesap seçme ekranı hiç açılmıyor, eklenti
// `{"signedIn":false}` dönüyor, durum kodu 4 (SIGN_IN_REQUIRED) — yani
// "oyuncu giriş yapmadı" diyor, "kurulum eksik" demiyor. Belirti, hesabın
// test listesinde olmamasıyla birebir aynı görünüyor ve günlerce oraya
// bakıldı.
//
// Eklentinin (`@modbender/capacitor-play-games`) kendi manifest'i bomboş:
//
//   <manifest xmlns:android="..." />
//
// Yani bu satırı koyacak başka kimse yok. `leaderboard-setup.md` adım 5
// "eklenti kendi manifest'inde tanımlıyorsa gerekmiyor" diyordu — tanımlamıyor.
//
// Değer doğrudan sayı olarak yazılamıyor: Android bunu tam sayı sanıp
// kırpıyor ve kimlik bozuluyor. Bu yüzden bir dize kaynağına yazılıp ona
// referans veriliyor — Google'ın kendi belgesi de böyle söylüyor.
if (app.gamesId) {
  const strings = join(ROOT, app.dir, 'app', 'src', 'main', 'res', 'values', 'strings.xml');
  if (existsSync(strings)) {
    let s = readFileSync(strings, 'utf8');
    const satir = `    <string name="game_services_project_id">${app.gamesId}</string>`;
    if (!s.includes('game_services_project_id')) {
      s = s.replace('</resources>', `${satir}\n</resources>`);
      writeFileSync(strings, s);
      console.log(`Play Games proje kimliği strings.xml'e yazıldı (${app.gamesId}).`);
    } else if (!s.includes(`>${app.gamesId}<`)) {
      s = s.replace(/<string name="game_services_project_id">[^<]*<\/string>/,
        `<string name="game_services_project_id">${app.gamesId}</string>`);
      writeFileSync(strings, s);
      console.log('Play Games proje kimliği güncellendi.');
    } else {
      console.log('Play Games proje kimliği zaten yerinde.');
    }
  } else {
    console.error(`HATA: ${strings} yok, Play Games kimliği yazılamadı.`);
    process.exit(1);
  }

  if (!xml.includes('com.google.android.gms.games.APP_ID')) {
    if (!xml.includes('</application>')) {
      console.error('HATA: manifest içinde </application> yok, beklenmeyen biçim.');
      process.exit(1);
    }
    const blok =
      `\n        <meta-data\n` +
      `            android:name="com.google.android.gms.games.APP_ID"\n` +
      `            android:value="@string/game_services_project_id" />\n`;
    xml = xml.replace('</application>', `${blok}    </application>`);
    changed = true;
    console.log(`Play Games APP_ID meta-data eklendi -> ${app.dir}`);
  } else {
    console.log('Play Games APP_ID meta-data zaten yerinde.');
  }
}

// --- faturalandırma izni ---
const BILLING = '<uses-permission android:name="com.android.vending.BILLING" />';
if (app.billing && !xml.includes('com.android.vending.BILLING')) {
  if (!xml.includes('<application')) {
    console.error('HATA: manifest içinde <application yok, beklenmeyen biçim.');
    process.exit(1);
  }
  xml = xml.replace('<application', `    ${BILLING}\n\n    <application`);
  changed = true;
  console.log(`Faturalandırma izni eklendi -> ${app.dir}`);
}

// --- dikey kilit ---
//
// Dördü de dikey oyun: kamera, HUD ve parkur dikey ekrana göre
// kurulmuş. Manifest hiçbir şey söylemediği için telefon yan
// çevrildiğinde WebView de yan dönüyor, ve ölçüldü (Slice Rush,
// 740×360): menünün dört düğmesinin dördü de — PLAY dahil —
// perdenin altında kalıyor. Ekranlar kaydırılabilir olduğu için
// teknik olarak ulaşılabilir, ama oyunu açıp "oyna"yı aramak diye
// bir şey olmamalı.
//
// Yatay bir düzen çizmek de bir seçenekti; dört oyunun dördü için
// ikinci bir yerleşim demek, ve hiçbiri yan oynanmak üzere
// tasarlanmadı.
if (!xml.includes('android:screenOrientation')) {
  const once = xml;
  xml = xml.replace(/<activity\b((?:[^>]*?)android:name="\.MainActivity")/,
    '<activity\n            android:screenOrientation="portrait"$1');
  if (xml === once) {
    console.error('HATA: manifest içinde MainActivity bulunamadı, beklenmeyen biçim.');
    process.exit(1);
  }
  changed = true;
  console.log(`Dikey kilit eklendi -> ${app.dir}`);
} else {
  console.log('Dikey kilit zaten yerinde.');
}

// --- titreşim izni ---
//
// `navigator.vibrate()` WebView'da **sessizce** çalışmıyor: izin yoksa
// çağrı `true` dönüyor ve hiçbir şey olmuyor, hata da atmıyor. Yani
// titreşim yazılmış, gönderilmiş ve telefonda hiç çalışmamış olabilir
// ve bunu söyleyecek hiçbir şey yok — bu deponun tanıdık sınıfı.
//
// Faturalandırma izniyle aynı gerekçe: izni koyacak bir eklenti yok
// (kurulu beş eklentinin hiçbiri dokunsal değil) ve manifest `cap add`
// ile her yeniden üretildiğinde sıfırlanıyor.
const VIBRATE = '<uses-permission android:name="android.permission.VIBRATE" />';
if (app.vibrate && !xml.includes('android.permission.VIBRATE')) {
  if (!xml.includes('<application')) {
    console.error('HATA: manifest içinde <application yok, beklenmeyen biçim.');
    process.exit(1);
  }
  xml = xml.replace('<application', `    ${VIBRATE}

    <application`);
  changed = true;
  console.log(`Titreşim izni eklendi -> ${app.dir}`);
}

// --- AdMob App ID ---
if (xml.includes('com.google.android.gms.ads.APPLICATION_ID')) {
  // Kimlik değişmişse güncelle, aynıysa hiç dokunma.
  const current = xml.match(/APPLICATION_ID"\s*\n?\s*android:value="([^"]+)"/);
  if (current && current[1] === app.appId) {
    console.log('AdMob App ID zaten yerinde.');
  } else {
    xml = xml.replace(/android:value="ca-app-pub-[^"]*"/, `android:value="${app.appId}"`);
    changed = true;
    console.log('AdMob App ID güncellendi.');
  }
} else {
  if (!xml.includes('</application>')) {
    console.error('HATA: manifest içinde </application> yok, beklenmeyen biçim.');
    process.exit(1);
  }
  const block =
    `\n        <meta-data\n` +
    `            android:name="com.google.android.gms.ads.APPLICATION_ID"\n` +
    `            android:value="${app.appId}" />\n`;
  xml = xml.replace('</application>', `${block}    </application>`);
  changed = true;
  console.log(`AdMob App ID eklendi -> ${app.dir}`);
}

// --- yan yana kurulabilen "dev" sürümü ---
//
// Telefonda Play'den kurulu bir sürüm varken aynı paketi elle kurmak mümkün
// değil: paket adı aynı, imza farklı (Play'deki Google'ın imzasıyla, bizimki
// yükleme anahtarıyla) ve Android bunu reddediyor. Kaan'ın telefonunda tam
// olarak bu oldu.
//
// Play'dekini silmek de bir seçenek değil — kapalı testin 14 günlük sayacı
// dönerken uygulamayı kaldırıp takmak, hiç almaya değmeyecek bir risk.
//
// Çözüm hata ayıklama derlemesine ayrı bir kimlik vermek: `.dev` ekiyle paket
// adı başkalaşıyor, yani Android için başka bir uygulama oluyor ve yan yana
// duruyorlar. İmza da hata ayıklama anahtarı, yani çakışacak bir şey yok.
//
// Adı da ayrışıyor: `src/debug` kaynak kümesindeki bir dize, ana kümedekini
// **eziyor** (çoğaltmıyor — çoğaltsaydı derleme "duplicate resource" derdi).
// İki aynı simge, ikisi de "Fruit Hole" yazan, hangisinin hangisi olduğu
// belli olmayan bir telefon, hatanın kendisinden daha kötü.
{
  const gradle = join(ROOT, app.dir, 'app', 'build.gradle');
  if (existsSync(gradle)) {
    let g = readFileSync(gradle, 'utf8');
    // Capacitor'ün bazı sürümleri `debug` bloğunu kendisi üretiyor. İkinci bir
    // tane eklemek Gradle'ı "duplicate build type" ile düşürürdü, o yüzden
    // varsa içine yazılıyor, yoksa yeni bir tane açılıyor.
    const ekler = '            applicationIdSuffix ".dev"\n' +
                  '            versionNameSuffix "-dev"\n';
    const varOlanDebug = /(buildTypes\s*\{[\s\S]*?\bdebug\s*\{)/;
    if (g.includes('applicationIdSuffix')) {
      console.log('dev derlemesi zaten tanımlı.');
    } else if (!g.includes('buildTypes {')) {
      console.error('HATA: build.gradle içinde buildTypes yok, beklenmeyen biçim.');
      process.exit(1);
    } else if (varOlanDebug.test(g)) {
      g = g.replace(varOlanDebug, `$1\n${ekler}`);
      writeFileSync(gradle, g);
      console.log(`dev derlemesi var olan debug bloğuna yazıldı -> ${app.dir}`);
    } else {
      const blok =
        'buildTypes {\n' +
        '        debug {\n' + ekler +
        '        }';
      g = g.replace('buildTypes {', blok);
      writeFileSync(gradle, g);
      console.log(`dev derlemesi tanımlandı (.dev eki) -> ${app.dir}`);
    }
  }

  const devDir = join(ROOT, app.dir, 'app', 'src', 'debug', 'res', 'values');
  const devStrings = join(devDir, 'strings.xml');
  if (existsSync(join(ROOT, app.dir, 'app', 'src', 'main'))) {
    const ad = (APP_LABEL[process.env.APP || 'hole'] || 'App') + ' DEV';
    const istenen =
      '<?xml version=\'1.0\' encoding=\'utf-8\'?>\n' +
      '<resources>\n' +
      `    <string name="app_name">${ad}</string>\n` +
      `    <string name="title_activity_main">${ad}</string>\n` +
      '</resources>\n';
    if (!existsSync(devStrings) || readFileSync(devStrings, 'utf8') !== istenen) {
      mkdirSync(devDir, { recursive: true });
      writeFileSync(devStrings, istenen);
      console.log(`dev sürümünün adı yazıldı: ${ad}`);
    } else {
      console.log('dev sürümünün adı zaten yerinde.');
    }
  }
}

// --- Firebase Analytics ---
//
// `google-services.json` Firebase Console'dan indiriliyor ve depo kökünde
// duruyor (git'e girmez, keystore.properties gibi). Üç oyunun hepsi tek bir
// Firebase projesinde, yani tek dosya üçüne de kopyalanıyor; her oyun
// Firebase'de kendi uygulaması (kendi veri akışı) olduğu için veriler
// karışmıyor. Adımlar: ANALITIK.md.
//
// Native proje `cap add` ile yeniden üretildiğinde `app/` altındaki kopya
// kayboluyor, o yüzden her sync'te yeniden konuyor. Capacitor'ün şablonu
// (app/build.gradle) dosyayı görünce google-services eklentisini kendisi
// uyguluyor; başka bir Gradle ayarı gerekmiyor.
//
// Dosyada bu paket için bir kayıt yoksa Gradle "No matching client found
// for package name" diyerek düşüyor — ama ancak derlemenin ortasında.
// Burada önden bakılıyor, `.dev` eki dahil: dev derlemesi başka bir paket
// adı ve Firebase'de ayrıca kayıtlı olmalı.
//
// Hole'da analitik yok (oyun kodu olay göndermiyor), o yüzden ona dokunulmuyor.
if (app.analitik) {
  const kaynak = join(ROOT, 'google-services.json');
  const hedef = join(ROOT, app.dir, 'app', 'google-services.json');
  if (!existsSync(kaynak)) {
    console.log('google-services.json yok (depo kökünde): analitik bu derlemeye girmeyecek. Bkz. ANALITIK.md');
  } else {
    let paketler = [];
    try {
      const j = JSON.parse(readFileSync(kaynak, 'utf8'));
      paketler = (j.client || []).map(c => c.client_info?.android_client_info?.package_name).filter(Boolean);
    } catch (e) {
      console.error(`HATA: google-services.json okunamadı: ${e.message}`);
      process.exit(1);
    }
    const require = createRequire(import.meta.url);
    const appId = require('./capacitor.config.js').appId;
    const eksik = [appId, appId + '.dev'].filter(p => !paketler.includes(p));
    if (eksik.length) {
      console.error(
        `\nHATA: google-services.json içinde şu paket(ler) kayıtlı değil: ${eksik.join(', ')}\n` +
        `Firebase Console → Proje ayarları → "Uygulama ekle" → Android ile ekle,\n` +
        `sonra google-services.json'ı yeniden indirip depo köküne koy.\n` +
        `Dosyadakiler: ${paketler.join(', ') || '(hiç yok)'}\n`);
      process.exit(1);
    }
    copyFileSync(kaynak, hedef);
    console.log(`google-services.json kopyalandı -> ${app.dir}/app (analitik açık)`);
  }

  // Analitik verisi reklam kişiselleştirmesine gitmiyor. AdMob'un kendi
  // kişiselleştirmesi buna bağlı değil; bu yalnızca Analytics kitlelerinin
  // Google Ads'e geçmesini kapatıyor ve gizlilik metninde söylenen de bu.
  //
  // Reklam kimliği de analitiğe girmiyor: AdMob onu zaten kendisi alıyor,
  // analitiğin ona ihtiyacı yok, ve gizlilik metni ile Data Safety formu
  // "analitik reklam kimliği toplamıyor" diyebilsin.
  for (const ad of ['google_analytics_default_allow_ad_personalization_signals',
                    'google_analytics_adid_collection_enabled']) {
    if (xml.includes(ad)) continue;
    const blok =
      `\n        <meta-data\n` +
      `            android:name="${ad}"\n` +
      `            android:value="false" />\n`;
    xml = xml.replace('</application>', `${blok}    </application>`);
    changed = true;
    console.log(`${ad}=false -> ${app.dir}`);
  }
}

if (changed) writeFileSync(manifest, xml);
else console.log('Manifest zaten güncel.');
