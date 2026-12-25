// Tek seferlik yama, dördüncü parti: dondurma külahı, buzdolabı, saç
// kurutma makinesi, oyun kolu, kupa. İz, `h`, para birimi aynı.
import fs from 'node:fs';
const P = 'fruithole/index.html';
let s = fs.readFileSync(P, 'utf8');
function blokDegis(id, yeni) {
  const isaret = `    T.${id} = {`;
  const i = s.indexOf(isaret);
  if (i < 0 || s.indexOf(isaret, i + 1) >= 0) throw new Error('blok: ' + id);
  const bas = s.lastIndexOf('\n  {\n', i) + 1;
  const son = s.indexOf('\n  }\n', i) + 4;
  s = s.slice(0, bas) + yeni.trimEnd() + '\n' + s.slice(son);
}

blokDegis('cone', `  // Düşmüş dondurma. 9 Aralık'ta yeniden: düz bir koni ve yanında iki
  // ayrı top — top külahtan kopmuş gibi, ne olduğu okunmuyordu. Şimdi
  // yan yatmış, ağzı top dolu bir külah: kafes desenli gofret, toplar
  // ağızda üst üste, ve kuma akmış pembe bir eriyik.
  {
    const g = new THREE.Group();
    const gofret = dokuMat(128, 128, (ctx, w, h) => {
      ctx.fillStyle = '#e2a65a'; ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = '#a8692a'; ctx.lineWidth = 4;
      for (let i = -h; i < w + h; i += 22) {
        ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i + h, h); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(i, h); ctx.lineTo(i + h, 0); ctx.stroke();
      }
    }, 0.7);
    // Koni ucu +z'ye bakıyor, ağzı -z'de; hafif yere eğik.
    put(g, new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.95, 18, 1, true), gofret),
        0.1, 0.3, 0.3, Math.PI / 2 + 0.12, 0, 0);
    put(g, new THREE.Mesh(new THREE.TorusGeometry(0.31, 0.05, 8, 20), PROP_MAT('#c98a43', 0.7)),
        0.1, 0.33, -0.17, 0.12, 0, 0);
    const pembe = PROP_MAT('#ff8fb4', 0.55), krem = PROP_MAT('#fff3d0', 0.55);
    put(g, new THREE.Mesh(new THREE.SphereGeometry(0.31, 16, 12), pembe), 0.1, 0.33, -0.32);
    put(g, new THREE.Mesh(new THREE.SphereGeometry(0.27, 16, 12), krem), -0.06, 0.3, -0.66);
    // Eriyik: yere yayılmış, kenarı dalgalı bir leke.
    const sh = new THREE.Shape();
    for (let i = 0; i <= 24; i++) {
      const a = i / 24 * Math.PI * 2, r = 0.42 + 0.07 * Math.sin(a * 5) + 0.04 * Math.sin(a * 3 + 1);
      const x = Math.cos(a) * r * 1.25, y = Math.sin(a) * r;
      i ? sh.lineTo(x, y) : sh.moveTo(x, y);
    }
    put(g, new THREE.Mesh(new THREE.ShapeGeometry(sh), PROP_MAT('#ffb3cc', 0.25)), -0.12, 0.012, -0.5, -Math.PI / 2, 0, 0);
    for (const [x, z, r] of [[-0.5, -0.2, 0.07], [0.36, -0.82, 0.05]])
      put(g, new THREE.Mesh(new THREE.CircleGeometry(r, 10), PROP_MAT('#ffb3cc', 0.25)), x, 0.013, z, -Math.PI / 2, 0, 0);
    T.cone = { g: topla(g), h: 0.66, currency: 'berry' };
  }`);

blokDegis('fridge', `  // Buzdolabı. 9 Aralık'ta yeniden: düz yeşil bir kutuydu. Şimdi köşeleri
  // yuvarlak retro bir dolap: iki kapı arasında derin bir ek yeri, krom
  // kollar, üstünde magnetler ve not kâğıdı, tepede bir meyve kasesi.
  {
    const g = new THREE.Group();
    const shell = PROP_MAT('#8fd94f', 0.28);
    const koyu = PROP_MAT('#4f8f26', 0.5);
    const krom = new THREE.MeshStandardMaterial({ color: '#eef2f6', roughness: 0.2, metalness: 0.5 });
    put(g, new THREE.Mesh(bevelBox(1.3, 1.5, 1.1, 0.2), shell), 0, 0.85, 0);
    put(g, new THREE.Mesh(new THREE.BoxGeometry(1.62, 0.05, 0.06), koyu), 0, 1.12, 0.66);
    for (const y of [0.72, 1.42])
      put(g, new THREE.Mesh(bevelBox(0.06, 0.36, 0.06, 0.03), krom), 0.5, y, 0.72);
    put(g, new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.06, 1.3), PROP_MAT('#b6ef7c', 0.35)), 0, 1.73, 0);
    // Magnetler ve not (ön yüzde, kapının üstünde).
    put(g, new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.4, 0.01), PROP_MAT('#fff7c2', 0.8)), -0.3, 1.4, 0.655, 0, 0, 0.08);
    for (const [x, y, c] of [[-0.3, 1.58, '#e8453c'], [0.12, 1.5, '#2f7de0'], [-0.1, 0.8, '#ffb02e']])
      put(g, new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.04, 10), PROP_MAT(c, 0.3)), x, y, 0.67, Math.PI / 2, 0, 0);
    // Tepede kase ve meyveler.
    put(g, new THREE.Mesh(new THREE.SphereGeometry(0.32, 16, 8, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), PROP_MAT('#f2f6fa', 0.3)),
        -0.2, 1.98, -0.1);
    for (const [x, z, c] of [[-0.3, -0.15, '#e8453c'], [-0.1, -0.02, '#ffd23f'], [-0.2, -0.22, '#6fcf3a']])
      put(g, new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 8), PROP_MAT(c, 0.4)), x, 1.94, z);
    T.fridge = { g: topla(g), h: 1.74, currency: 'melon', only: 'giant' };
  }`);

blokDegis('hairdryer', `  // Saç kurutma makinesi. 9 Aralık'ta yeniden: bir silindir ve yamuk bir
  // kutuydu. Şimdi tombul bir gövde, arkada ızgaralı hava girişi, önde
  // daralan bir ağız, yuvarlak bir sap, sapta iki düğme ve kıvrılan kablo.
  {
    const g = new THREE.Group();
    const body = PROP_MAT('#2fa8e0', 0.3);
    const pembe = PROP_MAT('#ff6fae', 0.3);
    const koyu = PROP_MAT('#1a2733', 0.6);
    const govde = new THREE.Mesh(new THREE.SphereGeometry(0.38, 20, 14), body);
    govde.scale.set(1, 1, 1.25);
    put(g, govde, 0, 0.4, 0.1);
    put(g, new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.3, 0.46, 18), body), 0, 0.4, -0.42, Math.PI / 2, 0, 0);
    put(g, new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.2, 0.1, 18), pembe), 0, 0.4, -0.68, Math.PI / 2, 0, 0);
    put(g, new THREE.Mesh(new THREE.CircleGeometry(0.15, 16), koyu), 0, 0.4, -0.735, Math.PI, 0, 0);
    // Arka ızgara: pembe halka ve içinde koyu çizgiler.
    put(g, new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.06, 18), pembe), 0, 0.4, 0.56, Math.PI / 2, 0, 0);
    for (const y of [-0.12, -0.04, 0.04, 0.12])
      put(g, new THREE.Mesh(new THREE.BoxGeometry(0.36 - Math.abs(y) * 1.2, 0.03, 0.02), koyu), 0, 0.4 + y, 0.595);
    const sap = new THREE.Mesh(new THREE.CapsuleGeometry(0.13, 0.42, 6, 12), body);
    put(g, sap, 0, 0.17, 0.4, Math.PI / 2 - 0.55, 0, 0);
    for (const [z, c] of [[0.3, '#ff9d29'], [0.42, '#ffffff']])
      put(g, new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.04, 10), PROP_MAT(c, 0.3)), 0, 0.31, z);
    const kablo = new THREE.TorusGeometry(0.16, 0.025, 6, 20, Math.PI * 1.5);
    put(g, new THREE.Mesh(kablo, koyu), 0.12, 0.03, 0.78, -Math.PI / 2, 0, 0);
    T.hairdryer = { g: topla(g), h: 0.76, currency: 'lychee' };
  }`);

blokDegis('joystick', `  // Atari kolu. 9 Aralık'ta yeniden: küçük bir kutu ve bir çubuktu, tahtada
  // bir nokta kadardı. Şimdi aynı yükseklikte ama izi dolduran klasik bir
  // kol: eğimli üst yüzlü taban, çubuğun dibinde lastik körük, ve iki ateş
  // düğmesi.
  {
    const g = new THREE.Group();
    const taban = PROP_MAT('#1f2436', 0.42);
    put(g, new THREE.Mesh(bevelBox(0.72, 0.14, 0.6, 0.06), taban), 0, 0.12, 0);
    put(g, new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.012, 0.04), PROP_MAT('#e8453c', 0.4)), 0, 0.26, 0.2);
    put(g, new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.12, 0.1, 14), PROP_MAT('#0f1220', 0.8)), -0.1, 0.3, -0.02);
    put(g, new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.04, 0.26, 8), PROP_MAT('#9aa3ad', 0.35)), -0.1, 0.44, -0.02);
    put(g, new THREE.Mesh(new THREE.SphereGeometry(0.12, 14, 12), PROP_MAT('#e8453c', 0.25)), -0.1, 0.6, -0.02);
    for (const [x, z] of [[0.2, -0.06], [0.26, 0.1]]) {
      put(g, new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.05, 14), PROP_MAT('#ffd23f', 0.3)), x, 0.28, z);
      put(g, new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.02, 14), PROP_MAT('#0f1220', 0.6)), x, 0.26, z);
    }
    T.joystick = { g: topla(g), h: 0.55, currency: 'berry' };
  }`);

blokDegis('trophy', `  // Kupa. 9 Aralık'ta yeniden: metallik 0.75'lik altın ortam haritasız
  // sahnede kahverengi çıkıyordu ve kupanın içi dolu bir disk gibiydi.
  // Şimdi parlak ama az metalik altın, içi gölgeli bir çanak, kademeli
  // ahşap kaide ve önünde pirinç bir plaka, tepede yıldız.
  {
    const g = new THREE.Group();
    const gold = new THREE.MeshStandardMaterial({ color: '#ffcb3d', roughness: 0.25, metalness: 0.25,
      emissive: '#6b4300', emissiveIntensity: 0.15 });
    const ic = PROP_MAT('#b8821c', 0.4);
    const ahsap = PROP_MAT('#6b3f22', 0.5);
    put(g, new THREE.Mesh(bevelBox(0.9, 0.14, 0.9, 0.04), ahsap), 0, 0.1, 0);
    put(g, new THREE.Mesh(bevelBox(0.68, 0.12, 0.68, 0.04), PROP_MAT('#8a5530', 0.5)), 0, 0.26, 0);
    put(g, new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.08, 0.01), PROP_MAT('#e8c46a', 0.3)), 0, 0.1, 0.505);
    put(g, new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.2, 0.12, 14), gold), 0, 0.38, 0);
    put(g, new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.22, 12), gold), 0, 0.54, 0);
    put(g, new THREE.Mesh(new THREE.SphereGeometry(0.11, 12, 8), gold), 0, 0.66, 0);
    const canak = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.18, 0.5, 24, 1, true), gold);
    put(g, canak, 0, 0.94, 0);
    put(g, new THREE.Mesh(new THREE.CircleGeometry(0.48, 24), ic), 0, 1.06, 0, -Math.PI / 2, 0, 0);
    put(g, new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.05, 8, 24), gold), 0, 1.19, 0, Math.PI / 2, 0, 0);
    for (const s2 of [-1, 1])
      put(g, new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.05, 8, 14, Math.PI), gold),
          s2 * 0.5, 0.96, 0, 0, 0, s2 > 0 ? -Math.PI / 2 : Math.PI / 2);
    put(g, new THREE.Mesh(new THREE.OctahedronGeometry(0.12), gold), 0, 1.12, 0);
    T.trophy = { g: topla(g), h: 1.24, currency: 'melon', only: 'giant' };
  }`);

fs.writeFileSync(P, s);
console.log('dördüncü parti tamam');
