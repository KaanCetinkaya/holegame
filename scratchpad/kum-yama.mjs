// Tek seferlik yama: kumsal zemini (`groundTexture`) yeniden.
import fs from 'node:fs';
const P = 'fruithole/index.html';
let s = fs.readFileSync(P, 'utf8');
const degis = (eski, yeni) => {
  const n = s.split(eski).length - 1;
  if (n !== 1) throw new Error(`çapa ${n} kez: ${eski.slice(0, 60)}`);
  s = s.replace(eski, yeni);
};

degis(`function groundTexture() {
  const S = 256, [c, ctx] = newCanvas(S);
  ctx.fillStyle = '#f7cf95';
  ctx.fillRect(0, 0, S, S);
  for (let i = 0; i < 2400; i++) {
    ctx.globalAlpha = 0.03 + Math.random() * 0.05;
    ctx.fillStyle = Math.random() < 0.5 ? '#e6b877' : '#ffe6bb';
    const x = Math.random() * S, y = Math.random() * S, r = 1 + Math.random() * 2.6;
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
  }
  ctx.globalAlpha = 1;
  const tex = finishTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(14, 14);
  return tex;
}`, `// Kumsalın kumu.
//
// Eskiden düz bir renk ve üstünde soluk noktalardı: menünün ve ilk
// bölümün, yani her oyuncunun ilk gördüğü yüzeyin tamamı. Kaan'ın sözüyle
// "çok basit duruyor" — ve haklıydı, ekranın üçte biri bir renk
// örneğiydi. Kumu kum yapan üç şey eklendi:
//
//   - **Rüzgâr dalgacıkları**: asimetrik (rüzgâr yönü yumuşak, arkası
//     dik), yer yer kıvrılan ve lekelerle sönen bantlar.
//   - **Lekeler**: büyük, yumuşak açık-koyu alanlar; yüzey tek düze
//     bir renk olmaktan çıkıyor.
//   - **Tane ve kırıntı**: üç tonlu tane, ve arada küçük kabuk/çakıl
//     parçaları.
//
// Hepsi meyvenin altında kalacak kadar sessiz: zemin nerede olduğunu
// söylüyor, bakılacak şey tahta. Desen karo kenarlarında dikişsiz: bütün
// dalga ve leke frekansları karoya tam sayı kez sığıyor, tane ve kırıntı
// kenara taşınca öbür kenara da çiziliyor.
//
// Karo artık sabit 14×14 tekrar etmiyor: \`birim\` (bir karonun dünya
// birimi) kadar, ve \`zeminTekrar\` tekrarı tahtanın boyundan hesaplıyor.
// Sabit tekrar büyük tahtada her taneyi üç kat iri çiziyordu; dalgacıklar
// gelince bu bir tahtada ince kum, ötekinde çakıl demek olurdu.
function groundTexture() {
  const S = 512, [c, ctx] = newCanvas(S);
  const img = ctx.createImageData(S, S), px = img.data;
  const TAU = Math.PI * 2;
  for (let y = 0; y < S; y++) {
    const v = y / S;
    for (let x = 0; x < S; x++) {
      const u = x / S;
      // Lekeler: tam sayı frekanslı birkaç dalganın toplamı, -1…1 civarı.
      const n = 0.5 * Math.sin(TAU * (2 * u + 0.3)) * Math.sin(TAU * (v + 0.7)) +
                0.3 * Math.sin(TAU * (3 * u - 2 * v + 0.2)) +
                0.2 * Math.sin(TAU * (u + 4 * v + 0.55));
      // Dalgacık: altı bant, yanlara doğru kıvrılıyor.
      const faz = TAU * (6 * v + 0.32 * Math.sin(TAU * (u + 0.1)) +
                         0.1 * Math.sin(TAU * (3 * u + 2 * v)));
      const dalga = (Math.sin(faz) + 0.38 * Math.sin(2 * faz)) * (0.62 + 0.38 * n);
      const b = 1 + 0.052 * dalga + 0.04 * n;
      // Gölge tarafı biraz daha sıcak: kumun gölgesi griye değil turuncuya
      // kaçıyor.
      const sic = b < 1 ? (1 - b) * 0.9 : 0;
      const i = (y * S + x) * 4;
      px[i]     = Math.min(255, 247 * b);
      px[i + 1] = Math.min(255, 207 * b * (1 - sic * 0.25));
      px[i + 2] = Math.min(255, 149 * b * (1 - sic * 0.9));
      px[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  // Kenara taşan bir noktayı öbür kenara da çiz: karo dikişsiz kalsın.
  const sar = (x, y, r, ciz) => {
    for (const dx of [0, x < r ? S : x > S - r ? -S : 0])
      for (const dy of [0, y < r ? S : y > S - r ? -S : 0]) ciz(x + dx, y + dy);
  };
  const TANE = ['#e0ad6c', '#fff1d2', '#d49a5c', '#f2c488'];
  for (let i = 0; i < 9000; i++) {
    ctx.globalAlpha = 0.07 + Math.random() * 0.14;
    ctx.fillStyle = TANE[(Math.random() * TANE.length) | 0];
    const x = Math.random() * S, y = Math.random() * S, r = 0.6 + Math.random() * 1.2;
    sar(x, y, r, (a, b) => { ctx.beginPath(); ctx.arc(a, b, r, 0, TAU); ctx.fill(); });
  }
  // Kırıntı: kabuk parçası ve çakıl. Seyrek — birkaç tanesi yeter.
  const KIRINTI = ['#fff8ef', '#ffd8cc', '#f6c9a6', '#fff8ef', '#bba693'];
  for (let i = 0; i < 26; i++) {
    const x = Math.random() * S, y = Math.random() * S;
    const rx = 1.4 + Math.random() * 1.8, ry = rx * (0.55 + Math.random() * 0.3);
    const a = Math.random() * Math.PI, renk = KIRINTI[(Math.random() * KIRINTI.length) | 0];
    sar(x, y, rx + 2, (p, q) => {
      ctx.globalAlpha = 0.28; ctx.fillStyle = '#b07a3e';
      ctx.beginPath(); ctx.ellipse(p + 0.7, q + 0.9, rx, ry, a, 0, TAU); ctx.fill();
      ctx.globalAlpha = 0.9; ctx.fillStyle = renk;
      ctx.beginPath(); ctx.ellipse(p, q, rx, ry, a, 0, TAU); ctx.fill();
    });
  }
  ctx.globalAlpha = 1;
  const tex = finishTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(7, 7);
  tex.userData.birim = 1.75;
  return tex;
}
// Birimi olan bir zeminin tekrarı tahtanın boyundan. Birimi olmayanlar
// (bütün öteki zeminler) eskisi gibi kendi sabit tekrarında kalıyor.
function zeminTekrar() {
  const m = ground.material.map;
  if (m && m.userData && m.userData.birim)
    m.repeat.set(ground.scale.x / m.userData.birim, ground.scale.y / m.userData.birim);
}`);

degis(`  ground.scale.set(w, h, 1);
  shoreW = w + 1.4; shoreH = h + 1.4;`, `  ground.scale.set(w, h, 1);
  zeminTekrar();
  shoreW = w + 1.4; shoreH = h + 1.4;`);

degis(`  ground.material.map = groundTex(theme.ground);`, `  ground.material.map = groundTex(theme.ground);
  zeminTekrar();`);

fs.writeFileSync(P, s);
console.log('kum tamam');
