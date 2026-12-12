// Tek seferlik yama: Peelo yolculuğu (hikaye) + canlı menü. Her çapanın
// dosyada tam bir kez geçtiğini doğruluyor, yoksa hiçbir şey yazmıyor.
import fs from 'node:fs';
const P = 'fruithole/index.html';
let s = fs.readFileSync(P, 'utf8');
const ekle = (capa, yeni, once = false) => {
  const n = s.split(capa).length - 1;
  if (n !== 1) throw new Error(`çapa ${n} kez: ${capa.slice(0, 60)}`);
  s = s.replace(capa, once ? yeni + capa : capa + yeni);
};

// 1) CSS
ekle(`  #menu .logo .lvl b { display: block; font-size: clamp(42px,14vw,64px); font-weight: 800; }\n`, `
  /* Peelo: deliğin kendisi. Gözler HTML, çünkü .logo zaten sahnedeki
     deliğin tam üstüne oturacak şekilde ölçülmüş — gözler onunla birlikte
     taşınıyor ve deliğin büyüklüğü telefona göre değişince onlar da
     değişiyor. Bebekler zıplayan meyveye bakıyor (JS, --px/--py). */
  #peeloEyes { position: absolute; top: 17%; left: 50%; transform: translateX(-50%);
    display: flex; gap: clamp(8px,2.6vw,12px); }
  #peeloEyes i { display: block; position: relative; width: clamp(18px,5.6vw,25px);
    aspect-ratio: .84; background: #fff; border-radius: 50%;
    box-shadow: 0 0 0 2.5px #0b2033, 0 3px 8px rgba(0,0,0,.55);
    transform-origin: 50% 65%; animation: peeloBlink 4.6s infinite; }
  #peeloEyes i:last-child { animation-delay: .04s; }
  #peeloEyes b { position: absolute; width: 50%; height: 50%; left: 25%; top: 25%;
    background: #10233a; border-radius: 50%;
    transform: translate(var(--px,0px), var(--py,0px)); transition: transform .18s ease-out; }
  #peeloEyes b::after { content: ''; position: absolute; width: 36%; height: 36%;
    left: 16%; top: 14%; background: #fff; border-radius: 50%; }
  @keyframes peeloBlink { 0%, 93%, 100% { transform: scaleY(1); } 96% { transform: scaleY(.08); } }
  /* Yuttuğu an: gözler kapanıp ^ ^ oluyor. */
  #peeloEyes.mutlu i { background: transparent; box-shadow: none; animation: none;
    border-top: 4px solid #fff; border-radius: 50% 50% 0 0 / 100% 100% 0 0;
    filter: drop-shadow(0 0 2px #0b2033); transform: translateY(30%); }
  #peeloEyes.mutlu b { display: none; }
  /* Konuşma balonu. Deliğin üstünde, kuyruğu Peelo'yu gösteriyor. */
  #peeloSay { position: absolute; bottom: calc(100% - 4px); left: 50%;
    width: min(80vw, 300px); padding: 8px 13px 10px; border-radius: 16px;
    background: #fffdf4; color: #3b2a12; text-align: left;
    font-size: 13px; font-weight: 700; line-height: 1.32;
    box-shadow: 0 4px 0 rgba(90,50,0,.22), 0 10px 20px rgba(0,0,0,.22);
    opacity: 0; transform: translateX(-50%) scale(.6); transform-origin: 50% 100%;
    transition: opacity .3s, transform .42s cubic-bezier(.3,1.7,.5,1); }
  #peeloSay.show { opacity: 1; transform: translateX(-50%) scale(1); }
  #peeloSay::after { content: ''; position: absolute; left: 50%; top: 100%;
    margin-left: -9px; border: 9px solid transparent; border-top-color: #fffdf4; border-bottom: 0; }
  #peeloSay small { display: block; margin-bottom: 2px; font-size: 10.5px;
    font-weight: 800; letter-spacing: .08em; color: #e0720f; }
`);

// 2) HTML
ekle(`      <span class="lvl"><small data-t="levelWord">Level</small><b id="menuLvlN">1</b></span>`,
  `      <div id="peeloSay"><small id="peeloSayT"></small><span id="peeloSayM"></span></div>
      <div id="peeloEyes"><i><b></b></i><i><b></b></i></div>
`, true);

// 3) Metin
ekle(`  comboFlash:['x{0} COMBO!', 'x{0} KOMBO!'],\n`, `  // Peelo yolculuğu: her on bölüm bir durak, her durağın bir sözü.
  stopN:     ['Stop {0}', '{0}. Durak'],
  stT_1:  ['First bite', 'İlk lokma'],
  st_1:   ['Hi, I\\'m Peelo! A small hole with a big dream: to be the biggest hole in the world.',
           'Merhaba, ben Peelo! Küçük bir deliğim ama hayalim büyük: dünyanın en büyük deliği olmak.'],
  stT_2:  ['Hitting the road', 'Yola çıkış'],
  st_2:   ['A seagull told me the sweetest fruit is on the other side of the world. I\\'m off!',
           'Bir martı fısıldadı: en tatlı meyveler dünyanın öbür ucundaymış. Yola çıkıyorum!'],
  stT_3:  ['No luggage', 'Bavulsuz'],
  st_3:   ['I didn\\'t pack a bag. I\\'m a hole — I eat everything on the way anyway.',
           'Bavul hazırlamadım. Ben bir deliğim, yolda ne bulursam yiyorum zaten.'],
  stT_4:  ['Big city', 'Büyük şehir'],
  st_4:   ['Everyone in the city is in a hurry. So am I — chasing fruit.',
           'Şehirde herkes koşturuyor. Ben de koşturuyorum: meyvenin peşinden.'],
  stT_5:  ['The red hole', 'Kırmızı delik'],
  st_5:   ['I saw a red hole today. It gave me a nasty look. It wants my fruit!',
           'Bugün kırmızı bir delik gördüm. Bana ters ters baktı. Meyvelerime göz dikmiş!'],
  stT_6:  ['Mum\\'s advice', 'Annemin sözü'],
  st_6:   ['Mum used to say: "You can\\'t eat everything, Peelo." Mum was wrong.',
           'Annem derdi ki: "Her şeyi yiyemezsin, Peelo." Annem yanılıyordu.'],
  stT_7:  ['Giants', 'Devler'],
  st_7:   ['Giant fruit only fit a big hole. First I grow, then I say hello. From the inside.',
           'Dev meyveler ancak büyük bir deliğe sığıyor. Önce büyüyeceğim, sonra merhaba diyeceğim. İçeriden.'],
  stT_8:  ['Postcards', 'Kartpostallar'],
  st_8:   ['I keep a postcard from every stop. This one is my favourite. I say that at every stop.',
           'Her duraktan bir kartpostal saklıyorum. En sevdiğim bu durak oldu. Bunu her durakta söylüyorum.'],
  stT_9:  ['To the stars', 'Yıldızlara'],
  st_9:   ['Up in space the fruit floats. Hard to catch, very easy to eat.',
           'Uzayda meyveler süzülüyor. Yakalaması zor, yemesi çok kolay.'],
  stT_10: ['Halfway', 'Yarı yol'],
  st_10:  ['I think I\\'m halfway. Or a quarter. How many stops does the world have?',
           'Galiba yarı yola geldim. Ya da çeyreğine. Dünyanın kaç durağı var ki?'],
  stT_11: ['Cup Night', 'Kupa gecesi'],
  st_11:  ['They say Cup Night is coming. Can I eat the cup too? We\\'ll see.',
           'Kupa gecesi yaklaşıyormuş. Kupayı da yer miyim? Göreceğiz.'],
  stT_12: ['Letter home', 'Eve mektup'],
  st_12:  ['I wrote to Mum: "I\\'m fine, I\\'ve grown, I\\'m still hungry."',
           'Anneme mektup yazdım: "İyiyim, büyüdüm, hâlâ açım."'],
  st_x1:  ['One more stop, one more bite. The trip lasts until I\\'m full. So: forever.',
           'Bir durak daha, bir lokma daha. Yolculuk karnım doyana kadar sürecek. Yani hiç bitmeyecek.'],
  st_x2:  ['There\\'s a new place on the map. Is there fruit there? There always is.',
           'Haritada yeni bir yer var. Orada meyve var mı? Hep var.'],
  st_x3:  ['I swallowed a giant today. Then another one. This is becoming a habit.',
           'Bugün bir dev yuttum. Sonra bir tane daha. Bu iş alışkanlık yapıyor.'],
  st_x4:  ['Do holes dream? I do. There is fruit in my dreams.',
           'Delikler rüya görür mü? Ben görüyorum. Rüyamda hep meyve var.'],
`);

// 4) Menü dioraması: meyveleri tut
ekle(`    mesh.castShadow = true; mesh.receiveShadow = true;
    fieldGroup.add(mesh);
  }
  holeX = 0; holeZ = 0;
  holeRadius = 1.35;`, '');
s = s.replace(`    mesh.castShadow = true; mesh.receiveShadow = true;
    fieldGroup.add(mesh);
  }
  holeX = 0; holeZ = 0;
  holeRadius = 1.35;`, `    mesh.castShadow = true; mesh.receiveShadow = true;
    fieldGroup.add(mesh);
    menuMeyve.push({ mesh, x: mesh.position.x, y: vis.baseY, z: mesh.position.z,
                     sx: vis.sx, sy: vis.sy });
  }
  menuZip = null; menuZipBekle = 1.6;
  holeX = 0; holeZ = 0;
  holeRadius = 1.35;`);
ekle(`  const ids = TYPES.map(t => t.id);
  const N = 14;`, `  menuMeyve = [];
`, true);

// 5) Menü hayatı + Peelo'nun sözü
ekle(`// Every route back to the menu goes through here, so the counts shown are
// never the ones from before the run.`, `// ---- Peelo: menüde yaşayan delik ----
//
// Menü eskiden duran bir resimdi: on dört meyve bir halkada, ortada delik,
// tahta yavaşça dönüyor. Oyunun ne olduğunu söylüyordu ama **yapmıyordu**.
// Artık birkaç saniyede bir halkadan bir meyve zıplayıp deliğe düşüyor,
// delik (Peelo) onu gözleriyle takip ediyor, yutunca gözleri ^ ^ oluyor ve
// meyve bir süre sonra yerine geri beliriyor. Ses yok: menüde oturan
// oyuncuya her üç saniyede bir ses çalmak sıkıcı olurdu.
let menuMeyve = [];
let menuZip = null;        // { m, t } — zıplayan meyve ve ilerleyişi (0-1)
let menuZipBekle = 1.6;    // bir sonraki zıplamaya kalan saniye
const MENU_ZIP_SN = 0.62;
const _gozV = new THREE.Vector3();
let _gozMutluBitis = 0;
function stepMenuHayat(dt) {
  if (!menuMeyve.length) return;
  // Geri belirme: yutulan meyve yerinde küçükten büyüyor, hafif taşarak.
  for (const o of menuMeyve) {
    if (o.donus == null) continue;
    o.donus += dt / 0.4;
    const t = Math.min(1, o.donus);
    const k = t < 1 ? 1 + Math.sin(t * Math.PI) * 0.25 * t : 1;
    const e = Math.min(1, t * 1.6) * k;
    o.mesh.scale.set(o.sx * e, o.sy * e, o.sx * e);
    if (t >= 1) o.donus = null;
  }
  if (!menuZip) {
    menuZipBekle -= dt;
    if (menuZipBekle <= 0) {
      const bos = menuMeyve.filter(o => o.donus == null && o.mesh.visible);
      if (bos.length) menuZip = { m: bos[Math.floor(Math.random() * bos.length)], t: 0 };
      menuZipBekle = 2.4 + Math.random() * 1.6;
    }
  }
  const eyes = document.getElementById('peeloEyes');
  if (menuZip) {
    const o = menuZip.m;
    menuZip.t += dt / MENU_ZIP_SN;
    const t = Math.min(1, menuZip.t);
    // Yatayda deliğin ortasına, dikeyde bir kavis ve sonunda dibe dalış.
    const yat = t * t * (3 - 2 * t);
    o.mesh.position.x = o.x * (1 - yat);
    o.mesh.position.z = o.z * (1 - yat);
    o.mesh.position.y = o.y + Math.sin(t * Math.PI) * 1.5 - t * t * t * 1.6;
    o.mesh.rotation.x += dt * 7;
    const kucul = 1 - 0.55 * Math.pow(t, 3);
    o.mesh.scale.set(o.sx * kucul, o.sy * kucul, o.sx * kucul);
    if (t >= 1) {
      o.mesh.visible = false;
      menuZip = null;
      rimPulse = 1;
      _gozMutluBitis = performance.now() + 650;
      setTimeout(() => {
        if (!menuMeyve.includes(o)) return;
        o.mesh.position.set(o.x, o.y, o.z);
        o.mesh.scale.set(0.001, 0.001, 0.001);
        o.mesh.visible = true;
        o.donus = 0;
      }, 1300);
    }
  }
  if (!eyes) return;
  const now = performance.now();
  eyes.classList.toggle('mutlu', now < _gozMutluBitis);
  // Bebekler: zıplayan meyve varsa ona, yoksa yavaşça etrafa.
  let dx, dy;
  if (menuZip) {
    menuZip.m.mesh.getWorldPosition(_gozV).project(camera);
    const r = eyes.getBoundingClientRect();
    const sx = (_gozV.x + 1) / 2 * innerWidth, sy = (1 - _gozV.y) / 2 * innerHeight;
    dx = sx - (r.left + r.width / 2); dy = sy - (r.top + r.height / 2);
    const L = Math.hypot(dx, dy) || 1;
    dx /= L; dy /= L;
  } else {
    dx = Math.sin(now / 1700) * 0.8; dy = Math.sin(now / 2300) * 0.45 + 0.25;
  }
  const kut = eyes.querySelector('i');
  const R = kut ? kut.offsetWidth * 0.24 : 5;
  for (const b of eyes.querySelectorAll('b')) {
    b.style.setProperty('--px', (dx * R).toFixed(1) + 'px');
    b.style.setProperty('--py', (dy * R).toFixed(1) + 'px');
  }
}

// Durak: on bölümde bir. Her durağın bir başlığı ve Peelo'nun bir sözü
// var; on ikiden sonra dört söz dönüyor.
const DURAK_HIKAYE = 12, DURAK_EK = 4;
function durakNo(n) { return Math.floor((Math.max(1, n) - 1) / BOSS_EVERY) + 1; }
function durakBaslik(d) {
  return T('stopN', d) + (d <= DURAK_HIKAYE ? ' · ' + T('stT_' + d) : '');
}
function durakSoz(d) {
  return d <= DURAK_HIKAYE ? T('st_' + d) : T('st_x' + ((d - DURAK_HIKAYE - 1) % DURAK_EK + 1));
}
function peeloYaz() {
  const d = durakNo(level);
  const t = document.getElementById('peeloSayT'), m = document.getElementById('peeloSayM');
  if (!t || !m) return;
  t.textContent = buyuk(durakBaslik(d));
  m.textContent = durakSoz(d);
}
// Balon her menü açılışında değil: yeni bir durağa gelince, ya da son
// gösterilişinden bu yana bir dakika geçtiyse. Alt ekranlardan dönmek
// (Hedefler, Bölümler…) de showMenu'den geçiyor ve her dönüşte aynı sözün
// yeniden patlaması, sözü duvar kâğıdına çevirirdi.
let _peeloSon = { d: 0, t: -1e9 };
let _peeloGizle = 0;
function peeloKonus() {
  const el = document.getElementById('peeloSay');
  if (!el) return;
  peeloYaz();
  const d = durakNo(level), now = performance.now();
  if (d === _peeloSon.d && now - _peeloSon.t < 60000) return;
  _peeloSon = { d, t: now };
  el.classList.remove('show');
  clearTimeout(_peeloGizle);
  setTimeout(() => el.classList.add('show'), 450);
  _peeloGizle = setTimeout(() => el.classList.remove('show'), 450 + 7500);
}

`, true);

// 6) showMenu
ekle(`  buildMenuWallet();
  refreshMenuLevel();
  refreshTchestBtn();
  menuEl.classList.add('show');
}`, '');
s = s.replace(`  buildMenuWallet();
  refreshMenuLevel();
  refreshTchestBtn();
  menuEl.classList.add('show');
}`, `  buildMenuWallet();
  refreshMenuLevel();
  refreshTchestBtn();
  menuEl.classList.add('show');
  peeloKonus();
}`);

// 7) Dil değişince balonun metni de
ekle(`                   refreshCollBtn, refreshGlNotice]) {`, '');
s = s.replace(`                   refreshCollBtn, refreshGlNotice]) {`,
  `                   refreshCollBtn, refreshGlNotice, peeloYaz]) {`);

// 8) Döngü
ekle(`    if (!dioramaHeld) fieldGroup.rotation.y += dt * 0.12;
    camera.position.set(0, 11, 8.5);`, '');
s = s.replace(`    if (!dioramaHeld) fieldGroup.rotation.y += dt * 0.12;
    camera.position.set(0, 11, 8.5);`, `    if (!dioramaHeld) fieldGroup.rotation.y += dt * 0.12;
    stepMenuHayat(dt);
    camera.position.set(0, 11, 8.5);`);

// 9) Bölüm haritası: durak başlığı
ekle(`      h.textContent = max
        ? \`\${from}–\${to}   ★ \${got}/\${max}\`
        : \`\${from}–\${to}\`;`, '');
s = s.replace(`      h.textContent = max
        ? \`\${from}–\${to}   ★ \${got}/\${max}\`
        : \`\${from}–\${to}\`;`, `      // Durağın adı da: bölüm haritası Peelo'nun yolculuğunun haritası.
      const ad = buyuk(durakBaslik(durakNo(from)));
      h.textContent = max
        ? \`\${ad}   \${from}–\${to}   ★ \${got}/\${max}\`
        : \`\${ad}   \${from}–\${to}\`;`);

fs.writeFileSync(P, s);
console.log('yama tamam');
