// Tek seferlik yama: yeni bir durağa girince oyun içinde Peelo'nun kartı.
import fs from 'node:fs';
const P = 'fruithole/index.html';
let s = fs.readFileSync(P, 'utf8');
const ekle = (capa, yeni, once = false) => {
  const n = s.split(capa).length - 1;
  if (n !== 1) throw new Error(`çapa ${n} kez: ${capa.slice(0, 60)}`);
  s = s.replace(capa, once ? yeni + capa : capa + yeni);
};

ekle(`  @keyframes peeloBlink {`, `  /* Oyun içi durak kartı: yeni bir durağın ilk bölümünde bir kez, üst
     çubuğun altında. Dokunuş almıyor (pointer-events yok): oyuncu
     ekranın her yerinden sürüklüyor ve kart o sürüklemeyi yutmamalı.
     Kendiliğinden kalkıyor, yani hiçbir şeyi beklemiyor — oyunu
     durdurmayan tek tür hikaye anı. */
  #durakKart { position: fixed; left: 50%; z-index: 6; pointer-events: none;
    top: calc(env(safe-area-inset-top,0px) + 150px);
    width: min(88vw, 340px); display: flex; gap: 11px; align-items: center;
    padding: 10px 14px 11px 11px; border-radius: 18px;
    background: #fffdf4; color: #3b2a12;
    box-shadow: 0 5px 0 rgba(90,50,0,.25), 0 12px 24px rgba(0,0,0,.3);
    opacity: 0; transform: translate(-50%, -24px) scale(.85);
    transition: opacity .3s, transform .45s cubic-bezier(.3,1.6,.5,1); }
  #durakKart.show { opacity: 1; transform: translate(-50%, 0) scale(1); }
  #durakKart .kY { flex: none; width: 50px; height: 50px; border-radius: 50%;
    background: radial-gradient(circle at 50% 60%, #050c16 0 55%, #1d2b3d 56% 64%, #e0720f 65%);
    display: flex; justify-content: center; align-items: flex-start; gap: 4px; padding-top: 9px; }
  #durakKart .kY i { display: block; position: relative; width: 13px; height: 15px;
    background: #fff; border-radius: 50%; animation: peeloBlink 3.8s infinite; }
  #durakKart .kY b { position: absolute; width: 7px; height: 7px; left: 3px; top: 5px;
    background: #10233a; border-radius: 50%; }
  #durakKart small { display: block; font-size: 10.5px; font-weight: 800;
    letter-spacing: .08em; color: #e0720f; margin-bottom: 2px; }
  #durakKart p { margin: 0; font-size: 13px; font-weight: 700; line-height: 1.3; text-align: left; }
`, true);

ekle(`  <div id="hint" data-t="dragHint">Drag anywhere to steer the hole and swallow the fruit</div>\n`,
  `  <div id="durakKart"><div class="kY"><i><b></b></i><i><b></b></i></div><div><small id="durakKartT"></small><p id="durakKartM"></p></div></div>\n`);

ekle(`  rows = rowsForLevel(level);
  buildField();
  startRun();
}`, '');
s = s.replace(`  rows = rowsForLevel(level);
  buildField();
  startRun();
}`, `  rows = rowsForLevel(level);
  buildField();
  startRun();
  durakKarti();
}

// Hikaye menüde anlatılıyordu ama oyuncuların çoğu menüye dönmüyor: bölüm
// sonu ekranında "Sonraki"ye basıp devam ediyor. Yani on bölümde bir gelen
// söz, tam okunması gereken oyuncuya hiç gösterilmiyordu. Kart yeni bir
// durağın ilk girişinde, bir kez, oyunun içinde çıkıyor. Görülen en büyük
// durak kayıtta; ilk bölüm de bir durak (1. durak = "Merhaba, ben Peelo").
let _durakKartGizle = 0;
function durakKarti() {
  const d = durakNo(level);
  if (d <= fhOku('fruithole_durak', 0)) return;
  fhYaz('fruithole_durak', String(d));
  // Menüdeki balon da artık bu durağı anlatmış sayılsın: menüye dönen
  // oyuncu aynı sözü bir kez daha patlarken görmesin.
  _peeloSon = { d, t: performance.now() };
  const el = document.getElementById('durakKart');
  document.getElementById('durakKartT').textContent = buyuk(durakBaslik(d));
  document.getElementById('durakKartM').textContent = durakSoz(d);
  clearTimeout(_durakKartGizle);
  el.classList.remove('show');
  setTimeout(() => el.classList.add('show'), 700);
  _durakKartGizle = setTimeout(() => el.classList.remove('show'), 700 + 6500);
}
function durakKartiKapat() {
  clearTimeout(_durakKartGizle);
  const el = document.getElementById('durakKart');
  if (el) el.classList.remove('show');
}`);

fs.writeFileSync(P, s);
console.log('kart tamam');
