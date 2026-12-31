import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');

const WIKI_DIR = path.join(ROOT, 'public', 'uploads', 'wiki');
const GALLERY_PATH = path.join(ROOT, 'public', 'data', 'gallery-data.json');
const CATALOG_PATH = path.join(ROOT, 'public', 'data', 'catalog-models.json');

fs.mkdirSync(WIKI_DIR, { recursive: true });

// Shared metallic studio-lit gradients (360x260 catalog frame, matching upgrade-visuals-v5.mjs)
const DEFS = `
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#f9fafb"/>
      <stop offset="100%" stop-color="#eef1f5"/>
    </linearGradient>
    <radialGradient id="shadow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#0f172a" stop-opacity="0.16"/>
      <stop offset="70%" stop-color="#0f172a" stop-opacity="0.05"/>
      <stop offset="100%" stop-color="#0f172a" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="metalLight" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#f1f5f9"/>
      <stop offset="48%" stop-color="#cbd5e1"/>
      <stop offset="100%" stop-color="#94a3b8"/>
    </linearGradient>
    <linearGradient id="metalCyl" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#64748b"/>
      <stop offset="28%" stop-color="#e2e8f0"/>
      <stop offset="55%" stop-color="#f8fafc"/>
      <stop offset="82%" stop-color="#94a3b8"/>
      <stop offset="100%" stop-color="#475569"/>
    </linearGradient>
    <linearGradient id="metalDark" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#475569"/>
      <stop offset="50%" stop-color="#334155"/>
      <stop offset="100%" stop-color="#1e293b"/>
    </linearGradient>
    <linearGradient id="housingWhite" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#ffffff"/>
      <stop offset="100%" stop-color="#dce2ea"/>
    </linearGradient>
    <linearGradient id="housingGrey" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#f3f4f6"/>
      <stop offset="55%" stop-color="#e2e8f0"/>
      <stop offset="100%" stop-color="#cbd5e1"/>
    </linearGradient>
    <linearGradient id="copper" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#9a3412"/>
      <stop offset="35%" stop-color="#fb923c"/>
      <stop offset="60%" stop-color="#fed7aa"/>
      <stop offset="100%" stop-color="#7c2d12"/>
    </linearGradient>
    <linearGradient id="blueAnod" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#38bdf8"/>
      <stop offset="45%" stop-color="#0284c7"/>
      <stop offset="100%" stop-color="#0c4a6e"/>
    </linearGradient>
    <linearGradient id="amberAnod" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#fbbf24"/>
      <stop offset="55%" stop-color="#d97706"/>
      <stop offset="100%" stop-color="#92400e"/>
    </linearGradient>
    <linearGradient id="screen" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#0f172a"/>
      <stop offset="100%" stop-color="#1e293b"/>
    </linearGradient>
  </defs>`;

const studio = (body, rx = 118, cy = 224) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 260" fill="none">
  ${DEFS}
  <rect width="360" height="260" rx="12" fill="url(#bg)"/>
  <ellipse cx="180" cy="${cy}" rx="${rx}" ry="14" fill="url(#shadow)"/>
  ${body}
</svg>`;

// 10 crisp studio SVGs for the 10 new core devices
const STUDIO_SVGS = {
  'float-conductive-level': studio(`
    <!-- Conductive level relay (61F style, left) -->
    <rect x="64" y="54" width="90" height="148" rx="7" fill="url(#housingWhite)" stroke="#475569" stroke-width="1.6"/>
    <rect x="74" y="64" width="70" height="24" rx="3" fill="url(#blueAnod)"/>
    <text x="109" y="80" text-anchor="middle" font-size="9" font-weight="700" font-family="monospace" fill="#ffffff">61F LEVEL</text>
    <circle cx="92" cy="106" r="4" fill="#22c55e"/><circle cx="126" cy="106" r="4" fill="#f59e0b"/>
    <text x="92" y="120" text-anchor="middle" font-size="6.5" font-family="monospace" fill="#475569">PWR</text>
    <text x="126" y="120" text-anchor="middle" font-size="6.5" font-family="monospace" fill="#475569">OUT</text>
    <!-- E1 E2 E3 electrodes going into water -->
    ${[84, 109, 134].map((x, idx) => `
      <rect x="${x - 3}" y="132" width="6" height="${46 + idx * 12}" rx="2" fill="url(#metalCyl)" stroke="#334155" stroke-width="0.9"/>
      <text x="${x}" y="129" text-anchor="middle" font-size="6" font-family="monospace" fill="#64748b">E${idx + 1}</text>
    `).join('')}
    <!-- Blue/yellow cable float switch (pear-shaped, right) -->
    <path d="M210 52 C210 112 248 112 254 148" stroke="#0f172a" stroke-width="4" fill="none" stroke-linecap="round"/>
    <circle cx="234" cy="108" r="10" fill="url(#metalDark)" stroke="#0f172a" stroke-width="1"/>
    <path d="M242 152 C242 126 292 126 296 156 C300 184 282 204 264 204 C246 204 242 178 242 152 Z" fill="url(#blueAnod)" stroke="#0c4a6e" stroke-width="1.6"/>
    <ellipse cx="268" cy="156" rx="18" ry="8" fill="#fbbf24" fill-opacity="0.88" stroke="#92400e" stroke-width="1"/>
  `, 120),

  'earth-leakage-relay': studio(`
    <!-- DIN-rail ELR relay (left) -->
    <rect x="64" y="48" width="96" height="162" rx="7" fill="url(#housingGrey)" stroke="#475569" stroke-width="1.6"/>
    <rect x="76" y="60" width="72" height="36" rx="4" fill="url(#screen)"/>
    <text x="112" y="80" text-anchor="middle" font-size="11" font-weight="700" font-family="monospace" fill="#4ade80">IΔ 30mA</text>
    <text x="112" y="91" text-anchor="middle" font-size="6.5" font-family="monospace" fill="#94a3b8">ELR · t 0.1s</text>
    <circle cx="92" cy="116" r="12" fill="#ffffff" stroke="#475569" stroke-width="1.2"/>
    <line x1="92" y1="116" x2="99" y2="109" stroke="#dc2626" stroke-width="2" stroke-linecap="round"/>
    <rect x="114" y="106" width="34" height="18" rx="3" fill="#dc2626"/>
    <text x="131" y="118" text-anchor="middle" font-size="7" font-weight="700" font-family="sans-serif" fill="#ffffff">TEST</text>
    <rect x="78" y="138" width="68" height="18" rx="3" fill="#2563eb"/>
    <text x="112" y="150" text-anchor="middle" font-size="7" font-weight="700" font-family="sans-serif" fill="#ffffff">RESET</text>
    <rect x="76" y="182" width="72" height="22" rx="3" fill="url(#metalDark)"/>
    <!-- Zero-sequence core balance CT (ZCT toroid, right) -->
    <circle cx="246" cy="134" r="56" fill="url(#metalDark)" stroke="#0f172a" stroke-width="2"/>
    <circle cx="246" cy="134" r="32" fill="url(#bg)" stroke="#64748b" stroke-width="1.8"/>
    <text x="246" y="206" text-anchor="middle" font-size="8" font-weight="700" font-family="monospace" fill="#334155">ZCT Ø60mm</text>
    <path d="M160 156 C182 156 184 180 206 180" stroke="#0f172a" stroke-width="3" fill="none"/>
  `, 122),

  'ac-ups-online': studio(`
    <!-- Industrial Online AC-UPS tower/rack unit -->
    <rect x="92" y="34" width="176" height="188" rx="10" fill="url(#metalDark)" stroke="#0f172a" stroke-width="2"/>
    <rect x="104" y="46" width="152" height="164" rx="6" fill="#1e293b" stroke="#475569" stroke-width="1"/>
    <!-- Ventilation grille -->
    ${[112, 126, 140, 154, 168, 182].map((y) => `<rect x="118" y="${y}" width="124" height="6" rx="2" fill="#0f172a" stroke="#334155" stroke-width="0.6"/>`).join('')}
    <!-- Top LCD control panel -->
    <rect x="118" y="58" width="124" height="42" rx="4" fill="#0b1f33" stroke="#38bdf8" stroke-width="1.4"/>
    <text x="180" y="76" text-anchor="middle" font-size="11" font-weight="700" font-family="monospace" fill="#38bdf8">230V · 50Hz</text>
    <text x="180" y="92" text-anchor="middle" font-size="8" font-family="monospace" fill="#4ade80">ONLINE · BAT 100%</text>
    <!-- Battery bar & status -->
    <rect x="118" y="196" width="52" height="8" rx="2" fill="#22c55e" fill-opacity="0.85"/>
    <circle cx="222" cy="200" r="3.5" fill="#22c55e"/>
    <circle cx="236" cy="200" r="3.5" fill="#38bdf8"/>
  `, 96),

  'scr-power-controller': studio(`
    <!-- Large anodized aluminum heatsink behind SCR thyristor module -->
    <rect x="86" y="40" width="188" height="176" rx="6" fill="url(#metalLight)" stroke="#475569" stroke-width="1.6"/>
    ${[96, 112, 128, 144, 160, 176, 192, 208, 224, 240, 256].map((x) => `<line x1="${x}" y1="42" x2="${x}" y2="214" stroke="#64748b" stroke-width="1.6" stroke-opacity="0.5"/>`).join('')}
    <!-- Front SCR control module -->
    <rect x="112" y="58" width="136" height="140" rx="7" fill="url(#metalDark)" stroke="#0f172a" stroke-width="1.8"/>
    <rect x="128" y="72" width="104" height="44" rx="4" fill="url(#screen)" stroke="#f59e0b" stroke-width="1.3"/>
    <text x="180" y="94" text-anchor="middle" font-size="14" font-weight="700" font-family="monospace" fill="#fbbf24">72.5%</text>
    <text x="180" y="109" text-anchor="middle" font-size="7.5" font-family="monospace" fill="#94a3b8">SCR · 4–20mA PHASE</text>
    <circle cx="138" cy="134" r="3.5" fill="#22c55e"/><circle cx="154" cy="134" r="3.5" fill="#f59e0b"/><circle cx="170" cy="134" r="3.5" fill="#ef4444"/>
    <!-- Heavy copper terminals bottom -->
    ${[134, 180, 226].map((cx) => `<rect x="${cx - 10}" y="164" width="20" height="22" rx="3" fill="url(#copper)" stroke="#0f172a" stroke-width="1"/>`).join('')}
  `, 108),

  'digital-counter-tachometer': studio(`
    <!-- 48x48 / 72x72 panel-mount LED counter & tachometer -->
    <rect x="98" y="50" width="164" height="152" rx="11" fill="url(#metalDark)" stroke="#0f172a" stroke-width="2"/>
    <rect x="110" y="62" width="140" height="128" rx="7" fill="#0f172a" stroke="#475569" stroke-width="1.2"/>
    <!-- Dual 7-segment display (PV red, SV green) -->
    <text x="234" y="104" text-anchor="end" font-size="26" font-weight="700" font-family="monospace" fill="#ef4444">01248</text>
    <text x="234" y="138" text-anchor="end" font-size="20" font-weight="700" font-family="monospace" fill="#22c55e">01500</text>
    <text x="122" y="96" font-size="7.5" font-family="monospace" fill="#94a3b8">PV</text>
    <text x="122" y="132" font-size="7.5" font-family="monospace" fill="#94a3b8">SV</text>
    <!-- Front keys -->
    ${[124, 152, 180, 208].map((x) => `<rect x="${x}" y="158" width="22" height="16" rx="3" fill="url(#metalLight)" stroke="#0f172a" stroke-width="0.9"/>`).join('')}
    <text x="135" y="169" text-anchor="middle" font-size="6.5" font-weight="700" font-family="monospace" fill="#0f172a">RST</text>
    <text x="163" y="169" text-anchor="middle" font-size="6.5" font-weight="700" font-family="monospace" fill="#0f172a">MD</text>
  `, 96),

  'color-contrast-sensor': studio(`
    <!-- Compact metal IP67 RGB contrast / print mark sensor -->
    <rect x="78" y="68" width="126" height="114" rx="8" fill="url(#metalDark)" stroke="#0f172a" stroke-width="1.8"/>
    <rect x="92" y="82" width="76" height="86" rx="5" fill="#1e293b"/>
    <text x="130" y="102" text-anchor="middle" font-size="8" font-weight="700" font-family="monospace" fill="#cbd5e1">RGB MARK</text>
    <!-- Color LED bar -->
    <rect x="102" y="114" width="16" height="8" rx="2" fill="#ef4444"/>
    <rect x="122" y="114" width="16" height="8" rx="2" fill="#22c55e"/>
    <rect x="142" y="114" width="16" height="8" rx="2" fill="#3b82f6"/>
    <circle cx="130" cy="148" r="10" fill="url(#amberAnod)" stroke="#0f172a" stroke-width="1.2"/>
    <text x="130" y="151" text-anchor="middle" font-size="6" font-weight="700" font-family="sans-serif" fill="#ffffff">SET</text>
    <!-- Optical front lens + emitted white/RGB spot on packaging film -->
    <rect x="204" y="96" width="16" height="58" rx="3" fill="url(#metalCyl)"/>
    <polygon points="220,121 290,112 290,138 220,129" fill="#38bdf8" fill-opacity="0.24"/>
    <rect x="290" y="72" width="18" height="106" rx="3" fill="#ffffff" stroke="#64748b" stroke-width="1.2"/>
    <rect x="290" y="112" width="18" height="26" fill="#111827"/>
    <!-- Bottom M12 -->
    <rect x="124" y="182" width="24" height="24" rx="3" fill="url(#metalCyl)" stroke="#334155" stroke-width="1"/>
  `, 108),

  'thermal-mass-flowmeter': studio(`
    <!-- Inline compressed air thermal mass flowmeter -->
    <!-- Left & Right pipe flanges -->
    <rect x="52" y="118" width="22" height="72" rx="3" fill="url(#metalCyl)" stroke="#334155" stroke-width="1.4"/>
    <rect x="286" y="118" width="22" height="72" rx="3" fill="url(#metalCyl)" stroke="#334155" stroke-width="1.4"/>
    <!-- Horizontal measurement pipe -->
    <rect x="74" y="132" width="212" height="44" rx="4" fill="url(#metalLight)" stroke="#475569" stroke-width="1.6"/>
    <path d="M104 154 H156 M148 148 L156 154 L148 160" stroke="#0284c7" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
    <!-- Top digital flow transmitter head -->
    <rect x="156" y="104" width="48" height="28" fill="url(#metalCyl)" stroke="#475569" stroke-width="1.2"/>
    <rect x="126" y="40" width="108" height="72" rx="9" fill="url(#blueAnod)" stroke="#0c4a6e" stroke-width="1.6"/>
    <rect x="138" y="52" width="84" height="42" rx="4" fill="url(#screen)" stroke="#bae6fd" stroke-width="1"/>
    <text x="180" y="72" text-anchor="middle" font-size="12" font-weight="700" font-family="monospace" fill="#38bdf8">485 L/min</text>
    <text x="180" y="87" text-anchor="middle" font-size="7.5" font-family="monospace" fill="#94a3b8">6.2 bar · AIR</text>
  `, 122),

  'planetary-gearbox': studio(`
    <!-- Precision servo inline planetary gearbox -->
    <!-- Rear square servo input flange -->
    <rect x="74" y="64" width="44" height="128" rx="5" fill="url(#metalDark)" stroke="#0f172a" stroke-width="1.6"/>
    <circle cx="88" cy="80" r="4" fill="#cbd5e1"/><circle cx="88" cy="176" r="4" fill="#cbd5e1"/>
    <!-- Cylindrical hardened steel gear housing -->
    <rect x="118" y="72" width="128" height="112" rx="8" fill="url(#metalCyl)" stroke="#334155" stroke-width="1.8"/>
    <rect x="148" y="72" width="12" height="112" fill="#475569" fill-opacity="0.35"/>
    <rect x="200" y="72" width="12" height="112" fill="#475569" fill-opacity="0.35"/>
    <!-- Output square mounting flange -->
    <rect x="246" y="60" width="24" height="136" rx="4" fill="url(#metalDark)" stroke="#0f172a" stroke-width="1.6"/>
    <!-- Keyed output shaft -->
    <rect x="270" y="108" width="46" height="40" rx="3" fill="url(#metalCyl)" stroke="#334155" stroke-width="1.4"/>
    <rect x="280" y="103" width="28" height="7" rx="1.5" fill="#334155"/>
    <text x="180" y="132" text-anchor="middle" font-size="8.5" font-weight="700" font-family="monospace" fill="#0f172a">RATIO 10:1</text>
  `, 122),

  'hydraulic-power-unit': studio(`
    <!-- Steel oil reservoir tank -->
    <rect x="72" y="114" width="216" height="96" rx="8" fill="url(#metalDark)" stroke="#0f172a" stroke-width="1.8"/>
    <rect x="86" y="128" width="188" height="68" rx="4" fill="#1e293b"/>
    <!-- Oil sight glass -->
    <rect x="98" y="142" width="12" height="44" rx="4" fill="#fef08a" stroke="#64748b" stroke-width="1"/>
    <rect x="100" y="158" width="8" height="26" rx="2" fill="#d97706"/>
    <!-- Electric drive motor on top left -->
    <rect x="86" y="54" width="96" height="60" rx="8" fill="url(#blueAnod)" stroke="#0c4a6e" stroke-width="1.6"/>
    ${[68, 78, 88, 98].map((y) => `<line x1="94" y1="${y}" x2="174" y2="${y}" stroke="#0c4a6e" stroke-opacity="0.5" stroke-width="2"/>`).join('')}
    <!-- Vertical manifold block + pressure gauge + P/T ports -->
    <rect x="208" y="68" width="58" height="46" rx="4" fill="url(#metalLight)" stroke="#475569" stroke-width="1.5"/>
    <circle cx="237" cy="48" r="18" fill="#ffffff" stroke="#334155" stroke-width="1.8"/>
    <line x1="237" y1="48" x2="246" y2="39" stroke="#dc2626" stroke-width="2" stroke-linecap="round"/>
    <text x="180" y="168" text-anchor="middle" font-size="9" font-weight="700" font-family="monospace" fill="#cbd5e1">HPU · 210 bar · 60L</text>
  `, 122),

  'industrial-cables': studio(`
    <!-- Coiled industrial shielded cable & stripped multi-conductor cross section -->
    <!-- Outer grey PUR jacket -->
    <rect x="44" y="92" width="112" height="64" rx="6" fill="url(#metalLight)" stroke="#475569" stroke-width="1.6"/>
    <text x="100" y="128" text-anchor="middle" font-size="8" font-weight="700" font-family="monospace" fill="#1e293b">EMC CY 4G2.5</text>
    <!-- Braided tinned-copper EMC shield section -->
    <rect x="156" y="98" width="60" height="52" fill="url(#copper)" stroke="#7c2d12" stroke-width="1.2"/>
    ${[164, 174, 184, 194, 204].map((x) => `<line x1="${x}" y1="98" x2="${x + 10}" y2="150" stroke="#7c2d12" stroke-opacity="0.45" stroke-width="1.2"/><line x1="${x + 10}" y1="98" x2="${x}" y2="150" stroke="#fef3c7" stroke-opacity="0.55" stroke-width="1"/>`).join('')}
    <!-- 4 inner cores (Brown, Black, Blue, Green/Yellow PE) -->
    ${[
      { y: 102, c: '#78350f', s: '#451a03' },
      { y: 116, c: '#1f2937', s: '#030712' },
      { y: 130, c: '#0284c7', s: '#0c4a6e' },
      { y: 144, c: '#22c55e', s: '#eab308' },
    ].map((w) => `
      <rect x="216" y="${w.y - 4}" width="64" height="9" rx="2" fill="${w.c}" stroke="${w.s}" stroke-width="1"/>
      <rect x="280" y="${w.y - 2}" width="26" height="5" rx="1" fill="url(#copper)"/>
    `).join('')}
    <text x="180" y="188" text-anchor="middle" font-size="8" font-family="monospace" fill="#475569">Control · Servo Drag-Chain · PROFINET Cat.5e</text>
  `, 128),
};

for (const [id, svg] of Object.entries(STUDIO_SVGS)) {
  fs.writeFileSync(path.join(WIKI_DIR, `${id}-studio.svg`), svg, 'utf8');
}
console.log(`Wrote ${Object.keys(STUDIO_SVGS).length} studio SVGs.`);

const gallery = JSON.parse(fs.readFileSync(GALLERY_PATH, 'utf8'));
const catalog = JSON.parse(fs.readFileSync(CATALOG_PATH, 'utf8'));

// === 2. UPSERT 3 CABLE & DRAG-CHAIN SPECIALTY BRANDS (82 -> 85) ===
const NEW_BRANDS = [
  {
    id: 'lapp',
    name: 'LAPP Group',
    country: 'Đức',
    region: 'europe',
    headquarters: 'Stuttgart, Đức',
    standardsFocus: ['CE', 'UL', 'IEC 60228', 'PROFINET', 'EMC'],
    strengths: ['panel-accessories', 'networking'],
    flagshipEcosystem: 'ÖLFLEX · UNITRONIC · ETHERLINE · SKINTOP',
    summary: 'Tập đoàn Đức dẫn đầu thế giới về cáp điều khiển bọc giáp chống nhiễu (ÖLFLEX CY), cáp Servo, cáp mạng PROFINET và ốc siết cáp EMC SKINTOP.',
    website: 'https://www.lapp.com/en/products/',
  },
  {
    id: 'helukabel',
    name: 'HELUKABEL',
    country: 'Đức',
    region: 'europe',
    headquarters: 'Hemmingen, Đức',
    standardsFocus: ['CE', 'UL', 'VDE', 'PROFINET', 'EMC'],
    strengths: ['panel-accessories', 'networking'],
    flagshipEcosystem: 'JZ-500 CY · TOPFLEX-EMV · HELUCOM · HELUTOP',
    summary: 'Nhà sản xuất cáp công nghiệp hàng đầu của Đức với dòng cáp biến tần 2YSLCYK, cáp tín hiệu chống nhiễu, cáp xích kéo và phụ kiện EMC.',
    website: 'https://www.helukabel.com/en/products/',
  },
  {
    id: 'igus',
    name: 'igus GmbH',
    country: 'Đức',
    region: 'europe',
    headquarters: 'Köln, Đức',
    standardsFocus: ['CE', 'UL', 'RoHS', 'IPA Cleanroom'],
    strengths: ['panel-accessories', 'robotics-intralogistics'],
    flagshipEcosystem: 'chainflex CF · e-chain E4.1 · drylin E',
    summary: 'Chuyên gia số 1 thế giới về cáp chuyên chạy xích kéo chống gập (chainflex), xích dẫn cáp (e-chain) và cơ cấu trượt tuyến tính không cần bôi trơn.',
    website: 'https://www.igus.com/products',
  },
];

let addedBrands = 0;
for (const nb of NEW_BRANDS) {
  const idx = gallery.brands.findIndex((b) => b.id === nb.id);
  if (idx >= 0) gallery.brands[idx] = { ...gallery.brands[idx], ...nb };
  else {
    gallery.brands.push(nb);
    addedBrands += 1;
  }
}

// === 3. UPSERT 10 NEW CORE DEVICES (#120..#129) ===
const NEW_DEVICES = [
  {
    id: 'float-conductive-level',
    dexNumber: 120,
    code: 'IEC -B / LSL-LSH',
    nfpaCode: 'LS',
    name: 'Phao báo mức & Rơ-le mức điện cực',
    englishName: 'Float Switch & Conductive Level Relay',
    category: 'process-instruments',
    location: 'both',
    mastery: 'new',
    bookmarked: false,
    visualPreset: 'radar-level',
    wikiSearchQuery: 'float switch conductive level relay 61F',
    summary: 'Giải pháp báo mức/điều khiển bơm tự động phổ biến nhất trong bồn nước, hố ga và xử lý nước thải. Rơ-le điện cực (61F) dùng 3 que dò cho chất lỏng dẫn điện; phao quả lê dùng được cho cả nước thải lẫn dầu.',
    voltages: ['220VAC 1P', '24VDC', '100–240VAC'],
    signals: ['DI', 'DO'],
    standards: ['IEC 60947-5-1', 'CE', 'UL'],
    ipRating: 'IP68 (phao) / IP20 (relay)',
    mounting: 'Thả chìm (phao) / Đế 8–11 chân, DIN-rail',
    brands: ['Omron', 'Autonics', 'Hanyoung Nux', 'Finder', 'Schneider Electric'],
    tags: ['phao báo mức', 'rơ-le mức', '61f', 'bồn nước', 'que dò', 'float switch'],
    workingPrinciple: 'Phao quả lê dùng bi sắt lăn đóng/ngắt vi công tắc theo góc nghiêng mực nước. Rơ-le điện cực cấp điện áp xoay chiều thấp (8–24VAC chống điện phân) giữa que chung E3 và que mức thấp E2 / cao E1; khi nước chạm E1 sẽ chốt relay điều khiển bơm.',
    applications: [
      'Tự động bơm cấp đầy bồn mái và chống chạy khô cho bơm hút bể ngầm.',
      'Báo mức cao/thấp khẩn cấp (LSHH/LSLL) trong trạm xử lý nước thải.',
      'Kiểm soát mực nước nồi hơi công nghiệp (loại que dò chịu nhiệt cao).',
    ],
    selectionSpecs: [
      { label: 'Chế độ làm việc', value: 'Cấp nước (Fill) hoặc Hút cạn (Drain) bằng 3 que E1–E2–E3' },
      { label: 'Điện trở chất lỏng', value: 'Nước máy (~4 kΩ) vs nước tinh khiết (cần loại độ nhạy cao)' },
      { label: 'Vật liệu que dò / vỏ phao', value: 'Inox 304/316L (que) · PP/PVC/Hypalon (phao chịu hóa chất)' },
      { label: 'Chiều dài cáp phao', value: '3m / 5m / 10m (có quả đối trọng)' },
    ],
    wiringNotes: [
      'Với 3 que E1 (cao), E2 (thấp), E3 (chung đáy bồn): E3 luôn đặt sâu nhất để làm gốc.',
      'Dùng cáp chống ẩm kéo dài dây điện cực, tránh đi song song sát cáp động lực biến tần.',
      'Nếu dùng bồn nhựa/composite không dẫn điện, bắt buộc phải thả đủ 3 que (không dùng thành bồn làm E3).',
    ],
    pros: ['Giá thành rất rẻ, cực dễ lắp đặt và sửa chữa ngoài công trường.', 'Rơ-le điện cực không có bộ phận chuyển động cơ khí trong bồn.'],
    cons: ['Rơ-le điện cực không dùng được cho dầu, xăng, nước cất khử khoáng (DI).', 'Phao quả lê có thể kẹt rác hoặc quấn dây trong hố nước thải sục khí mạnh.'],
    troubleshooting: [
      { symptom: 'Bơm không tự ngắt dù nước đã ngập quá que E1', cause: 'Rêu/cặn bám bẩn trên sứ cách điện, đứt dây E1 hoặc đặt nhầm chế độ Fill/Drain.', check: 'Đo thông mạch E1–E3 và kiểm tra vệ sinh đầu que điện cực định kỳ.' },
      { symptom: 'Phao đóng ngắt liên tục (rung chập)', cause: 'Quả đối trọng đặt quá sát phao hoặc mặt nước dao động mạnh do ống xả đổ trực tiếp.', check: 'Tăng khoảng cách dây tự do từ đối trọng đến phao và lắp ống tĩnh lắng.' },
    ],
    series: [
      { id: 'omron-61f', brandId: 'omron', brandName: 'Omron', country: 'Nhật Bản', region: 'japan', seriesName: '61F-G / 61F-GP', sampleOrderCode: '61F-G-AP', keySpecs: '110/220VAC · Chuẩn công nghiệp cấp/xả nước 3 que', certifications: ['CE', 'UL'], officialUrl: 'https://www.ia.omron.com/' },
    ],
    referenceLinks: [
      { label: 'Omron Floatless Level Switch 61F', url: 'https://www.ia.omron.com/products/family/1903/', kind: 'catalog' },
      { label: 'Tìm PDF Datasheet 61F-G / RM35LM', url: 'https://www.google.com/search?q=61F-G-AP+RM35LM33MW+level+relay+datasheet+filetype:pdf', kind: 'pdf-search' },
    ],
    relatedDeviceIds: ['vibrating-fork-level', 'radar-level', 'contactor', 'pump-vfd'.replace('pump-vfd', 'vfd')],
    productImage: './uploads/wiki/float-conductive-level-studio.svg',
    imageAttribution: 'Minh họa kỹ thuật (AutoBase Studio)',
  },
  {
    id: 'earth-leakage-relay',
    dexNumber: 121,
    code: 'IEC -F / -KF',
    nfpaCode: 'GFPD',
    name: 'Rơ-le bảo vệ dòng rò (ELR + ZCT)',
    englishName: 'Earth Leakage Relay & Toroidal Core CT',
    category: 'power-protection',
    location: 'cabinet',
    mastery: 'new',
    bookmarked: false,
    visualPreset: 'interface-relay',
    wikiSearchQuery: 'earth leakage relay ELR toroidal CT ZCT',
    summary: 'Bảo vệ chống rò điện & cháy nổ do chạm đất cho các tủ tổng MCCB/ACB dòng lớn (>100A) nơi RCCB/RCBO dân dụng không đáp ứng được. Kết hợp biến dòng thứ tự không (ZCT) bao quanh cả 3 pha và trung tính.',
    voltages: ['220VAC 1P', '24VDC', '100–240VAC'],
    signals: ['Power 3P', 'DO'],
    standards: ['IEC 60947-2 Annex M', 'CE', 'UL'],
    ipRating: 'IP20 / IP40 (mặt)',
    mounting: 'DIN-rail 35mm hoặc mặt cửa tủ 96×96',
    brands: ['Schneider Electric', 'ABB', 'Socomec', 'Lovato Electric', 'Carlo Gavazzi', 'CHINT Electric'],
    tags: ['elr', 'zct', 'rò điện', 'earth leakage', 'vigirex', 'chống giật tủ tổng'],
    workingPrinciple: 'Cả 3 dây pha (L1, L2, L3) và dây trung tính (N) đi xuyên chung qua lõi xuyến ZCT. Ở trạng thái bình thường, tổng vector dòng điện bằng 0. Khi có dòng rò xuống đất IΔ, từ thông dư sinh dòng cảm ứng trong ZCT đưa về ELR so sánh với ngưỡng cài (30mA–30A) và trễ thời gian t để kích hoạt cuộn cắt Shunt Trip (MX) hoặc cảnh báo.',
    applications: [
      'Bảo vệ chạm đất tủ phân phối tổng MDB / DB nhà máy dòng 160A–3200A.',
      'Phối hợp chọn lọc dòng rò (Selectivity) giữa tủ chính và các nhánh máy.',
      'Phát hiện rò điện sớm chống cháy cho tủ điều hòa, máy nén, xưởng ẩm ướt.',
    ],
    selectionSpecs: [
      { label: 'Dải cài đặt dòng rò IΔn', value: '0.03 A – 30 A (tùy cấp bảo vệ người hay thiết bị)' },
      { label: 'Thời gian trễ tác động Δt', value: '0 ms – 10 s (để phối hợp cắt chọn lọc với RCCB nhánh)' },
      { label: 'Loại dòng rò hỗ trợ', value: 'Type A (AC + DC xung) hoặc Type B (dùng sau biến tần)' },
      { label: 'Đường kính cửa sổ ZCT', value: 'Ø30mm / Ø60mm / Ø120mm / Hình chữ nhật cho thanh cái' },
    ],
    wiringNotes: [
      'BẮT BUỘC luồn đủ L1+L2+L3+N qua ZCT; KHÔNG được luồn dây tiếp địa PE qua ZCT.',
      'Với nhánh có biến tần (dòng rò tần số cao tự nhiên lớn), chọn ELR Type B hoặc nâng ngưỡng 300mA–1A.',
      'Nối tiếp điểm NO/NC đầu ra tới cuộn Shunt Trip (MX) của MCCB hoặc đèn báo Fault.',
    ],
    pros: ['Đáp ứng được mọi cỡ dòng tủ tổng (100A–4000A), chỉnh linh hoạt ngưỡng & độ trễ.', 'Có chức năng Test/Reset từ xa và hiển thị mức dòng rò thực tế.'],
    cons: ['Không tự cắt dòng — bắt buộc phối hợp với cuộn cắt MX/MN của MCCB hoặc contactor.', 'Giá thành cao hơn RCBO cho các nhánh nhỏ <63A.'],
    troubleshooting: [
      { symptom: 'ELR nhảy ngay khi vừa đóng điện tải', cause: 'Thiếu dây N xuyên qua ZCT, luồn nhầm dây PE qua ZCT, hoặc chạm đất thật.', check: 'Kiểm tra lại toàn bộ dây qua cửa sổ ZCT và đo cách điện tải bằng Megohmmeter.' },
      { symptom: 'Nhảy ngẫu nhiên khi biến tần hoạt động', cause: 'Dòng rò cao tần qua tụ lọc EMC của VFD.', check: 'Dùng ELR có lọc tần số cao / Type B hoặc đặt độ trễ 0.3–0.5s.' },
    ],
    series: [
      { id: 'schneider-vigirex', brandId: 'schneider', brandName: 'Schneider Electric', country: 'Pháp', region: 'europe', seriesName: 'Vigirex RH99M', sampleOrderCode: 'RH99M', keySpecs: '30mA–30A · 0–4.5s · IEC 60947-2 Annex M', certifications: ['CE', 'IEC'], officialUrl: 'https://www.se.com/ww/en/product-range/627-vigirex/' },
    ],
    referenceLinks: [
      { label: 'Catalog Schneider Vigirex', url: 'https://www.se.com/ww/en/product-range/627-vigirex/', kind: 'catalog' },
      { label: 'Tìm PDF Datasheet RH99M / RESYS M40', url: 'https://www.google.com/search?q=RH99M+RESYS+M40+earth+leakage+relay+datasheet+filetype:pdf', kind: 'pdf-search' },
    ],
    relatedDeviceIds: ['rccb-rcbo', 'mccb', 'acb', 'ct-vt-instrument'],
    productImage: './uploads/wiki/earth-leakage-relay-studio.svg',
    imageAttribution: 'Minh họa kỹ thuật (AutoBase Studio)',
  },
  {
    id: 'ac-ups-online',
    dexNumber: 122,
    code: 'IEC -G / -GB',
    nfpaCode: 'UPS',
    name: 'Bộ lưu điện AC-UPS Online công nghiệp',
    englishName: 'Online Double-Conversion AC UPS',
    category: 'power-protection',
    location: 'cabinet',
    mastery: 'new',
    bookmarked: false,
    visualPreset: 'psu-24v',
    wikiSearchQuery: 'online double conversion AC UPS industrial',
    summary: 'Cấp nguồn xoay chiều 230VAC sạch, liên tục (thời gian chuyển mạch 0 ms) cho máy tính SCADA/IPC, server MES, switch lõi và hệ thống điều khiển quan trọng khi lưới điện chập chờn hoặc mất điện.',
    voltages: ['220VAC 1P', '230/400VAC'],
    signals: ['Power 1P', 'Modbus RTU/TCP'],
    standards: ['IEC 62040-1', 'IEC 62040-3', 'CE', 'UL'],
    ipRating: 'IP20',
    mounting: 'Đặt sàn (Tower) / Tủ Rack 19" (2U–3U)',
    brands: ['Schneider Electric', 'Eaton', 'ABB', 'Socomec'],
    tags: ['ac ups', 'online ups', 'lưu điện', 'double conversion', 'scada', '0ms'],
    workingPrinciple: 'Nguồn lưới AC đi qua bộ chỉnh lưu (Rectifier) chuyển thành DC để sạc ắc quy và nuôi bộ nghịch lưu (Inverter) tạo lại sóng sin chuẩn 230VAC/50Hz. Vì tải luôn chạy từ Inverter nên khi mất điện lưới, thời gian chuyển mạch bằng 0 ms và lọc sạch mọi xung nhiễu, sụt áp.',
    applications: [
      'Cấp nguồn liên tục cho Server SCADA, Historian, IPC điều khiển máy CNC/Vision.',
      'Duy trì đèn khẩn, trạm mạng OT chính và van an toàn điện xoay chiều.',
      'Ổn định điện áp tại khu vực nhà máy có lưới yếu hoặc thường xuyên dao động.',
    ],
    selectionSpecs: [
      { label: 'Công suất biểu kiến / thực', value: '1kVA–10kVA (hệ số PF 0.9–1.0 => kW ≈ kVA)' },
      { label: 'Kiến trúc UPS', value: 'Online Double-Conversion (VFI-SS-111) chuẩn sóng sin' },
      { label: 'Thời gian lưu điện', value: '5–30 phút ở 70% tải (hoặc gắn thêm External Battery Pack)' },
      { label: 'Truyền thông giám sát', value: 'SNMP / Modbus TCP / Tiếp điểm khô báo lỗi ắc quy' },
    ],
    wiringNotes: [
      'Nên lắp tủ Bypass bảo trì bên ngoài (MBP) để thay thế hoặc sửa UPS không phải tắt SCADA.',
      'Kiểm tra tuổi thọ ắc quy VRLA định kỳ 2–3 năm/lần; giữ nhiệt độ phòng/tủ ≤ 25°C để bền pin.',
      'Không cắm tải khởi động dòng lớn (máy in laser, động cơ bơm) vào ngõ ra UPS.',
    ],
    pros: ['Chuyển mạch 0 ms, sóng sin thuần khiết, bảo vệ tuyệt đối IPC/SCADA nhạy cảm.', 'Quản trị và cảnh báo hết pin từ xa qua mạng SNMP/Modbus.'],
    cons: ['Hiệu suất thấp hơn DC-UPS do phải biến đổi kép AC→DC→AC.', 'Ắc quy nặng, tỏa nhiệt và cần thay thế định kỳ.'],
    troubleshooting: [
      { symptom: 'UPS báo Overload và chuyển sang Bypass', cause: 'Công suất tải cắm vượt định mức hoặc có tải cảm khởi động dòng lớn.', check: 'Đo dòng kW thực tế trên màn hình LCD, tách bớt tải không ưu tiên.' },
      { symptom: 'Mất điện là sập ngay dù báo pin 100%', cause: 'Ắc quy chai nội trở cao do quá tuổi thọ hoặc phòng nóng.', check: 'Chạy Self-test xả thử tải có kiểm soát và thay bộ ắc quy mới.' },
    ],
    series: [
      { id: 'apc-smart-ups-srt', brandId: 'schneider', brandName: 'Schneider Electric', country: 'Pháp', region: 'europe', seriesName: 'APC Smart-UPS SRT', sampleOrderCode: 'SRT1000XLI', keySpecs: '1000VA/900W · Online 0ms · 230V', certifications: ['CE', 'IEC 62040'], officialUrl: 'https://www.se.com/ww/en/product-range/61915-smart-ups-online/' },
    ],
    referenceLinks: [
      { label: 'Schneider APC Smart-UPS SRT', url: 'https://www.se.com/ww/en/product-range/61915-smart-ups-online/', kind: 'catalog' },
      { label: 'Tìm PDF Datasheet SRT1000XLI / 9PX', url: 'https://www.google.com/search?q=SRT1000XLI+9PX1000IRT2U+UPS+datasheet+filetype:pdf', kind: 'pdf-search' },
    ],
    relatedDeviceIds: ['dc-ups', 'psu-24v', 'industrial-pc', 'spd'],
    productImage: './uploads/wiki/ac-ups-online-studio.svg',
    imageAttribution: 'Minh họa kỹ thuật (AutoBase Studio)',
  },
  {
    id: 'scr-power-controller',
    dexNumber: 123,
    code: 'IEC -U / -K',
    nfpaCode: 'SCR',
    name: 'Bộ điều khiển công suất SCR / Thyristor',
    englishName: 'SCR / Thyristor Power Controller',
    category: 'motor-control',
    location: 'cabinet',
    mastery: 'new',
    bookmarked: false,
    visualPreset: 'ssr',
    wikiSearchQuery: 'SCR thyristor power controller heater',
    summary: 'Điều tiết công suất tuyến tính 0–100% cho thanh nhiệt điện trở, lò nung, máy ép nhựa và đèn sấy hồng ngoại (1 pha hoặc 3 pha, 30A–500A). Mịn hơn SSR bật/tắt thông thường, hỗ trợ khởi động mềm bảo vệ điện trở.',
    voltages: ['220VAC 1P', '380–480VAC 3P'],
    signals: ['AI 4-20mA', 'AI 0-10V', 'Modbus RTU/TCP'],
    standards: ['IEC 60947-4-3', 'CE', 'UL'],
    ipRating: 'IP20',
    mounting: 'Bắt tấm đế tủ (kèm tản nhiệt lớn & quạt)',
    brands: ['Autonics', 'Hanyoung Nux', 'Omron', 'Carlo Gavazzi', 'Azbil'],
    tags: ['scr', 'thyristor', 'power regulator', 'lò nhiệt', 'phase angle', 'zero cross'],
    workingPrinciple: 'Sử dụng cặp thyristor (SCR) mắc song song ngược điều khiển bởi tín hiệu analog 4–20mA / 0–10V từ bộ PID hoặc PLC. Chế độ cắt pha (Phase Angle) cắt góc mở từng nửa chu kỳ sin cho điều khiển mượt tải biến áp/đèn IR; chế độ Zero-Cross đóng cắt theo chu kỳ nguyên giảm sóng hài nhiễu EMC.',
    applications: [
      'Lò nung công nghiệp, lò sấy băng tải, máy ép nhựa và dây chuyền đùn ống.',
      'Điều khiển nhiệt độ phòng sạch, bể mạ, bồn gia nhiệt chính xác ±0.5°C.',
      'Khởi động mềm cho tải điện trở có dòng lạnh cao (đèn hồng ngoại, MoSi2).',
    ],
    selectionSpecs: [
      { label: 'Số pha & Dòng định mức', value: '1P hoặc 3P (2-leg / 3-leg) · 25A – 600A' },
      { label: 'Chế độ điều khiển', value: 'Phase Angle (mịn) / Zero-Cross Cycle / Fixed Cycle' },
      { label: 'Bảo vệ bắt buộc', value: 'Cầu chì cắt nhanh Semiconductor (aR) & công tắc nhiệt tản nhiệt' },
      { label: 'Tính năng chẩn đoán', value: 'Báo đứt thanh nhiệt (Heater Break Alarm), quá dòng, mất pha' },
    ],
    wiringNotes: [
      'Bắt buộc bảo vệ đầu vào SCR bằng **cầu chì cắt nhanh aR (bán dẫn)** — MCB thường không cắt kịp khi chập SCR.',
      'Gắn đứng tản nhiệt theo chiều thẳng đứng để đối lưu gió nóng lên trên; chừa khe thoáng ≥ 100mm.',
      'Dây tín hiệu 4–20mA từ PID/PLC phải tách xa cáp động lực ra điện trở nhiệt.',
    ],
    pros: ['Điều khiển nhiệt độ cực kỳ mịn, tăng tuổi thọ thanh điện trở lên nhiều lần.', 'Hỗ trợ truyền thông Modbus và báo sớm đứt thanh nhiệt.'],
    cons: ['Sinh nhiệt lớn (≈1.2W/A) và phát sóng hài (nhất là chế độ cắt pha).', 'Chi phí cao hơn SSR và contactor nhiệt.'],
    troubleshooting: [
      { symptom: 'Thanh nhiệt nóng tối đa 100% không dừng dù lệnh 0%', cause: 'Thyristor SCR bị đánh thủng ngắn mạch (failed short).', check: 'Ngắt nguồn, đo thông mạch giữa cực L–T của SCR; nếu thông 2 chiều phải thay module.' },
      { symptom: 'SCR báo lỗi quá nhiệt (OH) liên tục', cause: 'Hỏng quạt làm mát, bụi bít khe tản nhiệt hoặc tải quá dòng.', check: 'Vệ sinh cánh nhôm, kiểm tra quạt 24V/220V và nhiệt độ trong tủ.' },
    ],
    series: [
      { id: 'autonics-spc1', brandId: 'autonics', brandName: 'Autonics', country: 'Hàn Quốc', region: 'asia-other', seriesName: 'SPC1 / SPR1', sampleOrderCode: 'SPC1-50', keySpecs: '1P 50A · 4–20mA · Phase/Zero-cross', certifications: ['CE', 'KC'], officialUrl: 'https://www.autonics.com/' },
    ],
    referenceLinks: [
      { label: 'Autonics SCR Power Controllers', url: 'https://www.autonics.com/product/category/200', kind: 'catalog' },
      { label: 'Tìm PDF Datasheet SPC1 / TPR-2N / G3PW', url: 'https://www.google.com/search?q=SPC1-50+TPR-2N+G3PW+SCR+datasheet+filetype:pdf', kind: 'pdf-search' },
    ],
    relatedDeviceIds: ['pid-controller', 'ssr', 'industrial-fuse', 'thermocouple'],
    productImage: './uploads/wiki/scr-power-controller-studio.svg',
    imageAttribution: 'Minh họa kỹ thuật (AutoBase Studio)',
  },
  {
    id: 'digital-counter-tachometer',
    dexNumber: 124,
    code: 'IEC -P / -KC',
    nfpaCode: 'CTR',
    name: 'Bộ đếm & Đo tốc độ mặt tủ (Counter / Tachometer)',
    englishName: 'Digital Counter, Timer & Tachometer',
    category: 'control-hmi',
    location: 'cabinet',
    mastery: 'new',
    bookmarked: false,
    visualPreset: 'hmi',
    wikiSearchQuery: 'digital panel counter tachometer pulse meter',
    summary: 'Thiết bị hiển thị và đặt ngưỡng độc lập trên mặt cửa tủ cho bài toán đếm sản phẩm, đo chiều dài cuộn màng hoặc đo tốc độ vòng quay (RPM/m/min) từ cảm biến/encoder mà không cần dùng PLC.',
    voltages: ['100–240VAC', '24VDC'],
    signals: ['Pulse/Encoder', 'DI', 'DO', 'Modbus RTU/TCP'],
    standards: ['CE', 'UL', 'IEC 61010'],
    ipRating: 'IP65 (mặt trước)',
    mounting: 'Khoét mặt cửa tủ (48×48 / 72×72 / 96×48 mm)',
    brands: ['Autonics', 'Omron', 'Hanyoung Nux', 'Red Lion'],
    tags: ['counter', 'tachometer', 'bộ đếm', 'đếm sản phẩm', 'rpm', '48x48', 'ct6s', 'h7cx'],
    workingPrinciple: 'Nhận xung tốc độ cao (lên đến 10–50 kHz) từ cảm biến quang, tiệm cận hoặc encoder pha A/B. Bộ đếm so sánh giá trị thực PV với ngưỡng đặt SV để đóng cắt ngõ ra relay/transistor (cắt dao, dừng băng tải, cảnh báo đủ số lượng) và tự lưu số khi mất điện.',
    applications: [
      'Đếm số lượng bao bì/chai/tấm tôn, tự động kích hoạt dao cắt khi đủ chiều dài.',
      'Hiển thị trực tiếp tốc độ băng tải (m/phút) hoặc trục máy (RPM) ngay cửa tủ.',
      'Thay thế tiết kiệm cho bộ đếm cơ khí trên các máy cắt, máy quấn dây, máy ép.',
    ],
    selectionSpecs: [
      { label: 'Kích thước khoét lỗ', value: '48×48mm (1/16 DIN) · 72×72mm · 96×48mm (1/8 DIN)' },
      { label: 'Tần số đếm tối đa', value: '1 cps / 30 cps / 5 kHz / 10 kHz (tùy nguồn cảm biến)' },
      { label: 'Chế độ ngõ vào', value: 'Up / Down / Up-Down Phase A-B (từ encoder)' },
      { label: 'Nguồn phụ nuôi cảm biến', value: 'Thường tích hợp sẵn 12VDC / 100mA tiện lợi' },
    ],
    wiringNotes: [
      'Chọn đúng chế độ NPN/PNP bằng DIP switch bên hông hoặc tham số trong menu.',
      'Với tín hiệu tốc độ cao (>1 kHz), bật bộ lọc cao tần và dùng cáp xoắn bọc giáp.',
      'Dùng ngõ RESET ngoài qua nút nhấn hoặc cảm biến vị trí gốc để xóa bộ đếm đầu mẻ.',
    ],
    pros: ['Lắp nhanh, trực quan bằng LED 7 đoạn sáng rõ, hoạt động độc lập không cần lập trình PLC.', 'Giá thành rẻ và có sẵn nguồn 12VDC nuôi cảm biến.'],
    cons: ['Không phù hợp cho logic liên động phức tạp nhiều bước.', 'Cần khoét lỗ mặt cửa tủ chính xác (45×45mm cho mặt 48×48).'],
    troubleshooting: [
      { symptom: 'Bị đếm nhảy kép / thừa số lượng sản phẩm', cause: 'Rung dội tiếp điểm cơ khí hoặc nhiễu xung cạnh cáp động lực.', check: 'Hạ tốc độ đếm xuống 30 cps (bật bộ lọc chống dội) và tách dây tín hiệu khỏi cáp motor.' },
      { symptom: 'Không đếm xung dù đèn cảm biến sáng', cause: 'Cài sai ngõ vào NPN/PNP hoặc đấu nhầm chân CP1/CP2.', check: 'Đo áp chân CP1 khi cảm biến tác động và kiểm tra cài đặt input mode.' },
    ],
    series: [
      { id: 'autonics-ct6s', brandId: 'autonics', brandName: 'Autonics', country: 'Hàn Quốc', region: 'asia-other', seriesName: 'CT6S / MP5W', sampleOrderCode: 'CT6S-1P4', keySpecs: '48×48 · 6 số LED · 10kHz · 100–240VAC', certifications: ['CE', 'UL'], officialUrl: 'https://www.autonics.com/' },
    ],
    referenceLinks: [
      { label: 'Autonics Counters / Timers', url: 'https://www.autonics.com/product/category/100', kind: 'catalog' },
      { label: 'Tìm PDF Datasheet CT6S / H7CX', url: 'https://www.google.com/search?q=CT6S-1P4+H7CX-A11-N+datasheet+filetype:pdf', kind: 'pdf-search' },
    ],
    relatedDeviceIds: ['incremental-encoder', 'photo-sensor', 'timer-relay', 'pid-controller'],
    productImage: './uploads/wiki/digital-counter-tachometer-studio.svg',
    imageAttribution: 'Minh họa kỹ thuật (AutoBase Studio)',
  },
  {
    id: 'color-contrast-sensor',
    dexNumber: 125,
    code: 'IEC -B / -BG',
    nfpaCode: 'PX',
    name: 'Cảm biến vạch màu & Tương phản (Color / Contrast)',
    englishName: 'Contrast & Color Mark Sensor',
    category: 'discrete-sensors',
    location: 'field',
    mastery: 'new',
    bookmarked: false,
    visualPreset: 'photo-sensor',
    wikiSearchQuery: 'contrast color mark sensor packaging KT5W',
    summary: 'Cảm biến quang tốc độ cực cao (đáp ứng 10–50 µs) chuyên bắt vạch màu đánh dấu (eye-mark) trên bao bì, màng in, tem nhãn để đồng bộ dao cắt, dán nhãn và định vị in chính xác.',
    voltages: ['12–24VDC'],
    signals: ['DI', 'IO-Link'],
    standards: ['CE', 'UL', 'IO-Link'],
    ipRating: 'IP67',
    mounting: 'Gá rãnh M4/M5 trên khung máy đóng gói',
    brands: ['SICK', 'Keyence', 'Banner Engineering', 'Leuze Electronic', 'Omron'],
    tags: ['vạch màu', 'eye mark', 'contrast sensor', 'bao bì', 'đóng gói', 'kt5w', 'lr-w500'],
    workingPrinciple: 'Phát nguồn sáng RGB (đỏ/xanh lá/xanh dương) hoặc ánh sáng trắng vào bề mặt vật liệu. Cảm biến tự chọn bước sóng cho độ tương phản cao nhất giữa nền và vạch in (eye-mark) trong quá trình Teach-in, sau đó xuất xung NPN/PNP cực nhanh để PLC/Servo chốt vị trí cắt.',
    applications: [
      'Dây chuyền đóng gói túi bánh kẹo, gói mì, chai lọ đồng bộ điểm cắt với hình in.',
      'Máy dán nhãn tự động phát hiện khoảng trống hoặc vạch đen trên cuộn tem.',
      'Phân loại sản phẩm, dây điện hoặc nắp chai theo màu sắc thực tế.',
    ],
    selectionSpecs: [
      { label: 'Khoảng cách làm việc', value: '9–13 mm (vạch tương phản cố định) hoặc 30–500 mm (màu RGB)' },
      { label: 'Thời gian đáp ứng', value: '10–50 µs (cực nhanh cho màng chạy 200 m/phút)' },
      { label: 'Nguồn sáng', value: 'RGB tự động chọn kênh màu tốt nhất (chống nhiễu màng bóng)' },
      { label: 'Kết nối', value: 'Đầu nối M12 · PNP/NPN + IO-Link' },
    ],
    wiringNotes: [
      'Lắp nghiêng đầu cảm biến 10–15° so với mặt màng nilon bóng để tránh phản xạ gương lóa mắt thu.',
      'Đấu dây ngõ ra tốc độ cao trực tiếp vào chân High-Speed Input / Interrupt của PLC hoặc Motion.',
      'Giữ cố định cự ly từ đầu kính đến màng (dùng con lăn tì phẳng chống rung màng).',
    ],
    pros: ['Độ lặp lại định vị vạch cắt cực cao, không bị trôi lệch theo tốc độ máy.', 'Cài đặt cực nhanh chỉ với nút bấm Teach-in trên nền + Teach-in trên vạch.'],
    cons: ['Khoảng cách bắt vạch tương phản ngắn và nhạy với độ rung của màng.', 'Giá cao hơn cảm biến quang thông thường.'],
    troubleshooting: [
      { symptom: 'Dao cắt thỉnh thoảng cắt lệch hoặc bỏ qua vạch eye-mark', cause: 'Màng bóng bị phồng/rung làm lệch tiêu cự hoặc dính mực bẩn trên kính.', check: 'Lau sạch ống kính, chỉnh góc nghiêng 10–15° và Teach-in lại trên nền/vạch sạch.' },
      { symptom: 'Nhận nhầm chữ in thành vạch cắt', cause: 'Cài sai độ nhạy hoặc cửa sổ quét chạm vào vùng họa tiết bao bì.', check: 'Chỉnh lại ray định vị sao cho tia sáng chỉ quét qua làn trống chứa vạch eye-mark.' },
    ],
    series: [
      { id: 'sick-ktx', brandId: 'sick', brandName: 'SICK', country: 'Đức', region: 'europe', seriesName: 'KT5W / KTX', sampleOrderCode: 'KTX-WN91141242', keySpecs: 'RGB LED · 10µs · IO-Link · IP67', certifications: ['CE', 'UL', 'IO-Link'], officialUrl: 'https://www.sick.com/' },
    ],
    referenceLinks: [
      { label: 'SICK Contrast Sensors', url: 'https://www.sick.com/ag/en/detection-and-ranging-solutions/contrast-sensors/c/g129783', kind: 'catalog' },
      { label: 'Tìm PDF Datasheet KT5W / LR-W500', url: 'https://www.google.com/search?q=KT5W-2P1116+LR-W500+contrast+sensor+datasheet+filetype:pdf', kind: 'pdf-search' },
    ],
    relatedDeviceIds: ['photo-sensor', 'vision-camera', 'fiber-optic-sensor', 'servo-drive'],
    productImage: './uploads/wiki/color-contrast-sensor-studio.svg',
    imageAttribution: 'Minh họa kỹ thuật (AutoBase Studio)',
  },
  {
    id: 'thermal-mass-flowmeter',
    dexNumber: 126,
    code: 'IEC -B / FT',
    nfpaCode: 'FT',
    name: 'Đồng hồ lưu lượng khí nén (Thermal Mass)',
    englishName: 'Thermal Mass Flowmeter (Compressed Air/Gas)',
    category: 'process-instruments',
    location: 'field',
    mastery: 'new',
    bookmarked: false,
    visualPreset: 'flowmeter',
    wikiSearchQuery: 'thermal mass flowmeter compressed air SD6500',
    summary: 'Đo trực tiếp lưu lượng chuẩn (Nm³/h, L/min), tổng lượng tiêu thụ và phát hiện rò rỉ đường ống khí nén, N₂, O₂, CO₂ không cần bù áp hay nhiệt độ. Trụ cột trong quản lý tiết kiệm năng lượng nhà máy.',
    voltages: ['24VDC', '18–30VDC'],
    signals: ['AI 4-20mA', 'Pulse/Encoder', 'IO-Link', 'HART'],
    standards: ['CE', 'UL', 'IO-Link', 'NAMUR NE 43'],
    ipRating: 'IP65 / IP67',
    mounting: 'Inline ren G1/2"–G2" / Mặt bích / Dạng đầu dò cắm',
    brands: ['ifm electronic', 'Endress+Hauser', 'SMC', 'Festo', 'Keyence'],
    tags: ['lưu lượng khí nén', 'thermal mass', 'nm3/h', 'rò rỉ khí', 'sd6500', 'pf3a'],
    workingPrinciple: 'Hai đầu dò RTD đặt trong dòng khí: một đầu đo nhiệt độ khí thực, một đầu được gia nhiệt cao hơn một độ chênh ΔT không đổi. Khí chảy qua lấy đi nhiệt lượng tỷ lệ trực tiếp với lưu lượng khối (mass flow), từ đó suy ra lưu lượng chuẩn (Nm³/h hoặc NL/min) chính xác độc lập với áp suất.',
    applications: [
      'Đo tiêu thụ khí nén từng phân xưởng/dây chuyền để phát hiện sớm rò rỉ khí.',
      'Giám sát khí Nitơ (N₂) trong máy hàn SMT, đóng gói thực phẩm MAP và cắt laser.',
      'Kiểm soát lưu lượng gió cấp buồng đốt nồi hơi và hệ thống thông gió công nghiệp.',
    ],
    selectionSpecs: [
      { label: 'Dải đo & Cỡ ống', value: 'DN15–DN50 (inline) hoặc DN50–DN300 (insertion)' },
      { label: 'Lưu chất tương thích', value: 'Khí nén sạch khô (ISO 8573-1), N₂, Ar, CO₂, khí tự nhiên' },
      { label: 'Chiều dài ống thẳng', value: 'Khuyến nghị 10D–15D trước và 5D sau đồng hồ' },
      { label: 'Tín hiệu ngõ ra', value: '4–20mA + Pulse tổng + IO-Link / Modbus / HART' },
    ],
    wiringNotes: [
      'Lắp đúng chiều mũi tên FLOW trên thân đồng hồ; tránh đặt ngay sau co 90° hoặc van giảm áp.',
      'Luôn có bộ lọc tách ẩm/dầu (FRL / máy sấy lạnh) phía trước vì giọt nước & dầu làm sai kết quả đo nhiệt.',
      'Với IO-Link có thể đọc đồng thời lưu lượng tức thời, tổng Nm³, áp suất và nhiệt độ trên 1 dây.',
    ],
    pros: ['Không có cánh quạt chuyển động, tổn thất áp suất cực thấp.', 'Đo trực tiếp đơn vị chuẩn (Nm³/h) mà không cần lắp thêm cảm biến áp & nhiệt để bù.'],
    cons: ['Nhạy cảm với hơi nước ngưng tụ và sương dầu trong khí nén bẩn.', 'Không dùng cho hơi nước bão hòa hay chất lỏng.'],
    troubleshooting: [
      { symptom: 'Giá trị lưu lượng dao động mạnh hoặc báo sai đột ngột', cause: 'Có giọt nước ngưng tụ hoặc dầu chạm vào đầu dò nhiệt RTD.', check: 'Xả nước đáy lọc khí, kiểm tra máy sấy lạnh và vệ sinh đầu dò bằng cồn isopropyl.' },
      { symptom: 'Đo cao bất thường ngay cả khi tắt hết máy', cause: 'Rò rỉ đường ống khí nén hoặc van điện từ xả ngầm.', check: 'Khoanh vùng đóng từng van nhánh để định vị điểm rò rỉ.' },
    ],
    series: [
      { id: 'ifm-sd6500', brandId: 'ifm', brandName: 'ifm electronic', country: 'Đức', region: 'europe', seriesName: 'SD Series', sampleOrderCode: 'SD6500', keySpecs: 'Khí nén · 4–20mA + IO-Link · Tích hợp nhiệt độ', certifications: ['CE', 'UL', 'IO-Link'], officialUrl: 'https://www.ifm.com/' },
    ],
    referenceLinks: [
      { label: 'ifm Compressed Air Meters SD', url: 'https://www.ifm.com/us/en/category/200/200_020/200_020_010', kind: 'catalog' },
      { label: 'Tìm PDF Datasheet SD6500 / PF3A703H', url: 'https://www.google.com/search?q=SD6500+PF3A703H+flow+meter+datasheet+filetype:pdf', kind: 'pdf-search' },
    ],
    relatedDeviceIds: ['frl-unit', 'dew-point-sensor', 'coriolis-flowmeter', 'vortex-ultrasonic-flow'],
    productImage: './uploads/wiki/thermal-mass-flowmeter-studio.svg',
    imageAttribution: 'Minh họa kỹ thuật (AutoBase Studio)',
  },
  {
    id: 'planetary-gearbox',
    dexNumber: 127,
    code: 'IEC -M / -G',
    nfpaCode: 'GBX',
    name: 'Hộp giảm tốc hành tinh chính xác (Planetary Gearbox)',
    englishName: 'Precision Servo Planetary Gearbox',
    category: 'motor-control',
    location: 'field',
    mastery: 'new',
    bookmarked: false,
    visualPreset: 'servo',
    wikiSearchQuery: 'precision planetary gearbox servo reducer',
    summary: 'Hộp giảm tốc độ rơ cực nhỏ (backlash < 3–8 arcmin), hiệu suất truyền động ≥ 96% ghép trực tiếp sau động cơ Servo/Stepper để nhân mô-men xoắn, phối hợp quán tính tải (inertia matching) và giảm rung khi định vị nhanh.',
    voltages: ['Power 3P'],
    signals: ['Pulse/Encoder'],
    standards: ['CE', 'ISO 9409-1'],
    ipRating: 'IP65',
    mounting: 'Đồng trục mặt bích Servo (40–180mm frame)',
    brands: ['SEW-EURODRIVE', 'Bosch Rexroth', 'Lenze', 'Nidec Control Techniques', 'Parker Hannifin'],
    tags: ['hộp giảm tốc', 'planetary gearbox', 'servo', 'backlash', 'mô-men xoắn'],
    workingPrinciple: 'Bánh răng mặt trời (Sun gear) gắn trên trục Servo ăn khớp đồng thời với 3–4 bánh răng hành tinh (Planet gears) quay trong vành răng cố định (Ring gear). Tải được chia đều cho nhiều răng nên chịu mô-men cao trong kích thước cực gọn và giữ độ rơ góc rất nhỏ.',
    applications: [
      'Cơ cấu thanh răng–bánh răng máy CNC gỗ/laser, robot tuyến tính (Gantry).',
      'Bàn xoay chia độ (Rotary Index Table), máy dán nhãn và dây chuyền bao bì tốc độ cao.',
      'Phối hợp tỷ số quán tính tải về ≤ 5–10:1 giúp servo bám quỹ đạo mượt, không vọt lố.',
    ],
    selectionSpecs: [
      { label: 'Tỷ số truyền (Ratio)', value: '1 cấp: 3, 4, 5, 7, 10 · 2 cấp: 15–100' },
      { label: 'Độ rơ góc (Backlash)', value: 'Tiêu chuẩn ≤ 8–12 arcmin · Chính xác ≤ 1–3 arcmin' },
      { label: 'Hiệu suất & Mỡ bôi trơn', value: '95–97% · Bôi trơn kín vĩnh viễn suốt đời (IP65)' },
      { label: 'Chuẩn mặt bích', value: 'Khớp đúng frame Servo (60, 80, 110, 130, 180mm)' },
    ],
    wiringNotes: [
      'Lắp khớp kẹp trục Servo theo đúng thứ tự: đẩy khít mặt bích, siết kẹp hub sau cùng để tránh lực dọc trục làm hỏng bạc đạn.',
      'Dùng cờ-lê lực siết đều các bulong mặt bích và nút siết cổ trục.',
      'Kiểm tra mô-men dừng khẩn (E-Stop Peak Torque) không vượt quá ngưỡng chịu va đập của hộp số.',
    ],
    pros: ['Mật độ mô-men xoắn cao nhất, nhỏ gọn đồng trục, hiệu suất 97%.', 'Không cần thay dầu bảo trì định kỳ.'],
    cons: ['Nhạy cảm nếu lắp lệch đồng tâm hoặc tải va đập vượt cấp.', 'Giá thành cao hơn hộp giảm tốc trục vít bánh vít thông thường.'],
    troubleshooting: [
      { symptom: 'Trục servo rung hoặc định vị lệch sau thời gian chạy', cause: 'Lỏng bulong kẹp trục (slip) hoặc mòn răng do quá mô-men dừng khẩn.', check: 'Đánh dấu vạch sơn giữa trục và hub kiểm tra trượt; đo độ rơ ngược bằng đồng hồ so.' },
      { symptom: 'Hộp số nóng > 70°C và phát tiếng rít', cause: 'Tốc độ đầu vào quá cao hoặc xiết quá lực dọc trục khi lắp.', check: 'Kiểm tra tốc độ định mức n1 max trên catalogue và nới kiểm tra độ rơ lắp ghép.' },
    ],
    series: [
      { id: 'sew-psf', brandId: 'sew', brandName: 'SEW-EURODRIVE', country: 'Đức', region: 'europe', seriesName: 'PS.F Series', sampleOrderCode: 'PS.F322', keySpecs: 'Độ rơ thấp ≤ 3 arcmin · IP65 · Hiệu suất 97%', certifications: ['CE', 'ISO 9409'], officialUrl: 'https://www.sew-eurodrive.com/' },
    ],
    referenceLinks: [
      { label: 'SEW-EURODRIVE Planetary Gear Units', url: 'https://www.sew-eurodrive.com/products/gear_units/servo_gear_units/', kind: 'catalog' },
      { label: 'Tìm PDF Datasheet PS.F / GTE / PV060', url: 'https://www.google.com/search?q=PS.F322+GTE080+planetary+gearbox+datasheet+filetype:pdf', kind: 'pdf-search' },
    ],
    relatedDeviceIds: ['servo-drive', 'geared-motor', 'stepper-drive', 'electric-actuator'],
    productImage: './uploads/wiki/planetary-gearbox-studio.svg',
    imageAttribution: 'Minh họa kỹ thuật (AutoBase Studio)',
  },
  {
    id: 'hydraulic-power-unit',
    dexNumber: 128,
    code: 'IEC -M / -Y',
    nfpaCode: 'HPU',
    name: 'Trạm nguồn & Xi-lanh thủy lực (HPU)',
    englishName: 'Hydraulic Power Unit & Actuator',
    category: 'actuators-valves',
    location: 'field',
    mastery: 'new',
    bookmarked: false,
    visualPreset: 'control-valve',
    wikiSearchQuery: 'hydraulic power unit cylinder manifold HPU',
    summary: 'Cụm cấp áp lực dầu thủy lực (100–350 bar) gồm thùng dầu, bơm bánh răng/piston, động cơ điện, van tràn an toàn, bộ lọc và xi-lanh thủy lực lực ép lớn hàng tấn cho máy ép, máy dập, máy chấn và cơ cấu nâng hạ nặng.',
    voltages: ['380–480VAC 3P', '24VDC'],
    signals: ['Hydraulic', 'Power 3P', 'AI 4-20mA'],
    standards: ['ISO 4413', 'CE'],
    ipRating: 'IP54 / IP55',
    mounting: 'Đặt sàn độc lập cạnh máy',
    brands: ['Bosch Rexroth', 'Parker Hannifin', 'Eaton'],
    tags: ['trạm nguồn thủy lực', 'hpu', 'xi-lanh thủy lực', 'máy ép', '210 bar', 'dầu thủy lực'],
    workingPrinciple: 'Động cơ 3 pha quay bơm thủy lực hút dầu từ thùng qua lưới lọc và đẩy dầu áp suất cao lên cụm van phân phối (manifold) có van tràn giới hạn áp suất tối đa. Dầu đi vào các van đảo chiều/tỷ lệ để tạo lực đẩy cực lớn (F = P × A) ở xi-lanh thủy lực.',
    applications: [
      'Máy ép nhựa, máy ép thủy lực dập kim loại, máy chấn tôn và máy cắt phế liệu.',
      'Kẹp phôi lực lớn trong máy công cụ CNC, cửa van đập thủy điện và cầu nâng.',
      'Hệ thống lái/bàn kẹp tải trọng chục tấn trong ngành thép, xi măng.',
    ],
    selectionSpecs: [
      { label: 'Áp suất làm việc', value: '70–160 bar (hệ thường) · 210–350 bar (tải nặng)' },
      { label: 'Lưu lượng bơm & Thùng dầu', value: 'Q (L/min) · Dung tích thùng ≈ 3–5 × Q' },
      { label: 'Độ sạch dầu yêu cầu', value: 'ISO 4406 (lọc hồi 10 µm; lọc tinh 3–5 µm cho van tỷ lệ)' },
      { label: 'Làm mát & Giám sát', value: 'Két làm mát dầu gió/nước · Cảm biến mức, nhiệt & áp suất' },
    ],
    wiringNotes: [
      'Kiểm tra ĐÚNG CHIỀU QUAY động cơ bơm thủy lực ngay lúc nhấp chạy thử (chạy ngược hỏng bơm).',
      'Khóa liên động PLC: báo mức dầu thấp (LSL) hoặc nhiệt dầu > 60°C phải dừng bơm kịp thời.',
      'Luôn xả hết áp suất trong bình tích áp (accumulator) trước khi tháo ống bảo trì.',
    ],
    pros: ['Tạo lực cực lớn trong kích thước xi-lanh nhỏ gọn hơn nhiều so với khí nén.', 'Dầu thủy lực gần như không nén được giúp giữ vị trí và kiểm soát tốc độ tải nặng ổn định.'],
    cons: ['Nguy cơ rò rỉ dầu, tiếng ồn, sinh nhiệt và đòi hỏi lọc dầu rất sạch.', 'Bảo trì phức tạp hơn hệ thống điện/khí nén.'],
    troubleshooting: [
      { symptom: 'Áp suất không lên đủ hoặc máy ép yếu', cause: 'Kẹt van tràn ở trạng thái mở, dầu nóng loãng, hở phớt trong xi-lanh hoặc bơm mòn.', check: 'Lắng nghe tiếng rít tại van tràn, kiểm tra nhiệt dầu và áp suất đầu ra đồng hồ.' },
      { symptom: 'Dầu sôi bọt khí và bơm kêu lạo xạo (Cavitation)', cause: 'Tắc lọc hút đầu bơm, mức dầu thấp hoặc lọt khí đường ống hút.', check: 'Thay lọc dầu, châm bổ sung dầu đúng cấp độ nhớt ISO VG46 và siết kín cổ hút.' },
    ],
    series: [
      { id: 'rexroth-cytrobox', brandId: 'bosch-rexroth', brandName: 'Bosch Rexroth', country: 'Đức', region: 'europe', seriesName: 'CytroBox', sampleOrderCode: 'CytroBox 7.5kW', keySpecs: 'Biến tần điều tốc bơm · Siêu tiết kiệm điện · 315 bar', certifications: ['CE', 'ISO 4413'], officialUrl: 'https://www.boschrexroth.com/' },
    ],
    referenceLinks: [
      { label: 'Bosch Rexroth Hydraulic Power Units', url: 'https://www.boschrexroth.com/en/dc/products/industrial-hydraulics/power-units/', kind: 'catalog' },
      { label: 'Tìm PDF Datasheet CytroBox / Parker HPU', url: 'https://www.google.com/search?q=CytroBox+Parker+HPU+hydraulic+datasheet+filetype:pdf', kind: 'pdf-search' },
    ],
    relatedDeviceIds: ['hydraulic-valve', 'pressure-tx', 'mechanical-pressure-gauge', 'ac-induction-motor'],
    productImage: './uploads/wiki/hydraulic-power-unit-studio.svg',
    imageAttribution: 'Minh họa kỹ thuật (AutoBase Studio)',
  },
  {
    id: 'industrial-cables',
    dexNumber: 129,
    code: 'IEC -W',
    nfpaCode: 'CBL',
    name: 'Cáp công nghiệp bọc giáp, Servo & Fieldbus',
    englishName: 'Industrial Shielded, Servo & Fieldbus Cables',
    category: 'panel-accessories',
    location: 'both',
    mastery: 'new',
    bookmarked: false,
    visualPreset: 'generic',
    wikiSearchQuery: 'OLFLEX CY shielded servo PROFINET industrial cable',
    summary: 'Nhóm cáp chuyên dụng chiếm 15–25% giá trị BOM tủ máy: cáp điều khiển bọc giáp lưới đồng chống nhiễu EMC (`CY`), cáp biến tần (`2YSLCYK`), cáp Servo/xích kéo chống gập (`chainflex/FD`) và cáp mạng PROFINET/EtherCAT.',
    voltages: ['380–480VAC 3P', '24VDC', '690VAC 3P'],
    signals: ['Power 3P', 'AI 4-20mA', 'PROFINET', 'EtherCAT'],
    standards: ['IEC 60228', 'CE', 'UL', 'EMC'],
    ipRating: 'IP67 / Chịu dầu & UV',
    mounting: 'Trong máng cáp tủ / Khay cáp / Xích kéo (Drag chain)',
    brands: ['LAPP Group', 'HELUKABEL', 'igus GmbH'],
    tags: ['cáp công nghiệp', 'cáp bọc giáp', 'cáp chống nhiễu', 'olflex', 'chainflex', 'profinet cable', 'servo cable'],
    workingPrinciple: 'Cáp động lực & tín hiệu công nghiệp sử dụng lõi đồng mềm nhiều sợi (Class 5/6) kèm lớp bọc giáp bện đồng mạ thiếc (tinned copper braid, độ phủ ≥85%) và/hoặc lá nhôm dẫn nhiễu tần số cao xuống đất PE 360°, bảo vệ tín hiệu analog 4–20mA, encoder và mạng Ethernet khỏi xung PWM biến tần.',
    applications: [
      'Đi dây từ biến tần (VFD) ra động cơ 3 pha chống nhiễu EMC (cáp 2YSLCYK / ÖLFLEX SERVO).',
      'Cáp xích kéo (drag chain) uốn gập hàng triệu chu kỳ cho robot, máy CNC, băng tải tự động.',
      'Đấu nối cảm biến analog 4–20mA, RS485, PROFINET Type C, EtherCAT giữa các tủ và hiện trường.',
    ],
    selectionSpecs: [
      { label: 'Chống nhiễu EMC', value: 'CY / LiYCY / 2YSLCYK (lưới đồng mạ thiếc ≥85%)' },
      { label: 'Loại chuyển động', value: 'Cố định (Class 5) vs Xích kéo liên tục FD / Chainflex (Class 6)' },
      { label: 'Vật liệu vỏ ngoài', value: 'PVC (trong nhà) vs PUR (chịu dầu, mài mòn, hóa chất)' },
      { label: 'Tiết diện thông dụng', value: '0.25–0.75 mm² (tín hiệu) · 1.5–120 mm² (động lực)' },
    ],
    wiringNotes: [
      'BẮT BUỘC nối giáp chống nhiễu (shield) xuống đất EMC 360° qua ốc siết EMC hoặc thanh kẹp giáp (không xoắn đuôi lợn pigtail dài).',
      'Tách riêng máng cáp động lực/biến tần cách máng cáp tín hiệu analog/mạng tối thiểu 20cm (hoặc dùng vách ngăn thép nối đất).',
      'Đảm bảo bán kính uốn cong tối thiểu (≥ 6×D cho cáp cố định, ≥ 10×D cho xích kéo).',
    ],
    pros: ['Ngăn ngừa triệt để lỗi nhiễu analog, rớt mạng PROFINET và lỗi encoder chập chờn.', 'Vỏ PUR chịu dầu, tuổi thọ hàng triệu chu kỳ uốn trong xích kéo.'],
    cons: ['Giá cao hơn dây điện PVC dân dụng.', 'Cần dùng đúng ốc siết EMC và kẹp giáp đúng kỹ thuật mới phát huy hiệu quả.'],
    troubleshooting: [
      { symptom: 'Tín hiệu 4–20mA nhảy loạn hoặc rớt gói PROFINET khi biến tần chạy', cause: 'Dùng cáp không giáp cho VFD, đi chung máng với dây tín hiệu hoặc không nối đất giáp 360°.', check: 'Kiểm tra tách máng cáp, thay bằng cáp VFD bọc giáp kép và bấm kẹp giáp EMC hai đầu.' },
      { symptom: 'Đứt ngầm lõi dây trong xích kéo máy sau vài tháng', cause: 'Dùng nhầm cáp PVC cứng thông thường thay vì cáp chuyên xích kéo (Class 6 FD/chainflex).', check: 'Thay bằng cáp drag-chain có lõi bện chống xoắn và đảm bảo bán kính uốn xích kéo.' },
    ],
    series: [
      { id: 'lapp-olflex-cy', brandId: 'lapp', brandName: 'LAPP Group', country: 'Đức', region: 'europe', seriesName: 'ÖLFLEX CLASSIC 110 CY', sampleOrderCode: 'ÖLFLEX CLASSIC 110 CY 4G2.5', keySpecs: '4×2.5mm² · Bọc giáp đồng EMC · Vỏ PVC', certifications: ['CE', 'VDE', 'EMC'], officialUrl: 'https://www.lapp.com/en/products/' },
    ],
    referenceLinks: [
      { label: 'LAPP ÖLFLEX Shielded Cables', url: 'https://www.lapp.com/en/products/', kind: 'catalog' },
      { label: 'Tìm PDF Datasheet ÖLFLEX CY / chainflex', url: 'https://www.google.com/search?q=OLFLEX+110+CY+chainflex+servo+datasheet+filetype:pdf', kind: 'pdf-search' },
    ],
    relatedDeviceIds: ['cable-gland-duct', 'emc-filter', 'vfd', 'servo-drive', 'industrial-switch'],
    productImage: './uploads/wiki/industrial-cables-studio.svg',
    imageAttribution: 'Minh họa kỹ thuật (AutoBase Studio)',
  },
];

for (const nd of NEW_DEVICES) {
  const idx = gallery.devices.findIndex((d) => d.id === nd.id);
  if (idx >= 0) gallery.devices[idx] = { ...gallery.devices[idx], ...nd };
  else gallery.devices.push(nd);
}

const brandMap = new Map(gallery.brands.map((b) => [b.id, b]));
const deviceMap = new Map(gallery.devices.map((d) => [d.id, d]));

function slugify(str) {
  return String(str)
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 56);
}

const existingIds = new Set(catalog.models.map((m) => m.id));
const existingBrandCodes = new Set(
  catalog.models.map((m) => `${m.brandId}::${m.modelCode.toLowerCase().trim()}`),
);

let addedModels = 0;
let skippedDup = 0;

function addModel({ modelCode, seriesName, variantLabel, deviceId, brandId, voltage, protocolOrSignal, ipRating, certifications, keySpecs, tier }) {
  const brand = brandMap.get(brandId);
  const dev = deviceMap.get(deviceId);
  if (!brand) throw new Error(`Unknown brandId: ${brandId}`);
  if (!dev) throw new Error(`Unknown deviceId: ${deviceId}`);

  const codeKey = `${brandId}::${modelCode.toLowerCase().trim()}`;
  const id = `m-${brandId}-${slugify(modelCode)}`;
  if (existingIds.has(id) || existingBrandCodes.has(codeKey)) {
    skippedDup += 1;
    return;
  }
  const pdfQ = encodeURIComponent(`${brand.name} ${modelCode} ${seriesName} datasheet filetype:pdf`);
  catalog.models.push({
    id,
    modelCode,
    seriesName,
    variantLabel,
    deviceId,
    brandId,
    brandName: brand.name,
    country: brand.country,
    region: brand.region,
    category: dev.category,
    voltage,
    protocolOrSignal,
    ipRating,
    certifications,
    keySpecs,
    tier,
    officialUrl: brand.website,
    pdfSearchUrl: `https://www.google.com/search?q=${pdfQ}`,
  });
  existingIds.add(id);
  existingBrandCodes.add(codeKey);
  addedModels += 1;
}

// === 4. REAL-WORLD CROSS-BRAND MODELS FOR ALL 10 NEW DEVICES & 3 NEW BRANDS ===
const NEW_MODELS = [
  // float-conductive-level (6)
  { modelCode: '61F-G-AP', seriesName: '61F-G', variantLabel: '110/220VAC · 3 que E1–E3', deviceId: 'float-conductive-level', brandId: 'omron', voltage: '110/220VAC', protocolOrSignal: 'DO Relay 5A', ipRating: 'IP20', certifications: ['CE', 'UL'], keySpecs: 'Bộ điều khiển mực nước chuẩn công nghiệp dùng 3 que dò cấp/xả bồn', tier: 'Standard' },
  { modelCode: '61F-GP-N8', seriesName: '61F-GP-N8', variantLabel: 'Đế 8 chân tròn · 220VAC', deviceId: 'float-conductive-level', brandId: 'omron', voltage: '220VAC 1P', protocolOrSignal: 'DO Relay 3A', ipRating: 'IP20', certifications: ['CE', 'UL'], keySpecs: 'Rơ-le báo mức dạng cắm đế 8 chân nhỏ gọn dễ thay thế', tier: 'Standard' },
  { modelCode: 'FLR-2', seriesName: 'FLR Series', variantLabel: 'DIN-rail · Cấp/Xả · 220VAC', deviceId: 'float-conductive-level', brandId: 'autonics', voltage: '100–240VAC', protocolOrSignal: 'DO Relay 5A', ipRating: 'IP20', certifications: ['CE', 'KC'], keySpecs: 'Rơ-le điều khiển mức chất lỏng dẫn điện gắn thanh DIN kinh tế', tier: 'Economy' },
  { modelCode: 'FS-3A', seriesName: 'FS Series', variantLabel: 'Đế 8 chân · 3 que dò', deviceId: 'float-conductive-level', brandId: 'hanyoung-nux', voltage: '220VAC 1P', protocolOrSignal: 'DO Relay 5A', ipRating: 'IP20', certifications: ['CE', 'KC'], keySpecs: 'Bộ báo mức nước 3 que giá tốt rất phổ biến trong tủ bơm Việt Nam', tier: 'Economy' },
  { modelCode: '72.01.8.240.0000', seriesName: 'Series 72', variantLabel: '240VAC · 1 C/O · Chỉnh độ nhạy', deviceId: 'float-conductive-level', brandId: 'finder', voltage: '230–240VAC', protocolOrSignal: 'DO Relay 16A', ipRating: 'IP20', certifications: ['CE', 'UL'], keySpecs: 'Rơ-le kiểm soát mức dẫn điện 5–150kΩ tiếp điểm mạnh 16A', tier: 'Standard' },
  { modelCode: 'RM35LM33MW', seriesName: 'Zelio RM35', variantLabel: '24–240V AC/DC · 2 C/O', deviceId: 'float-conductive-level', brandId: 'schneider', voltage: '24–240V AC/DC', protocolOrSignal: 'DO Relay 5A', ipRating: 'IP20', certifications: ['CE', 'UL'], keySpecs: 'Rơ-le báo mức 2 ngưỡng đầy/cạn, nguồn cấp dải rộng đa năng', tier: 'Standard' },

  // earth-leakage-relay (6)
  { modelCode: 'RH99M Vigirex', seriesName: 'Vigirex RH', variantLabel: '30mA–30A · 0–4.5s · 220V', deviceId: 'earth-leakage-relay', brandId: 'schneider', voltage: '220–240VAC', protocolOrSignal: 'DO Relay 6A', ipRating: 'IP40 (mặt)', certifications: ['CE', 'IEC 60947-2'], keySpecs: 'Rơ-le bảo vệ dòng rò tủ tổng chuẩn châu Âu ghép biến dòng TOA/TA', tier: 'Premium' },
  { modelCode: 'RD3P', seriesName: 'RD3 Series', variantLabel: '30mA–30A · 0–5s · DIN', deviceId: 'earth-leakage-relay', brandId: 'abb', voltage: '24–240V AC/DC', protocolOrSignal: 'DO Relay', ipRating: 'IP20', certifications: ['CE', 'IEC 60947-2'], keySpecs: 'Rơ-le dòng rò gắn DIN có 2 ngưỡng cảnh báo sớm (Pre-alarm) & cắt', tier: 'Premium' },
  { modelCode: 'RESYS M40', seriesName: 'RESYS M', variantLabel: '30mA–30A · DIN · Pre-alarm', deviceId: 'earth-leakage-relay', brandId: 'socomec', voltage: '115–230VAC', protocolOrSignal: 'DO Relay', ipRating: 'IP20', certifications: ['CE', 'IEC 60947-2'], keySpecs: 'Bộ giám sát dòng rò chính xác cao cho MCCB/ACB tủ phân phối tổng', tier: 'Premium' },
  { modelCode: 'RGAM10', seriesName: 'RGA Series', variantLabel: '25mA–25A · Type A · 48×48', deviceId: 'earth-leakage-relay', brandId: 'lovato', voltage: '110–415VAC', protocolOrSignal: 'DO Relay 8A', ipRating: 'IP54 (mặt)', certifications: ['CE', 'UL'], keySpecs: 'Rơ-le bảo vệ chạm đất mặt tủ nhỏ gọn 48×48 hỗ trợ đo từ xa', tier: 'Standard' },
  { modelCode: 'DLA71CM24', seriesName: 'DLA Series', variantLabel: '30mA–3A · 24VDC · Type A', deviceId: 'earth-leakage-relay', brandId: 'carlo-gavazzi', voltage: '24VDC', protocolOrSignal: 'DO Relay 5A', ipRating: 'IP20', certifications: ['CE', 'UL'], keySpecs: 'Rơ-le dòng rò DIN-rail nguồn 24VDC dễ tích hợp tủ điều khiển máy', tier: 'Standard' },
  { modelCode: 'NJL2-D', seriesName: 'NJL2 Series', variantLabel: '30mA–10A · 220VAC · Kinh tế', deviceId: 'earth-leakage-relay', brandId: 'chint', voltage: '220VAC 1P', protocolOrSignal: 'DO Relay', ipRating: 'IP20', certifications: ['CE', 'IEC 60947'], keySpecs: 'Rơ-le bảo vệ dòng rò kinh tế kèm ZCT dùng cho tủ nhánh công nghiệp', tier: 'Economy' },

  // ac-ups-online (6)
  { modelCode: 'SRT1000XLI', seriesName: 'APC Smart-UPS SRT', variantLabel: '1kVA / 900W · Online 0ms', deviceId: 'ac-ups-online', brandId: 'schneider', voltage: '230VAC 1P', protocolOrSignal: 'Modbus / SNMP', ipRating: 'IP20', certifications: ['CE', 'IEC 62040'], keySpecs: 'UPS Online sóng sin chuẩn nuôi server SCADA/IPC/Switch lõi', tier: 'Premium' },
  { modelCode: 'SRT3000XLI', seriesName: 'APC Smart-UPS SRT', variantLabel: '3kVA / 2700W · Online 0ms', deviceId: 'ac-ups-online', brandId: 'schneider', voltage: '230VAC 1P', protocolOrSignal: 'Modbus / SNMP', ipRating: 'IP20', certifications: ['CE', 'IEC 62040'], keySpecs: 'UPS Online 3kVA mở rộng thêm pack pin ngoài cho tủ điều khiển trung tâm', tier: 'Premium' },
  { modelCode: '9PX1000IRT2U', seriesName: 'Eaton 9PX', variantLabel: '1kVA / 1kW · Rack 2U · PF 1.0', deviceId: 'ac-ups-online', brandId: 'eaton', voltage: '230VAC 1P', protocolOrSignal: 'SNMP / Modbus', ipRating: 'IP20', certifications: ['CE', 'UL', 'IEC 62040'], keySpecs: 'UPS Online hiệu suất cao 91% công nghệ ABM kéo dài tuổi thọ pin', tier: 'Premium' },
  { modelCode: '9SX2000I', seriesName: 'Eaton 9SX', variantLabel: '2kVA / 1800W · Tower', deviceId: 'ac-ups-online', brandId: 'eaton', voltage: '230VAC 1P', protocolOrSignal: 'USB / SNMP', ipRating: 'IP20', certifications: ['CE', 'IEC 62040'], keySpecs: 'UPS Online dạng đứng có sẵn màn hình LCD nghiêng & đo điện năng', tier: 'Standard' },
  { modelCode: 'PowerValue 11RT G2 2kVA', seriesName: 'PowerValue 11RT G2', variantLabel: '2kVA / 2kW · PF 1.0', deviceId: 'ac-ups-online', brandId: 'abb', voltage: '230VAC 1P', protocolOrSignal: 'SNMP / Modbus', ipRating: 'IP20', certifications: ['CE', 'IEC 62040'], keySpecs: 'UPS chuyển đổi kép 0ms tủ Rack/Tower linh hoạt cho trạm SCADA', tier: 'Premium' },
  { modelCode: 'NETYS RT 2200VA', seriesName: 'NETYS RT', variantLabel: '2.2kVA / 1980W · Online', deviceId: 'ac-ups-online', brandId: 'socomec', voltage: '230VAC 1P', protocolOrSignal: 'SNMP / RS232', ipRating: 'IP20', certifications: ['CE', 'IEC 62040'], keySpecs: 'UPS Online chuẩn châu Âu cho hệ thống tự động hóa & đo lường', tier: 'Premium' },

  // scr-power-controller (6)
  { modelCode: 'SPC1-50', seriesName: 'SPC1', variantLabel: '1P · 50A · 4–20mA · Phase', deviceId: 'scr-power-controller', brandId: 'autonics', voltage: '220VAC 1P', protocolOrSignal: '4–20mA / 0–10V', ipRating: 'IP20', certifications: ['CE', 'KC'], keySpecs: 'Bộ điều khiển công suất SCR 1 pha 50A cắt pha/zero-cross cho lò nhiệt', tier: 'Standard' },
  { modelCode: 'SPR1-100', seriesName: 'SPR1', variantLabel: '1P · 100A · LED · Alarm', deviceId: 'scr-power-controller', brandId: 'autonics', voltage: '220–440VAC 1P', protocolOrSignal: '4–20mA / Modbus', ipRating: 'IP20', certifications: ['CE', 'KC'], keySpecs: 'SCR 100A tích hợp hiển thị dòng/áp & báo đứt thanh nhiệt tự động', tier: 'Standard' },
  { modelCode: 'TPR-2N-050', seriesName: 'TPR-2N', variantLabel: '1P · 50A · 4–20mA · Kinh tế', deviceId: 'scr-power-controller', brandId: 'hanyoung-nux', voltage: '220–440VAC 1P', protocolOrSignal: '4–20mA / 0–10V', ipRating: 'IP20', certifications: ['CE', 'KC'], keySpecs: 'Thyristor công suất 50A giá cạnh tranh phổ biến trong máy ép nhựa', tier: 'Economy' },
  { modelCode: 'G3PW-A245EU-C', seriesName: 'G3PW', variantLabel: '1P · 45A · 4–20mA · LCD', deviceId: 'scr-power-controller', brandId: 'omron', voltage: '100–240VAC', protocolOrSignal: '4–20mA / 0–10V', ipRating: 'IP20', certifications: ['CE', 'UL'], keySpecs: 'Bộ điều khiển công suất đơn pha Omron độ bền cao & cảnh báo đứt tải', tier: 'Standard' },
  { modelCode: 'RGC1P48V50ED', seriesName: 'RGC1P', variantLabel: '1P · 50A · 480VAC · DIN', deviceId: 'scr-power-controller', brandId: 'carlo-gavazzi', voltage: '480VAC 1P', protocolOrSignal: '4–20mA / 0–10V', ipRating: 'IP20', certifications: ['CE', 'UL'], keySpecs: 'Power controller dạng DIN gọn kèm sẵn tản nhiệt cho tủ nhiệt châu Âu', tier: 'Standard' },
  { modelCode: 'JPC-100A', seriesName: 'JPC Series', variantLabel: '3P · 100A · Modbus RTU', deviceId: 'scr-power-controller', brandId: 'azbil', voltage: '400VAC 3P', protocolOrSignal: '4–20mA / Modbus', ipRating: 'IP20', certifications: ['CE', 'UL'], keySpecs: 'Thyristor regulator 3 pha chính xác cao chuyên cho lò sấy bán dẫn', tier: 'Premium' },

  // digital-counter-tachometer (6)
  { modelCode: 'CT6S-1P4', seriesName: 'CT Series', variantLabel: '48×48 · 6 số · 10kHz · Relay', deviceId: 'digital-counter-tachometer', brandId: 'autonics', voltage: '100–240VAC', protocolOrSignal: 'Pulse/Encoder', ipRating: 'IP65 (mặt)', certifications: ['CE', 'UL'], keySpecs: 'Bộ đếm / định thời mặt tủ 48×48mm phổ biến nhất tại Việt Nam', tier: 'Economy' },
  { modelCode: 'MP5W-4N', seriesName: 'MP5W', variantLabel: '96×48 · Tachometer RPM', deviceId: 'digital-counter-tachometer', brandId: 'autonics', voltage: '100–240VAC', protocolOrSignal: 'Pulse / 4–20mA', ipRating: 'IP65 (mặt)', certifications: ['CE', 'UL'], keySpecs: 'Đồng hồ đo tốc độ băng tải, RPM, tần số & chu kỳ có ngõ ra analog', tier: 'Economy' },
  { modelCode: 'H7CX-A11-N', seriesName: 'H7CX', variantLabel: '48×48 · 6 số · Counter', deviceId: 'digital-counter-tachometer', brandId: 'omron', voltage: '100–240VAC', protocolOrSignal: 'Pulse/Encoder', ipRating: 'IP66 (mặt)', certifications: ['CE', 'UL'], keySpecs: 'Bộ đếm số điện tử Omron chống nước mặt trước IP66 cực kỳ bền bỉ', tier: 'Standard' },
  { modelCode: 'H7EC-N', seriesName: 'H7EC', variantLabel: '48×24 · LCD Pin · Totalizer', deviceId: 'digital-counter-tachometer', brandId: 'omron', voltage: 'Pin 3V (7 năm)', protocolOrSignal: 'DI Dry Contact', ipRating: 'IP66 (mặt)', certifications: ['CE', 'UL'], keySpecs: 'Bộ đếm tổng sản lượng chạy pin không cần cấp nguồn ngoài', tier: 'Standard' },
  { modelCode: 'GF4-P41E', seriesName: 'GF Series', variantLabel: '48×48 · 4 số · Counter/Timer', deviceId: 'digital-counter-tachometer', brandId: 'hanyoung-nux', voltage: '100–240VAC', protocolOrSignal: 'Pulse / DI', ipRating: 'IP65 (mặt)', certifications: ['CE', 'KC'], keySpecs: 'Bộ đếm/timer kỹ thuật số 48×48mm giá tối ưu cho máy đơn nhỏ', tier: 'Economy' },
  { modelCode: 'PAXC0020', seriesName: 'PAXC', variantLabel: '96×48 · Dual Counter/Rate', deviceId: 'digital-counter-tachometer', brandId: 'red-lion', voltage: '85–250VAC', protocolOrSignal: 'Pulse / Modbus', ipRating: 'IP65 (mặt)', certifications: ['CE', 'UL'], keySpecs: 'Bộ đếm & đo tốc độ cao cấp có thẻ mở rộng Modbus/Analog/Relay', tier: 'Premium' },

  // color-contrast-sensor (6)
  { modelCode: 'KT5W-2P1116', seriesName: 'KT5W', variantLabel: 'RGB LED · 10mm · PNP · 10kHz', deviceId: 'color-contrast-sensor', brandId: 'sick', voltage: '10–30VDC', protocolOrSignal: 'PNP / 10kHz', ipRating: 'IP67', certifications: ['CE', 'UL'], keySpecs: 'Cảm biến vạch màu chuẩn mực ngành bao bì, vỏ kim loại siêu bền', tier: 'Premium' },
  { modelCode: 'KTX-WN91141242', seriesName: 'KTX Prime', variantLabel: 'RGB · 10µs · IO-Link · IP67', deviceId: 'color-contrast-sensor', brandId: 'sick', voltage: '10–30VDC', protocolOrSignal: 'PNP / IO-Link', ipRating: 'IP67', certifications: ['CE', 'UL', 'IO-Link'], keySpecs: 'Cảm biến tương phản thế hệ mới tốc độ 10µs có màn hình cài đặt số', tier: 'Premium' },
  { modelCode: 'LR-W500', seriesName: 'LR-W', variantLabel: 'White LED · 30–500mm · Màu', deviceId: 'color-contrast-sensor', brandId: 'keyence', voltage: '10–30VDC', protocolOrSignal: 'PNP/NPN', ipRating: 'IP65 / IP67', certifications: ['CE', 'UL'], keySpecs: 'Cảm biến màu dải xa đến 500mm phát hiện mọi khác biệt sắc độ & chất liệu', tier: 'Premium' },
  { modelCode: 'R58ECRGB1', seriesName: 'R58E', variantLabel: 'RGB · 10mm · PNP/NPN · Teach', deviceId: 'color-contrast-sensor', brandId: 'banner', voltage: '10–30VDC', protocolOrSignal: 'PNP / NPN', ipRating: 'IP67', certifications: ['CE', 'UL'], keySpecs: 'Cảm biến eye-mark tốc độ cao 10kHz chuyên máy đóng gói thực phẩm', tier: 'Standard' },
  { modelCode: 'KRT 3C', seriesName: 'KRT 3C', variantLabel: 'RGB · 13mm · IO-Link · IP69K', deviceId: 'color-contrast-sensor', brandId: 'leuze', voltage: '12–30VDC', protocolOrSignal: 'PNP / IO-Link', ipRating: 'IP67 / IP69K', certifications: ['CE', 'UL', 'IO-Link'], keySpecs: 'Cảm biến vạch màu siêu nhỏ chuẩn IP69K chịu rửa áp lực nhà máy F&B', tier: 'Premium' },
  { modelCode: 'E3X-DAC11-S', seriesName: 'E3X-DAC', variantLabel: 'RGB Fiber Amp · 12–24VDC', deviceId: 'color-contrast-sensor', brandId: 'omron', voltage: '12–24VDC', protocolOrSignal: 'NPN / PNP', ipRating: 'IP50', certifications: ['CE', 'UL'], keySpecs: 'Bộ khuếch đại sợi quang phân biệt màu sắc nhạy cao cho máy lắp ráp', tier: 'Standard' },

  // thermal-mass-flowmeter (6)
  { modelCode: 'SD6500', seriesName: 'SD Series', variantLabel: 'G1/2 · Khí nén · IO-Link', deviceId: 'thermal-mass-flowmeter', brandId: 'ifm', voltage: '18–30VDC', protocolOrSignal: '4–20mA / IO-Link', ipRating: 'IP65', certifications: ['CE', 'UL', 'IO-Link'], keySpecs: 'Đồng hồ đo lưu lượng khí nén + tổng Nm³ + nhiệt độ trên cùng 1 cảm biến', tier: 'Standard' },
  { modelCode: 'SD8500', seriesName: 'SD Series', variantLabel: 'G1 · Lưu lượng lớn · IO-Link', deviceId: 'thermal-mass-flowmeter', brandId: 'ifm', voltage: '18–30VDC', protocolOrSignal: '4–20mA / IO-Link', ipRating: 'IP65', certifications: ['CE', 'UL', 'IO-Link'], keySpecs: 'Đo lưu lượng & phát hiện rò rỉ đường ống chính DN25 nén khí', tier: 'Standard' },
  { modelCode: 't-mass F 300', seriesName: 'Proline t-mass', variantLabel: 'DN15–100 · HART · Khí/Gas', deviceId: 'thermal-mass-flowmeter', brandId: 'endress-hauser', voltage: '24VDC / 230VAC', protocolOrSignal: '4–20mA / HART', ipRating: 'IP66 / IP67', certifications: ['CE', 'ATEX', 'HART'], keySpecs: 'Đồng hồ lưu lượng khối lượng nhiệt chuẩn phòng thí nghiệm cho N₂, khí nén, biogas', tier: 'Premium' },
  { modelCode: 'PF3A703H', seriesName: 'PF3A7H', variantLabel: '100–3000 L/min · Khí nén', deviceId: 'thermal-mass-flowmeter', brandId: 'smc', voltage: '12–24VDC', protocolOrSignal: '4–20mA / PNP', ipRating: 'IP65', certifications: ['CE', 'UL'], keySpecs: 'Cảm biến lưu lượng khí nén hiển thị 3 màu trực quan ngay đường cấp máy', tier: 'Standard' },
  { modelCode: 'SFAM-62-1000L', seriesName: 'SFAM', variantLabel: '1000 L/min · LCD · IO-Link', deviceId: 'thermal-mass-flowmeter', brandId: 'festo', voltage: '15–30VDC', protocolOrSignal: '4–20mA / IO-Link', ipRating: 'IP65', certifications: ['CE', 'UL', 'IO-Link'], keySpecs: 'Mô-đun đo lưu lượng ghép trực tiếp trên cụm FRL MS6 của Festo', tier: 'Premium' },
  { modelCode: 'FD-Q20C', seriesName: 'FD-Q Series', variantLabel: 'Clamp-on · DN20 · Không cắt ống', deviceId: 'thermal-mass-flowmeter', brandId: 'keyence', voltage: '20–30VDC', protocolOrSignal: '4–20mA / IO-Link', ipRating: 'IP65 / IP67', certifications: ['CE', 'UL', 'IO-Link'], keySpecs: 'Cảm biến lưu lượng kẹp ngoài không cần cắt ống, giám sát khí/lỏng tức thì', tier: 'Premium' },

  // planetary-gearbox (5)
  { modelCode: 'PS.F322', seriesName: 'PS.F', variantLabel: 'Ratio 10:1 · ≤3 arcmin · IP65', deviceId: 'planetary-gearbox', brandId: 'sew', voltage: 'Servo Coupled', protocolOrSignal: 'Mechanical', ipRating: 'IP65', certifications: ['CE', 'ISO 9409'], keySpecs: 'Hộp giảm tốc hành tinh độ rơ cực thấp cho servo công suất trung bình', tier: 'Premium' },
  { modelCode: 'GTE080-NN1', seriesName: 'GTE Economy', variantLabel: 'Ø80 · Ratio 5:1 · ≤8 arcmin', deviceId: 'planetary-gearbox', brandId: 'bosch-rexroth', voltage: 'Servo Coupled', protocolOrSignal: 'Mechanical', ipRating: 'IP65', certifications: ['CE', 'ISO 9409'], keySpecs: 'Hộp số hành tinh đồng trục Bosch Rexroth chuyên dụng cho trục tuyến tính', tier: 'Premium' },
  { modelCode: 'g700-P45', seriesName: 'g700-P', variantLabel: 'Ratio 7:1 · 45Nm · IP65', deviceId: 'planetary-gearbox', brandId: 'lenze', voltage: 'Servo Coupled', protocolOrSignal: 'Mechanical', ipRating: 'IP65', certifications: ['CE', 'UL'], keySpecs: 'Hộp giảm tốc hành tinh độ ồn thấp ghép chuẩn motor servo Lenze MCS', tier: 'Standard' },
  { modelCode: 'VRSF-5B-400', seriesName: 'VRSF Shimpo', variantLabel: 'Ratio 5:1 · Frame 400W Servo', deviceId: 'planetary-gearbox', brandId: 'nidec', voltage: 'Servo Coupled', protocolOrSignal: 'Mechanical', ipRating: 'IP65', certifications: ['CE'], keySpecs: 'Hộp số hành tinh Nhật Bản bền bỉ rất phổ biến cho servo 400W–750W', tier: 'Standard' },
  { modelCode: 'PV060-005', seriesName: 'PV Stealth', variantLabel: '60mm · Ratio 5:1 · Bánh nghiêng', deviceId: 'planetary-gearbox', brandId: 'parker', voltage: 'Servo Coupled', protocolOrSignal: 'Mechanical', ipRating: 'IP65', certifications: ['CE'], keySpecs: 'Hộp số bánh răng nghiêng chạy siêu êm và tải trọng hướng kính cao', tier: 'Premium' },

  // hydraulic-power-unit (5)
  { modelCode: 'CytroBox 7.5kW', seriesName: 'CytroBox', variantLabel: '7.5kW · 315 bar · VFD Servo', deviceId: 'hydraulic-power-unit', brandId: 'bosch-rexroth', voltage: '400VAC 3P', protocolOrSignal: 'PROFINET / 4–20mA', ipRating: 'IP54', certifications: ['CE', 'ISO 4413'], keySpecs: 'Trạm nguồn thủy lực thông minh tích hợp biến tần tiết kiệm 80% điện năng', tier: 'Premium' },
  { modelCode: 'CDT3MP5', seriesName: 'CDT3 Cylinder', variantLabel: 'Xi-lanh thủy lực · 160 bar', deviceId: 'hydraulic-power-unit', brandId: 'bosch-rexroth', voltage: 'Hydraulic', protocolOrSignal: 'Hydraulic', ipRating: 'IP65', certifications: ['ISO 6020-2'], keySpecs: 'Xi-lanh thủy lực tie-rod công nghiệp tải nặng lắp chuẩn ISO', tier: 'Premium' },
  { modelCode: 'HPU-30L-210bar', seriesName: 'Compact HPU', variantLabel: '30L · 210 bar · 3.7kW', deviceId: 'hydraulic-power-unit', brandId: 'parker', voltage: '400VAC 3P', protocolOrSignal: 'Hydraulic / DO', ipRating: 'IP54', certifications: ['CE', 'ISO 4413'], keySpecs: 'Trạm nguồn thủy lực cỡ nhỏ tích hợp van tràn, đồng hồ áp & lọc hồi', tier: 'Standard' },
  { modelCode: '2H-63x250', seriesName: 'Series 2H', variantLabel: 'Ø63×250mm · 210 bar Heavy', deviceId: 'hydraulic-power-unit', brandId: 'parker', voltage: 'Hydraulic', protocolOrSignal: 'Hydraulic', ipRating: 'IP65', certifications: ['ISO 6020-1'], keySpecs: 'Xi-lanh thủy lực hạng nặng chịu xung áp cao cho máy ép & đúc', tier: 'Premium' },
  { modelCode: 'Vickers V10-HPU', seriesName: 'Vickers HPU', variantLabel: '60L · 160 bar · Bơm cánh gạt', deviceId: 'hydraulic-power-unit', brandId: 'eaton', voltage: '400VAC 3P', protocolOrSignal: 'Hydraulic / DO', ipRating: 'IP54', certifications: ['CE', 'ISO 4413'], keySpecs: 'Trạm nguồn thủy lực bơm cánh gạt độ ồn thấp dùng cho máy công cụ', tier: 'Standard' },

  // industrial-cables + 3 new cable brands (5 models each!)
  // LAPP (5)
  { modelCode: 'ÖLFLEX CLASSIC 110 CY 4G2.5', seriesName: 'ÖLFLEX 110 CY', variantLabel: '4G2.5mm² · Giáp EMC · PVC', deviceId: 'industrial-cables', brandId: 'lapp', voltage: '300/500V', protocolOrSignal: 'Power 3P / EMC', ipRating: 'IP67', certifications: ['CE', 'VDE', 'EMC'], keySpecs: 'Cáp điều khiển mềm 4 lõi 2.5mm² bọc lưới đồng chống nhiễu EMC', tier: 'Premium' },
  { modelCode: 'ÖLFLEX SERVO FD 796 CP', seriesName: 'ÖLFLEX SERVO FD', variantLabel: '4G1.5 + (2×0.75) · Xích kéo', deviceId: 'industrial-cables', brandId: 'lapp', voltage: '600/1000V', protocolOrSignal: 'Servo Power + Brake', ipRating: 'IP67', certifications: ['CE', 'UL', 'EMC'], keySpecs: 'Cáp Servo vỏ PUR chịu dầu chuyên xích kéo uốn gập tốc độ cao', tier: 'Premium' },
  { modelCode: 'ETHERLINE PN Cat.5e', seriesName: 'ETHERLINE PN', variantLabel: '4×AWG22 · PROFINET Type C', deviceId: 'industrial-cables', brandId: 'lapp', voltage: '100Mbps', protocolOrSignal: 'PROFINET / EtherCAT', ipRating: 'IP67', certifications: ['CE', 'UL', 'PROFINET'], keySpecs: 'Cáp Ethernet công nghiệp xanh lá chuyên chạy PROFINET trong xích kéo', tier: 'Premium' },
  { modelCode: 'UNITRONIC LiYCY 4x2x0.5', seriesName: 'UNITRONIC LiYCY', variantLabel: '4 cặp xoắn 0.5mm² · EMC', deviceId: 'industrial-cables', brandId: 'lapp', voltage: '250V', protocolOrSignal: '4–20mA / RS485', ipRating: 'IP65', certifications: ['CE', 'VDE', 'EMC'], keySpecs: 'Cáp tín hiệu xoắn đôi chống nhiễu cho cảm biến analog, encoder & RS485', tier: 'Premium' },
  { modelCode: 'SKINTOP MS-SC-M25', seriesName: 'SKINTOP MS-SC', variantLabel: 'M25 · Đồng mạ Niken · EMC', deviceId: 'cable-gland-duct', brandId: 'lapp', voltage: 'Cơ khí', protocolOrSignal: 'Shield 360° EMC', ipRating: 'IP68', certifications: ['CE', 'UL', 'IP68'], keySpecs: 'Ốc siết cáp đồng mạ niken tiếp đất lưới giáp EMC 360° cực kín', tier: 'Premium' },

  // HELUKABEL (5)
  { modelCode: 'JZ-500 CY 4G1.5', seriesName: 'JZ-500 CY', variantLabel: '4G1.5mm² · Đánh số · EMC', deviceId: 'industrial-cables', brandId: 'helukabel', voltage: '300/500V', protocolOrSignal: 'Power / Control EMC', ipRating: 'IP67', certifications: ['CE', 'VDE', 'EMC'], keySpecs: 'Cáp điều khiển bọc giáp đánh số lõi rõ nét dùng chuẩn tủ điện Đức', tier: 'Premium' },
  { modelCode: 'TOPFLEX-EMV-2YSLCYK-J 4G4', seriesName: 'TOPFLEX-EMV', variantLabel: '4G4mm² · Biến tần · Giáp kép', deviceId: 'industrial-cables', brandId: 'helukabel', voltage: '0.6/1kV', protocolOrSignal: 'VFD Power 3P', ipRating: 'IP67', certifications: ['CE', 'VDE', 'EMC'], keySpecs: 'Cáp biến tần bọc giáp kép (nhôm + lưới đồng) giảm tối đa nhiễu PWM', tier: 'Premium' },
  { modelCode: 'HELUCOM PROFINET Type C', seriesName: 'HELUCOM PN', variantLabel: '2×2×AWG22 · PUR Xích kéo', deviceId: 'industrial-cables', brandId: 'helukabel', voltage: '100Mbps', protocolOrSignal: 'PROFINET', ipRating: 'IP67', certifications: ['CE', 'UL', 'PROFINET'], keySpecs: 'Cáp mạng công nghiệp xanh lá vỏ PUR chống dầu cho máy móc tự động', tier: 'Premium' },
  { modelCode: 'TOPGEBER 512', seriesName: 'TOPGEBER', variantLabel: 'Cáp Encoder · Giáp kép PUR', deviceId: 'industrial-cables', brandId: 'helukabel', voltage: '30V', protocolOrSignal: 'Pulse/Encoder', ipRating: 'IP67', certifications: ['CE', 'UL', 'EMC'], keySpecs: 'Cáp phản hồi encoder chuyên chạy xích kéo Siemens/Heidenhain', tier: 'Premium' },
  { modelCode: 'HELUTOP HT-MS-EMC M25', seriesName: 'HELUTOP HT-MS', variantLabel: 'M25 · EMC · IP68', deviceId: 'cable-gland-duct', brandId: 'helukabel', voltage: 'Cơ khí', protocolOrSignal: 'Shield 360° EMC', ipRating: 'IP68', certifications: ['CE', 'UL', 'IP68'], keySpecs: 'Ốc siết cáp EMC đồng thau chống nhiễu & chống nước IP68', tier: 'Premium' },

  // igus (5)
  { modelCode: 'CF31.15.04 chainflex Servo', seriesName: 'chainflex CF31', variantLabel: '4G1.5mm² · 10M chu kỳ uốn', deviceId: 'industrial-cables', brandId: 'igus', voltage: '600/1000V', protocolOrSignal: 'Servo Power EMC', ipRating: 'IP67', certifications: ['CE', 'UL', 'EMC'], keySpecs: 'Cáp động lực chống gập xích kéo bảo hành 4 năm / 10 triệu chu kỳ', tier: 'Premium' },
  { modelCode: 'CFBUS.LB.060 PROFINET', seriesName: 'chainflex CFBUS', variantLabel: 'PROFINET Cat.5e · TPE', deviceId: 'industrial-cables', brandId: 'igus', voltage: '100Mbps', protocolOrSignal: 'PROFINET / EtherCAT', ipRating: 'IP67', certifications: ['CE', 'UL', 'PROFINET'], keySpecs: 'Cáp mạng robot & xích kéo siêu bền bán kính uốn chỉ 7.5×D', tier: 'Premium' },
  { modelCode: 'CF9.07.05 Control', seriesName: 'chainflex CF9', variantLabel: '5G0.75mm² · TPE chịu dầu', deviceId: 'industrial-cables', brandId: 'igus', voltage: '300/500V', protocolOrSignal: 'DI / DO / 24VDC', ipRating: 'IP67', certifications: ['CE', 'UL'], keySpecs: 'Cáp điều khiển mềm chuyên dụng cho xích dẫn cáp e-chain tốc độ cao', tier: 'Premium' },
  { modelCode: 'E4.1 e-chain Drag Chain', seriesName: 'E4.1 Series', variantLabel: 'Xích dẫn cáp nhựa kỹ thuật', deviceId: 'cable-gland-duct', brandId: 'igus', voltage: 'Cơ khí', protocolOrSignal: 'Cable Carrier', ipRating: 'IP54', certifications: ['CE', 'IPA Cleanroom'], keySpecs: 'Xích dẫn cáp tự hỗ trợ hành trình dài bảo vệ cáp servo/khí nén khỏi gập gãy', tier: 'Premium' },
  { modelCode: 'drylin E SAW-1040', seriesName: 'drylin E', variantLabel: 'Trục tuyến tính dây đai · NEMA', deviceId: 'electric-actuator', brandId: 'igus', voltage: '24/48VDC', protocolOrSignal: 'Servo / Stepper', ipRating: 'IP54', certifications: ['CE', 'RoHS'], keySpecs: 'Xi-lanh trượt tuyến tính dẫn hướng nhựa tự bôi trơn không cần tra mỡ', tier: 'Premium' },
];

for (const nm of NEW_MODELS) addModel(nm);

fs.writeFileSync(GALLERY_PATH, JSON.stringify(gallery, null, 2) + '\n', 'utf8');
fs.writeFileSync(CATALOG_PATH, JSON.stringify(catalog, null, 2) + '\n', 'utf8');

const byBrand = new Map(gallery.brands.map((b) => [b.id, 0]));
const byDev = new Map(gallery.devices.map((d) => [d.id, 0]));
for (const m of catalog.models) {
  byBrand.set(m.brandId, (byBrand.get(m.brandId) || 0) + 1);
  byDev.set(m.deviceId, (byDev.get(m.deviceId) || 0) + 1);
}
const lowBrands = [...byBrand.entries()].filter(([, c]) => c < 5);
const lowDevs = [...byDev.entries()].filter(([, c]) => c < 5);

console.log(
  `Done! brands=${gallery.brands.length} (added=${addedBrands}), devices=${gallery.devices.length}, models=${catalog.models.length} (added=${addedModels}, skippedDup=${skippedDup})`,
);
console.log('Low brands (<5):', lowBrands.length, lowBrands);
console.log('Low devices (<5):', lowDevs.length, lowDevs);
