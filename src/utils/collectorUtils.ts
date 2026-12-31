import type {
  Device,
  DeviceCategory,
  DeviceLocation,
  GlobalBrand,
  MasteryLevel,
  VisualPresetKey,
} from '../types/gallery';
import {
  normalizeCategory,
  SIGNAL_PRESETS,
  STANDARD_PRESETS,
  VOLTAGE_PRESETS,
} from '../constants/taxonomy';

// === RFC-4180 CSV PARSER & TEMPLATE ===

function parseCsvRows(text: string): string[][] {
  const clean = text.replace(/^\uFEFF/, '');
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = '';
  let inQuotes = false;

  for (let i = 0; i < clean.length; i++) {
    const ch = clean[i];
    const next = clean[i + 1];

    if (inQuotes) {
      if (ch === '"' && next === '"') {
        cell += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        cell += ch;
      }
    } else {
      if (ch === '"') {
        inQuotes = true;
      } else if (ch === ',') {
        row.push(cell.trim());
        cell = '';
      } else if (ch === '\r' && next === '\n') {
        row.push(cell.trim());
        rows.push(row);
        row = [];
        cell = '';
        i++;
      } else if (ch === '\n' || ch === '\r') {
        row.push(cell.trim());
        rows.push(row);
        row = [];
        cell = '';
      } else {
        cell += ch;
      }
    }
  }

  if (cell.length > 0 || row.length > 0) {
    row.push(cell.trim());
    rows.push(row);
  }
  return rows.filter((r) => r.some((c) => c.length > 0));
}

function splitSemi(val: string | undefined): string[] {
  if (!val) return [];
  return val
    .split(/[;|]/)
    .map((s) => s.trim())
    .filter(Boolean);
}

export function downloadCsvTemplate(): void {
  const header = [
    'code',
    'nfpaCode',
    'name',
    'englishName',
    'category',
    'location',
    'summary',
    'voltages',
    'signals',
    'standards',
    'ipRating',
    'mounting',
    'brands',
    'tags',
    'workingPrinciple',
    'datasheetUrl',
  ].join(',');

  const sample1 = [
    '"IEC -B"',
    '"FT"',
    '"Đồng hồ lưu lượng bánh răng bầu dục"',
    '"Oval Gear Flowmeter"',
    '"process-instruments"',
    '"field"',
    '"Đo lưu lượng thể tích chất lỏng nhớt cao (dầu, nhựa, mật) độ chính xác cao."',
    '"24VDC"',
    '"Pulse/Encoder;AI 4-20mA;HART"',
    '"CE;ATEX"',
    '"IP66"',
    '"Mặt bích / Ren NPT"',
    '"Endress+Hauser;Kobold"',
    '"dầu nhớt;lưu lượng kế;positive displacement"',
    '"Hai bánh răng bầu dục ăn khớp quay theo thể tích chất lỏng đi qua."',
    '""',
  ].join(',');

  const sample2 = [
    '"IEC -A"',
    '"UPS"',
    '"Bộ chuyển mạch tự động ATS"',
    '"Automatic Transfer Switch"',
    '"power-protection"',
    '"cabinet"',
    '"Chuyển đổi nguồn tự động giữa điện lưới và máy phát điện dự phòng."',
    '"380–480VAC 3P"',
    '"Power 3P;Modbus RTU/TCP"',
    '"IEC 60947-6-1;CE"',
    '"IP30"',
    '"Bắt tấm panel"',
    '"Schneider Electric;ABB;LS Electric"',
    '"ATS;chuyển nguồn;máy phát"',
    '"Cơ cấu động cơ hoặc cuộn hút đóng cắt liên động cơ khí giữa 2 nguồn."',
    '""',
  ].join(',');

  const csv = `\uFEFF${header}\n${sample1}\n${sample2}\n`;
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'autodex-template.csv';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

const VALID_LOCATIONS = new Set<DeviceLocation>(['cabinet', 'field', 'both']);

function guessPresetFromCategory(cat: DeviceCategory): VisualPresetKey {
  switch (cat) {
    case 'power-protection':
      return 'mcb';
    case 'motor-control':
      return 'vfd';
    case 'discrete-sensors':
      return 'inductive-sensor';
    case 'process-instruments':
      return 'pressure-tx';
    case 'actuators-valves':
      return 'solenoid-valve';
    case 'control-hmi':
      return 'plc-modular';
    case 'functional-safety':
      return 'safety-relay';
    case 'networking':
      return 'industrial-switch';
    case 'robotics-intralogistics':
      return 'robot-arm';
    case 'field-test-tools':
      return 'multimeter';
    default:
      return 'generic';
  }
}

export function parseDevicesFromCsv(text: string): Device[] {
  const rows = parseCsvRows(text);
  if (rows.length < 2) return [];

  const headers = rows[0].map((h) => h.trim().toLowerCase());
  const col = (r: string[], key: string): string => {
    const idx = headers.indexOf(key.toLowerCase());
    return idx >= 0 ? (r[idx] || '').trim() : '';
  };

  const results: Device[] = [];
  for (let i = 1; i < rows.length; i++) {
    const r = rows[i];
    const name = col(r, 'name');
    if (!name) continue;
    const category = normalizeCategory(col(r, 'category'));
    const rawLoc = col(r, 'location').toLowerCase() as DeviceLocation;
    const location: DeviceLocation = VALID_LOCATIONS.has(rawLoc) ? rawLoc : 'cabinet';
    const slug = name
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 32);

    results.push({
      id: `${slug || 'csv-dev'}-${Date.now().toString(36)}-${i}`,
      code: col(r, 'code') || 'IEC -',
      nfpaCode: col(r, 'nfpaCode') || undefined,
      name,
      englishName: col(r, 'englishName') || name,
      category,
      location,
      mastery: 'new' as MasteryLevel,
      visualPreset: guessPresetFromCategory(category),
      summary: col(r, 'summary') || 'Thiết bị nhập từ file CSV.',
      voltages: splitSemi(col(r, 'voltages')),
      signals: splitSemi(col(r, 'signals')),
      standards: splitSemi(col(r, 'standards')),
      ipRating: col(r, 'ipRating') || 'IP20',
      mounting: col(r, 'mounting') || 'DIN rail 35mm',
      brands: splitSemi(col(r, 'brands')),
      tags: splitSemi(col(r, 'tags')),
      workingPrinciple: col(r, 'workingPrinciple'),
      applications: [],
      selectionSpecs: [],
      wiringNotes: [],
      pros: [],
      cons: [],
      troubleshooting: [],
      series: [],
      datasheetUrl: col(r, 'datasheetUrl') || undefined,
      updatedAt: new Date().toISOString(),
    });
  }
  return results;
}

// === CLIENT-SIDE PDF DATASHEET EXTRACTOR (pdfjs-dist) ===

export interface ExtractedPdfInfo {
  fileName: string;
  pageCount: number;
  suggestedName: string;
  matchedBrands: string[];
  voltages: string[];
  signals: string[];
  standards: string[];
  ipRating: string;
  orderCodes: string[];
  previewText: string;
}

export async function extractSpecsFromPdf(
  file: File,
  knownBrands: GlobalBrand[],
): Promise<ExtractedPdfInfo> {
  const pdfjs = await import('pdfjs-dist');
  pdfjs.GlobalWorkerOptions.workerSrc = new URL(
    'pdfjs-dist/build/pdf.worker.min.mjs',
    import.meta.url,
  ).toString();

  const arrayBuffer = await file.arrayBuffer();
  const pdf = await pdfjs.getDocument({ data: arrayBuffer }).promise;
  const maxPages = Math.min(pdf.numPages, 6);

  let fullText = '';
  for (let p = 1; p <= maxPages; p++) {
    const page = await pdf.getPage(p);
    const content = await page.getTextContent();
    const pageStr = content.items
      .map((item) => ('str' in item ? item.str : ''))
      .join(' ');
    fullText += `\n${pageStr}`;
  }

  const normalized = fullText.replace(/\s+/g, ' ').trim();
  const lower = normalized.toLowerCase();

  // Match known global brands
  const matchedBrands = knownBrands
    .filter((b) => {
      const simpleName = b.name.split('(')[0].trim().toLowerCase();
      return simpleName.length >= 3 && lower.includes(simpleName);
    })
    .map((b) => b.name)
    .slice(0, 5);

  // Detect voltages
  const voltages = new Set<string>();
  const voltMatchers: [RegExp, string][] = [
    [/24\s*v\s*dc/i, '24VDC'],
    [/12\s*[-–]\s*24\s*v\s*dc/i, '12–24VDC'],
    [/48\s*v\s*dc/i, '48VDC'],
    [/100\s*[-–]\s*240\s*v\s*ac/i, '100–240VAC'],
    [/220\s*v\s*ac|230\s*v\s*ac/i, '220VAC 1P'],
    [/380|400|480\s*v\s*ac/i, '380–480VAC 3P'],
    [/690\s*v/i, '690VAC 3P'],
  ];
  for (const [rx, label] of voltMatchers) {
    if (rx.test(normalized) && VOLTAGE_PRESETS.includes(label)) {
      voltages.add(label);
    }
  }

  // Detect signals & protocols
  const signals = new Set<string>();
  const sigMatchers: [RegExp, string][] = [
    [/4\s*[-–]\s*20\s*ma/i, 'AI 4-20mA'],
    [/0\s*[-–]\s*10\s*v/i, 'AI 0-10V'],
    [/\bprofinet\b/i, 'PROFINET'],
    [/\bethernet\/ip\b/i, 'EtherNet/IP'],
    [/\bmodbus\b/i, 'Modbus RTU/TCP'],
    [/\bethercat\b/i, 'EtherCAT'],
    [/\bio-link\b/i, 'IO-Link'],
    [/\bhart\b/i, 'HART'],
    [/\bcanopen\b/i, 'CANopen'],
    [/\bprofibus\b/i, 'PROFIBUS PA/DP'],
    [/\bopc\s*ua\b/i, 'OPC UA'],
    [/\bmqtt\b/i, 'MQTT'],
    [/\bpt100\b|\brtd\b|\bthermocouple\b/i, 'RTD/TC'],
    [/\bprofisafe\b|\bfsoe\b/i, 'FSoE/PROFIsafe'],
    [/\bencoder\b|\bpulse\b/i, 'Pulse/Encoder'],
    [/\bpneumatic\b/i, 'Pneumatic'],
  ];
  for (const [rx, label] of sigMatchers) {
    if (rx.test(normalized) && SIGNAL_PRESETS.includes(label)) {
      signals.add(label);
    }
  }

  // Detect standards / certifications
  const standards = new Set<string>();
  const stdMatchers: [RegExp, string][] = [
    [/iec\s*60947/i, 'IEC 60947'],
    [/iec\s*61131/i, 'IEC 61131-3'],
    [/\batex\b|\biecex\b/i, 'ATEX / IECEx'],
    [/\bsil\s*3\b/i, 'SIL 3'],
    [/\bpl\s*e\b/i, 'PL e'],
    [/iso\s*13849/i, 'ISO 13849-1'],
    [/ul\s*508/i, 'UL 508A'],
    [/\bce\b/i, 'CE'],
    [/namur/i, 'NAMUR NE 43'],
  ];
  for (const [rx, label] of stdMatchers) {
    if (rx.test(normalized) && STANDARD_PRESETS.includes(label)) {
      standards.add(label);
    }
  }

  // Detect IP rating
  const ipMatches = Array.from(
    new Set((normalized.match(/\bIP[2-6][0-9]K?\b/gi) || []).map((s) => s.toUpperCase())),
  );
  const ipRating = ipMatches.slice(0, 2).join(' / ') || 'IP20';

  // Detect sample order codes
  const codeMatches = Array.from(
    new Set(
      normalized.match(/\b[A-Z]{2,5}[0-9]{2,}[A-Z0-9-]{2,12}\b/g) || [],
    ),
  )
    .filter((c) => !/^HTTP|^IEC|^ISO|^IEEE|^EN[0-9]+/.test(c))
    .slice(0, 6);

  const suggestedName = file.name
    .replace(/\.pdf$/i, '')
    .replace(/[-_]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  return {
    fileName: file.name,
    pageCount: pdf.numPages,
    suggestedName,
    matchedBrands,
    voltages: Array.from(voltages),
    signals: Array.from(signals),
    standards: Array.from(standards),
    ipRating,
    orderCodes: codeMatches,
    previewText: normalized.slice(0, 500),
  };
}
