// Tek seferlik yama, üçüncü parti: altın külçeler, iglo, çam, papirüs.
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

blokDegis('goldbars', `  // Altın külçeler. 9 Aralık'ta yeniden: metallik 0.8'lik düz kutulardı ve
  // ortam haritası olmayan sahnede metal yansıtacak bir şey bulamayıp
  // zeytin yeşili çıkıyordu. Şimdi kesik piramit külçeler (üstü dar), parlak
  // ama az metalik bir sarı, üstlerinde damga, ve yanlara düşen kenar ışığı
  // için bir ton açık bir pah.
  {
    const g = new THREE.Group();
    const gold = new THREE.MeshStandardMaterial({ color: '#ffc531', roughness: 0.28, metalness: 0.25,
      emissive: '#6b4300', emissiveIntensity: 0.18 });
    const damga = PROP_MAT('#d9951a', 0.4);
    // Dört kenarlı, üstü dar silindir = kesik piramit. 45° döndürülünce
    // kenarları eksenlere oturuyor; sonra en-boy ölçekleniyor.
    const bar = new THREE.CylinderGeometry(0.5, 0.64, 0.25, 4, 1);
    bar.rotateY(Math.PI / 4);
    bar.scale(1.0, 1, 0.48);
    bar.computeVertexNormals();
    const row = (n, y) => {
      for (let i = 0; i < n; i++) {
        const x = (i - (n - 1) / 2) * 0.5;
        const m = new THREE.Mesh(bar, gold);
        m.scale.set(0.78, 1, 1);
        put(g, m, x, y, 0, 0, Math.PI / 2, 0);
        put(g, new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.02, 0.3), damga), x, y + 0.13, 0);
      }
    };
    row(3, 0.13);
    row(2, 0.39);
    row(1, 0.65);
    T.goldbars = { g: topla(g), h: 0.78, currency: 'banana', only: 'giant' };
  }`);

blokDegis('igloo', `  // İglo. 9 Aralık'ta yeniden: düz beyaz bir kubbe ve üç halkaydı. Şimdi
  // kubbe kar bloklarından örülü (doku: sıra sıra kaydırılmış tuğla
  // çizgileri), kapı tüneli de bloklu, girişin önünde mavi gölge ve tepede
  // biraz taze kar.
  {
    const g = new THREE.Group();
    const blokMat = (tekrar) => {
      const [c, ctx] = newCanvas(256, 128);
      ctx.fillStyle = '#eef6fd'; ctx.fillRect(0, 0, 256, 128);
      const sira = 8;
      for (let r = 0; r < sira; r++) {
        const y = r * 128 / sira;
        // Her sıranın kendi tonu: blokların hepsi aynı beyaz değil.
        for (let k = 0; k < 8; k++) {
          const x = ((k + (r % 2) * 0.5) * 32) % 256;
          ctx.fillStyle = (r * 7 + k * 3) % 4 ? '#f4f9fe' : '#e1edf8';
          ctx.fillRect(x + 1, y + 1, 30, 128 / sira - 2);
        }
        ctx.fillStyle = '#b8cde2';
        ctx.fillRect(0, y, 256, 1.6);
        for (let k = 0; k < 8; k++) ctx.fillRect(((k + (r % 2) * 0.5) * 32) % 256, y, 1.6, 128 / sira);
      }
      const t = finishTexture(c);
      t.wrapS = t.wrapT = THREE.RepeatWrapping;
      t.repeat.set(tekrar, 1);
      return new THREE.MeshStandardMaterial({ map: t, roughness: 0.6 });
    };
    put(g, new THREE.Mesh(new THREE.SphereGeometry(0.86, 28, 14, 0, Math.PI * 2, 0, Math.PI / 2), blokMat(3)),
        0, 0, 0);
    put(g, new THREE.Mesh(new THREE.CircleGeometry(0.26, 16), PROP_MAT('#fbfdff', 0.8)), 0, 0.865, 0, -Math.PI / 2, 0, 0);
    put(g, new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.62, 14, 1, false, 0, Math.PI), blokMat(1)),
        0, 0.0, 0.82, Math.PI / 2, 0, Math.PI);
    put(g, new THREE.Mesh(new THREE.CircleGeometry(0.27, 14, 0, Math.PI), PROP_MAT('#2c4560', 0.9)),
        0, 0.0, 1.135);
    T.igloo = { g: topla(g), h: 0.9, currency: 'lychee', only: 'giant' };
  }`);

blokDegis('pine', `  // Çam. 9 Aralık'ta yeniden: yukarıdan bakınca üç yeşil koni tek bir
  // yeşil daireydi. Şimdi her kat bir tondan koyu-açık (alt koyu, üst açık),
  // kenarları dişli (koninin taban köşeleri sırayla içeri çekiliyor), ve
  // her katın ucunda kar. Tepede yıldız.
  {
    const g = new THREE.Group();
    const kat = (r, h, renk) => {
      const geo = new THREE.ConeGeometry(r, h, 14, 1);
      const p = geo.attributes.position;
      for (let i = 0; i < p.count; i++) {
        if (p.getY(i) > -h / 2 + 1e-3) continue;
        const a = Math.atan2(p.getZ(i), p.getX(i));
        const k = Math.round(a / (Math.PI * 2 / 14)) % 2 ? 0.8 : 1;
        p.setX(i, p.getX(i) * k); p.setZ(i, p.getZ(i) * k);
      }
      geo.computeVertexNormals();
      return new THREE.Mesh(geo, PROP_MAT(renk, 0.75));
    };
    const kar = PROP_MAT('#f7fbff', 0.6);
    put(g, new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.18, 0.4, 8), PROP_MAT('#6b4326', 0.8)), 0, 0.2, 0);
    put(g, kat(0.86, 0.72, '#256a42'), 0, 0.62, 0);
    put(g, kat(0.66, 0.66, '#2f7d4f'), 0, 1.06, 0);
    put(g, kat(0.44, 0.6, '#3d9460'), 0, 1.46, 0);
    // Kar başlıkları: her katın üst kısmına oturan beyaz küçük koni.
    put(g, new THREE.Mesh(new THREE.ConeGeometry(0.3, 0.22, 14), kar), 0, 0.89, 0);
    put(g, new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.2, 14), kar), 0, 1.31, 0);
    put(g, new THREE.Mesh(new THREE.ConeGeometry(0.17, 0.18, 14), kar), 0, 1.69, 0);
    put(g, new THREE.Mesh(new THREE.OctahedronGeometry(0.13), new THREE.MeshStandardMaterial({
      color: '#ffd23f', roughness: 0.3, emissive: '#ffb300', emissiveIntensity: 0.5 })), 0, 1.82, 0);
    T.pine = { g: topla(g), h: 1.86, currency: 'melon', only: 'giant' };
  }`);

blokDegis('papyrus', `  // Papirüs. 9 Aralık'ta yeniden: düz bej bir levha ve kahverengi
  // karelerdi. Şimdi yazılı bir tomar: dokulu kâğıt (lif çizgileri,
  // kenarları kararmış), üstünde hiyeroglif sütunları ve bir Horus gözü,
  // iki ucu sarılı rulo ve tahta çubuk.
  {
    const g = new THREE.Group();
    const kagitMat = dokuMat(256, 160, (ctx, w, h) => {
      ctx.fillStyle = '#ead9a4'; ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 60; i++) {
        ctx.fillStyle = i % 2 ? 'rgba(150,120,60,.12)' : 'rgba(255,250,220,.18)';
        ctx.fillRect(0, (i * 37) % h, w, 1.5);
        ctx.fillRect((i * 53) % w, 0, 1.2, h);
      }
      const kenar = ctx.createRadialGradient(w / 2, h / 2, h * 0.3, w / 2, h / 2, w * 0.62);
      kenar.addColorStop(0, 'rgba(0,0,0,0)'); kenar.addColorStop(1, 'rgba(120,80,30,.45)');
      ctx.fillStyle = kenar; ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = '#3c2a14'; ctx.fillStyle = '#3c2a14'; ctx.lineWidth = 3; ctx.lineCap = 'round';
      // Horus gözü
      ctx.beginPath(); ctx.ellipse(70, 70, 26, 13, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.arc(70, 70, 7, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.moveTo(44, 54); ctx.quadraticCurveTo(70, 40, 98, 52); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(62, 84); ctx.lineTo(58, 110); ctx.quadraticCurveTo(66, 118, 74, 108); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(78, 84); ctx.lineTo(100, 104); ctx.stroke();
      // Hiyeroglif sütunları
      for (let k = 0; k < 4; k++) {
        const x = 136 + k * 28;
        ctx.fillRect(x - 1, 16, 2, h - 32);
        for (let j = 0; j < 5; j++) {
          const y = 26 + j * 26, t = (k * 5 + j) % 4;
          if (t === 0) { ctx.beginPath(); ctx.arc(x + 12, y + 6, 6, 0, Math.PI * 2); ctx.stroke(); }
          else if (t === 1) { ctx.beginPath(); ctx.moveTo(x + 5, y + 12); ctx.lineTo(x + 12, y); ctx.lineTo(x + 19, y + 12); ctx.stroke(); }
          else if (t === 2) { ctx.beginPath(); ctx.moveTo(x + 5, y + 4); for (let q = 0; q < 4; q++) ctx.lineTo(x + 7 + q * 4, y + (q % 2 ? 4 : 10)); ctx.stroke(); }
          else ctx.fillRect(x + 6, y + 2, 12, 9);
        }
      }
    }, 0.8);
    const kagit = PROP_MAT('#e0cf9a', 0.7);
    put(g, new THREE.Mesh(new THREE.PlaneGeometry(1.5, 0.95), kagitMat), 0, 0.1, 0, -Math.PI / 2, 0, 0);
    put(g, new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.08, 0.95), kagit), 0, 0.05, 0);
    for (const sx of [-1, 1]) {
      put(g, new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 1.0, 18), kagit),
          sx * 0.84, 0.2, 0, Math.PI / 2, 0, 0);
      // Rulonun sarım çizgisi: ucunda bir spiral izi gibi iki halka.
      for (const z of [-0.5, 0.5])
        put(g, new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.018, 6, 16), PROP_MAT('#b89c5c', 0.7)),
            sx * 0.84, 0.2, z * 1.005);
      put(g, new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 1.16, 10),
                            PROP_MAT('#8a5a2a', 0.55)), sx * 0.84, 0.2, 0, Math.PI / 2, 0, 0);
    }
    T.papyrus = { g: topla(g), h: 0.4, currency: 'lychee', only: 'giant' };
  }`);

fs.writeFileSync(P, s);
console.log('üçüncü parti tamam');
