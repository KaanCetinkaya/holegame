// Tek seferlik yama, ikinci parti: sedan, kamyonet, ekmek, gazoz, peynir.
// İz, `h`, para birimi ve `only` aynı; oynanış değişmiyor.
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

// Arabaların ortak parçaları: jantlı tekerlek, krom tampon, far ve stop.
// (Her blok kendi malzemesini kuruyor; \`topla\` aynı malzemeyi birleştiriyor.)
const arabaOrtak = `    const krom = new THREE.MeshStandardMaterial({ color: '#e9eef3', roughness: 0.22, metalness: 0.55 });
    const far = new THREE.MeshStandardMaterial({ color: '#fff2c4', roughness: 0.2, emissive: '#ffd84a', emissiveIntensity: 0.3 });
    const stop = new THREE.MeshStandardMaterial({ color: '#ff3b3b', roughness: 0.25, emissive: '#c01818', emissiveIntensity: 0.3 });
    const cam = PROP_MAT('#2a4a70', 0.1);
    const rubber = PROP_MAT('#26262c', 0.75);`;

blokDegis('sedan', `  // Sedan. 9 Aralık'ta yeniden: aynı boyalı iki kutu ve dört düz camdı.
  // Şimdi kabin bir cam kuşağı ve üstünde tavan, krom tamponlar ve jantlar,
  // yan aynalar, kaput ve bagaj çizgisi. Ölçüler aynı.
  {
    const g = new THREE.Group();
    const paint = PROP_MAT('#2f7de0', 0.26);
    const cizgi = PROP_MAT('#2361b3', 0.3);
${arabaOrtak}
    put(g, new THREE.Mesh(bevelBox(1.5, 0.42, 3.1, 0.16), paint), 0, 0.52, 0);
    put(g, new THREE.Mesh(bevelBox(1.3, 0.34, 1.5, 0.14), cam), 0, 0.96, -0.1);
    put(g, new THREE.Mesh(bevelBox(1.32, 0.1, 1.36, 0.05), paint), 0, 1.17, -0.1);
    // Kaput ve bagaj kapağının ek yeri: gövdenin üstünde ince koyu çizgi.
    for (const z of [0.86, -1.04])
      put(g, new THREE.Mesh(new THREE.BoxGeometry(1.36, 0.02, 0.03), cizgi), 0, 0.81, z);
    for (const z of [1.62, -1.62])
      put(g, new THREE.Mesh(bevelBox(1.4, 0.12, 0.1, 0.04), krom), 0, 0.38, z);
    for (const sx of [-0.48, 0.48]) {
      put(g, new THREE.Mesh(bevelBox(0.32, 0.12, 0.06, 0.03), far), sx, 0.6, 1.6);
      put(g, new THREE.Mesh(bevelBox(0.32, 0.12, 0.06, 0.03), stop), sx, 0.6, -1.6);
    }
    for (const sx of [-0.8, 0.8])
      put(g, new THREE.Mesh(bevelBox(0.14, 0.1, 0.12, 0.03), paint), sx, 0.92, 0.5);
    const tyre = new THREE.CylinderGeometry(0.34, 0.34, 0.24, 16);
    const jant = new THREE.CylinderGeometry(0.18, 0.18, 0.26, 12);
    for (const sx of [-0.78, 0.78]) for (const sz of [-1.02, 1.02]) {
      put(g, new THREE.Mesh(tyre, rubber), sx, 0.34, sz, 0, 0, Math.PI / 2);
      put(g, new THREE.Mesh(jant, krom), sx, 0.34, sz, 0, 0, Math.PI / 2);
    }
    T.sedan = { g: topla(g), h: 1.24, currency: 'lychee', only: 'giant' };
  }`);

blokDegis('pickup', `  // Kamyonet. 9 Aralık'ta yeniden: kabin cam kuşağı ve tavan, kasanın
  // içinde oluklu taban ve kenar kapakları, krom tampon, jantlar, farlar.
  {
    const g = new THREE.Group();
    const paint = PROP_MAT('#d9483a', 0.26);
    const koyu = PROP_MAT('#a8362a', 0.4);
    const taban = PROP_MAT('#4a1a14', 0.7);
${arabaOrtak}
    put(g, new THREE.Mesh(bevelBox(1.5, 0.46, 3.0, 0.16), paint), 0, 0.54, 0);
    put(g, new THREE.Mesh(bevelBox(1.3, 0.38, 1.0, 0.14), cam), 0, 1.0, 0.6);
    put(g, new THREE.Mesh(bevelBox(1.32, 0.1, 0.9, 0.05), paint), 0, 1.23, 0.6);
    // Kasa: dört kenar ve oluklu taban.
    for (const sx of [-0.7, 0.7])
      put(g, new THREE.Mesh(bevelBox(0.1, 0.3, 1.5, 0.04), koyu), sx, 0.92, -0.68);
    put(g, new THREE.Mesh(bevelBox(1.42, 0.3, 0.1, 0.04), koyu), 0, 0.92, -1.42);
    put(g, new THREE.Mesh(bevelBox(1.42, 0.3, 0.1, 0.04), koyu), 0, 0.92, 0.06);
    put(g, new THREE.Mesh(new THREE.BoxGeometry(1.26, 0.04, 1.4), taban), 0, 0.82, -0.68);
    for (let i = 0; i < 5; i++)
      put(g, new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.03, 1.36), koyu), -0.48 + i * 0.24, 0.85, -0.68);
    for (const z of [1.56, -1.56])
      put(g, new THREE.Mesh(bevelBox(1.44, 0.14, 0.1, 0.04), krom), 0, 0.4, z);
    for (const sx of [-0.5, 0.5]) {
      put(g, new THREE.Mesh(bevelBox(0.3, 0.14, 0.06, 0.03), far), sx, 0.64, 1.54);
      put(g, new THREE.Mesh(bevelBox(0.2, 0.16, 0.06, 0.03), stop), sx * 1.2, 0.72, -1.54);
    }
    const tyre = new THREE.CylinderGeometry(0.36, 0.36, 0.26, 16);
    const jant = new THREE.CylinderGeometry(0.19, 0.19, 0.28, 12);
    for (const sx of [-0.78, 0.78]) for (const sz of [-0.96, 0.96]) {
      put(g, new THREE.Mesh(tyre, rubber), sx, 0.36, sz, 0, 0, Math.PI / 2);
      put(g, new THREE.Mesh(jant, krom), sx, 0.36, sz, 0, 0, Math.PI / 2);
    }
    T.pickup = { g: topla(g), h: 1.34, currency: 'banana', only: 'giant' };
  }`);

blokDegis('bread', `  // Ekmek. 9 Aralık'ta yeniden: tek renk bir kapsül ve üç koyu kutuydu.
  // Şimdi üstü daha koyu kızarmış bir somun, çizikler **açık** renkte (fırında
  // açılan iç), ve üstünde un serpintisi. Yukarıdan bakınca ekmeği ekmek
  // yapan tam bu üçü.
  {
    const g = new THREE.Group();
    const kabuk = PROP_MAT('#b8732f', 0.9);
    const ust = PROP_MAT('#9a5a22', 0.85);
    const ic = PROP_MAT('#f0cf8e', 0.95);
    const un = PROP_MAT('#fbf4e4', 1);
    const loaf = new THREE.Mesh(new THREE.CapsuleGeometry(0.2, 0.6, 6, 14), kabuk);
    loaf.scale.set(1, 1, 1.18);
    put(g, loaf, 0, 0.2, 0, 0, 0, Math.PI / 2);
    const sirt = new THREE.Mesh(new THREE.CapsuleGeometry(0.15, 0.56, 6, 12), ust);
    sirt.scale.set(1, 1, 1.2);
    put(g, sirt, 0, 0.27, 0, 0, 0, Math.PI / 2);
    for (const x of [-0.24, 0, 0.24])
      put(g, new THREE.Mesh(new THREE.CapsuleGeometry(0.035, 0.18, 4, 8), ic), x, 0.41, 0, Math.PI / 2, 0.55, 0);
    for (let i = 0; i < 14; i++) {
      const a = i * 2.39, r = 0.05 + (i % 5) * 0.03;
      put(g, new THREE.Mesh(new THREE.SphereGeometry(0.018, 5, 4), un),
          -0.34 + (i / 13) * 0.68, 0.41, Math.sin(a) * r);
    }
    T.bread = { g: topla(g), h: 0.4, currency: 'banana' };
  }`);

blokDegis('soda', `  // Gazoz bardağı. 9 Aralık'ta yeniden: iki düz silindirdi. Şimdi kırmızı
  // beyaz çizgili bir karton bardak, kubbeli şeffaf kapak, kapağın içinde
  // görünen buz ve köpük, ve bükük pipet.
  {
    const g = new THREE.Group();
    const cizgi = (() => {
      const [c, ctx] = newCanvas(128, 32);
      for (let i = 0; i < 8; i++) { ctx.fillStyle = i % 2 ? '#ffffff' : '#e0392b'; ctx.fillRect(i * 16, 0, 16, 32); }
      const t = finishTexture(c);
      return new THREE.MeshStandardMaterial({ map: t, roughness: 0.5 });
    })();
    put(g, new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.3, 0.9, 24, 1, true), cizgi), 0, 0.45, 0);
    put(g, new THREE.Mesh(new THREE.CircleGeometry(0.3, 18), PROP_MAT('#e8e8ea', 0.6)), 0, 0.005, 0, -Math.PI / 2, 0, 0);
    put(g, new THREE.Mesh(new THREE.TorusGeometry(0.405, 0.03, 6, 24), PROP_MAT('#f7f7f8', 0.4)), 0, 0.9, 0, Math.PI / 2, 0, 0);
    put(g, new THREE.Mesh(new THREE.CircleGeometry(0.4, 24), PROP_MAT('#5a2a14', 0.2)), 0, 0.86, 0, -Math.PI / 2, 0, 0);
    for (const [x, z] of [[-0.12, 0.08], [0.1, 0.12], [0.02, -0.14], [0.16, -0.04]])
      put(g, new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.1, 0.12), PROP_MAT('#dff4ff', 0.08)), x, 0.89, z, 0.3, x * 4, 0.2);
    const kapak = new THREE.Mesh(new THREE.SphereGeometry(0.41, 20, 8, 0, Math.PI * 2, 0, Math.PI / 2),
      new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.08, transparent: true, opacity: 0.32 }));
    kapak.scale.set(1, 0.42, 1);
    put(g, kapak, 0, 0.9, 0);
    const pipet = PROP_MAT('#2ea3e0', 0.35);
    put(g, new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.7, 8), pipet), 0.06, 1.1, 0);
    put(g, new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.3, 8), pipet), 0.17, 1.5, 0, 0, 0, -0.9);
    T.soda = { g: topla(g), h: 1.5, currency: 'melon' };
  }`);

blokDegis('cheese', `  // Peynir dilimi. 9 Aralık'ta yeniden: üç köşeli bir silindir ve üç top.
  // Şimdi kalın bir dilim: kenarı yuvarlak kabuk, yüzleri delikli — delikler
  // koyu, içe çökük daireler, bazıları kenardan taşan yarım delik.
  {
    const g = new THREE.Group();
    const body = PROP_MAT('#f6c94a', 0.7);
    const kabuk = PROP_MAT('#e3a92a', 0.75);
    const delik = PROP_MAT('#c98f1c', 0.9);
    const sh = new THREE.Shape();
    const R = 0.62, aci = 0.9;
    sh.moveTo(0, 0);
    sh.absarc(0, 0, R, -aci / 2, aci / 2, false);
    sh.lineTo(0, 0);
    const geo = new THREE.ExtrudeGeometry(sh, { depth: 0.3, bevelEnabled: true,
      bevelThickness: 0.03, bevelSize: 0.03, bevelSegments: 2, curveSegments: 14 });
    // Şekil XY'de, Z boyunca uzuyor; X ekseninde -90° ile yere yatıyor.
    put(g, new THREE.Mesh(geo, body), -0.3, 0.03, 0, -Math.PI / 2, 0, 0);
    // Kabuk: yay kenarı boyunca ince bir şerit.
    const kab = new THREE.Mesh(new THREE.CylinderGeometry(R + 0.035, R + 0.035, 0.32, 18, 1, true, Math.PI / 2 - aci / 2, aci), kabuk);
    put(g, kab, -0.3, 0.18, 0);
    for (const [x, z, r] of [[0.0, 0.04, 0.07], [0.16, -0.08, 0.05], [-0.1, -0.03, 0.045], [0.12, 0.1, 0.04]])
      put(g, new THREE.Mesh(new THREE.CircleGeometry(r, 14), delik), x, 0.365, z, -Math.PI / 2, 0, 0);
    T.cheese = { g: topla(g), h: 0.32, currency: 'banana' };
  }`);

fs.writeFileSync(P, s);
console.log('ikinci parti tamam');
