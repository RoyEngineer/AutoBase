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

// Crisp pure-white studio technical SVGs (360x260, matching generate-remaining-art.mjs)
const wrap = (body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 260" fill="none">
  <rect width="360" height="260" rx="12" fill="#f7f8fa"/>
  <ellipse cx="180" cy="226" rx="112" ry="10" fill="#111827" fill-opacity="0.06"/>
  ${body}
</svg>`;

const SVGS = {
  'phase-monitor-relay': wrap(`
    <!-- DIN rail -->
    <rect x="82" y="122" width="196" height="16" rx="2" fill="#9ca3af"/>
    <!-- Relay body -->
    <rect x="128" y="34" width="104" height="186" rx="7" fill="#e5e7eb" stroke="#4b5563" stroke-width="2"/>
    <rect x="136" y="42" width="88" height="170" rx="4" fill="#f9fafb" stroke="#cbd5e1" stroke-width="1"/>
    <!-- Top terminals L1 L2 L3 -->
    <rect x="142" y="34" width="76" height="22" rx="3" fill="#374151"/>
    <circle cx="156" cy="45" r="5" fill="#9ca3af" stroke="#1f2937" stroke-width="1.5"/>
    <circle cx="180" cy="45" r="5" fill="#9ca3af" stroke="#1f2937" stroke-width="1.5"/>
    <circle cx="204" cy="45" r="5" fill="#9ca3af" stroke="#1f2937" stroke-width="1.5"/>
    <text x="156" y="67" text-anchor="middle" font-size="8" font-family="monospace" fill="#475569">L1</text>
    <text x="180" y="67" text-anchor="middle" font-size="8" font-family="monospace" fill="#475569">L2</text>
    <text x="204" y="67" text-anchor="middle" font-size="8" font-family="monospace" fill="#475569">L3</text>
    <!-- Status LEDs -->
    <circle cx="158" cy="84" r="4.5" fill="#16a34a"/>
    <circle cx="180" cy="84" r="4.5" fill="#eab308"/>
    <circle cx="202" cy="84" r="4.5" fill="#ef4444"/>
    <text x="158" y="97" text-anchor="middle" font-size="7" font-family="sans-serif" fill="#64748b">ON</text>
    <text x="180" y="97" text-anchor="middle" font-size="7" font-family="sans-serif" fill="#64748b">R</text>
    <text x="202" y="97" text-anchor="middle" font-size="7" font-family="sans-serif" fill="#64748b">ERR</text>
    <!-- 3 Rotary dials: Umax, Umin, Delay -->
    ${[
      { cy: 118, label: 'U>', ang: -30 },
      { cy: 146, label: 'U<', ang: 25 },
      { cy: 174, label: 'T(s)', ang: -10 },
    ]
      .map(
        ({ cy, label, ang }) => `
      <text x="148" y="${cy + 3}" font-size="8" font-weight="600" font-family="monospace" fill="#334155">${label}</text>
      <circle cx="188" cy="${cy}" r="11" fill="#e2e8f0" stroke="#475569" stroke-width="1.5"/>
      <g transform="rotate(${ang} 188 ${cy})">
        <line x1="188" y1="${cy}" x2="188" y2="${cy - 8}" stroke="#111827" stroke-width="2" stroke-linecap="round"/>
      </g>
    `,
      )
      .join('')}
    <!-- Bottom terminals 11-12-14 -->
    <rect x="142" y="196" width="76" height="24" rx="3" fill="#374151"/>
    <circle cx="156" cy="208" r="5" fill="#9ca3af" stroke="#1f2937" stroke-width="1.5"/>
    <circle cx="180" cy="208" r="5" fill="#9ca3af" stroke="#1f2937" stroke-width="1.5"/>
    <circle cx="204" cy="208" r="5" fill="#9ca3af" stroke="#1f2937" stroke-width="1.5"/>
  `),

  'ac-induction-motor': wrap(`
    <!-- Mounting base / feet -->
    <rect x="92" y="192" width="154" height="14" rx="3" fill="#334155"/>
    <rect x="86" y="204" width="166" height="10" rx="2" fill="#475569"/>
    <circle cx="102" cy="209" r="3" fill="#1e293b"/>
    <circle cx="236" cy="209" r="3" fill="#1e293b"/>
    <!-- Output shaft (right) -->
    <rect x="262" y="126" width="44" height="16" rx="2" fill="#cbd5e1" stroke="#475569" stroke-width="1.5"/>
    <rect x="272" y="123" width="26" height="4" rx="1" fill="#64748b"/>
    <!-- Front endshield -->
    <path d="M242 84 L262 96 L262 172 L242 184 Z" fill="#64748b" stroke="#334155" stroke-width="2" stroke-linejoin="round"/>
    <!-- Main finned stator housing -->
    <rect x="110" y="80" width="132" height="108" rx="6" fill="#475569" stroke="#1e293b" stroke-width="2"/>
    ${[92, 102, 112, 122, 132, 142, 152, 162, 172]
      .map((y) => `<line x1="114" y1="${y}" x2="238" y2="${y}" stroke="#1e293b" stroke-width="2.5"/>`)
      .join('')}
    <!-- Rear fan cowl (TEFC) -->
    <path d="M110 82 L76 88 Q62 92 62 134 Q62 176 76 180 L110 186 Z" fill="#334155" stroke="#1e293b" stroke-width="2" stroke-linejoin="round"/>
    ${[100, 114, 128, 142, 156, 168]
      .map((y) => `<line x1="72" y1="${y}" x2="96" y2="${y}" stroke="#64748b" stroke-width="2" stroke-linecap="round"/>`)
      .join('')}
    <!-- Top terminal box -->
    <rect x="148" y="42" width="58" height="38" rx="4" fill="#64748b" stroke="#1e293b" stroke-width="2"/>
    <rect x="154" y="48" width="46" height="8" rx="2" fill="#94a3b8"/>
    <circle cx="152" cy="64" r="5" fill="#1e293b"/>
    <rect x="141" y="61" width="10" height="6" rx="1" fill="#334155"/>
    <!-- Nameplate badge -->
    <rect x="148" y="138" width="56" height="26" rx="2" fill="#e2e8f0" stroke="#1e293b" stroke-width="1"/>
    <text x="176" y="150" text-anchor="middle" font-size="7" font-weight="700" font-family="monospace" fill="#1e293b">IE3 3~ AC</text>
    <text x="176" y="160" text-anchor="middle" font-size="6.5" font-family="monospace" fill="#475569">400V 50Hz</text>
  `),

  'load-break-switch': wrap(`
    <!-- Switch body 3-pole -->
    <rect x="116" y="54" width="128" height="154" rx="8" fill="#e5e7eb" stroke="#374151" stroke-width="2"/>
    <!-- Pole dividers -->
    <line x1="158" y1="54" x2="158" y2="208" stroke="#9ca3af" stroke-width="1.2"/>
    <line x1="202" y1="54" x2="202" y2="208" stroke="#9ca3af" stroke-width="1.2"/>
    <!-- Top & bottom terminals -->
    ${[137, 180, 223]
      .map(
        (cx) => `
      <rect x="${cx - 12}" y="44" width="24" height="22" rx="3" fill="#374151"/>
      <circle cx="${cx}" cy="55" r="5" fill="#d1d5db" stroke="#1f2937" stroke-width="1.5"/>
      <rect x="${cx - 12}" y="196" width="24" height="22" rx="3" fill="#374151"/>
      <circle cx="${cx}" cy="207" r="5" fill="#d1d5db" stroke="#1f2937" stroke-width="1.5"/>
    `,
      )
      .join('')}
    <!-- Yellow safety bezel plate -->
    <rect x="132" y="84" width="96" height="96" rx="8" fill="#facc15" stroke="#a16207" stroke-width="2"/>
    <circle cx="180" cy="132" r="34" fill="#fef08a" stroke="#ca8a04" stroke-width="1.5"/>
    <!-- ON / OFF markings -->
    <text x="148" y="102" font-size="10" font-weight="700" font-family="monospace" fill="#1e293b">0</text>
    <text x="207" y="102" font-size="10" font-weight="700" font-family="monospace" fill="#b91c1c">I</text>
    <!-- Red lockable rotary handle -->
    <g transform="rotate(30 180 132)">
      <rect x="170" y="96" width="20" height="72" rx="6" fill="#dc2626" stroke="#7f1d1d" stroke-width="2"/>
      <rect x="175" y="106" width="10" height="16" rx="2" fill="#fca5a5"/>
      <circle cx="180" cy="156" r="4" fill="#7f1d1d"/>
    </g>
    <!-- Center padlock boss -->
    <circle cx="180" cy="132" r="6" fill="#991b1b"/>
  `),

  'control-enclosure': wrap(`
    <!-- Outer cabinet body -->
    <rect x="96" y="34" width="168" height="186" rx="5" fill="#d1d5db" stroke="#374151" stroke-width="2"/>
    <!-- Door bevel -->
    <rect x="104" y="42" width="152" height="170" rx="3" fill="#e5e7eb" stroke="#64748b" stroke-width="1.5"/>
    <!-- Inner subtle orange mounting-plate hint -->
    <rect x="116" y="54" width="128" height="146" rx="2" fill="#f3f4f6" stroke="#9ca3af" stroke-dasharray="4 3" stroke-width="1.2"/>
    <!-- Hinge knuckles on left -->
    <rect x="99" y="64" width="6" height="18" rx="1.5" fill="#475569"/>
    <rect x="99" y="164" width="6" height="18" rx="1.5" fill="#475569"/>
    <!-- Quarter-turn locks on right -->
    <circle cx="242" cy="84" r="6.5" fill="#374151" stroke="#1f2937" stroke-width="1.2"/>
    <line x1="239" y1="84" x2="245" y2="84" stroke="#e5e7eb" stroke-width="1.5"/>
    <circle cx="242" cy="168" r="6.5" fill="#374151" stroke="#1f2937" stroke-width="1.2"/>
    <line x1="239" y1="168" x2="245" y2="168" stroke="#e5e7eb" stroke-width="1.5"/>
    <!-- Earthing stud & IP66 label -->
    <rect x="128" y="68" width="58" height="20" rx="3" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
    <text x="157" y="81" text-anchor="middle" font-size="8.5" font-weight="700" font-family="monospace" fill="#1e293b">IP66 / IK10</text>
    <!-- High voltage triangle -->
    <polygon points="180,104 198,136 162,136" fill="#facc15" stroke="#1e293b" stroke-width="1.8" stroke-linejoin="round"/>
    <path d="M181 113 L176 123 H182 L178 132" stroke="#111827" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    <!-- Bottom gland plate -->
    <rect x="126" y="216" width="108" height="7" rx="1" fill="#475569"/>
    <circle cx="150" cy="220" r="2" fill="#9ca3af"/>
    <circle cx="180" cy="220" r="2" fill="#9ca3af"/>
    <circle cx="210" cy="220" r="2" fill="#9ca3af"/>
  `),
};

for (const [id, svg] of Object.entries(SVGS)) {
  fs.writeFileSync(path.join(WIKI_DIR, `${id}.svg`), svg, 'utf8');
}
console.log(`Wrote ${Object.keys(SVGS).length} bespoke SVGs to public/uploads/wiki/`);

// --- Load JSONs ---
const gallery = JSON.parse(fs.readFileSync(GALLERY_PATH, 'utf8'));
const catalog = JSON.parse(fs.readFileSync(CATALOG_PATH, 'utf8'));

// 1. Reassign misclassified devices in gallery-data.json
const reassignments = {
  'iiot-gateway': 'networking',
  'electric-actuator': 'actuators-valves',
};
for (const d of gallery.devices) {
  if (reassignments[d.id]) {
    d.category = reassignments[d.id];
  }
  if (d.id === 'power-meter') {
    d.name = 'Đồng hồ đo điện năng đa năng (Power Meter)';
    d.englishName = 'Multifunction Power & Energy Meter';
  }
}

// 2. Define 4 new core industrial devices
const NEW_DEVICES = [
  {
    id: 'phase-monitor-relay',
    dexNumber: 116,
    code: 'IEC -KF / -KV',
    nfpaCode: 'UVR/PR',
    name: 'Rơ-le bảo vệ pha & Điện áp (Phase Monitor Relay)',
    englishName: 'Phase Failure & Voltage Monitoring Relay',
    category: 'power-protection',
    location: 'cabinet',
    mastery: 'new',
    bookmarked: false,
    visualPreset: 'interface-relay',
    wikiSearchQuery: 'phase failure voltage monitoring relay',
    summary:
      'Giám sát liên tục lưới điện 3 pha: mất pha, ngược thứ tự pha, thấp áp, quá áp và lệch pha. Ngắt mạch điều khiển contactor khi nguồn bất thường để bảo vệ động cơ, bơm, máy nén và biến tần.',
    voltages: ['380–480VAC 3P', '230/400VAC'],
    signals: ['Power 3P', 'DO'],
    standards: ['IEC 60947-5-1', 'IEC 60255', 'CE', 'UL 508A'],
    ipRating: 'IP20 / IP40 (mặt)',
    mounting: 'DIN-rail 35mm',
    brands: ['Schneider Electric', 'Siemens', 'ABB', 'Omron', 'Finder', 'CHINT Electric'],
    tags: ['bảo vệ pha', 'mất pha', 'ngược pha', 'quá áp', 'thấp áp', 'phase relay'],
    workingPrinciple:
      'Đo trực tiếp điện áp RMS giữa 3 pha L1–L2–L3 (có hoặc không dây trung tính N). Vi xử lý nội bộ so sánh góc lệch pha (120°) và biên độ điện áp với ngưỡng Umin/Umax đã cài. Khi lỗi duy trì quá thời gian trễ (Delay 0.1–30s), tiếp điểm rơ-le SPDT/DPDT đổi trạng thái để ngắt cuộn hút contactor hoặc báo lỗi về PLC.',
    applications: [
      'Bảo vệ máy nén lạnh, bơm ly tâm, quạt thông gió 3 pha chống chạy ngược chiều.',
      'Tủ phân phối tổng MDB/DB nhà máy giám sát chất lượng lưới điện đầu vào.',
      'Bảo vệ cụm nguồn tủ điều khiển khi điện áp lưới chập chờn hoặc mất 1 pha.',
    ],
    selectionSpecs: [
      { label: 'Dải điện áp giám sát', value: '3×208–480VAC (3W hoặc 4W có trung tính N)' },
      { label: 'Chức năng bảo vệ', value: 'Mất pha, ngược pha, lệch pha (5–20%), U<, U>' },
      { label: 'Thời gian trễ tác động', value: '0.1 – 30 s (tránh nhảy giả khi khởi động tải lớn)' },
      { label: 'Tiếp điểm ngõ ra', value: '1 C/O hoặc 2 C/O (5A–8A / 250VAC)' },
    ],
    wiringNotes: [
      'Đấu trực tiếp L1–L2–L3 sau MCCB tổng (hoặc qua cầu chì bảo vệ 2A–6A cho mạch đo).',
      'Tiếp điểm thường mở (11–14) mắc nối tiếp với mạch cuộn hút contactor hoặc đưa vào DI PLC.',
      'Không lấy tín hiệu đo ở phía sau biến tần vì sóng PWM làm sai lệch phép đo điện áp và góc pha.',
    ],
    pros: [
      'Kích thước nhỏ gọn (17.5–22.5 mm), lắp DIN-rail dễ dàng, chi phí thấp.',
      'Cài đặt ngưỡng và độ trễ trực quan bằng núm xoay ngay mặt trước.',
    ],
    cons: [
      'Không tự ngắt dòng ngắn mạch lớn — bắt buộc kết hợp contactor hoặc MCCB/Shunt trip.',
      'Cần chỉnh độ trễ hợp lý để không nhảy nhầm khi lưới sụt áp tức thời.',
    ],
    troubleshooting: [
      {
        symptom: 'Vừa cấp điện đã báo lỗi ngược pha (Phase Sequence)',
        cause: 'Đảo thứ tự 2 trong 3 pha cấp vào L1–L2–L3.',
        check: 'Cắt nguồn, đảo lại 2 dây pha bất kỳ ở đầu vào (vd L2 và L3) rồi cấp điện kiểm tra lại.',
      },
      {
        symptom: 'Động cơ lớn đề máy làm rơ-le bảo vệ pha nhảy',
        cause: 'Sụt áp thoáng qua trên đường dây làm tụt dưới ngưỡng Umin.',
        check: 'Tăng thời gian trễ Trip Delay lên 2–5s hoặc nới nhẹ ngưỡng thấp áp (vd -15%).',
      },
    ],
    series: [
      {
        id: 'schneider-rm22',
        brandId: 'schneider',
        brandName: 'Schneider Electric',
        country: 'Pháp',
        region: 'europe',
        seriesName: 'Zelio RM22',
        sampleOrderCode: 'RM22TR33',
        keySpecs: '380–480VAC · Mất pha, ngược pha, quá/thấp áp · 2 C/O',
        certifications: ['CE', 'UL', 'IEC 60255'],
        officialUrl: 'https://www.se.com/ww/en/product-range/63097-zelio-control/',
      },
      {
        id: 'siemens-3ug4',
        brandId: 'siemens',
        brandName: 'Siemens',
        country: 'Đức',
        region: 'europe',
        seriesName: 'SIRIUS 3UG4',
        sampleOrderCode: '3UG4614-1BR20',
        keySpecs: '160–690VAC · Màn hình LCD · Mất/ngược/lệch pha',
        certifications: ['CE', 'UL', 'IEC 60947'],
        officialUrl: 'https://sieportal.siemens.com/',
      },
    ],
    referenceLinks: [
      { label: 'Catalog Schneider Zelio RM22', url: 'https://www.se.com/ww/en/product-range/63097-zelio-control/', kind: 'catalog' },
      { label: 'Tìm PDF Datasheet RM22 / 3UG4', url: 'https://www.google.com/search?q=phase+failure+relay+RM22TR33+3UG4614+datasheet+filetype:pdf', kind: 'pdf-search' },
    ],
    relatedDeviceIds: ['power-meter', 'contactor', 'mccb', 'mpcb', 'overload-relay'],
    productImage: './uploads/wiki/phase-monitor-relay.svg',
    imageAttribution: 'AutoBase Technical Illustration (SVG)',
  },
  {
    id: 'ac-induction-motor',
    dexNumber: 117,
    code: 'IEC -M',
    nfpaCode: 'MTR',
    name: 'Động cơ không đồng bộ 3 pha AC (IE3)',
    englishName: '3-Phase AC Induction Motor (IE2/IE3/IE4)',
    category: 'motor-control',
    location: 'field',
    mastery: 'new',
    bookmarked: false,
    visualPreset: 'servo',
    wikiSearchQuery: 'three phase induction motor IE3 TEFC',
    summary:
      'Nguồn động lực cơ bản nhất trong công nghiệp (bơm, quạt, băng tải, máy nén, máy nghiền). Cấu tạo bền bỉ, chi phí thấp, chạy trực tiếp lưới 3 pha hoặc điều tốc mượt qua biến tần (VFD).',
    voltages: ['380–480VAC 3P', '230/400VAC', '690VAC 3P'],
    signals: ['Power 3P'],
    standards: ['IEC 60034-1', 'IEC 60034-30-1 (IE3)', 'CE', 'UL'],
    ipRating: 'IP55 / IP56',
    mounting: 'Chân đế B3 / Mặt bích B5, B14',
    brands: ['Siemens', 'ABB', 'SEW-EURODRIVE', 'Nidec / Leroy-Somer', 'WEG'],
    tags: ['động cơ 3 pha', 'motor ac', 'ie3', 'lồng sóc', 'tefc', 'bơm quạt'],
    workingPrinciple:
      'Dòng điện 3 pha cấp vào cuộn dây stator tạo từ trường quay có tốc độ đồng bộ Ns = 120f/p. Từ trường cắt qua thanh dẫn rotor lồng sóc sinh ra dòng điện cảm ứng và lực điện từ Lorentz làm rotor quay cùng chiều với độ trượt nhỏ (s ≈ 1–5%).',
    applications: [
      'Bơm cấp thoát nước, tháp giải nhiệt, quạt hút bụi, AHU/HVAC.',
      'Băng tải chuyển hàng, máy khuấy hóa chất, máy nghiền, máy nén khí.',
      'Phối hợp với VFD để tiết kiệm điện cho tải bơm/quạt lưu lượng thay đổi.',
    ],
    selectionSpecs: [
      { label: 'Công suất phổ biến', value: '0.37 kW – 315 kW (frame IEC 63–355)' },
      { label: 'Số cực / Tốc độ (50Hz)', value: '2P (~2900), 4P (~1450), 6P (~970 rpm)' },
      { label: 'Cấp hiệu suất', value: 'IE2 / IE3 (Premium) / IE4 (Super Premium)' },
      { label: 'Cấp cách điện / Kiểu làm mát', value: 'Class F (tăng nhiệt B) · IC411 (TEFC)' },
    ],
    wiringNotes: [
      'Kiểm tra kỹ nhãn motor (230/400V → lưới 380V đấu Sao Y; 400/690V → lưới 380V đấu Tam giác Δ).',
      'Khi dùng với VFD, khuyến nghị dùng cáp bọc giáp EMC và nối đất 360° hai đầu.',
      'Với motor chạy dải tần thấp liên tục (< 25 Hz), cân nhắc lắp quạt cưỡng bức độc lập (IC416).',
    ],
    pros: [
      'Rất bền bỉ, không có chổi than, bảo trì ít, phụ tùng sẵn có toàn cầu.',
      'Đa dạng kiểu lắp (B3/B5/B35) và chuẩn hiệu suất IE3/IE4 tiết kiệm năng lượng.',
    ],
    cons: [
      'Dòng khởi động trực tiếp (DOL) cao gấp 6–7 lần dòng định mức In.',
      'Không tối ưu cho định vị góc chính xác cao (nên dùng Servo hoặc Stepper).',
    ],
    troubleshooting: [
      {
        symptom: 'Motor nóng bất thường và nhảy rơ-le nhiệt',
        cause: 'Đấu nhầm Sao/Tam giác, mất pha, kẹt tải cơ khí hoặc quạt làm mát bị bám bụi.',
        check: 'Đo dòng 3 pha bằng ampe kìm True-RMS so với In trên nameplate; kiểm tra thông gió và điện trở cách điện (≥ 10 MΩ với Megohmmeter 500V).',
      },
      {
        symptom: 'Motor kêu ù và rung mạnh khi chạy với biến tần',
        cause: 'Tần số cộng hưởng cơ khí hoặc mất cân bằng vòng bi / khớp nối.',
        check: 'Dùng tính năng Skip Frequency trên VFD, kiểm tra độ đồng tâm khớp nối và đo độ rung vòng bi.',
      },
    ],
    series: [
      {
        id: 'siemens-simotics-1le1',
        brandId: 'siemens',
        brandName: 'Siemens',
        country: 'Đức',
        region: 'europe',
        seriesName: 'SIMOTICS GP 1LE1 IE3',
        sampleOrderCode: '1LE1003-1CB02-2AA4',
        keySpecs: '5.5kW · 4P · 400V Δ · IE3 · IP55',
        certifications: ['CE', 'IEC 60034', 'IE3'],
        officialUrl: 'https://www.siemens.com/global/en/products/drives/electric-motors.html',
      },
      {
        id: 'abb-m3bp',
        brandId: 'abb',
        brandName: 'ABB',
        country: 'Thụy Sĩ',
        region: 'europe',
        seriesName: 'Process Performance M3BP IE3',
        sampleOrderCode: 'M3BP 132SM 4',
        keySpecs: '5.5kW · 4P · 400V · Vỏ gang · IP55',
        certifications: ['CE', 'IEC 60034', 'IE3'],
        officialUrl: 'https://new.abb.com/motors-generators/iec-low-voltage-motors',
      },
    ],
    referenceLinks: [
      { label: 'Siemens SIMOTICS 1LE1', url: 'https://www.siemens.com/global/en/products/drives/electric-motors.html', kind: 'catalog' },
      { label: 'Tìm PDF Datasheet 1LE1003 / M3BP', url: 'https://www.google.com/search?q=1LE1003+M3BP+IE3+motor+datasheet+filetype:pdf', kind: 'pdf-search' },
    ],
    relatedDeviceIds: ['vfd', 'soft-starter', 'contactor', 'mpcb', 'geared-motor'],
    productImage: './uploads/wiki/ac-induction-motor.svg',
    imageAttribution: 'AutoBase Technical Illustration (SVG)',
  },
  {
    id: 'load-break-switch',
    dexNumber: 118,
    code: 'IEC -QS',
    nfpaCode: 'DS',
    name: 'Cầu dao cách ly phụ tải (Load Break Switch)',
    englishName: 'Load Break Disconnect Switch',
    category: 'power-protection',
    location: 'cabinet',
    mastery: 'new',
    bookmarked: false,
    visualPreset: 'mccb',
    wikiSearchQuery: 'load break switch disconnector rotary handle',
    summary:
      'Thiết bị đóng cắt cô lập nguồn an toàn bằng tay cho toàn bộ tủ điện hoặc từng nhánh máy. Có khả năng cắt dưới tải (AC-23A), tay xoay gắn cửa tủ liên động và lỗ khóa LOTO chống đóng điện nhầm.',
    voltages: ['380–480VAC 3P', '690VAC 3P', '230/400VAC'],
    signals: ['Power 3P'],
    standards: ['IEC 60947-3', 'UL 508', 'CE'],
    ipRating: 'IP65 (tay xoay cửa tủ)',
    mounting: 'Gắn đế DIN-rail / Mặt cửa tủ (Door-mount)',
    brands: ['ABB', 'Schneider Electric', 'Siemens', 'Eaton', 'CHINT Electric'],
    tags: ['cầu dao cách ly', 'load break', 'disconnect switch', 'loto', '-qs', 'tay xoay'],
    workingPrinciple:
      'Cơ cấu lò xo đóng/cắt nhanh (quick-make / quick-break) giúp tách tiếp điểm độc lập với tốc độ xoay tay của người vận hành, dập hồ quang an toàn trong buồng chia nhỏ và đảm bảo khe hở cách ly nhìn thấy/đáng tin cậy cho công tác bảo trì.',
    applications: [
      'Aptomat/cầu dao tổng đầu vào tủ điều khiển máy có tay xoay khóa LOTO trên cửa tủ.',
      'Cô lập cục bộ từng động cơ hoặc cụm thiết bị ngoài hiện trường (local isolator).',
      'Chuyển nguồn thủ công hoặc bypass bảo trì thiết bị.',
    ],
    selectionSpecs: [
      { label: 'Dòng định mức Ie', value: '16A – 1600A (tủ máy thường 32A–125A)' },
      { label: 'Loại sử dụng', value: 'AC-21A (tải thuần trở) / AC-23A (tải động cơ)' },
      { label: 'Số cực', value: '3P hoặc 4P (có cực trung tính đóng trước / cắt sau)' },
      { label: 'Phụ kiện an toàn', value: 'Tay xoay đỏ/vàng (Dừng khẩn), khóa ổ khóa LOTO, trục nối dài' },
    ],
    wiringNotes: [
      'Cầu dao cách ly KHÔNG có bảo vệ quá tải hay ngắn mạch — luôn phải có cầu chì hoặc MCCB/MCB phối hợp.',
      'Chọn thanh trục nối dài và tay xoay liên động cửa tủ sao cho khi đang ở vị trí I (ON) không mở được cửa.',
      'Nếu gắn cực phụ NO/NC, đấu vào tín hiệu interlock để ngắt nguồn điều khiển sớm hơn tiếp điểm chính.',
    ],
    pros: [
      'Khoảng hở cách ly chuẩn IEC 60947-3 đảm bảo an toàn tối đa khi bảo trì (LOTO).',
      'Độ bền cơ khí và khả năng cắt tải động cơ (AC-23A) vượt trội dao cách ly thường.',
    ],
    cons: [
      'Không tự nhảy khi ngắn mạch hoặc quá dòng.',
      'Cần căn chỉnh kỹ trục tay xoay khi lắp liên động cửa tủ.',
    ],
    troubleshooting: [
      {
        symptom: 'Không đóng được cửa tủ dù tay xoay đã ở vị trí OFF',
        cause: 'Trục nối dài bị lệch góc hoặc cắt sai chiều dài so với chiều sâu tủ.',
        check: 'Đo lại khoảng cách từ mặt đáy lắp switch đến mặt trong cánh tủ, điều chỉnh nẹp trục vuông góc.',
      },
      {
        symptom: 'Đầu cốt nóng khi chạy tải định mức',
        cause: 'Xiết bulong lực chưa đủ hoặc dùng cáp tiết diện nhỏ hơn dòng tải.',
        check: 'Siết đúng mô-men siết theo catalogue hãng và quét kiểm tra bằng camera nhiệt.',
      },
    ],
    series: [
      {
        id: 'abb-ot-switch',
        brandId: 'abb',
        brandName: 'ABB',
        country: 'Thụy Sĩ',
        region: 'europe',
        seriesName: 'OT Switch-Disconnector',
        sampleOrderCode: 'OT63F3',
        keySpecs: '3P · 63A · AC-23A · IEC 60947-3',
        certifications: ['CE', 'UL', 'IEC 60947-3'],
        officialUrl: 'https://new.abb.com/low-voltage/products/switches/switch-disconnectors',
      },
      {
        id: 'siemens-3ld2',
        brandId: 'siemens',
        brandName: 'Siemens',
        country: 'Đức',
        region: 'europe',
        seriesName: 'SENTRON 3LD2',
        sampleOrderCode: '3LD2504-0TK53',
        keySpecs: '3P · 63A · Tay xoay đỏ/vàng khóa cửa tủ IP65',
        certifications: ['CE', 'UL', 'IEC 60947-3'],
        officialUrl: 'https://sieportal.siemens.com/',
      },
    ],
    referenceLinks: [
      { label: 'Catalog ABB OT Switch', url: 'https://new.abb.com/low-voltage/products/switches/switch-disconnectors', kind: 'catalog' },
      { label: 'Tìm PDF Datasheet OT63F3 / 3LD2', url: 'https://www.google.com/search?q=OT63F3+3LD2504+load+break+switch+datasheet+filetype:pdf', kind: 'pdf-search' },
    ],
    relatedDeviceIds: ['mccb', 'mcb', 'industrial-fuse', 'estop-button', 'control-enclosure'],
    productImage: './uploads/wiki/load-break-switch.svg',
    imageAttribution: 'AutoBase Technical Illustration (SVG)',
  },
  {
    id: 'control-enclosure',
    dexNumber: 119,
    code: '=CAB / -E',
    nfpaCode: 'ENCL',
    name: 'Vỏ tủ điện công nghiệp (Enclosure IP54/IP66)',
    englishName: 'Industrial Electrical Enclosure (Wall/Floor)',
    category: 'panel-accessories',
    location: 'both',
    mastery: 'new',
    bookmarked: false,
    visualPreset: 'generic',
    wikiSearchQuery: 'industrial electrical enclosure IP66 Rittal',
    summary:
      'Vỏ bảo vệ cơ khí và môi trường cho toàn bộ thiết bị điện, PLC, biến tần. Chọn đúng cấp IP (bụi/nước), IK (va đập), vật liệu (thép sơn tĩnh điện / inox 304/316L) và khả năng tản nhiệt quyết định tuổi thọ cả hệ thống.',
    voltages: ['380–480VAC 3P', '230/400VAC', '24VDC'],
    signals: ['Power 3P'],
    standards: ['IEC 62208', 'IEC 60529 (IP)', 'UL Type 12/4X', 'CE'],
    ipRating: 'IP54 / IP55 / IP66',
    mounting: 'Treo tường (Compact) / Đứng sàn ghép dãy (Modular)',
    brands: ['Rittal', 'Schneider Electric', 'ABB'],
    tags: ['vỏ tủ điện', 'enclosure', 'ip66', 'inox 304', 'nema 4x', 'rittal'],
    workingPrinciple:
      'Kết cấu thép gấp kín có gioăng PU đúc liền quanh khung cửa và tấm đáy đi cáp (gland plate) giúp đạt cấp bảo vệ IP55–IP66. Tấm đế gá thiết bị (mounting plate) mạ kẽm bên trong tạo mặt phẳng nối đất đẳng thế EMC cho toàn bộ thanh DIN và biến tần.',
    applications: [
      'Tủ điều khiển máy, tủ PLC/HMI treo tường (dòng AX, CRN, SRN).',
      'Tủ phân phối tổng và tủ ghép dãy trung tâm điều khiển động cơ MCC (dòng VX25, Spacial SF).',
      'Tủ inox 304/316L cho ngành thực phẩm, dược phẩm rửa áp lực cao (IP66/IP69K) hoặc ven biển.',
    ],
    selectionSpecs: [
      { label: 'Cấp bảo vệ môi trường', value: 'IP54/55 (tủ đứng lớn), IP66 (tủ treo tường kín)' },
      { label: 'Cấp chống va đập', value: 'IK08 – IK10 (thép tấm 1.2–2.0 mm)' },
      { label: 'Vật liệu phổ biến', value: 'Thép sơn RAL 7035 / Inox 304 / Inox 316L / Composite GRP' },
      { label: 'Dự trù không gian trống', value: 'Chừa tối thiểu 20–30% diện tích mặt đế cho mở rộng & tản nhiệt' },
    ],
    wiringNotes: [
      'Bắt buộc nối dây tiếp địa PE mềm (vàng–xanh) từ cánh tủ và tấm mounting plate về thanh cái đất chính.',
      'Tính toán công suất tỏa nhiệt (W) của VFD + PSU 24VDC trước khi khoét quạt lọc gió hoặc gắn điều hòa tủ.',
      'Khi khoét lỗ lắp quạt lọc ở môi trường bụi/ẩm, cấp IP toàn tủ sẽ giảm xuống bằng cấp IP của quạt lọc.',
    ],
    pros: [
      'Tủ module hóa chuẩn hãng (Rittal, Schneider, ABB) giúp đồng bộ phụ kiện khóa, đèn, quạt, máng cáp.',
      'Đảm bảo chứng chỉ UL / CE / IEC 62208 khi xuất khẩu máy đi Châu Âu, Bắc Mỹ.',
    ],
    cons: [
      'Tủ inox 316L và điều hòa tủ đi kèm có chi phí đầu tư ban đầu cao.',
      'Chọn quá chật sẽ làm VFD quá nhiệt và rất khó bảo trì, bổ sung I/O sau này.',
    ],
    troubleshooting: [
      {
        symptom: 'Đọng nước bên trong tủ dù đã đóng kín cửa (IP66)',
        cause: 'Chênh lệch nhiệt độ ngày/đêm gây ngưng tụ hơi ẩm bên trong tủ kín.',
        check: 'Lắp điện trở sấy chống ngưng tụ kèm thermostat hoặc van thở cân bằng áp suất đáy tủ.',
      },
      {
        symptom: 'Nhiệt độ trong tủ tăng cao > 45°C làm báo lỗi biến tần',
        cause: 'Tấm lọc bụi quạt bị nghẹt hoặc công suất tản nhiệt tự nhiên không đủ.',
        check: 'Vệ sinh/thay tấm lọc bụi định kỳ; nếu môi trường ngoài nóng > 40°C phải chuyển sang điều hòa tủ.',
      },
    ],
    series: [
      {
        id: 'rittal-ax-vx25',
        brandId: 'rittal',
        brandName: 'Rittal',
        country: 'Đức',
        region: 'europe',
        seriesName: 'AX Compact / VX25 Baying',
        sampleOrderCode: 'AX 1050.000',
        keySpecs: '500×500×210 mm · Thép RAL 7035 · IP66 / IK10',
        certifications: ['CE', 'UL', 'IEC 62208'],
        officialUrl: 'https://www.rittal.com/com-en/products/PG0002SCHRANK1',
      },
      {
        id: 'schneider-spacial',
        brandId: 'schneider',
        brandName: 'Schneider Electric',
        country: 'Pháp',
        region: 'europe',
        seriesName: 'Spacial CRN / SF',
        sampleOrderCode: 'NSYCRN66200P',
        keySpecs: '600×600×200 mm · Kèm tấm đế · IP66 / IK10',
        certifications: ['CE', 'UL', 'IEC 62208'],
        officialUrl: 'https://www.se.com/ww/en/product-category/3800-enclosures/',
      },
    ],
    referenceLinks: [
      { label: 'Catalog Rittal AX / VX25', url: 'https://www.rittal.com/com-en/products/PG0002SCHRANK1', kind: 'catalog' },
      { label: 'Tìm PDF Datasheet AX 1050 / NSYCRN', url: 'https://www.google.com/search?q=Rittal+AX+1050+NSYCRN66200P+datasheet+filetype:pdf', kind: 'pdf-search' },
    ],
    relatedDeviceIds: ['cabinet-fan-heater', 'enclosure-ac', 'cable-gland-duct', 'load-break-switch', 'terminal-block'],
    productImage: './uploads/wiki/control-enclosure.svg',
    imageAttribution: 'AutoBase Technical Illustration (SVG)',
  },
];

for (const nd of NEW_DEVICES) {
  const idx = gallery.devices.findIndex((d) => d.id === nd.id);
  if (idx >= 0) {
    gallery.devices[idx] = { ...gallery.devices[idx], ...nd };
  } else {
    gallery.devices.push(nd);
  }
}

// Sanity check brand map for catalog models
const brandMap = new Map(gallery.brands.map((b) => [b.id, b]));
const deviceMap = new Map(gallery.devices.map((d) => [d.id, d]));

// 3. Fix catalog model categories for reassigned devices
let recatCount = 0;
for (const m of catalog.models) {
  if (reassignments[m.deviceId] && m.category !== reassignments[m.deviceId]) {
    m.category = reassignments[m.deviceId];
    recatCount += 1;
  }
}

// 4. Upsert realistic cross-brand catalog models for the 4 new devices
function mkModel({ id, modelCode, seriesName, variantLabel, deviceId, brandId, voltage, protocolOrSignal, ipRating, certifications, keySpecs, tier }) {
  const brand = brandMap.get(brandId);
  const dev = deviceMap.get(deviceId);
  if (!brand) throw new Error(`Unknown brandId: ${brandId}`);
  if (!dev) throw new Error(`Unknown deviceId: ${deviceId}`);
  const pdfQ = encodeURIComponent(`${brand.name} ${modelCode} ${seriesName} datasheet filetype:pdf`);
  return {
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
  };
}

const NEW_MODELS = [
  // Phase monitor relay (8)
  mkModel({ id: 'm-schneider-rm22tg20', modelCode: 'RM22TG20', seriesName: 'Zelio RM22', variantLabel: '3P · Mất/ngược pha · 2 C/O', deviceId: 'phase-monitor-relay', brandId: 'schneider', voltage: '208–480VAC 3P', protocolOrSignal: 'DO Relay 8A', ipRating: 'IP20', certifications: ['CE', 'UL', 'IEC 60255'], keySpecs: 'Rơ-le giám sát mất pha & thứ tự pha 3P, rộng 22.5mm, ngõ ra 2 C/O', tier: 'Standard' }),
  mkModel({ id: 'm-schneider-rm22tr33', modelCode: 'RM22TR33', seriesName: 'Zelio RM22', variantLabel: '3P · Quá/thấp áp · Mất pha', deviceId: 'phase-monitor-relay', brandId: 'schneider', voltage: '380–480VAC 3P', protocolOrSignal: 'DO Relay 8A', ipRating: 'IP20', certifications: ['CE', 'UL', 'IEC 60255'], keySpecs: 'Bảo vệ quá/thấp áp, mất pha, ngược pha, trễ tác động 0.1–30s', tier: 'Premium' }),
  mkModel({ id: 'm-siemens-3ug4512-1br20', modelCode: '3UG4512-1BR20', seriesName: 'SIRIUS 3UG4', variantLabel: '3P · Mất/ngược pha · 2 C/O', deviceId: 'phase-monitor-relay', brandId: 'siemens', voltage: '160–690VAC 3P', protocolOrSignal: 'DO Relay', ipRating: 'IP20', certifications: ['CE', 'UL', 'IEC 60947'], keySpecs: 'Giám sát mất pha, ngược pha, lệch pha dải rộng 160–690VAC', tier: 'Standard' }),
  mkModel({ id: 'm-siemens-3ug4614-1br20', modelCode: '3UG4614-1BR20', seriesName: 'SIRIUS 3UG4', variantLabel: '3P · LCD · Quá/thấp/lệch pha', deviceId: 'phase-monitor-relay', brandId: 'siemens', voltage: '160–690VAC 3P', protocolOrSignal: 'DO Relay', ipRating: 'IP20', certifications: ['CE', 'UL', 'IEC 60947'], keySpecs: 'Hiển thị LCD trực tiếp điện áp, bảo vệ đa năng mất/ngược/quá/thấp/lệch pha', tier: 'Premium' }),
  mkModel({ id: 'm-abb-cm-pfs-s', modelCode: 'CM-PFS.S', seriesName: 'CM Range', variantLabel: '3P · Mất/ngược pha · 2 C/O', deviceId: 'phase-monitor-relay', brandId: 'abb', voltage: '200–500VAC 3P', protocolOrSignal: 'DO Relay 4A', ipRating: 'IP20', certifications: ['CE', 'UL', 'IEC 60255'], keySpecs: 'Rơ-le giám sát mất/ngược pha nhỏ gọn 22.5mm, tự cấp nguồn đo', tier: 'Standard' }),
  mkModel({ id: 'm-abb-cm-mps-41s', modelCode: 'CM-MPS.41S', seriesName: 'CM Range', variantLabel: '3P · Đa năng · Quá/thấp áp', deviceId: 'phase-monitor-relay', brandId: 'abb', voltage: '300–500VAC 3P', protocolOrSignal: 'DO Relay 4A', ipRating: 'IP20', certifications: ['CE', 'UL', 'IEC 60255'], keySpecs: 'Bảo vệ đủ mất pha, ngược pha, quá/thấp áp, mất cân bằng pha, có độ trễ', tier: 'Premium' }),
  mkModel({ id: 'm-omron-k8ab-ph1', modelCode: 'K8AB-PH1', seriesName: 'K8AB Series', variantLabel: '3P · Mất/ngược pha · 2 C/O', deviceId: 'phase-monitor-relay', brandId: 'omron', voltage: '200–480VAC 3P', protocolOrSignal: 'DO Relay 6A', ipRating: 'IP20', certifications: ['CE', 'UL', 'JIS'], keySpecs: 'Phát hiện nhanh mất pha & ngược thứ tự pha cho tủ máy Nhật/Châu Á', tier: 'Standard' }),
  mkModel({ id: 'm-finder-70-61-8-400', modelCode: '70.61.8.400.0000', seriesName: 'Series 70', variantLabel: '3P · Mất/ngược pha · 1 C/O', deviceId: 'phase-monitor-relay', brandId: 'finder', voltage: '400VAC 3P', protocolOrSignal: 'DO Relay 6A', ipRating: 'IP20', certifications: ['CE', 'UL', 'IEC 60255'], keySpecs: 'Module DIN-rail mỏng 17.5mm giám sát lỗi pha & thứ tự pha', tier: 'Standard' }),
  mkModel({ id: 'm-chint-xj3-g', modelCode: 'XJ3-G', seriesName: 'XJ3 Series', variantLabel: '3P · Mất/ngược/lệch pha', deviceId: 'phase-monitor-relay', brandId: 'chint', voltage: '380VAC 3P', protocolOrSignal: 'DO Relay 5A', ipRating: 'IP20', certifications: ['CE', 'IEC 60947'], keySpecs: 'Rơ-le bảo vệ pha kinh tế cho bơm, quạt, máy nén 3 pha phổ thông', tier: 'Economy' }),

  // AC Induction Motor (8)
  mkModel({ id: 'm-siemens-1le1003-1ab42', modelCode: '1LE1003-1AB42-2AA4', seriesName: 'SIMOTICS GP 1LE1', variantLabel: '2.2kW · 4P · IE3 · 400V', deviceId: 'ac-induction-motor', brandId: 'siemens', voltage: '400VAC 3P', protocolOrSignal: 'Power 3P', ipRating: 'IP55', certifications: ['CE', 'IEC 60034', 'IE3'], keySpecs: 'Động cơ 3 pha vỏ nhôm 2.2kW, 1455 rpm, frame 100L, hiệu suất IE3', tier: 'Premium' }),
  mkModel({ id: 'm-siemens-1le1003-1cb02', modelCode: '1LE1003-1CB02-2AA4', seriesName: 'SIMOTICS GP 1LE1', variantLabel: '5.5kW · 4P · IE3 · 400V', deviceId: 'ac-induction-motor', brandId: 'siemens', voltage: '400VAC 3P', protocolOrSignal: 'Power 3P', ipRating: 'IP55', certifications: ['CE', 'IEC 60034', 'IE3'], keySpecs: 'Động cơ 3 pha 5.5kW, 1470 rpm, frame 132S, hiệu suất IE3, chân đế B3', tier: 'Premium' }),
  mkModel({ id: 'm-siemens-1le1003-1db22', modelCode: '1LE1003-1DB22-2AA4', seriesName: 'SIMOTICS GP 1LE1', variantLabel: '11kW · 4P · IE3 · 400V', deviceId: 'ac-induction-motor', brandId: 'siemens', voltage: '400VAC 3P', protocolOrSignal: 'Power 3P', ipRating: 'IP55', certifications: ['CE', 'IEC 60034', 'IE3'], keySpecs: 'Động cơ 3 pha 11kW, 1475 rpm, frame 160M, sẵn sàng chạy VFD', tier: 'Premium' }),
  mkModel({ id: 'm-abb-m3bp-100lb-4', modelCode: 'M3BP 100LB 4', seriesName: 'Process Performance M3BP', variantLabel: '2.2kW · 4P · IE3 · 400V', deviceId: 'ac-induction-motor', brandId: 'abb', voltage: '400VAC 3P', protocolOrSignal: 'Power 3P', ipRating: 'IP55', certifications: ['CE', 'IEC 60034', 'IE3'], keySpecs: 'Vỏ gang đúc chịu môi trường nặng 2.2kW, 4 cực, IE3, IP55', tier: 'Premium' }),
  mkModel({ id: 'm-abb-m3bp-132sm-4', modelCode: 'M3BP 132SM 4', seriesName: 'Process Performance M3BP', variantLabel: '5.5kW · 4P · IE3 · 400V', deviceId: 'ac-induction-motor', brandId: 'abb', voltage: '400VAC 3P', protocolOrSignal: 'Power 3P', ipRating: 'IP55', certifications: ['CE', 'IEC 60034', 'IE3'], keySpecs: 'Vỏ gang công nghiệp 5.5kW, 4 cực, IE3, tối ưu bơm/quạt/băng tải', tier: 'Premium' }),
  mkModel({ id: 'm-sew-drn100l4', modelCode: 'DRN100L4', seriesName: 'DRN Series IE3', variantLabel: '2.2kW · 4P · IE3 · 400V', deviceId: 'ac-induction-motor', brandId: 'sew', voltage: '400VAC 3P', protocolOrSignal: 'Power 3P', ipRating: 'IP55', certifications: ['CE', 'UL', 'IE3'], keySpecs: 'Motor AC 2.2kW mô-đun hóa, dễ ghép hộp giảm tốc SEW & phanh từ', tier: 'Premium' }),
  mkModel({ id: 'm-sew-drn132s4', modelCode: 'DRN132S4', seriesName: 'DRN Series IE3', variantLabel: '5.5kW · 4P · IE3 · 400V', deviceId: 'ac-induction-motor', brandId: 'sew', voltage: '400VAC 3P', protocolOrSignal: 'Power 3P', ipRating: 'IP55', certifications: ['CE', 'UL', 'IE3'], keySpecs: 'Motor AC 5.5kW IE3, tùy chọn encoder & phanh giữ BE', tier: 'Premium' }),
  mkModel({ id: 'm-nidec-lses-100l', modelCode: 'LSES 100L', seriesName: 'Leroy-Somer LSES', variantLabel: '2.2kW · 4P · IE3 · 400V', deviceId: 'ac-induction-motor', brandId: 'nidec', voltage: '400VAC 3P', protocolOrSignal: 'Power 3P', ipRating: 'IP55', certifications: ['CE', 'IEC 60034', 'IE3'], keySpecs: 'Động cơ 3 pha IE3 độ ồn thấp, hiệu suất cao cho HVAC và bơm', tier: 'Standard' }),

  // Load break switch (8)
  mkModel({ id: 'm-abb-ot63f3', modelCode: 'OT63F3', seriesName: 'OT Series', variantLabel: '3P · 63A · DIN/Base', deviceId: 'load-break-switch', brandId: 'abb', voltage: '400–690VAC 3P', protocolOrSignal: 'Power 3P', ipRating: 'IP20 (thân)', certifications: ['CE', 'UL', 'IEC 60947-3'], keySpecs: 'Cầu dao cách ly phụ tải 3P 63A, AC-23A, gắn DIN hoặc bắt đế', tier: 'Standard' }),
  mkModel({ id: 'm-abb-ot125f3', modelCode: 'OT125F3', seriesName: 'OT Series', variantLabel: '3P · 125A · DIN/Base', deviceId: 'load-break-switch', brandId: 'abb', voltage: '400–690VAC 3P', protocolOrSignal: 'Power 3P', ipRating: 'IP20 (thân)', certifications: ['CE', 'UL', 'IEC 60947-3'], keySpecs: 'Cầu dao cách ly 3P 125A cho tủ tổng MDB/DB nhỏ và tủ MCC', tier: 'Standard' }),
  mkModel({ id: 'm-schneider-a9s65363', modelCode: 'A9S65363', seriesName: 'Acti9 iSW', variantLabel: '3P · 63A · DIN-rail', deviceId: 'load-break-switch', brandId: 'schneider', voltage: '415VAC 3P', protocolOrSignal: 'Power 3P', ipRating: 'IP20', certifications: ['CE', 'IEC 60947-3'], keySpecs: 'Cầu dao cách ly tép Acti9 iSW 3P 63A lắp thanh DIN chuẩn', tier: 'Standard' }),
  mkModel({ id: 'm-schneider-vbf3', modelCode: 'VBF3', seriesName: 'TeSys Vario', variantLabel: '3P · 63A · Tay xoay cửa tủ', deviceId: 'load-break-switch', brandId: 'schneider', voltage: '690VAC 3P', protocolOrSignal: 'Power 3P', ipRating: 'IP65', certifications: ['CE', 'UL', 'IEC 60947-3'], keySpecs: 'Bộ cầu dao cách ly cửa tủ 3P 63A có khóa LOTO mặt trước IP65', tier: 'Standard' }),
  mkModel({ id: 'm-siemens-3ld2504-0tk53', modelCode: '3LD2504-0TK53', seriesName: 'SENTRON 3LD2', variantLabel: '3P · 63A · Tay xoay đỏ/vàng', deviceId: 'load-break-switch', brandId: 'siemens', voltage: '690VAC 3P', protocolOrSignal: 'Power 3P', ipRating: 'IP65', certifications: ['CE', 'UL', 'IEC 60947-3'], keySpecs: 'Cầu dao tổng dừng khẩn 3P 63A, tay xoay đỏ/vàng khóa 3 ổ LOTO', tier: 'Premium' }),
  mkModel({ id: 'm-siemens-3ld2704-0tk53', modelCode: '3LD2704-0TK53', seriesName: 'SENTRON 3LD2', variantLabel: '3P · 100A · Tay xoay đỏ/vàng', deviceId: 'load-break-switch', brandId: 'siemens', voltage: '690VAC 3P', protocolOrSignal: 'Power 3P', ipRating: 'IP65', certifications: ['CE', 'UL', 'IEC 60947-3'], keySpecs: 'Cầu dao cách ly tổng 3P 100A AC-23A dùng làm isolator cửa tủ máy', tier: 'Premium' }),
  mkModel({ id: 'm-eaton-p3-63-ea-svb', modelCode: 'P3-63/EA/SVB', seriesName: 'Moeller P3', variantLabel: '3P · 63A · Khóa LOTO cửa tủ', deviceId: 'load-break-switch', brandId: 'eaton', voltage: '690VAC 3P', protocolOrSignal: 'Power 3P', ipRating: 'IP65', certifications: ['CE', 'UL', 'IEC 60947-3'], keySpecs: 'Cầu dao cam chính P3 63A đỏ/vàng lắp mặt tủ chuẩn UL/IEC', tier: 'Standard' }),
  mkModel({ id: 'm-chint-nh40-125-3', modelCode: 'NH40-125/3', seriesName: 'NH40 Series', variantLabel: '3P · 125A · Kinh tế', deviceId: 'load-break-switch', brandId: 'chint', voltage: '415VAC 3P', protocolOrSignal: 'Power 3P', ipRating: 'IP20', certifications: ['CE', 'IEC 60947-3'], keySpecs: 'Cầu dao cách ly 3P 125A giải pháp kinh tế cho tủ phân phối', tier: 'Economy' }),

  // Control enclosure (7)
  mkModel({ id: 'm-rittal-ax-1050', modelCode: 'AX 1050.000', seriesName: 'AX Compact', variantLabel: '500×500×210 mm · IP66', deviceId: 'control-enclosure', brandId: 'rittal', voltage: '400VAC / 24VDC', protocolOrSignal: 'Power 3P', ipRating: 'IP66', certifications: ['CE', 'UL', 'IEC 62208'], keySpecs: 'Tủ thép sơn RAL 7035 treo tường, gioăng PU, tấm đế mạ kẽm, IK10', tier: 'Premium' }),
  mkModel({ id: 'm-rittal-ax-1076', modelCode: 'AX 1076.000', seriesName: 'AX Compact', variantLabel: '600×760×210 mm · IP66', deviceId: 'control-enclosure', brandId: 'rittal', voltage: '400VAC / 24VDC', protocolOrSignal: 'Power 3P', ipRating: 'IP66', certifications: ['CE', 'UL', 'IEC 62208'], keySpecs: 'Tủ điều khiển PLC/VFD treo tường cỡ trung, thép 1.5mm, chuẩn UL/CE', tier: 'Premium' }),
  mkModel({ id: 'm-rittal-vx-8806', modelCode: 'VX 8806.000', seriesName: 'VX25 Baying', variantLabel: '800×2000×600 mm · IP55', deviceId: 'control-enclosure', brandId: 'rittal', voltage: '400VAC / 24VDC', protocolOrSignal: 'Power 3P', ipRating: 'IP55', certifications: ['CE', 'UL', 'IEC 62208'], keySpecs: 'Tủ đứng công nghiệp module hóa ghép dãy cho MCC & tủ điều khiển tổng', tier: 'Premium' }),
  mkModel({ id: 'm-schneider-nsycrn66200p', modelCode: 'NSYCRN66200P', seriesName: 'Spacial CRN', variantLabel: '600×600×200 mm · IP66', deviceId: 'control-enclosure', brandId: 'schneider', voltage: '400VAC / 24VDC', protocolOrSignal: 'Power 3P', ipRating: 'IP66', certifications: ['CE', 'UL', 'IEC 62208'], keySpecs: 'Tủ thép treo tường kèm tấm gá phẳng, IK10, chống bụi nước IP66', tier: 'Standard' }),
  mkModel({ id: 'm-schneider-nsysf20860', modelCode: 'NSYSF20860', seriesName: 'Spacial SF', variantLabel: '800×2000×600 mm · IP55', deviceId: 'control-enclosure', brandId: 'schneider', voltage: '400VAC / 24VDC', protocolOrSignal: 'Power 3P', ipRating: 'IP55', certifications: ['CE', 'UL', 'IEC 62208'], keySpecs: 'Khung tủ đứng liền khối chịu tải cao, ghép dãy linh hoạt cho nhà máy', tier: 'Premium' }),
  mkModel({ id: 'm-abb-srn6420k', modelCode: 'SRN6420K', seriesName: 'SR2 Enclosures', variantLabel: '600×400×200 mm · IP65', deviceId: 'control-enclosure', brandId: 'abb', voltage: '400VAC / 24VDC', protocolOrSignal: 'Power 3P', ipRating: 'IP65', certifications: ['CE', 'IEC 62208'], keySpecs: 'Vỏ tủ thép monoblock gắn tường IP65 kèm tấm đáy & tấm đế lắp đặt', tier: 'Standard' }),
  mkModel({ id: 'm-abb-is2-200806', modelCode: 'IS2-200806', seriesName: 'IS2 Modular', variantLabel: '800×2000×600 mm · IP65', deviceId: 'control-enclosure', brandId: 'abb', voltage: '400VAC / 24VDC', protocolOrSignal: 'Power 3P', ipRating: 'IP65', certifications: ['CE', 'UL', 'IEC 62208'], keySpecs: 'Tủ đứng module hóa IP65 dùng cho điều khiển tự động hóa và phân phối điện', tier: 'Premium' }),
];

let addedModels = 0;
let updatedModels = 0;
for (const nm of NEW_MODELS) {
  const idx = catalog.models.findIndex((m) => m.id === nm.id);
  if (idx >= 0) {
    catalog.models[idx] = { ...catalog.models[idx], ...nm };
    updatedModels += 1;
  } else {
    catalog.models.push(nm);
    addedModels += 1;
  }
}

fs.writeFileSync(GALLERY_PATH, JSON.stringify(gallery, null, 2) + '\n', 'utf8');
fs.writeFileSync(CATALOG_PATH, JSON.stringify(catalog, null, 2) + '\n', 'utf8');

console.log(
  `Done! devices=${gallery.devices.length}, models=${catalog.models.length} (re-categorized=${recatCount}, added=${addedModels}, updated=${updatedModels})`,
);
