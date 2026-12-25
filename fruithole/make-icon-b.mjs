// Fruit Hole mağaza ikonu, B seçeneği (Play mağaza girişi denemesi için).
//
//   node fruithole/make-icon-b.mjs
//   -> fruithole/store/icon-b-512.png
//
// Neden: 12 Aralık 2026'da Play verisi, listede görenlerin ~%2'sinin
// sayfaya girdiğini, sayfaya girenlerin ise %16'sının yüklediğini gösterdi.
// Kopuş sayfada değil listede — yani ikonda. Eski ikon (A) turkuaz zemin
// üstünde yandan bakılan bir halka ve yanında düz duran üç meyve; küçük
// boyutta "delik" okunmuyor. B'de delik ekranın çoğunu kaplıyor, yukarıdan
// bakılıyor ve meyveler içine düşüyor: oyunun tek fiili ikonda.
//
// Python bu makinede yok, ikon SVG'den Chrome'la çiziliyor.

import { chromium } from '/opt/node22/lib/node_modules/playwright/index.mjs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

const HERE = dirname(fileURLToPath(import.meta.url));
const OUT = join(HERE, 'store', 'icon-b-512.png');

const S = 512;
const cx = 256, cy = 300;          // deliğin merkezi
const rx = 190, ry = 150;          // dış dudak

const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="${S}" height="${S}" viewBox="0 0 ${S} ${S}">
  <defs>
    <radialGradient id="bg" cx="50%" cy="35%" r="75%">
      <stop offset="0" stop-color="#FFD45A"/>
      <stop offset="1" stop-color="#FF8A1F"/>
    </radialGradient>
    <radialGradient id="pit" cx="50%" cy="38%" r="62%">
      <stop offset="0" stop-color="#05030A"/>
      <stop offset="0.7" stop-color="#140A22"/>
      <stop offset="1" stop-color="#3A1F55"/>
    </radialGradient>
    <linearGradient id="lip" gradientUnits="userSpaceOnUse" x1="0" y1="${cy - ry}" x2="0" y2="${cy + ry}">
      <stop offset="0" stop-color="#7A4AB8"/>
      <stop offset="1" stop-color="#4B2A80"/>
    </linearGradient>
    <radialGradient id="apple" cx="38%" cy="35%" r="70%">
      <stop offset="0" stop-color="#FF6B6B"/>
      <stop offset="1" stop-color="#C8102E"/>
    </radialGradient>
    <radialGradient id="melon" cx="45%" cy="30%" r="80%">
      <stop offset="0" stop-color="#FF5A6E"/>
      <stop offset="1" stop-color="#E0213B"/>
    </radialGradient>
    <linearGradient id="sink" gradientUnits="userSpaceOnUse" x1="0" y1="${cy - 10}" x2="0" y2="${cy + 60}">
      <stop offset="0" stop-color="#05030A" stop-opacity="0"/>
      <stop offset="1" stop-color="#05030A" stop-opacity="1"/>
    </linearGradient>
    <!-- Deliğe giren meyveler: dudağın üstünde görünür, içeride yalnız
         deliğin ağzında görünür. Ön dudak sonra üstlerine çiziliyor. -->
    <clipPath id="into">
      <path d="M0 0 H${S} V${cy} H0 Z"/>
      <ellipse cx="${cx}" cy="${cy}" rx="${rx - 22}" ry="${ry - 20}"/>
    </clipPath>
  </defs>

  <rect width="${S}" height="${S}" fill="url(#bg)"/>

  <!-- gölge -->
  <ellipse cx="${cx}" cy="${cy + 18}" rx="${rx + 10}" ry="${ry + 8}" fill="#000" opacity="0.18"/>

  <!-- dudak ve çukur -->
  <ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="url(#lip)"/>
  <ellipse cx="${cx}" cy="${cy}" rx="${rx - 22}" ry="${ry - 20}" fill="url(#pit)"/>

  <g clip-path="url(#into)">
    <!-- karpuz dilimi, sağdan içeri devriliyor -->
    <g transform="translate(335 180) rotate(30) scale(1.15)">
      <path d="M-78 0 A78 78 0 0 0 78 0 Z" fill="#2E9E3E"/>
      <path d="M-68 0 A68 68 0 0 0 68 0 Z" fill="#E8F5C8"/>
      <path d="M-60 0 A60 60 0 0 0 60 0 Z" fill="url(#melon)"/>
      <g fill="#2A1A1A">
        <ellipse cx="-28" cy="18" rx="4" ry="7"/>
        <ellipse cx="0" cy="30" rx="4" ry="7"/>
        <ellipse cx="28" cy="18" rx="4" ry="7"/>
        <ellipse cx="-12" cy="44" rx="4" ry="7"/>
        <ellipse cx="14" cy="44" rx="4" ry="7"/>
      </g>
    </g>

    <!-- elma, yarısı içeride -->
    <g transform="translate(225 228) scale(1.15)">
      <circle r="70" fill="url(#apple)"/>
      <ellipse cx="-24" cy="-26" rx="18" ry="11" fill="#fff" opacity="0.45" transform="rotate(-30 -24 -26)"/>
      <path d="M2 -66 q4 -22 -6 -34" stroke="#5A3418" stroke-width="8" fill="none" stroke-linecap="round"/>
      <path d="M6 -84 q34 -20 50 4 q-30 16 -50 -4 Z" fill="#3FB34F"/>
    </g>

    <!-- çilek, yukarıdan düşüyor -->
    <g transform="translate(128 120) rotate(-25) scale(1.15)">
      <path d="M0 -38 C36 -38 46 -8 30 22 C20 42 8 54 0 58 C-8 54 -20 42 -30 22 C-46 -8 -36 -38 0 -38 Z" fill="#E8283C"/>
      <g fill="#FFE07A">
        <ellipse cx="-14" cy="-10" rx="3" ry="4"/><ellipse cx="12" cy="-8" rx="3" ry="4"/>
        <ellipse cx="-4" cy="10" rx="3" ry="4"/><ellipse cx="18" cy="14" rx="3" ry="4"/>
        <ellipse cx="-18" cy="16" rx="3" ry="4"/><ellipse cx="4" cy="32" rx="3" ry="4"/>
      </g>
      <path d="M-30 -36 L-10 -44 L0 -62 L10 -44 L30 -36 L10 -32 L0 -26 L-10 -32 Z" fill="#2E9E3E"/>
    </g>
  </g>

  <!-- karanlık: meyvelerin alt yarısı çukura gömülüyor -->
  <ellipse cx="${cx}" cy="${cy}" rx="${rx - 22}" ry="${ry - 20}" fill="url(#sink)"/>

  <!-- ön dudak: meyvelerin önünden geçiyor, delik derin görünsün -->
  <path d="M${cx - rx} ${cy} A${rx} ${ry} 0 0 0 ${cx + rx} ${cy}
           L${cx + rx - 22} ${cy} A${rx - 22} ${ry - 20} 0 0 1 ${cx - rx + 22} ${cy} Z"
        fill="url(#lip)"/>

  <!-- hız çizgileri -->
  <g stroke="#fff" stroke-width="7" stroke-linecap="round" opacity="0.85">
    <line x1="118" y1="88" x2="138" y2="112"/>
    <line x1="96" y1="118" x2="112" y2="136"/>
    <line x1="392" y1="120" x2="378" y2="146"/>
  </g>
</svg>`;

const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
const pg = await browser.newPage({ viewport: { width: S, height: S } });
await pg.setContent(`<html><body style="margin:0">${svg}</body></html>`);
await pg.screenshot({ path: OUT, clip: { x: 0, y: 0, width: S, height: S } });
await browser.close();
console.log('yazıldı:', OUT);
