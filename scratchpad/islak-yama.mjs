// Tek seferlik yama: kumsal kenarında ıslak kum şeridi, daha belirgin
// kum, ve menüde daha çok kumsal eşyası.
import fs from 'node:fs';
const P = 'fruithole/index.html';
let s = fs.readFileSync(P, 'utf8');
const degis = (eski, yeni) => {
  const n = s.split(eski).length - 1;
  if (n !== 1) throw new Error(`çapa ${n}: ${eski.slice(0, 60)}`);
  s = s.replace(eski, yeni);
};

// 1) Islak şerit
degis(`ground.rotation.x = -Math.PI / 2;
ground.receiveShadow = true;
scene.add(ground);
`, `ground.rotation.x = -Math.PI / 2;
ground.receiveShadow = true;
scene.add(ground);

// Islak kum: suya bakan dört kenarda, kenarda koyu ve suya doğru parlak,
// içeri doğru sönen bir şerit.
//
// Kum bir kenarda dümdüz kesilip suya geçiyordu; gerçek kumsalın en çok
// göze çarpan çizgisi tam orası — dalganın ıslattığı koyu bant. Kaan 9
// Aralık'ta dalgacıklı kuma da "çok sade" dedi ve eksik olan büyük ölçekli
// bir şeydi: dalgacık yakından görünen ayrıntı, ıslak bant ise kumsalın
// şeklini çiziyor. Yalnızca dalgalı (\`ripples\`) ve kumlu temalarda;
// genişliği dünya biriminde sabit, yani büyük tahtada da aynı bant.
const ISLAK_B = 1.5;
const islakDoku = (() => {
  const [c, ctx] = newCanvas(4, 128);
  const g = ctx.createLinearGradient(0, 0, 0, 128);
  // Üst = dış kenar (su tarafı). Dışta koyu, arada bir parlak ıslak
  // yansıma, içeri doğru sönüyor.
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.08, 'rgba(255,255,255,.95)');
  g.addColorStop(0.5, 'rgba(255,255,255,.45)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, 4, 128);
  const t = new THREE.CanvasTexture(c);
  return t;
})();
const islakMat = new THREE.MeshStandardMaterial({ color: '#b07f45', roughness: 0.42,
  metalness: 0.05, transparent: true, alphaMap: islakDoku, opacity: 0.62, depthWrite: false });
const islak = [0, 1, 2, 3].map(i => {
  const kol = new THREE.Group();
  kol.rotation.y = i * Math.PI / 2;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), islakMat);
  m.rotation.x = -Math.PI / 2;
  m.position.y = 0.004;
  m.receiveShadow = true;
  kol.add(m);
  scene.add(kol);
  return { kol, m };
});
// Şerit rengi zeminin ıslak hâli; kumlu olmayan temalarda şerit yok.
const ISLAK_RENK = { sand: '#b07f45', blacksand: '#16130f' };
function islakKur() {
  const renk = currentTheme && currentTheme.ripples ? ISLAK_RENK[currentTheme.ground] : null;
  for (const { kol } of islak) kol.visible = !!renk;
  if (!renk) return;
  islakMat.color.set(renk);
  const w = ground.scale.x, h = ground.scale.y;
  islak.forEach(({ m }, i) => {
    // 0 ve 2: üst/alt kenar (uzunluk w), 1 ve 3: yanlar (uzunluk h).
    const uzun = i % 2 ? h : w, uzak = i % 2 ? w : h;
    m.scale.set(uzun, ISLAK_B, 1);
    m.position.set(0, 0.004, -uzak / 2 + ISLAK_B / 2);
  });
}
`);

degis(`  ground.scale.set(w, h, 1);
  zeminTekrar();`, `  ground.scale.set(w, h, 1);
  zeminTekrar();
  islakKur();`);
degis(`  ground.material.map = groundTex(theme.ground);
  zeminTekrar();`, `  ground.material.map = groundTex(theme.ground);
  zeminTekrar();
  islakKur();`);

// 2) Kum: daha belirgin dalgacık ve leke
degis(`const KUM_ACIK = { taban: [247, 207, 149], dalga: 0.046, leke: 0.045,`,
  `// 9 Aralık ikinci tur: dalga 0.046 → 0.07, leke 0.045 → 0.075. İlk hâli
// meyvenin altında sessizdi ama Kaan menüde "hâlâ çok sade" dedi: menüde
// meyve az, kum ekranın üçte biri.
const KUM_ACIK = { taban: [247, 207, 149], dalga: 0.07, leke: 0.075,`);

// 3) Menüde daha çok kumsal
degis(`    ['starfish', 0.6, 4.1, 0.38, 1.7], ['crab', -0.9, -4.0, 0.45, 2.8],
  ]) {`, `    ['starfish', 0.6, 4.1, 0.38, 1.7], ['crab', -0.9, -4.0, 0.45, 2.8],
    // İkinci tur: şemsiye ve şezlong bir köşede, kumdan kale öbüründe —
    // kumsalı kumsal yapan büyük üç şey.
    ['parasol', -4.3, -3.2, 0.85, 0.4], ['lounger', -2.8, -4.4, 0.7, 1.9],
    ['sandcastle', 4.2, 3.4, 0.62, 0.5], ['bucket', 3.2, 4.3, 0.38, 2.4],
    ['shell', -4.6, 0.6, 0.3, 1.2], ['swimring', 4.6, -1.0, 0.5, 0.8],
  ]) {`);

fs.writeFileSync(P, s);
console.log('ıslak tamam');
