// Tek seferlik yama: en basit duran sekiz eşya yeniden modelleniyor
// (araba, hindistan cevizi, dondurma, telefon, televizyon, telefon
// kulübesi, posta kutusu) ve kaya. Her eşyanın izi (yarım genişlik ≤ 1),
// `h`'si ve para birimi aynı kalıyor: oynanış değişmiyor, yalnızca görüntü.
import fs from 'node:fs';
const P = 'fruithole/index.html';
let s = fs.readFileSync(P, 'utf8');
const NL = '\n';

function blokDegis(id, yeni) {
  const isaret = `    T.${id} = {`;
  const i = s.indexOf(isaret);
  if (i < 0 || s.indexOf(isaret, i + 1) >= 0) throw new Error('blok: ' + id);
  const bas = s.lastIndexOf('\n  {\n', i) + 1;
  const son = s.indexOf('\n  }\n', i) + 4;
  s = s.slice(0, bas) + yeni.trimEnd() + NL + s.slice(son);
}
function degis(eski, yeni) {
  const n = s.split(eski).length - 1;
  if (n !== 1) throw new Error(`çapa ${n}: ${eski.slice(0, 50)}`);
  s = s.replace(eski, yeni);
}

// --- yardımcılar: topla (aynı malzemeyi tek geometride birleştir) ve
//     dokuMat (tuvalden çizilmiş bir yüz) ---
degis(`  const put = (g, mesh, x, y, z, rx = 0, ry = 0, rz = 0) => {
    mesh.position.set(x, y, z);
    mesh.rotation.set(rx, ry, rz);
    mesh.castShadow = true;
    g.add(mesh);
    return mesh;
  };`, `  const put = (g, mesh, x, y, z, rx = 0, ry = 0, rz = 0) => {
    mesh.position.set(x, y, z);
    mesh.rotation.set(rx, ry, rz);
    mesh.castShadow = true;
    g.add(mesh);
    return mesh;
  };
  // Aynı malzemeli parçaları tek bir geometride birleştiriyor.
  //
  // Tahtada her nesne türünün her parçası ayrı bir örnekli çizim
  // (\`yeniYigin\`), yani yirmi parçalı bir araba yirmi çizim çağrısı. 9
  // Aralık'ta en basit duran eşyalar yeniden yapılırken parça sayısı arttı;
  // bu yardımcı onu malzeme sayısına indiriyor — tekerleklerin dördü,
  // jantların dördü, tamponların ikisi tek parça oluyor.
  const topla = g => {
    g.updateMatrixWorld(true);
    const kume = new Map();
    for (const m of g.children) {
      if (!m.isMesh) continue;
      if (!kume.has(m.material)) kume.set(m.material, []);
      kume.get(m.material).push(m);
    }
    const out = new THREE.Group();
    for (const [mat, list] of kume) {
      const parca = list.map(m => {
        const q = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone();
        q.applyMatrix4(m.matrix);
        return q;
      });
      const n = parca.reduce((a, q) => a + q.attributes.position.count, 0);
      const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), uv = new Float32Array(n * 2);
      let o = 0;
      for (const q of parca) {
        pos.set(q.attributes.position.array, o * 3);
        nor.set(q.attributes.normal.array, o * 3);
        if (q.attributes.uv) uv.set(q.attributes.uv.array, o * 2);
        o += q.attributes.position.count;
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      geo.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
      geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
      geo.computeBoundingBox(); geo.computeBoundingSphere();
      const mesh = new THREE.Mesh(geo, mat);
      mesh.castShadow = true; mesh.receiveShadow = true;
      out.add(mesh);
    }
    return out;
  };
  // Tuvale çizilmiş bir yüz (ekran, tabela): malzemesi bir doku.
  const dokuMat = (w, h, ciz, rough = 0.25) => {
    const [c, ctx] = newCanvas(w, h);
    ciz(ctx, w, h);
    return new THREE.MeshStandardMaterial({ map: finishTexture(c), roughness: rough, metalness: 0.02 });
  };
  // Yuvarlatılmış dikdörtgen yolu (tuval).
  const yuvarlakYol = (ctx, x, y, w, h, r) => {
    ctx.beginPath();
    ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
  };`);

// --- araba ---
blokDegis('car', `  // Oyuncak araba. 9 Aralık'ta yeniden: eskisi iki kutu ve dört silindirdi.
  // Şimdi ayrı bir cam kuşağı ve tavan, krom tampon ve jantlar, önde sarı
  // farlar arkada stop lambaları, ve gövdenin altında koyu bir etek —
  // yukarıdan bakınca arabayı oyuncak kutusundan ayıran şeyler. İz aynı.
  {
    const g = new THREE.Group();
    const boya = PROP_MAT('#ff6b3d', 0.3);
    const etek = PROP_MAT('#c9431f', 0.4);
    const cam = PROP_MAT('#27466b', 0.1);
    const krom = new THREE.MeshStandardMaterial({ color: '#e9eef3', roughness: 0.22, metalness: 0.55 });
    const far = new THREE.MeshStandardMaterial({ color: '#fff2a8', roughness: 0.2, emissive: '#ffd84a', emissiveIntensity: 0.35 });
    const stop = new THREE.MeshStandardMaterial({ color: '#ff3b3b', roughness: 0.25, emissive: '#c01818', emissiveIntensity: 0.3 });
    put(g, new THREE.Mesh(bevelBox(0.98, 0.36, 1.72, 0.16), boya), 0, 0.42, 0);
    put(g, new THREE.Mesh(bevelBox(1.02, 0.12, 1.58, 0.05), etek), 0, 0.27, 0);
    put(g, new THREE.Mesh(bevelBox(0.8, 0.24, 0.86, 0.1), cam), 0, 0.7, -0.1);
    put(g, new THREE.Mesh(bevelBox(0.84, 0.1, 0.84, 0.05), boya), 0, 0.86, -0.1);
    for (const z of [0.88, -0.88])
      put(g, new THREE.Mesh(bevelBox(0.92, 0.1, 0.08, 0.04), krom), 0, 0.3, z);
    const lamba = new THREE.SphereGeometry(0.085, 10, 8);
    for (const x of [-0.3, 0.3]) {
      put(g, new THREE.Mesh(lamba, far), x, 0.46, 0.85);
      put(g, new THREE.Mesh(lamba, stop), x, 0.46, -0.85);
    }
    const tyre = new THREE.CylinderGeometry(0.26, 0.26, 0.2, 16);
    const jant = new THREE.CylinderGeometry(0.13, 0.13, 0.22, 12);
    const rubber = PROP_MAT('#33323a', 0.7);
    for (const sx of [-0.52, 0.52]) for (const sz of [-0.56, 0.56]) {
      put(g, new THREE.Mesh(tyre, rubber), sx, 0.26, sz, 0, 0, Math.PI / 2);
      put(g, new THREE.Mesh(jant, krom), sx, 0.26, sz, 0, 0, Math.PI / 2);
    }
    T.car = { g: topla(g), h: 0.98, currency: 'banana' };
  }`);

// --- hindistan cevizi ---
blokDegis('coconut', `  {
    // 9 Aralık: düz kahverengi bir küreydi. Şimdi lifli — yüzey yatay lif
    // bantlarıyla pürüzlü ve köşeli gölgeli (\`flatShading\`), tepede üç göz
    // ve açık renkli bir lif tutamı. Siluet yine küre, yani hücreye
    // sığdırılınca da ceviz.
    const g = new THREE.Group();
    const lif = new THREE.MeshStandardMaterial({ color: '#7a4a26', roughness: 0.95, flatShading: true });
    const geo = new THREE.SphereGeometry(0.8, 26, 18);
    const p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
      // Konumdan türeyen sapma: dikişteki çift köşeler aynı yere gidiyor,
      // yani yüzey yırtılmıyor.
      const d = 0.03 * Math.sin(y * 38 + Math.sin(x * 5) * 2) +
                0.022 * Math.sin(x * 21 + z * 17) * Math.sin(y * 13 - z * 9);
      const L = Math.hypot(x, y, z) || 1;
      p.setXYZ(i, x + x / L * d, y + y / L * d, z + z / L * d);
    }
    geo.computeVertexNormals();
    const k = new THREE.Mesh(geo, lif);
    k.scale.set(1, 0.92, 1);
    put(g, k, 0, 0.74, 0);
    const goz = PROP_MAT('#3f2312', 0.9);
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * Math.PI * 2;
      put(g, new THREE.Mesh(new THREE.SphereGeometry(0.12, 8, 6), goz),
          Math.cos(a) * 0.24, 1.45, Math.sin(a) * 0.24);
    }
    const tutam = new THREE.MeshStandardMaterial({ color: '#a8743f', roughness: 1, flatShading: true });
    for (let i = 0; i < 7; i++) {
      const a = (i / 7) * Math.PI * 2 + 0.4;
      put(g, new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.26, 4), tutam),
          Math.cos(a) * 0.46, 1.33, Math.sin(a) * 0.46, Math.sin(a) * 0.9, 0, -Math.cos(a) * 0.9);
    }
    T.coconut = { g: topla(g), h: 1.5, currency: 'lychee' };
  }`);

// --- dondurma ---
blokDegis('lolly', `  // Ice lolly. 9 Aralık'ta yeniden: eskisi dört köşeli bir silindir ve
  // bir çubuktu. Şimdi gerçek dondurma şekli — yuvarlak uçlu levha, uçtan
  // bir ısırık eksik, üstü pembeye batırılmış ve batırma çizgisi akıyor.
  // Yukarıdan bakan kameranın gördüğü yüz tam bu.
  {
    const g = new THREE.Group();
    const W = 0.6, ALT = -0.75, UST = 0.15;
    const isirik = { x: 0.4, y: 0.62, r: 0.24 };
    const kenar = (n = 90) => {
      const pts = [];
      for (let i = 0; i <= n; i++) {
        const t = i / n;
        let x, y;
        if (t < 0.25) { x = W; y = ALT + (UST - ALT) * (t / 0.25); }
        else if (t < 0.75) { const a = ((t - 0.25) / 0.5) * Math.PI; x = Math.cos(a) * W; y = UST + Math.sin(a) * W; }
        else { x = -W; y = UST - (UST - ALT) * ((t - 0.75) / 0.25); }
        const dx = x - isirik.x, dy = y - isirik.y, L = Math.hypot(dx, dy);
        if (L < isirik.r) { x = isirik.x + dx / L * isirik.r; y = isirik.y + dy / L * isirik.r; }
        pts.push([x, y]);
      }
      return pts;
    };
    const ekstr = (pts, derin, bev = 0.06) => {
      const sh = new THREE.Shape();
      pts.forEach(([x, y], i) => i ? sh.lineTo(x, y) : sh.moveTo(x, y));
      sh.closePath();
      return new THREE.ExtrudeGeometry(sh, { depth: derin, bevelEnabled: true,
        bevelThickness: 0.06, bevelSize: bev, bevelSegments: 3, curveSegments: 12 });
    };
    // Gövde: bütün şekil, mavi.
    put(g, new THREE.Mesh(ekstr(kenar(), 0.32), PROP_MAT('#63d0f5', 0.3)), 0, 0.08, 0, -Math.PI / 2, 0, 0);
    // Batırma: kenarın y > akış çizgisi kısmı, alt sınırı dalgalı.
    const akis = x => 0.02 + 0.07 * Math.sin(x * 11 + 0.6) + (Math.abs(x - 0.18) < 0.1 ? -0.16 * Math.cos((x - 0.18) / 0.1 * Math.PI / 2) : 0);
    const ust = kenar().filter(([x, y]) => y > akis(x) + 0.001);
    const dip = [];
    for (let i = 0; i <= 24; i++) { const x = -W + (2 * W) * (i / 24); dip.push([x, akis(x)]); }
    // Sıra: dalgalı çizgi soldan sağa, sonra kenar sağdan yukarı-sola.
    // Pembe kısım bir tık geniş (pah 0.072): yan duvarlar maviyle aynı
    // yerde olsa iki renk aynı yüzeyde titreşirdi.
    put(g, new THREE.Mesh(ekstr(dip.concat(ust), 0.36, 0.072), PROP_MAT('#ff5f8d', 0.28)), 0, 0.08, -0.001, -Math.PI / 2, 0, 0);
    put(g, new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.62, 10), PROP_MAT('#e2b062', 0.6)),
        0, 0.24, 0.98, Math.PI / 2, 0, 0);
    T.lolly = { g: topla(g), h: 0.62, currency: 'banana' };
  }`);

// --- telefon ---
blokDegis('phone', `  // Phone. The smallest prop in the game and the only one that is nearly
  // flat — it fills a cell without adding another tower to look past.
  // 9 Aralık: ekranı boş mavi bir dikdörtgendi. Şimdi duvar kâğıdı,
  // uygulama simgeleri, alt rafı ve kamera çentiği olan bir ekran; gövde
  // yuvarlak köşeli.
  {
    const g = new THREE.Group();
    put(g, new THREE.Mesh(bevelBox(0.66, 0.12, 1.24, 0.1), PROP_MAT('#20242e', 0.3)), 0, 0.06, 0);
    const ekran = dokuMat(128, 256, (ctx, w, h) => {
      const gr = ctx.createLinearGradient(0, 0, w, h);
      gr.addColorStop(0, '#7b5cff'); gr.addColorStop(0.55, '#3aa3ff'); gr.addColorStop(1, '#30e0c8');
      ctx.fillStyle = gr; ctx.fillRect(0, 0, w, h);
      const renk = ['#ff5f6d', '#ffc94a', '#5ee07b', '#ffffff', '#ff8ad8', '#4ad7ff', '#ffa24a', '#a98bff'];
      for (let r = 0; r < 5; r++) for (let k = 0; k < 4; k++) {
        ctx.fillStyle = renk[(r * 4 + k * 3) % renk.length];
        yuvarlakYol(ctx, 12 + k * 28, 30 + r * 34, 20, 20, 6); ctx.fill();
      }
      ctx.fillStyle = 'rgba(255,255,255,.35)';
      yuvarlakYol(ctx, 8, h - 44, w - 16, 34, 12); ctx.fill();
      for (let k = 0; k < 4; k++) {
        ctx.fillStyle = renk[(k * 5 + 2) % renk.length];
        yuvarlakYol(ctx, 14 + k * 27, h - 38, 20, 20, 6); ctx.fill();
      }
      ctx.fillStyle = '#0d1018';
      yuvarlakYol(ctx, w / 2 - 18, 6, 36, 10, 5); ctx.fill();
    }, 0.18);
    put(g, new THREE.Mesh(new THREE.PlaneGeometry(0.56, 1.12), ekran), 0, 0.125, 0, -Math.PI / 2, 0, 0);
    T.phone = { g: topla(g), h: 0.15, currency: 'lychee' };
  }`);

// --- televizyon ---
blokDegis('tv', `  // Television. 9 Aralık'ta yeniden: düz kutu, düz mavi ekran ve üç
  // düğmeydi. Şimdi yuvarlak köşeli kasa, koyu bir çerçeve, ekranda bir
  // çizgi film manzarası (gökyüzü, güneş, tepeler), hoparlör ızgarası ve
  // düğmeler. İz ve yükseklik aynı.
  {
    const g = new THREE.Group();
    put(g, new THREE.Mesh(bevelBox(1.34, 0.6, 1.1, 0.14), PROP_MAT('#f57c1f', 0.32)), 0, 0.32, 0);
    put(g, new THREE.Mesh(bevelBox(1.06, 0.08, 0.84, 0.08), PROP_MAT('#2a2230', 0.4)), -0.08, 0.63, -0.04);
    const ekran = dokuMat(256, 192, (ctx, w, h) => {
      const gok = ctx.createLinearGradient(0, 0, 0, h);
      gok.addColorStop(0, '#5ec8ff'); gok.addColorStop(1, '#bff0ff');
      ctx.fillStyle = gok; ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#ffd84a'; ctx.beginPath(); ctx.arc(w * 0.76, h * 0.28, 24, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fff'; for (const [x, y] of [[50, 40], [80, 34], [112, 44]]) { ctx.beginPath(); ctx.arc(x, y, 16, 0, Math.PI * 2); ctx.fill(); }
      ctx.fillStyle = '#4fbf4a'; ctx.beginPath(); ctx.ellipse(w * 0.3, h * 1.05, w * 0.5, h * 0.42, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#3a9c3a'; ctx.beginPath(); ctx.ellipse(w * 0.85, h * 1.1, w * 0.45, h * 0.36, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,.18)';
      ctx.beginPath(); ctx.ellipse(w * 0.25, h * 0.2, w * 0.3, h * 0.12, -0.3, 0, Math.PI * 2); ctx.fill();
    }, 0.12);
    put(g, new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.68), ekran), -0.08, 0.672, -0.04, -Math.PI / 2, 0, 0);
    const izgara = PROP_MAT('#7a3d10', 0.6);
    for (let i = 0; i < 5; i++)
      put(g, new THREE.Mesh(bevelBox(0.16, 0.04, 0.05, 0.02), izgara), 0.54, 0.63, -0.3 + i * 0.1);
    ['#e0392b', '#ffd23f', '#4fae42'].forEach((c, i) =>
      put(g, new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.08, 12), PROP_MAT(c, 0.3)),
          0.54, 0.66, 0.16 + i * 0.13));
    T.tv = { g: topla(g), h: 0.71, currency: 'melon' };
  }`);

// --- telefon kulübesi ---
blokDegis('phonebox', `  // Telefon kulübesi: kapısı kapalı, kimse girmiyor. Şehrin kendi eşyası.
  // 9 Aralık: kırmızı bir kutu ve iki camdı. Şimdi dört yüzde kayıtlı
  // camlar, üstte beyaz tabela şeridi, kubbeli çatı ve tepe süsü.
  {
    const g = new THREE.Group();
    const kirmizi = PROP_MAT('#c43a33', 0.38);
    const koyu = PROP_MAT('#8f2a24', 0.45);
    const cam = new THREE.MeshStandardMaterial({ color: '#cfeef5', roughness: 0.12,
      transparent: true, opacity: 0.7 });
    const tabela = dokuMat(128, 24, (ctx, w, h) => {
      ctx.fillStyle = '#f4f1e6'; ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#1c1c1c'; ctx.font = 'bold 15px sans-serif';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('TELEPHONE', w / 2, h / 2 + 1);
    }, 0.5);
    put(g, new THREE.Mesh(bevelBox(0.5, 1.04, 0.5, 0.04), kirmizi), 0, 0.54, 0);
    put(g, new THREE.Mesh(bevelBox(0.56, 0.08, 0.56, 0.02), koyu), 0, 0.04, 0);
    for (let i = 0; i < 4; i++) {
      const a = i * Math.PI / 2, nx = Math.sin(a), nz = Math.cos(a);
      put(g, new THREE.Mesh(new THREE.PlaneGeometry(0.36, 0.62), cam), nx * 0.256, 0.56, nz * 0.256, 0, a, 0);
      // Kayıtlar: bir dikey, iki yatay.
      put(g, new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.62, 0.02), kirmizi), nx * 0.262, 0.56, nz * 0.262, 0, a, 0);
      for (const y of [0.4, 0.72])
        put(g, new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.03, 0.02), kirmizi), nx * 0.262, y, nz * 0.262, 0, a, 0);
      put(g, new THREE.Mesh(new THREE.PlaneGeometry(0.4, 0.075), tabela), nx * 0.257, 0.98, nz * 0.257, 0, a, 0);
    }
    put(g, new THREE.Mesh(bevelBox(0.6, 0.08, 0.6, 0.03), koyu), 0, 1.1, 0);
    const kubbe = new THREE.Mesh(new THREE.SphereGeometry(0.3, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), kirmizi);
    kubbe.scale.set(1, 0.32, 1);
    put(g, kubbe, 0, 1.13, 0);
    put(g, new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 6), koyu), 0, 1.24, 0);
    T.phonebox = { g: topla(g), h: 1.25, currency: 'berry' };
  }`);

// --- posta kutusu ---
blokDegis('mailbox', `  // Posta kutusu: direk, kutu, ve kalkık bayrak. 9 Aralık'ta yeniden:
  // kutu artık tek parça bir D kesiti (düz taban, kubbeli üst), önünde
  // koyu bir kapak ve kulp; direk kare ve tabanlı.
  {
    const g = new THREE.Group();
    const kutu = PROP_MAT('#8a9099', 0.32);
    const kapak = PROP_MAT('#6b7079', 0.36);
    const tahta = PROP_MAT('#6b5036', 0.7);
    const bayrak = PROP_MAT('#d2412f', 0.38);
    put(g, new THREE.Mesh(bevelBox(0.16, 1.14, 0.16, 0.03), tahta), 0, 0.57, 0);
    put(g, new THREE.Mesh(bevelBox(0.34, 0.08, 0.34, 0.03), tahta), 0, 0.04, 0);
    const D = new THREE.Shape();
    D.moveTo(-0.22, 0); D.lineTo(0.22, 0); D.lineTo(0.22, 0.16);
    D.absarc(0, 0.16, 0.22, 0, Math.PI, false); D.lineTo(-0.22, 0);
    const kesit = new THREE.ExtrudeGeometry(D, { depth: 0.58, bevelEnabled: true,
      bevelThickness: 0.03, bevelSize: 0.03, bevelSegments: 2, curveSegments: 14 });
    // Şekil XY'de, Z boyunca uzuyor; Y'de 90° döndürülünce kutu X boyunca.
    put(g, new THREE.Mesh(kesit, kutu), -0.29, 1.14, 0, 0, Math.PI / 2, 0);
    const kap = new THREE.Mesh(new THREE.ExtrudeGeometry(D, { depth: 0.04, bevelEnabled: false, curveSegments: 14 }), kapak);
    put(g, kap, 0.31, 1.14, 0, 0, Math.PI / 2, 0);
    put(g, new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.05, 0.1), kapak), 0.37, 1.32, 0);
    put(g, new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.42, 6), bayrak), 0.1, 1.54, -0.25);
    put(g, new THREE.Mesh(bevelBox(0.03, 0.14, 0.2, 0.015), bayrak), 0.1, 1.66, -0.15);
    T.mailbox = { g: topla(g), h: 1.7, currency: 'lychee' };
  }`);

fs.writeFileSync(P, s);
console.log('eşyalar tamam');
