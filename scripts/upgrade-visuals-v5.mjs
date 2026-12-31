import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');

const WIKI_DIR = path.join(ROOT, 'public', 'uploads', 'wiki');
const GALLERY_PATH = path.join(ROOT, 'public', 'data', 'gallery-data.json');

fs.mkdirSync(WIKI_DIR, { recursive: true });

// Shared studio lighting gradients & soft ground shadow (360x260 catalog frame)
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
    <linearGradient id="screen" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#0f172a"/>
      <stop offset="100%" stop-color="#1e293b"/>
    </linearGradient>
    <linearGradient id="glass" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#e0f2fe" stop-opacity="0.85"/>
      <stop offset="50%" stop-color="#ffffff" stop-opacity="0.35"/>
      <stop offset="100%" stop-color="#93c5fd" stop-opacity="0.5"/>
    </linearGradient>
  </defs>`;

const studio = (body, rx = 118, cy = 224) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 260" fill="none">
  ${DEFS}
  <rect width="360" height="260" rx="12" fill="url(#bg)"/>
  <ellipse cx="180" cy="${cy}" rx="${rx}" ry="14" fill="url(#shadow)"/>
  ${body}
</svg>`;

const STUDIO_SVGS = {
  'remote-io': studio(`
    <rect x="46" y="122" width="268" height="16" rx="2" fill="url(#metalLight)" stroke="#64748b" stroke-width="0.8"/>
    <!-- Bus coupler -->
    <rect x="64" y="64" width="60" height="136" rx="5" fill="url(#metalDark)" stroke="#0f172a" stroke-width="1.4"/>
    <rect x="72" y="74" width="44" height="32" rx="3" fill="url(#screen)"/>
    <circle cx="80" cy="84" r="2.6" fill="#22c55e"/><circle cx="92" cy="84" r="2.6" fill="#22c55e"/>
    <circle cx="104" cy="84" r="2.6" fill="#f59e0b"/><circle cx="80" cy="96" r="2.6" fill="#22c55e"/>
    <text x="94" y="99" font-size="6.5" font-family="monospace" fill="#94a3b8">BF/SF</text>
    <rect x="73" y="156" width="18" height="20" rx="2" fill="#0f172a" stroke="#64748b" stroke-width="1"/>
    <rect x="97" y="156" width="18" height="20" rx="2" fill="#0f172a" stroke="#64748b" stroke-width="1"/>
    <text x="94" y="140" text-anchor="middle" font-size="7" font-family="monospace" fill="#cbd5e1">RIO PN</text>
    <!-- 5 Slice I/O Modules -->
    ${[129, 163, 197, 231, 265].map((x, idx) => `
      <rect x="${x}" y="64" width="30" height="136" rx="3" fill="url(#housingWhite)" stroke="#94a3b8" stroke-width="1"/>
      <rect x="${x + 4}" y="70" width="22" height="18" rx="2" fill="${idx < 3 ? '#10b981' : idx === 3 ? '#0284c7' : '#f59e0b'}" fill-opacity="0.18"/>
      ${[76, 82, 92, 98].map((y) => `<circle cx="${x + 11}" cy="${y}" r="1.8" fill="#16a34a"/><circle cx="${x + 19}" cy="${y}" r="1.8" fill="${idx % 2 === 0 ? '#16a34a' : '#cbd5e1'}"/>`).join('')}
      <rect x="${x + 5}" y="114" width="20" height="72" rx="2" fill="#22c55e" fill-opacity="0.22" stroke="#15803d" stroke-width="0.9"/>
      ${[122, 132, 142, 152, 162, 172].map((y) => `<circle cx="${x + 10}" cy="${y}" r="2" fill="#1e293b"/><circle cx="${x + 20}" cy="${y}" r="2" fill="#1e293b"/>`).join('')}
    `).join('')}
  `, 132),

  'vibrating-fork-level': studio(`
    <!-- Twin stainless steel tuning fork tines -->
    <rect x="158" y="138" width="12" height="74" rx="5" fill="url(#metalCyl)" stroke="#475569" stroke-width="1"/>
    <rect x="190" y="138" width="12" height="74" rx="5" fill="url(#metalCyl)" stroke="#475569" stroke-width="1"/>
    <path d="M158 144 Q180 128 202 144" fill="url(#metalCyl)" stroke="#475569" stroke-width="1"/>
    <!-- Hex process connection G1 -->
    <rect x="148" y="112" width="64" height="22" rx="3" fill="url(#metalLight)" stroke="#475569" stroke-width="1.2"/>
    <line x1="168" y1="112" x2="168" y2="134" stroke="#64748b" stroke-width="1"/>
    <line x1="192" y1="112" x2="192" y2="134" stroke="#64748b" stroke-width="1"/>
    <rect x="154" y="134" width="52" height="10" rx="1" fill="url(#metalCyl)" stroke="#64748b" stroke-width="0.8"/>
    <!-- Blue anodized IP67 housing head -->
    <rect x="140" y="54" width="80" height="58" rx="9" fill="url(#blueAnod)" stroke="#0c4a6e" stroke-width="1.4"/>
    <ellipse cx="180" cy="54" rx="40" ry="7" fill="#38bdf8" stroke="#0c4a6e" stroke-width="1"/>
    <circle cx="180" cy="83" r="16" fill="url(#screen)" stroke="#bae6fd" stroke-width="1.2"/>
    <circle cx="180" cy="83" r="5" fill="#22c55e"/>
    <!-- M12 side connector -->
    <rect x="220" y="75" width="24" height="16" rx="3" fill="url(#metalCyl)" stroke="#475569" stroke-width="1"/>
    <rect x="244" y="77" width="8" height="12" rx="1" fill="#0f172a"/>
  `, 84),

  'control-transformer': studio(`
    <!-- Mounting steel feet -->
    <rect x="92" y="192" width="176" height="14" rx="3" fill="url(#metalDark)" stroke="#0f172a" stroke-width="1.2"/>
    <circle cx="108" cy="199" r="3.5" fill="#cbd5e1"/><circle cx="252" cy="199" r="3.5" fill="#cbd5e1"/>
    <!-- Laminated EI steel core -->
    <rect x="108" y="68" width="144" height="126" rx="5" fill="url(#metalLight)" stroke="#475569" stroke-width="1.6"/>
    ${[78, 88, 98, 108, 118, 128, 138, 148, 158, 168, 178].map((y) => `<line x1="112" y1="${y}" x2="248" y2="${y}" stroke="#64748b" stroke-opacity="0.35" stroke-width="1"/>`).join('')}
    <!-- Copper coil window -->
    <rect x="132" y="88" width="96" height="86" rx="6" fill="url(#copper)" stroke="#7c2d12" stroke-width="1.2"/>
    <rect x="142" y="96" width="76" height="70" rx="3" fill="#fff7ed" fill-opacity="0.18"/>
    <text x="180" y="128" text-anchor="middle" font-size="9" font-weight="700" font-family="monospace" fill="#431407">400V / 24VAC</text>
    <text x="180" y="142" text-anchor="middle" font-size="8" font-family="monospace" fill="#7c2d12">500 VA · 50Hz</text>
    <!-- Top insulated terminal block -->
    <rect x="114" y="42" width="132" height="28" rx="4" fill="url(#metalDark)" stroke="#0f172a" stroke-width="1.2"/>
    ${[132, 156, 180, 204, 228].map((cx) => `<circle cx="${cx}" cy="56" r="5.5" fill="url(#metalLight)" stroke="#0f172a" stroke-width="1"/>`).join('')}
    <line x1="144" y1="42" x2="144" y2="70" stroke="#64748b" stroke-width="1"/>
    <line x1="168" y1="42" x2="168" y2="70" stroke="#64748b" stroke-width="1"/>
    <line x1="192" y1="42" x2="192" y2="70" stroke="#64748b" stroke-width="1"/>
    <line x1="216" y1="42" x2="216" y2="70" stroke="#64748b" stroke-width="1"/>
  `, 108),

  'power-meter': studio(`
    <!-- Outer bezel 96x96 -->
    <rect x="98" y="42" width="164" height="164" rx="12" fill="url(#metalDark)" stroke="#0f172a" stroke-width="2"/>
    <rect x="108" y="52" width="144" height="144" rx="8" fill="#1e293b" stroke="#475569" stroke-width="1"/>
    <!-- Backlit LCD -->
    <rect x="122" y="68" width="116" height="82" rx="5" fill="#0b1f33" stroke="#38bdf8" stroke-width="1.4"/>
    <text x="132" y="88" font-size="11" font-weight="700" font-family="monospace" fill="#38bdf8">L1  230.4 V</text>
    <text x="132" y="106" font-size="11" font-weight="700" font-family="monospace" fill="#38bdf8">L2  229.8 V</text>
    <text x="132" y="124" font-size="11" font-weight="700" font-family="monospace" fill="#38bdf8">L3  230.1 V</text>
    <text x="132" y="142" font-size="9" font-family="monospace" fill="#4ade80">48.2 kW · cosφ 0.96</text>
    <!-- Buttons -->
    ${[132, 162, 192, 222].map((cx) => `<rect x="${cx - 10}" y="164" width="20" height="14" rx="3" fill="url(#metalLight)" stroke="#0f172a" stroke-width="1"/>`).join('')}
    <circle cx="132" cy="187" r="2.2" fill="#22c55e"/><circle cx="144" cy="187" r="2.2" fill="#eab308"/>
    <text x="232" y="189" text-anchor="end" font-size="6.5" font-family="monospace" fill="#94a3b8">RS485/LAN</text>
  `, 96),

  'overload-relay': studio(`
    <!-- 3 copper top stab prongs -->
    ${[146, 180, 214].map((x) => `<rect x="${x - 5}" y="38" width="10" height="32" rx="2" fill="url(#copper)" stroke="#7c2d12" stroke-width="1"/>`).join('')}
    <!-- Main body -->
    <rect x="116" y="66" width="128" height="132" rx="8" fill="url(#metalDark)" stroke="#0f172a" stroke-width="1.8"/>
    <rect x="126" y="76" width="108" height="92" rx="5" fill="#1e293b" stroke="#475569" stroke-width="1"/>
    <!-- Transparent cover & rotary amperage dial -->
    <rect x="134" y="86" width="48" height="58" rx="4" fill="url(#glass)" stroke="#94a3b8" stroke-width="1"/>
    <circle cx="158" cy="115" r="16" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>
    <line x1="158" y1="115" x2="167" y2="105" stroke="#dc2626" stroke-width="2.2" stroke-linecap="round"/>
    <text x="158" y="139" text-anchor="middle" font-size="6.5" font-family="monospace" fill="#0f172a">12–18 A</text>
    <!-- Blue RESET & Red STOP buttons -->
    <rect x="192" y="90" width="32" height="22" rx="3" fill="#2563eb" stroke="#1e3a8a" stroke-width="1.2"/>
    <text x="208" y="104" text-anchor="middle" font-size="6.5" font-weight="700" font-family="sans-serif" fill="#ffffff">RESET</text>
    <rect x="192" y="120" width="32" height="22" rx="3" fill="#dc2626" stroke="#7f1d1d" stroke-width="1.2"/>
    <text x="208" y="134" text-anchor="middle" font-size="6.5" font-weight="700" font-family="sans-serif" fill="#ffffff">STOP</text>
    <!-- Bottom terminals T1 T2 T3 + 95-96-97-98 -->
    ${[136, 158, 180, 202, 224].map((cx) => `<circle cx="${cx}" cy="183" r="6" fill="url(#metalLight)" stroke="#0f172a" stroke-width="1.2"/>`).join('')}
  `, 88),

  'stepper-drive': studio(`
    <!-- Closed-loop stepper driver box (left) -->
    <rect x="64" y="56" width="88" height="146" rx="6" fill="url(#metalDark)" stroke="#0f172a" stroke-width="1.6"/>
    ${[72, 82, 92, 102, 112, 122].map((y) => `<line x1="72" y1="${y}" x2="102" y2="${y}" stroke="#64748b" stroke-width="2"/>`).join('')}
    <rect x="114" y="76" width="28" height="58" rx="3" fill="#16a34a" fill-opacity="0.22" stroke="#15803d" stroke-width="1"/>
    <circle cx="122" cy="148" r="3" fill="#22c55e"/><circle cx="134" cy="148" r="3" fill="#ef4444"/>
    <rect x="74" y="164" width="68" height="24" rx="2" fill="#22c55e" fill-opacity="0.3" stroke="#15803d" stroke-width="1"/>
    <text x="108" y="196" text-anchor="middle" font-size="6.5" font-family="monospace" fill="#cbd5e1">STEP DRIVE</text>
    <!-- NEMA23 square hybrid stepper motor (right) -->
    <rect x="182" y="78" width="102" height="102" rx="6" fill="url(#metalDark)" stroke="#0f172a" stroke-width="1.6"/>
    <rect x="192" y="88" width="82" height="82" rx="4" fill="url(#metalLight)" fill-opacity="0.16"/>
    <circle cx="233" cy="129" r="30" fill="url(#metalLight)" stroke="#334155" stroke-width="1.5"/>
    <circle cx="233" cy="129" r="10" fill="url(#metalCyl)" stroke="#1e293b" stroke-width="1.5"/>
    ${[[194, 90], [272, 90], [194, 168], [272, 168]].map(([cx, cy]) => `<circle cx="${cx}" cy="${cy}" r="4.5" fill="#cbd5e1" stroke="#334155" stroke-width="1"/>`).join('')}
    <rect x="284" y="114" width="24" height="30" rx="3" fill="#1e293b"/>
    <path d="M152 130 C166 130 166 129 182 129" stroke="#334155" stroke-width="3" stroke-dasharray="4 2"/>
  `, 124),

  'braking-resistor': studio(`
    <!-- Perforated anodized aluminum chassis -->
    <rect x="64" y="84" width="232" height="106" rx="8" fill="url(#metalLight)" stroke="#475569" stroke-width="1.8"/>
    <rect x="52" y="164" width="20" height="26" rx="3" fill="url(#metalDark)"/>
    <rect x="288" y="164" width="20" height="26" rx="3" fill="url(#metalDark)"/>
    <!-- Cooling fin / louver slots -->
    ${[98, 114, 130, 146, 162].map((y) => `<rect x="82" y="${y}" width="166" height="8" rx="3" fill="#334155" fill-opacity="0.82"/>`).join('')}
    <!-- Ceramic core hint & rating label -->
    <rect x="256" y="98" width="28" height="72" rx="4" fill="#1e293b"/>
    <circle cx="270" cy="118" r="6" fill="url(#copper)" stroke="#0f172a" stroke-width="1"/>
    <circle cx="270" cy="150" r="6" fill="url(#copper)" stroke="#0f172a" stroke-width="1"/>
    <rect x="114" y="192" width="132" height="16" rx="3" fill="#facc15" stroke="#a16207" stroke-width="1"/>
    <text x="180" y="203" text-anchor="middle" font-size="7.5" font-weight="700" font-family="monospace" fill="#1e293b">⚠ HOT · 100Ω 2kW</text>
  `, 132),

  'emc-filter': studio(`
    <!-- Brushed aluminum book-style EMC filter chassis -->
    <rect x="92" y="48" width="176" height="160" rx="8" fill="url(#metalLight)" stroke="#475569" stroke-width="1.8"/>
    <rect x="104" y="60" width="152" height="136" rx="4" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>
    <!-- Mounting ears -->
    <rect x="78" y="62" width="14" height="22" rx="3" fill="url(#metalDark)"/>
    <rect x="78" y="172" width="14" height="22" rx="3" fill="url(#metalDark)"/>
    <rect x="268" y="62" width="14" height="22" rx="3" fill="url(#metalDark)"/>
    <rect x="268" y="172" width="14" height="22" rx="3" fill="url(#metalDark)"/>
    <!-- Top LINE terminals L1 L2 L3 -->
    <rect x="118" y="40" width="124" height="22" rx="3" fill="url(#metalDark)"/>
    ${[138, 180, 222].map((cx) => `<circle cx="${cx}" cy="51" r="5" fill="url(#metalLight)"/>`).join('')}
    <!-- Filter diagram badge -->
    <rect x="122" y="88" width="116" height="62" rx="4" fill="url(#screen)"/>
    <path d="M138 119 h14 c4-12 10-12 14 0 c4-12 10-12 14 0 h14 c4 12 10 12 14 0 h14" stroke="#38bdf8" stroke-width="2.2" stroke-linecap="round"/>
    <text x="180" y="139" text-anchor="middle" font-size="8" font-family="monospace" fill="#cbd5e1">3-PHASE EMC FILTER</text>
    <!-- Bottom LOAD + PE -->
    <rect x="118" y="194" width="124" height="22" rx="3" fill="url(#metalDark)"/>
    <circle cx="138" cy="205" r="5" fill="url(#metalLight)"/>
    <circle cx="180" cy="205" r="5" fill="url(#metalLight)"/>
    <circle cx="222" cy="205" r="5" fill="#facc15" stroke="#16a34a" stroke-width="1.5"/>
  `, 108),

  'bldc-drive': studio(`
    <!-- Compact BLDC controller box -->
    <rect x="64" y="68" width="92" height="126" rx="6" fill="url(#metalDark)" stroke="#0f172a" stroke-width="1.6"/>
    <rect x="78" y="84" width="64" height="26" rx="3" fill="url(#screen)"/>
    <text x="110" y="101" text-anchor="middle" font-size="10" font-weight="700" font-family="monospace" fill="#4ade80">3000 RPM</text>
    <circle cx="110" cy="132" r="11" fill="url(#metalLight)" stroke="#0f172a" stroke-width="1.2"/>
    <line x1="110" y1="132" x2="117" y2="126" stroke="#dc2626" stroke-width="2"/>
    <text x="110" y="176" text-anchor="middle" font-size="7" font-family="monospace" fill="#cbd5e1">24/48V BLDC</text>
    <!-- Cylindrical brushless DC motor -->
    <rect x="190" y="86" width="92" height="86" rx="10" fill="url(#metalCyl)" stroke="#334155" stroke-width="1.6"/>
    <rect x="278" y="114" width="34" height="30" rx="3" fill="url(#metalLight)" stroke="#475569" stroke-width="1.2"/>
    <rect x="200" y="76" width="24" height="12" rx="2" fill="#0f172a"/>
    <line x1="210" y1="86" x2="210" y2="172" stroke="#475569" stroke-width="1" stroke-opacity="0.4"/>
    <line x1="264" y1="86" x2="264" y2="172" stroke="#475569" stroke-width="1" stroke-opacity="0.4"/>
    <path d="M156 140 C172 140 172 128 190 128" stroke="#0284c7" stroke-width="3"/>
  `, 124),

  'magnetic-cylinder-switch': studio(`
    <!-- Pneumatic aluminum cylinder extrusion profile background hint -->
    <rect x="52" y="102" width="256" height="68" rx="6" fill="url(#metalLight)" stroke="#64748b" stroke-width="1.5"/>
    <rect x="52" y="122" width="256" height="12" fill="#334155" fill-opacity="0.35"/>
    <!-- T-slot magnetic Reed/Hall sensor mounted inside groove -->
    <rect x="128" y="118" width="96" height="20" rx="4" fill="url(#metalDark)" stroke="#0f172a" stroke-width="1.4"/>
    <circle cx="154" cy="128" r="4" fill="#ef4444"/>
    <circle cx="154" cy="128" r="8" fill="#ef4444" fill-opacity="0.22"/>
    <rect x="172" y="124" width="36" height="8" rx="2" fill="#38bdf8" fill-opacity="0.7"/>
    <!-- Black cable leading to M8 connector -->
    <path d="M224 128 C258 128 268 128 268 176" stroke="#0f172a" stroke-width="4" stroke-linecap="round"/>
    <rect x="258" y="176" width="20" height="32" rx="4" fill="url(#metalDark)" stroke="#0f172a" stroke-width="1"/>
    <rect x="262" y="206" width="12" height="10" rx="1" fill="url(#metalCyl)"/>
  `, 112),

  'fiber-optic-sensor': studio(`
    <!-- DIN-rail digital fiber amplifier -->
    <rect x="92" y="58" width="54" height="146" rx="5" fill="url(#metalDark)" stroke="#0f172a" stroke-width="1.6"/>
    <rect x="100" y="72" width="38" height="36" rx="3" fill="url(#screen)"/>
    <text x="119" y="88" text-anchor="middle" font-size="9" font-weight="700" font-family="monospace" fill="#ef4444">4020</text>
    <text x="119" y="101" text-anchor="middle" font-size="9" font-weight="700" font-family="monospace" fill="#22c55e">1850</text>
    <rect x="104" y="120" width="12" height="10" rx="2" fill="#475569"/>
    <rect x="122" y="120" width="12" height="10" rx="2" fill="#475569"/>
    <circle cx="119" cy="148" r="4" fill="#f97316"/>
    <!-- Twin fiber cables curving to M4 threaded sensing head -->
    <path d="M146 164 C210 164 218 118 256 118" stroke="#1e293b" stroke-width="4" fill="none"/>
    <path d="M146 176 C216 176 226 130 256 130" stroke="#475569" stroke-width="4" fill="none"/>
    <!-- M4/M6 stainless optical head -->
    <rect x="252" y="106" width="44" height="34" rx="4" fill="url(#metalCyl)" stroke="#334155" stroke-width="1.2"/>
    <circle cx="296" cy="118" r="4" fill="#ef4444"/>
    <line x1="300" y1="118" x2="328" y2="118" stroke="#ef4444" stroke-width="1.8" stroke-dasharray="4 3"/>
  `, 112),

  'laser-distance-sensor': studio(`
    <!-- Compact red/black industrial IP67 laser ToF housing -->
    <rect x="92" y="68" width="106" height="118" rx="10" fill="url(#metalDark)" stroke="#0f172a" stroke-width="1.8"/>
    <rect x="102" y="78" width="86" height="98" rx="6" fill="#1e293b"/>
    <!-- Twin optical lenses (emitter & receiver) -->
    <rect x="190" y="88" width="16" height="78" rx="3" fill="#0f172a" stroke="#475569" stroke-width="1"/>
    <circle cx="198" cy="108" r="10" fill="#7f1d1d" stroke="#ef4444" stroke-width="1.5"/>
    <circle cx="198" cy="144" r="11" fill="#0c4a6e" stroke="#38bdf8" stroke-width="1.5"/>
    <!-- OLED readout -->
    <rect x="112" y="96" width="66" height="36" rx="4" fill="url(#screen)" stroke="#475569" stroke-width="1"/>
    <text x="145" y="118" text-anchor="middle" font-size="11" font-weight="700" font-family="monospace" fill="#4ade80">1425 mm</text>
    <!-- Laser beam to target -->
    <line x1="206" y1="108" x2="294" y2="108" stroke="#ef4444" stroke-width="2.2"/>
    <rect x="294" y="82" width="10" height="84" rx="2" fill="url(#metalLight)" stroke="#64748b" stroke-width="1"/>
    <circle cx="294" cy="108" r="5" fill="#ef4444" fill-opacity="0.45"/>
    <!-- M12 bottom connector -->
    <rect x="134" y="186" width="22" height="24" rx="3" fill="url(#metalCyl)" stroke="#334155" stroke-width="1"/>
  `, 104),

  'vision-camera': studio(`
    <!-- Smart machine vision camera anodized body -->
    <rect x="90" y="72" width="132" height="106" rx="10" fill="url(#metalDark)" stroke="#0f172a" stroke-width="1.8"/>
    <rect x="104" y="86" width="76" height="78" rx="6" fill="#1e293b" stroke="#475569" stroke-width="1"/>
    <circle cx="116" cy="100" r="3" fill="#22c55e"/><circle cx="128" cy="100" r="3" fill="#38bdf8"/>
    <text x="142" y="132" text-anchor="middle" font-size="8.5" font-weight="700" font-family="monospace" fill="#cbd5e1">VISION AI</text>
    <!-- Integrated ring LED light + lens -->
    <rect x="222" y="66" width="38" height="118" rx="6" fill="url(#metalLight)" stroke="#475569" stroke-width="1.4"/>
    <rect x="258" y="82" width="18" height="86" rx="4" fill="url(#screen)" stroke="#334155" stroke-width="1.2"/>
    <ellipse cx="276" cy="125" rx="7" ry="30" fill="#0ea5e9" fill-opacity="0.35" stroke="#38bdf8" stroke-width="1.5"/>
    ${[84, 100, 150, 166].map((y) => `<circle cx="242" cy="${y}" r="3.5" fill="#fef08a"/>`).join('')}
    <!-- Rear M12 Ethernet & I/O connectors -->
    <rect x="74" y="96" width="16" height="20" rx="2" fill="url(#metalCyl)"/>
    <rect x="74" y="132" width="16" height="20" rx="2" fill="url(#metalCyl)"/>
  `, 104),

  'pressure-tx': studio(`
    <!-- Cylindrical stainless steel process transmitter -->
    <rect x="146" y="72" width="68" height="100" rx="8" fill="url(#metalCyl)" stroke="#334155" stroke-width="1.6"/>
    <!-- Digital pressure display head (tilted industrial look) -->
    <rect x="134" y="42" width="92" height="50" rx="7" fill="url(#metalDark)" stroke="#0f172a" stroke-width="1.6"/>
    <rect x="146" y="51" width="68" height="32" rx="4" fill="url(#screen)" stroke="#475569" stroke-width="1"/>
    <text x="180" y="72" text-anchor="middle" font-size="12" font-weight="700" font-family="monospace" fill="#ef4444">6.42 bar</text>
    <!-- Hex wrench flat -->
    <rect x="148" y="172" width="64" height="18" rx="2" fill="url(#metalLight)" stroke="#475569" stroke-width="1.2"/>
    <!-- G1/2 threaded port -->
    <rect x="160" y="190" width="40" height="24" rx="2" fill="url(#metalCyl)" stroke="#475569" stroke-width="1"/>
    ${[196, 202, 208].map((y) => `<line x1="160" y1="${y}" x2="200" y2="${y}" stroke="#475569" stroke-width="1"/>`).join('')}
    <!-- M12 connector -->
    <rect x="226" y="60" width="22" height="14" rx="3" fill="url(#metalCyl)" stroke="#334155" stroke-width="1"/>
  `, 72),

  'ph-conductivity': studio(`
    <!-- Field analyzer transmitter housing -->
    <rect x="66" y="56" width="122" height="118" rx="10" fill="url(#housingGrey)" stroke="#475569" stroke-width="1.6"/>
    <rect x="80" y="70" width="94" height="58" rx="5" fill="url(#screen)" stroke="#0284c7" stroke-width="1.4"/>
    <text x="127" y="99" text-anchor="middle" font-size="16" font-weight="700" font-family="monospace" fill="#38bdf8">7.02 pH</text>
    <text x="127" y="116" text-anchor="middle" font-size="8.5" font-family="monospace" fill="#94a3b8">25.1 °C · 4–20mA</text>
    ${[96, 118, 140, 160].map((cx) => `<circle cx="${cx}" cy="148" r="7" fill="url(#metalLight)" stroke="#64748b" stroke-width="1"/>`).join('')}
    <!-- Signal cable to industrial pH probe -->
    <path d="M127 174 C127 210 250 210 250 184" stroke="#0f172a" stroke-width="3.5" fill="none"/>
    <!-- Stainless/glass process pH electrode -->
    <rect x="236" y="54" width="28" height="118" rx="4" fill="url(#metalCyl)" stroke="#334155" stroke-width="1.2"/>
    <rect x="240" y="172" width="20" height="22" rx="8" fill="url(#glass)" stroke="#0284c7" stroke-width="1.2"/>
    <rect x="230" y="120" width="40" height="14" rx="2" fill="url(#blueAnod)"/>
  `, 112),

  'dew-point-sensor': studio(`
    <!-- Compact cylindrical dew point transmitter with sintered filter -->
    <rect x="78" y="92" width="114" height="72" rx="10" fill="url(#metalCyl)" stroke="#334155" stroke-width="1.6"/>
    <rect x="92" y="108" width="60" height="38" rx="4" fill="url(#screen)"/>
    <text x="122" y="126" text-anchor="middle" font-size="11" font-weight="700" font-family="monospace" fill="#38bdf8">-42°C</text>
    <text x="122" y="139" text-anchor="middle" font-size="7" font-family="monospace" fill="#94a3b8">Td dp</text>
    <!-- Hex nut G1/2 -->
    <rect x="192" y="98" width="26" height="60" rx="3" fill="url(#metalLight)" stroke="#475569" stroke-width="1.4"/>
    <!-- Sintered stainless steel porous filter tip -->
    <rect x="218" y="108" width="70" height="40" rx="6" fill="url(#metalLight)" stroke="#64748b" stroke-width="1.4"/>
    ${[228, 238, 248, 258, 268, 278].map((x) => `<line x1="${x}" y1="112" x2="${x}" y2="144" stroke="#64748b" stroke-opacity="0.4" stroke-width="1"/>`).join('')}
    <!-- M12 plug -->
    <rect x="52" y="118" width="26" height="20" rx="3" fill="url(#metalDark)"/>
  `, 112),

  'humidity-transmitter': studio(`
    <!-- Duct/wall mount industrial RH/T transmitter -->
    <rect x="78" y="68" width="112" height="122" rx="10" fill="url(#housingWhite)" stroke="#64748b" stroke-width="1.6"/>
    <rect x="92" y="84" width="84" height="54" rx="5" fill="url(#screen)" stroke="#0e7490" stroke-width="1.2"/>
    <text x="134" y="106" text-anchor="middle" font-size="12" font-weight="700" font-family="monospace" fill="#38bdf8">54.2 %RH</text>
    <text x="134" y="126" text-anchor="middle" font-size="10" font-weight="700" font-family="monospace" fill="#4ade80">24.8 °C</text>
    <circle cx="114" cy="160" r="3" fill="#16a34a"/>
    <text x="126" y="163" font-size="7.5" font-family="monospace" fill="#475569">4–20mA / RS485</text>
    <!-- Stainless steel sensing probe extending right -->
    <rect x="190" y="116" width="84" height="22" rx="4" fill="url(#metalCyl)" stroke="#475569" stroke-width="1.2"/>
    <rect x="268" y="114" width="26" height="26" rx="5" fill="url(#metalLight)" stroke="#475569" stroke-width="1.2"/>
    ${[120, 126, 132].map((y) => `<line x1="274" y1="${y}" x2="288" y2="${y}" stroke="#334155" stroke-width="1.2"/>`).join('')}
  `, 112),

  'valve-island': studio(`
    <!-- Fieldbus manifold base -->
    <rect x="52" y="148" width="256" height="44" rx="5" fill="url(#metalLight)" stroke="#475569" stroke-width="1.5"/>
    <!-- PROFINET / EtherCAT bus node on left -->
    <rect x="58" y="68" width="54" height="118" rx="5" fill="url(#blueAnod)" stroke="#0c4a6e" stroke-width="1.4"/>
    <circle cx="76" cy="88" r="3.5" fill="#22c55e"/><circle cx="94" cy="88" r="3.5" fill="#facc15"/>
    <rect x="70" y="108" width="30" height="22" rx="2" fill="#0f172a"/>
    <text x="85" y="156" text-anchor="middle" font-size="6.5" font-weight="700" font-family="monospace" fill="#ffffff">PN / IOL</text>
    <!-- 6 Pneumatic solenoid valve slices -->
    ${[116, 146, 176, 206, 236, 266].map((x) => `
      <rect x="${x}" y="72" width="26" height="82" rx="3" fill="url(#metalDark)" stroke="#0f172a" stroke-width="1"/>
      <rect x="${x + 5}" y="58" width="16" height="16" rx="2" fill="#2563eb" stroke="#1e3a8a" stroke-width="0.9"/>
      <circle cx="${x + 13}" cy="92" r="2.2" fill="#facc15"/>
      <rect x="${x + 6}" y="114" width="14" height="20" rx="2" fill="#475569"/>
      <circle cx="${x + 13}" cy="170" r="6" fill="#0ea5e9" stroke="#0c4a6e" stroke-width="1.2"/>
    `).join('')}
  `, 132),

  'vacuum-ejector': studio(`
    <!-- Compact inline vacuum ejector manifold -->
    <rect x="78" y="88" width="128" height="70" rx="7" fill="url(#metalDark)" stroke="#0f172a" stroke-width="1.6"/>
    <rect x="92" y="102" width="54" height="32" rx="3" fill="url(#screen)"/>
    <text x="119" y="122" text-anchor="middle" font-size="10" font-weight="700" font-family="monospace" fill="#38bdf8">-78 kPa</text>
    <rect x="158" y="100" width="32" height="20" rx="3" fill="#0284c7"/>
    <!-- Pneumatic exhaust silencer -->
    <rect x="78" y="158" width="36" height="26" rx="4" fill="url(#metalLight)" stroke="#64748b" stroke-width="1.2"/>
    <!-- Vacuum tube + blue industrial bellows suction cup -->
    <path d="M206 122 H260 V146" stroke="#0284c7" stroke-width="4" fill="none" stroke-linejoin="round"/>
    <rect x="248" y="144" width="24" height="16" rx="3" fill="url(#metalCyl)"/>
    <path d="M236 160 L284 160 L292 184 L228 184 Z" fill="url(#blueAnod)" stroke="#0c4a6e" stroke-width="1.4"/>
    <ellipse cx="260" cy="184" rx="32" ry="7" fill="#0c4a6e" fill-opacity="0.35"/>
  `, 112),

  'iiot-gateway': studio(`
    <!-- Rugged aluminum DIN-rail IIoT Edge Gateway -->
    <rect x="86" y="48" width="144" height="160" rx="8" fill="url(#metalDark)" stroke="#0f172a" stroke-width="1.8"/>
    <rect x="96" y="60" width="124" height="136" rx="4" fill="#1e293b"/>
    <!-- Cooling fins on top -->
    ${[102, 118, 134, 150, 166, 182, 198].map((x) => `<rect x="${x}" y="38" width="8" height="12" rx="1" fill="#475569"/>`).join('')}
    <!-- Dual antennas (4G/5G/WiFi) -->
    <rect x="248" y="54" width="10" height="106" rx="5" fill="#0f172a"/>
    <rect x="272" y="70" width="10" height="90" rx="5" fill="#0f172a"/>
    <path d="M230 158 H253 M230 166 H277" stroke="#64748b" stroke-width="3"/>
    <!-- Status & ports -->
    <text x="158" y="84" text-anchor="middle" font-size="9" font-weight="700" font-family="monospace" fill="#38bdf8">EDGE IIoT · MQTT</text>
    <circle cx="116" cy="104" r="3.5" fill="#22c55e"/><circle cx="132" cy="104" r="3.5" fill="#22c55e"/>
    <circle cx="148" cy="104" r="3.5" fill="#38bdf8"/><circle cx="164" cy="104" r="3.5" fill="#f59e0b"/>
    <rect x="110" y="136" width="28" height="32" rx="3" fill="#0f172a" stroke="#64748b" stroke-width="1"/>
    <rect x="144" y="136" width="28" height="32" rx="3" fill="#0f172a" stroke="#64748b" stroke-width="1"/>
    <rect x="178" y="136" width="28" height="32" rx="3" fill="#15803d" fill-opacity="0.35" stroke="#22c55e" stroke-width="1"/>
  `, 108),

  'poe-switch': studio(`
    <!-- Rugged DIN-rail aluminum Industrial PoE+ Switch -->
    <rect x="112" y="38" width="136" height="180" rx="8" fill="url(#metalLight)" stroke="#475569" stroke-width="1.8"/>
    <rect x="124" y="50" width="112" height="156" rx="4" fill="#1e293b"/>
    <text x="180" y="68" text-anchor="middle" font-size="8" font-weight="700" font-family="monospace" fill="#facc15">PoE+ 48VDC</text>
    <!-- 8 PoE RJ45 ports -->
    ${[84, 118].map((rowY) => [134, 158, 182, 206].map((x) => `
      <rect x="${x}" y="${rowY}" width="18" height="20" rx="2" fill="#0f172a" stroke="#64748b" stroke-width="1"/>
      <circle cx="${x + 5}" cy="${rowY + 5}" r="1.8" fill="#facc15"/>
      <circle cx="${x + 13}" cy="${rowY + 5}" r="1.8" fill="#22c55e"/>
    `).join('')).join('')}
    <!-- 2 SFP fiber uplink cages -->
    <rect x="136" y="158" width="38" height="22" rx="2" fill="url(#metalCyl)" stroke="#475569" stroke-width="1"/>
    <rect x="186" y="158" width="38" height="22" rx="2" fill="url(#metalCyl)" stroke="#475569" stroke-width="1"/>
    <text x="155" y="194" text-anchor="middle" font-size="6.5" font-family="monospace" fill="#94a3b8">SFP1</text>
    <text x="205" y="194" text-anchor="middle" font-size="6.5" font-family="monospace" fill="#94a3b8">SFP2</text>
  `, 92),

  'interface-relay': studio(`
    <rect x="74" y="122" width="212" height="16" rx="2" fill="url(#metalLight)" stroke="#64748b" stroke-width="0.8"/>
    <!-- Bank of 4 ultra-slim 6.2mm DIN-rail interface relays -->
    ${[108, 144, 180, 216].map((x) => `
      <rect x="${x}" y="44" width="30" height="170" rx="4" fill="url(#housingWhite)" stroke="#64748b" stroke-width="1.2"/>
      <rect x="${x + 5}" y="52" width="20" height="24" rx="2" fill="#0284c7" fill-opacity="0.18"/>
      <circle cx="${x + 15}" cy="64" r="3" fill="#22c55e"/>
      <rect x="${x + 6}" y="86" width="18" height="84" rx="2" fill="url(#glass)" stroke="#94a3b8" stroke-width="0.8"/>
      <rect x="${x + 10}" y="102" width="10" height="32" rx="1" fill="#0284c7" fill-opacity="0.65"/>
      <rect x="${x + 5}" y="182" width="20" height="24" rx="2" fill="#334155"/>
    `).join('')}
  `, 96),

  'timer-relay': studio(`
    <rect x="86" y="122" width="188" height="16" rx="2" fill="url(#metalLight)" stroke="#64748b" stroke-width="0.8"/>
    <!-- 22.5mm DIN-rail multifunction timer relay -->
    <rect x="130" y="38" width="100" height="180" rx="7" fill="url(#housingGrey)" stroke="#475569" stroke-width="1.6"/>
    <rect x="142" y="34" width="76" height="20" rx="3" fill="url(#metalDark)"/>
    <circle cx="156" cy="44" r="4.5" fill="url(#metalLight)"/><circle cx="180" cy="44" r="4.5" fill="url(#metalLight)"/><circle cx="204" cy="44" r="4.5" fill="url(#metalLight)"/>
    <circle cx="158" cy="70" r="3.5" fill="#22c55e"/><circle cx="202" cy="70" r="3.5" fill="#f59e0b"/>
    <!-- Function rotary dial -->
    <circle cx="180" cy="108" r="24" fill="#ffffff" stroke="#475569" stroke-width="1.5"/>
    <circle cx="180" cy="108" r="14" fill="url(#metalLight)" stroke="#334155" stroke-width="1"/>
    <line x1="180" y1="108" x2="190" y2="98" stroke="#0284c7" stroke-width="2.5" stroke-linecap="round"/>
    <!-- Time scale rotary dial -->
    <circle cx="180" cy="162" r="20" fill="#ffffff" stroke="#475569" stroke-width="1.5"/>
    <line x1="180" y1="162" x2="170" y2="152" stroke="#dc2626" stroke-width="2.5" stroke-linecap="round"/>
    <rect x="142" y="200" width="76" height="20" rx="3" fill="url(#metalDark)"/>
  `, 80),

  'pushbuttons-pilots': studio(`
    <!-- Clean 3-hole industrial control panel strip -->
    <rect x="44" y="64" width="272" height="128" rx="14" fill="url(#housingGrey)" stroke="#475569" stroke-width="1.8"/>
    <!-- Green illuminated Start pushbutton -->
    <circle cx="102" cy="128" r="32" fill="url(#metalCyl)" stroke="#334155" stroke-width="1.4"/>
    <circle cx="102" cy="128" r="22" fill="#16a34a" stroke="#14532d" stroke-width="1.6"/>
    <ellipse cx="96" cy="120" rx="10" ry="6" fill="#ffffff" fill-opacity="0.32"/>
    <text x="102" y="176" text-anchor="middle" font-size="8" font-weight="700" font-family="monospace" fill="#334155">START</text>
    <!-- 2-position selector switch -->
    <circle cx="180" cy="128" r="32" fill="url(#metalCyl)" stroke="#334155" stroke-width="1.4"/>
    <circle cx="180" cy="128" r="22" fill="#1e293b"/>
    <rect x="174" y="102" width="12" height="52" rx="4" fill="#ffffff" stroke="#0f172a" stroke-width="1.2" transform="rotate(-35 180 128)"/>
    <text x="180" y="176" text-anchor="middle" font-size="8" font-weight="700" font-family="monospace" fill="#334155">MAN / AUTO</text>
    <!-- Amber/Red LED pilot lamp -->
    <circle cx="258" cy="128" r="32" fill="url(#metalCyl)" stroke="#334155" stroke-width="1.4"/>
    <circle cx="258" cy="128" r="22" fill="#f59e0b" stroke="#92400e" stroke-width="1.6"/>
    <circle cx="258" cy="128" r="10" fill="#fef08a" fill-opacity="0.7"/>
    <text x="258" y="176" text-anchor="middle" font-size="8" font-weight="700" font-family="monospace" fill="#334155">RUN LAMP</text>
  `, 128),

  'cabinet-fan-heater': studio(`
    <!-- Louvered IP54 filter fan unit (left) -->
    <rect x="64" y="56" width="134" height="134" rx="10" fill="url(#housingGrey)" stroke="#475569" stroke-width="1.6"/>
    ${[74, 90, 106, 122, 138, 154, 170].map((y) => `<rect x="78" y="${y}" width="106" height="9" rx="2" fill="#334155" fill-opacity="0.28" stroke="#64748b" stroke-width="0.6"/>`).join('')}
    <text x="131" y="206" text-anchor="middle" font-size="7.5" font-weight="600" font-family="monospace" fill="#475569">FILTER FAN</text>
    <!-- PTC anti-condensation aluminum heater (right) -->
    <rect x="224" y="64" width="66" height="118" rx="6" fill="url(#metalLight)" stroke="#475569" stroke-width="1.4"/>
    ${[234, 244, 254, 264, 274].map((x) => `<rect x="${x}" y="72" width="5" height="102" rx="1" fill="#334155"/>`).join('')}
    <rect x="234" y="182" width="46" height="16" rx="2" fill="url(#metalDark)"/>
    <text x="257" y="212" text-anchor="middle" font-size="7" font-family="monospace" fill="#475569">PTC HEATER</text>
  `, 118),

  'panel-potentiometer': studio(`
    <!-- Brushed panel plate -->
    <rect x="92" y="48" width="176" height="158" rx="14" fill="url(#housingGrey)" stroke="#64748b" stroke-width="1.6"/>
    <!-- 0-100% scale ring -->
    <circle cx="180" cy="127" r="56" fill="#ffffff" stroke="#94a3b8" stroke-width="1"/>
    ${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => {
      const a = ((i * 27 - 135) * Math.PI) / 180;
      const x1 = 180 + Math.cos(a) * 44;
      const y1 = 127 + Math.sin(a) * 44;
      const x2 = 180 + Math.cos(a) * 52;
      const y2 = 127 + Math.sin(a) * 52;
      return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#334155" stroke-width="${i % 5 === 0 ? 2.4 : 1.4}"/>`;
    }).join('')}
    <!-- Ø22 rotary knob -->
    <circle cx="180" cy="127" r="32" fill="url(#metalDark)" stroke="#0f172a" stroke-width="2"/>
    <circle cx="180" cy="127" r="24" fill="#334155"/>
    <line x1="180" y1="127" x2="202" y2="108" stroke="#f8fafc" stroke-width="3.2" stroke-linecap="round"/>
    <text x="180" y="196" text-anchor="middle" font-size="8" font-weight="700" font-family="monospace" fill="#475569">0–10V · 5kΩ</text>
  `, 92),

  'digital-multimeter': studio(`
    <!-- Rugged yellow/grey industrial True-RMS digital multimeter -->
    <rect x="116" y="32" width="128" height="194" rx="18" fill="#facc15" stroke="#a16207" stroke-width="2"/>
    <rect x="128" y="42" width="104" height="174" rx="12" fill="url(#metalDark)"/>
    <!-- LCD Screen -->
    <rect x="138" y="54" width="84" height="50" rx="5" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.2"/>
    <text x="214" y="84" text-anchor="end" font-size="18" font-weight="700" font-family="monospace" fill="#0f172a">400.2</text>
    <text x="214" y="97" text-anchor="end" font-size="8" font-weight="700" font-family="monospace" fill="#334155">VAC RMS</text>
    <!-- Yellow function buttons -->
    ${[146, 170, 194].map((x) => `<rect x="${x}" y="112" width="18" height="10" rx="2" fill="#facc15"/>`).join('')}
    <!-- Central rotary selector dial -->
    <circle cx="180" cy="154" r="24" fill="#475569" stroke="#0f172a" stroke-width="1.5"/>
    <rect x="175" y="132" width="10" height="44" rx="3" fill="#e2e8f0" transform="rotate(-25 180 154)"/>
    <!-- 4 banana jack inputs -->
    <circle cx="146" cy="196" r="7" fill="#dc2626" stroke="#0f172a" stroke-width="1.5"/>
    <circle cx="168" cy="196" r="7" fill="#dc2626" stroke="#0f172a" stroke-width="1.5"/>
    <circle cx="192" cy="196" r="7" fill="#1e293b" stroke="#0f172a" stroke-width="1.5"/>
    <circle cx="214" cy="196" r="7" fill="#dc2626" stroke="#0f172a" stroke-width="1.5"/>
  `, 78),

  'insulation-tester': studio(`
    <!-- Rugged CAT IV Megohmmeter insulation tester -->
    <rect x="114" y="34" width="132" height="190" rx="16" fill="#f59e0b" stroke="#92400e" stroke-width="2"/>
    <rect x="126" y="44" width="108" height="170" rx="11" fill="url(#metalDark)"/>
    <rect x="136" y="56" width="88" height="52" rx="5" fill="#d1fae5" stroke="#065f46" stroke-width="1.2"/>
    <text x="216" y="85" text-anchor="end" font-size="16" font-weight="700" font-family="monospace" fill="#064e3b">550 MΩ</text>
    <text x="142" y="100" font-size="7.5" font-weight="700" font-family="monospace" fill="#065f46">TEST 1000V DC</text>
    <!-- Prominent orange TEST button -->
    <rect x="146" y="118" width="68" height="22" rx="6" fill="#f97316" stroke="#7c2d12" stroke-width="1.4"/>
    <text x="180" y="133" text-anchor="middle" font-size="9" font-weight="700" font-family="sans-serif" fill="#ffffff">TEST</text>
    <!-- Selector knob -->
    <circle cx="180" cy="164" r="18" fill="#475569" stroke="#0f172a" stroke-width="1.4"/>
    <line x1="180" y1="164" x2="191" y2="152" stroke="#facc15" stroke-width="3" stroke-linecap="round"/>
    <!-- HV test jacks -->
    <circle cx="152" cy="198" r="7" fill="#dc2626" stroke="#0f172a" stroke-width="1.5"/>
    <circle cx="208" cy="198" r="7" fill="#0f172a" stroke="#64748b" stroke-width="1.5"/>
  `, 80),
};

const gallery = JSON.parse(fs.readFileSync(GALLERY_PATH, 'utf8'));

// 1. Update plc-modular to new photorealistic studio JPG
const plcDev = gallery.devices.find((d) => d.id === 'plc-modular');
if (plcDev) {
  plcDev.productImage = './uploads/wiki/plc-modular.jpg';
  plcDev.imageAttribution = 'Minh họa kỹ thuật (AutoBase Studio)';
  delete plcDev.imageSourceUrl;
}

// 2. Write 28 ultra-crisp studio-lit SVGs and clean up stale bad files
let upgradedSvgCount = 0;
let deletedOldFiles = 0;

for (const [id, svg] of Object.entries(STUDIO_SVGS)) {
  const targetName = `${id}-studio.svg`;
  fs.writeFileSync(path.join(WIKI_DIR, targetName), svg, 'utf8');

  const dev = gallery.devices.find((d) => d.id === id);
  if (dev) {
    const oldPath = dev.productImage;
    if (oldPath && oldPath.startsWith('./uploads/wiki/') && !oldPath.endsWith(`/${targetName}`)) {
      const oldDisk = path.join(ROOT, 'public', oldPath.slice(2));
      if (fs.existsSync(oldDisk)) {
        fs.unlinkSync(oldDisk);
        deletedOldFiles += 1;
      }
    }
    dev.productImage = `./uploads/wiki/${targetName}`;
    dev.imageAttribution = 'Minh họa kỹ thuật (AutoBase Studio)';
    delete dev.imageSourceUrl;
    upgradedSvgCount += 1;
  }
}

// 3. Upsert 2 new complete industrial cabinet panel maps (1 -> 3 panels, 33 total hotspots)
const NEW_PANELS = [
  {
    id: 'panel-mcc-02',
    name: 'Tủ Động lực & Biến tần MCC (+MCC01)',
    description:
      'Sơ đồ tủ điều khiển động cơ 3 pha hoàn chỉnh: từ cầu dao cách ly cửa tủ (-QS1), MCCB tổng, rơ-le bảo vệ pha, đồng hồ điện năng đến nhánh MPCB/Contactor/OLR, lọc EMC, VFD, điện trở xả và động cơ IE3.',
    hotspots: [
      { id: 'mcc-qs1', label: '-QS1', deviceId: 'load-break-switch', x: 11.5, y: 24.5, note: 'Cầu dao cách ly phụ tải tay xoay đỏ/vàng gắn cửa tủ có khóa LOTO.' },
      { id: 'mcc-q1', label: '-Q1', deviceId: 'mccb', x: 24.5, y: 24.5, note: 'MCCB tổng cắt ngắn mạch & quá tải cho toàn bộ thanh cái động lực.' },
      { id: 'mcc-kv1', label: '-KV1', deviceId: 'phase-monitor-relay', x: 37.5, y: 24.5, note: 'Rơ-le bảo vệ mất pha, ngược pha, quá/thấp áp cho tải động cơ.' },
      { id: 'mcc-p1', label: '-P1', deviceId: 'power-meter', x: 51.5, y: 24.5, note: 'Đồng hồ đo điện năng đa năng giám sát U/I/kW/cosφ qua Modbus.' },
      { id: 'mcc-q2', label: '-Q2', deviceId: 'mpcb', x: 13.0, y: 51.5, note: 'MPCB bảo vệ nhánh động cơ khởi động trực tiếp (DOL).' },
      { id: 'mcc-km1', label: '-KM1', deviceId: 'contactor', x: 27.0, y: 51.5, note: 'Contactor động lực 3 pha cấp/ngắt tải AC-3.' },
      { id: 'mcc-fr1', label: '-FR1', deviceId: 'overload-relay', x: 41.0, y: 51.5, note: 'Rơ-le nhiệt bảo vệ quá tải động cơ (95–96 ngắt mạch coil).' },
      { id: 'mcc-z1', label: '-Z1', deviceId: 'emc-filter', x: 55.5, y: 51.5, note: 'Bộ lọc EMC triệt nhiễu sóng hài trước khi vào biến tần.' },
      { id: 'mcc-u1', label: '-U1', deviceId: 'vfd', x: 22.0, y: 78.5, note: 'Biến tần VFD điều khiển tốc độ động cơ 3 pha qua tín hiệu analog/mạng.' },
      { id: 'mcc-r1', label: '-R1', deviceId: 'braking-resistor', x: 47.0, y: 78.5, note: 'Điện trở xả tiêu tán năng lượng tái sinh khi giảm tốc nhanh.' },
      { id: 'mcc-m1', label: '-M1', deviceId: 'ac-induction-motor', x: 85.0, y: 52.0, note: 'Động cơ không đồng bộ 3 pha IE3 nối bằng cáp bọc giáp chống nhiễu.' },
    ],
  },
  {
    id: 'panel-plc-safety-03',
    name: 'Tủ PLC, Safety & Mạng Công nghiệp (+PLC01)',
    description:
      'Sơ đồ tủ điều khiển & an toàn máy PL e / SIL 3: chống sét lan truyền SPD, nguồn 24VDC có dự phòng DC-UPS, PLC Modular + Safety PLC + Safety Relay, Switch Managed, IO-Link Master và thiết bị an toàn hiện trường.',
    hotspots: [
      { id: 'ps-f1', label: '-F1', deviceId: 'spd', x: 12.0, y: 25.0, note: 'Thiết bị chống sét lan truyền SPD bảo vệ nguồn đầu vào tủ điều khiển.' },
      { id: 'ps-q1', label: '-Q1', deviceId: 'mcb', x: 24.5, y: 25.0, note: 'MCB bảo vệ nhánh nguồn AC cấp vào bộ nguồn switching 24VDC.' },
      { id: 'ps-g1', label: '-G1', deviceId: 'psu-24v', x: 39.0, y: 25.0, note: 'Nguồn DIN-rail 24VDC/20A cấp nguồn ổn định cho PLC, Safety & I/O.' },
      { id: 'ps-g2', label: '-G2', deviceId: 'dc-ups', x: 54.0, y: 25.0, note: 'Bộ lưu điện DC-UPS 24VDC giữ PLC chạy & lưu dữ liệu khi mất điện.' },
      { id: 'ps-a1', label: '-A1', deviceId: 'plc-modular', x: 17.5, y: 51.5, note: 'CPU PLC Modular xử lý chương trình máy & giao tiếp mạng công nghiệp.' },
      { id: 'ps-sf1', label: '-SF1', deviceId: 'safety-plc', x: 37.5, y: 51.5, note: 'Safety PLC xử lý logic liên động an toàn FSoE / PROFIsafe.' },
      { id: 'ps-kf1', label: '-KF1', deviceId: 'safety-relay', x: 54.5, y: 51.5, note: 'Rơ-le an toàn kênh kép PL e/SIL 3 giám sát mạch E-Stop & EDM.' },
      { id: 'ps-sw1', label: '-SW1', deviceId: 'industrial-switch', x: 17.5, y: 78.0, note: 'Switch Ethernet công nghiệp Managed phân đoạn VLAN & ring dự phòng.' },
      { id: 'ps-iol1', label: '-IOL1', deviceId: 'io-link-master', x: 36.5, y: 78.0, note: 'Bộ chủ IO-Link Master gom tín hiệu & chẩn đoán cảm biến thông minh.' },
      { id: 'ps-k1', label: '-K1', deviceId: 'interface-relay', x: 54.5, y: 78.0, note: 'Dãy rơ-le trung gian mỏng cách ly ngõ ra DO PLC ra hiện trường.' },
      { id: 'ps-sb1', label: '-SB1', deviceId: 'estop-button', x: 85.0, y: 31.0, note: 'Nút dừng khẩn cấp E-Stop 2 kênh NC đấu về rơ-le / Safety PLC.' },
      { id: 'ps-bg1', label: '-BG1', deviceId: 'safety-light-curtain', x: 85.0, y: 67.0, note: 'Rèm quang an toàn Type 4 ngõ ra OSSD kênh kép bảo vệ vùng thao tác.' },
    ],
  },
];

for (const np of NEW_PANELS) {
  const idx = gallery.panels.findIndex((p) => p.id === np.id);
  if (idx >= 0) {
    gallery.panels[idx] = np;
  } else {
    gallery.panels.push(np);
  }
}

fs.writeFileSync(GALLERY_PATH, JSON.stringify(gallery, null, 2) + '\n', 'utf8');

const totalHotspots = gallery.panels.reduce((s, p) => s + (p.hotspots?.length || 0), 0);
console.log(
  `Done! plc-modular=studio JPG, upgradedSvgs=${upgradedSvgCount}, deletedOldFiles=${deletedOldFiles}, panels=${gallery.panels.length}, hotspots=${totalHotspots}`,
);
