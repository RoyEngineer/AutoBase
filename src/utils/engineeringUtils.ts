import type { BomItem, CatalogModel } from '../types/gallery';

// ================= 1. CROSS-BRAND EQUIVALENT RECOMMENDER =================

interface ExtractedAttrs {
  kw?: number;
  amps?: number;
  poles?: number;
  coilV?: string;
  dcOutV?: string;
  protocols: string[];
  barMax?: number;
  inch?: number;
  kg?: number;
  sizeM?: string;
  pnpNpn?: string;
  valveWay?: string;
  dn?: number;
  icuKa?: number;
  cutout?: string;
}

const VALUE_BRANDS = new Set([
  'chint',
  'airtac',
  'delta',
  'ls-electric',
  'inovance',
  'autonics',
  'weintek',
  'meanwell',
  'hanyoung-nux',
  'fatek',
]);

const PREMIUM_BRANDS = new Set([
  'siemens',
  'abb',
  'rockwell',
  'beckhoff',
  'endress-hauser',
  'emerson',
  'yokogawa',
  'kuka',
  'universal-robots',
  'fanuc',
  'pilz',
  'sick',
  'keyence',
  'fluke',
  'krohne',
  'phoenix-contact',
  'vega',
  'bosch-rexroth',
  'burkert',
  'schmersal',
  'leuze',
  'baumer',
  'r-stahl',
  'epson-robots',
  'patlite',
  'socomec',
  'lapp',
  'helukabel',
  'igus',
]);

function extractAttrs(m: CatalogModel): ExtractedAttrs {
  const txt = `${m.variantLabel} ${m.keySpecs} ${m.voltage} ${m.protocolOrSignal}`.toLowerCase();
  const protocols: string[] = [];
  for (const p of ['profinet', 'ethercat', 'ethernet/ip', 'modbus', 'io-link', 'hart', 'cc-link', 'canopen', 'profibus', 'opc ua', 'mqtt']) {
    if (txt.includes(p)) protocols.push(p);
  }

  const kwMatch = /(\d+(?:\.\d+)?)\s*kw/.exec(txt);
  const ampMatch = /(\d+(?:\.\d+)?)\s*a(?![a-z])/.exec(m.variantLabel.toLowerCase());
  const poleMatch = /([1234])p\b/.exec(m.variantLabel.toLowerCase());
  const mMatch = /\bm(8|12|18|30)\b/.exec(txt);
  const barMatch = /(\d+(?:\.\d+)?)\s*bar/.exec(txt);
  const inchMatch = /(\d+(?:\.\d+)?)\s*"/.exec(m.variantLabel);
  const kgMatch = /(\d+(?:\.\d+)?)\s*kg/.exec(m.variantLabel.toLowerCase());
  const dnMatch = /\bdn(\d{2,3})\b/.exec(txt);
  const wayMatch = /(5\/2|5\/3|4\/2|4\/3|2\/2)/.exec(txt);
  const icuMatch = /(\d+(?:\.\d+)?)\s*ka\b/.exec(txt);
  const cutoutMatch = /(48[×x]48|96[×x]96|72[×x]72|96[×x]48|ø\s*(?:22|25|30))/.exec(txt);

  let coilV: string | undefined;
  if (txt.includes('24vdc')) coilV = '24VDC';
  else if (txt.includes('220vac') || txt.includes('230vac')) coilV = '220/230VAC';

  let dcOutV: string | undefined;
  if (m.deviceId === 'psu-24v' && txt.includes('24vdc')) dcOutV = '24VDC';

  let pnpNpn: string | undefined;
  if (txt.includes('pnp') && !txt.includes('npn')) pnpNpn = 'PNP';
  else if (txt.includes('npn') && !txt.includes('pnp')) pnpNpn = 'NPN';

  return {
    kw: kwMatch ? Number(kwMatch[1]) : undefined,
    amps: ampMatch ? Number(ampMatch[1]) : undefined,
    poles: poleMatch ? Number(poleMatch[1]) : undefined,
    coilV,
    dcOutV,
    protocols,
    barMax: barMatch ? Number(barMatch[1]) : undefined,
    inch: inchMatch ? Number(inchMatch[1]) : undefined,
    kg: kgMatch ? Number(kgMatch[1]) : undefined,
    sizeM: mMatch ? `M${mMatch[1]}` : undefined,
    pnpNpn,
    valveWay: wayMatch ? wayMatch[1] : undefined,
    dn: dnMatch ? Number(dnMatch[1]) : undefined,
    icuKa: icuMatch ? Number(icuMatch[1]) : undefined,
    cutout: cutoutMatch ? cutoutMatch[1].replace('x', '×').replace(/\s+/g, '') : undefined,
  };
}

function closenessScore(a: number, b: number): number {
  const max = Math.max(a, b, 0.001);
  const diffRatio = Math.abs(a - b) / max;
  if (diffRatio <= 0.05) return 1;
  if (diffRatio <= 0.25) return 0.78;
  if (diffRatio <= 0.5) return 0.5;
  if (diffRatio <= 1.0) return 0.25;
  return 0;
}

export interface EquivalentSuggestion {
  model: CatalogModel;
  score: number;
  badge: 'Tương đương sát' | 'Kinh tế hơn' | 'Cao cấp hơn' | 'Thay thế cùng loại';
  matchedPoints: string[];
  caution?: string;
}

export function findEquivalentModels(
  target: CatalogModel,
  allModels: CatalogModel[],
  limit = 6,
): EquivalentSuggestion[] {
  const ta = extractAttrs(target);
  const candidates = allModels.filter(
    (m) => m.deviceId === target.deviceId && m.id !== target.id,
  );

  const scored: EquivalentSuggestion[] = candidates.map((m) => {
    const ma = extractAttrs(m);
    let score = m.brandId !== target.brandId ? 30 : 8; // prioritize cross-brand alternatives
    const matchedPoints: string[] = [];
    let caution: string | undefined;

    if (ta.poles && ma.poles) {
      if (ta.poles === ma.poles) {
        score += 18;
        matchedPoints.push(`Cùng ${ma.poles}P`);
      } else {
        score -= 10;
        caution = `Khác số cực (${ma.poles}P ≠ ${ta.poles}P)`;
      }
    }

    if (ta.kw !== undefined && ma.kw !== undefined) {
      const c = closenessScore(ta.kw, ma.kw);
      score += c * 28;
      if (c >= 0.78) matchedPoints.push(`Công suất ${ma.kw}kW`);
      else if (c === 0) caution = caution || `Khác công suất (${ma.kw}kW vs ${ta.kw}kW)`;
    }

    if (ta.amps !== undefined && ma.amps !== undefined) {
      const c = closenessScore(ta.amps, ma.amps);
      score += c * 28;
      if (c >= 0.78) matchedPoints.push(`Dòng ~${ma.amps}A`);
      else if (c === 0) caution = caution || `Khác dòng định mức (${ma.amps}A vs ${ta.amps}A)`;
    }

    if (ta.icuKa !== undefined && ma.icuKa !== undefined) {
      if (ma.icuKa >= ta.icuKa) {
        score += 14;
        matchedPoints.push(`Cắt ${ma.icuKa}kA`);
      } else {
        score -= 8;
        caution = caution || `Dòng cắt ngắn mạch thấp hơn (${ma.icuKa}kA < ${ta.icuKa}kA)`;
      }
    }

    if (ta.cutout && ma.cutout) {
      if (ta.cutout === ma.cutout) {
        score += 10;
        matchedPoints.push(`Khoét ${ma.cutout}`);
      } else {
        caution = caution || `Khác kích thước khoét lỗ (${ma.cutout} ≠ ${ta.cutout})`;
      }
    }

    if (ta.barMax !== undefined && ma.barMax !== undefined) {
      const c = closenessScore(ta.barMax, ma.barMax);
      score += c * 22;
      if (c >= 0.78) matchedPoints.push(`Dải ${ma.barMax} bar`);
    }

    if (ta.dn !== undefined && ma.dn !== undefined) {
      const c = closenessScore(ta.dn, ma.dn);
      score += c * 22;
      if (c >= 0.78) matchedPoints.push(`Cỡ ống DN${ma.dn}`);
    }

    if (ta.kg !== undefined && ma.kg !== undefined) {
      const c = closenessScore(ta.kg, ma.kg);
      score += c * 22;
      if (c >= 0.78) matchedPoints.push(`Tải ${ma.kg}kg`);
    }

    if (ta.inch !== undefined && ma.inch !== undefined) {
      const c = closenessScore(ta.inch, ma.inch);
      score += c * 22;
      if (c >= 0.78) matchedPoints.push(`Màn hình ${ma.inch}"`);
    }

    if (ta.sizeM && ma.sizeM) {
      if (ta.sizeM === ma.sizeM) {
        score += 16;
        matchedPoints.push(`Cỡ ren ${ma.sizeM}`);
      } else {
        score -= 5;
      }
    }

    if (ta.valveWay && ma.valveWay) {
      if (ta.valveWay === ma.valveWay) {
        score += 20;
        matchedPoints.push(`Van ${ma.valveWay}`);
      } else {
        score -= 8;
        caution = caution || `Khác kiểu van (${ma.valveWay} vs ${ta.valveWay})`;
      }
    }

    if (ta.pnpNpn && ma.pnpNpn) {
      if (ta.pnpNpn === ma.pnpNpn) {
        score += 14;
        matchedPoints.push(`Ngõ ra ${ma.pnpNpn}`);
      } else {
        caution = caution || `Khác ngõ ra (${ma.pnpNpn} vs ${ta.pnpNpn}) — xem lại đấu dây COM`;
      }
    }

    if (ta.coilV && ma.coilV) {
      if (ta.coilV === ma.coilV) {
        score += 14;
        matchedPoints.push(`Coil ${ma.coilV}`);
      } else {
        caution = caution || `Khác điện áp coil (${ma.coilV} vs ${ta.coilV})`;
      }
    }

    const commonProto = ta.protocols.filter((p) => ma.protocols.includes(p));
    if (commonProto.length > 0) {
      score += 12;
      matchedPoints.push(commonProto[0].toUpperCase());
    } else if (ta.protocols.length > 0 && ma.protocols.length > 0) {
      caution = caution || `Khác giao thức (${ma.protocols[0].toUpperCase()})`;
    }

    if ((m.tier || 'Standard') === (target.tier || 'Standard')) {
      score += 6;
    }

    const normalizedScore = Math.max(35, Math.min(99, Math.round(score)));

    let badge: EquivalentSuggestion['badge'] = 'Thay thế cùng loại';
    if (VALUE_BRANDS.has(m.brandId) && !VALUE_BRANDS.has(target.brandId)) {
      badge = 'Kinh tế hơn';
    } else if (PREMIUM_BRANDS.has(m.brandId) && VALUE_BRANDS.has(target.brandId)) {
      badge = 'Cao cấp hơn';
    } else if (normalizedScore >= 72) {
      badge = 'Tương đương sát';
    }

    return {
      model: m,
      score: normalizedScore,
      badge,
      matchedPoints: matchedPoints.slice(0, 3),
      caution,
    };
  });

  // Sort by score descending, preferring at most 2 suggestions per brand for diversity
  scored.sort((a, b) => b.score - a.score);
  const picked: EquivalentSuggestion[] = [];
  const brandCount = new Map<string, number>();

  for (const s of scored) {
    if (picked.length >= limit) break;
    const c = brandCount.get(s.model.brandId) || 0;
    if (c >= 2) continue;
    picked.push(s);
    brandCount.set(s.model.brandId, c + 1);
  }
  return picked;
}

// ================= 2. MOTOR SIZING CALCULATOR =================

export type VoltageSystem = '3p-400' | '3p-220' | '1p-220';
export type DutyType = 'nd' | 'hd';
export type StartMethod = 'dol' | 'yd' | 'vfd' | 'soft';

export interface MotorSizingResult {
  ratedCurrentA: number;
  startCurrentRangeA: string;
  mcbRatingA: number;
  mpcbRangeLabel: string;
  contactorAc3A: number;
  starDeltaContactorA?: number;
  overloadRangeLabel: string;
  vfdKw: number;
  cableMm2: number;
  notes: string[];
}

const STD_BREAKER_STEPS = [6, 10, 16, 20, 25, 32, 40, 50, 63, 80, 100, 125, 160, 200, 250, 320, 400];
const STD_CONTACTOR_STEPS = [9, 12, 18, 25, 32, 40, 50, 65, 80, 95, 115, 150, 185, 225, 265, 330];
const STD_VFD_KW = [0.4, 0.75, 1.5, 2.2, 4, 5.5, 7.5, 11, 15, 18.5, 22, 30, 37, 45, 55, 75, 90, 110, 132, 160];

function nextStep(value: number, steps: number[]): number {
  return steps.find((s) => s >= value) || steps[steps.length - 1];
}

function cableSizeForCurrent(amps: number): number {
  if (amps <= 13) return 1.5;
  if (amps <= 18) return 2.5;
  if (amps <= 25) return 4;
  if (amps <= 34) return 6;
  if (amps <= 46) return 10;
  if (amps <= 62) return 16;
  if (amps <= 82) return 25;
  if (amps <= 105) return 35;
  if (amps <= 130) return 50;
  if (amps <= 165) return 70;
  if (amps <= 200) return 95;
  return 120;
}

export function calculateMotorSizing(params: {
  kw: number;
  voltageSystem: VoltageSystem;
  duty: DutyType;
  startMethod: StartMethod;
}): MotorSizingResult {
  const kw = Math.max(0.1, Number.isFinite(params.kw) ? params.kw : 0.75);
  const cosPhi = 0.85;
  const eff = kw <= 2.2 ? 0.82 : kw <= 11 ? 0.87 : 0.91;

  let ratedCurrentA = 0;
  if (params.voltageSystem === '3p-400') {
    ratedCurrentA = (kw * 1000) / (Math.sqrt(3) * 400 * cosPhi * eff);
  } else if (params.voltageSystem === '3p-220') {
    ratedCurrentA = (kw * 1000) / (Math.sqrt(3) * 220 * cosPhi * eff);
  } else {
    ratedCurrentA = (kw * 1000) / (220 * cosPhi * eff);
  }
  ratedCurrentA = Number(ratedCurrentA.toFixed(1));

  const startMult =
    params.startMethod === 'dol'
      ? [6, 7]
      : params.startMethod === 'yd'
        ? [2, 2.5]
        : params.startMethod === 'soft'
          ? [2.5, 3.5]
          : [1.0, 1.5];

  const mcbTarget = ratedCurrentA * (params.startMethod === 'dol' ? 1.5 : 1.25);
  const mcbRatingA = nextStep(mcbTarget, STD_BREAKER_STEPS);
  const contactorAc3A = nextStep(ratedCurrentA * (params.duty === 'hd' ? 1.25 : 1.05), STD_CONTACTOR_STEPS);
  const starDeltaContactorA =
    params.startMethod === 'yd' ? nextStep(ratedCurrentA * 0.58 * 1.1, STD_CONTACTOR_STEPS) : undefined;

  const vfdKw = nextStep(params.duty === 'hd' ? kw * 1.2 : kw, STD_VFD_KW);
  const cableMm2 = cableSizeForCurrent(ratedCurrentA * 1.25);

  const notes: string[] = [];
  if (params.startMethod === 'dol' && kw >= 7.5 && params.voltageSystem === '3p-400') {
    notes.push('Động cơ ≥ 7.5kW nên cân nhắc Sao–Tam giác, Soft Starter hoặc VFD để giảm dòng khởi động.');
  }
  if (params.startMethod === 'vfd') {
    notes.push('Dùng cáp bọc giáp chống nhiễu EMC và kiểm tra có cần điện trở xả nếu tải quán tính lớn.');
  }
  if (params.duty === 'hd') {
    notes.push('Tải nặng (máy nghiền, cẩu trục, băng tải đầy tải) đã tự nâng 1 cấp VFD & Contactor.');
  }

  return {
    ratedCurrentA,
    startCurrentRangeA: `${(ratedCurrentA * startMult[0]).toFixed(0)}–${(ratedCurrentA * startMult[1]).toFixed(0)} A`,
    mcbRatingA,
    mpcbRangeLabel: `${(ratedCurrentA * 0.85).toFixed(1)}–${(ratedCurrentA * 1.2).toFixed(1)} A`,
    contactorAc3A,
    starDeltaContactorA,
    overloadRangeLabel: `${(ratedCurrentA * 0.85).toFixed(1)}–${(ratedCurrentA * 1.15).toFixed(1)} A`,
    vfdKw,
    cableMm2,
    notes,
  };
}

// ================= 3. ANALOG 4-20mA / 0-10V SCALING =================

export type AnalogSignalType = '4-20mA' | '0-20mA' | '0-10V';
export type PlcRawPreset = 'siemens-27648' | 'mitsu-4000' | 'mitsu-32000' | 'omron-8000' | 'uint16-65535';

export const PLC_RAW_MAX: Record<PlcRawPreset, { label: string; max: number }> = {
  'siemens-27648': { label: 'Siemens S7 (0–27648)', max: 27648 },
  'mitsu-4000': { label: 'Mitsubishi FX (0–4000)', max: 4000 },
  'mitsu-32000': { label: 'Mitsubishi iQ-R (0–32000)', max: 32000 },
  'omron-8000': { label: 'Omron CJ/NX (0–8000)', max: 8000 },
  'uint16-65535': { label: 'Generic 16-bit (0–65535)', max: 65535 },
};

export interface AnalogScaleResult {
  percent: number;
  engValue: number;
  plcRaw: number;
  status: 'normal' | 'under-range' | 'over-range' | 'wire-break';
  statusText: string;
}

export function calculateAnalogScale(params: {
  signalType: AnalogSignalType;
  value: number;
  minEng: number;
  maxEng: number;
  plcScale: PlcRawPreset;
}): AnalogScaleResult {
  const sigMin = params.signalType === '4-20mA' ? 4 : 0;
  const sigMax = params.signalType === '0-10V' ? 10 : 20;
  const ratio = (params.value - sigMin) / (sigMax - sigMin);
  const percent = ratio * 100;
  const engValue = params.minEng + ratio * (params.maxEng - params.minEng);
  const rawMax = PLC_RAW_MAX[params.plcScale].max;
  const plcRaw = Math.round(ratio * rawMax);

  let status: AnalogScaleResult['status'] = 'normal';
  let statusText = 'Tín hiệu bình thường trong dải làm việc';

  if (params.signalType === '4-20mA') {
    if (params.value < 3.6) {
      status = 'wire-break';
      statusText = 'Lỗi NAMUR NE 43: Đứt dây / mất nguồn cảm biến (< 3.6 mA)';
    } else if (params.value < 4.0) {
      status = 'under-range';
      statusText = 'Dưới dải đo nhẹ (3.6–4.0 mA) — kiểm tra zero cảm biến';
    } else if (params.value > 20.5) {
      status = 'over-range';
      statusText = 'Quá dải / lỗi cảm biến (> 20.5 mA)';
    }
  } else if (percent < 0) {
    status = 'under-range';
    statusText = 'Dưới ngưỡng dưới của dải đo';
  } else if (percent > 100) {
    status = 'over-range';
    statusText = 'Vượt quá ngưỡng trên của dải đo';
  }

  return {
    percent: Number(percent.toFixed(1)),
    engValue: Number(engValue.toFixed(2)),
    plcRaw,
    status,
    statusText,
  };
}

// ================= 4. CABINET 24VDC PSU SIZER =================

export interface PsuLoadRow {
  id: string;
  label: string;
  qty: number;
  currentA: number;
}

export function calculatePsu24v(loads: PsuLoadRow[], marginPct = 30) {
  const totalCurrentA = loads.reduce((sum, r) => sum + Math.max(0, r.qty) * Math.max(0, r.currentA), 0);
  const recommendedA = totalCurrentA * (1 + Math.max(0, marginPct) / 100);
  const recommendedW = recommendedA * 24;
  const standardAmps = [2.5, 5, 10, 20, 40];
  const suggestedA = standardAmps.find((a) => a >= recommendedA) || 40;
  return {
    totalCurrentA: Number(totalCurrentA.toFixed(2)),
    recommendedA: Number(recommendedA.toFixed(2)),
    totalWatts: Number((totalCurrentA * 24).toFixed(1)),
    recommendedWatts: Number(recommendedW.toFixed(1)),
    suggestedA,
    suggestedW: suggestedA * 24,
  };
}

// ================= 5. PROJECT BOM CSV / MARKDOWN EXPORT =================

function csvCell(val: string | number): string {
  const s = String(val ?? '');
  if (/[",\r\n]/.test(s)) return `"${s.replace(/"/g, '""')}"`;
  return s;
}

export function buildBomCsv(items: BomItem[], projectName?: string): string {
  const header = ['STT', 'Ký hiệu bản vẽ', 'Mã đặt hàng', 'Hãng', 'Dòng sản phẩm', 'Biến thể', 'Chủng loại', 'SL', 'Ghi chú', 'Link Catalog', 'Link tìm PDF'];
  const rows = items.map((it, i) => [
    i + 1,
    it.tag,
    it.modelCode,
    it.brandName,
    it.seriesName,
    it.variantLabel,
    it.deviceName,
    it.qty,
    it.note,
    it.officialUrl,
    it.pdfSearchUrl,
  ]);
  const prefix = projectName ? `Dự án: ${csvCell(projectName)}\r\n` : '';
  return '\uFEFF' + prefix + [header, ...rows].map((r) => r.map(csvCell).join(',')).join('\r\n');
}

export function downloadBomCsv(items: BomItem[], projectName?: string): void {
  const csv = buildBomCsv(items, projectName);
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  const slug = projectName
    ? projectName
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/đ/g, 'd')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '')
        .slice(0, 32)
    : 'bom';
  a.href = url;
  a.download = `autobase-${slug}-${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function buildBomMarkdown(items: BomItem[], projectName?: string): string {
  const title = projectName ? `### BOM Dự án: ${projectName}\n\n` : '';
  const header = '| STT | Tag | Mã đặt hàng | Hãng | Biến thể | SL | Ghi chú |\n| --- | --- | --- | --- | --- | --- | --- |';
  const rows = items.map(
    (it, i) =>
      `| ${i + 1} | ${it.tag || '—'} | \`${it.modelCode}\` | ${it.brandName} | ${it.variantLabel} | ${it.qty} | ${it.note || ''} |`,
  );
  return title + [header, ...rows].join('\n');
}

// ================= 6. CABLE VOLTAGE DROP CALCULATOR (IEC 60364) =================

export type CableSystem = '3p-400' | '1p-220' | 'dc-24';

export interface CableVoltageDropResult {
  dropV: number;
  dropPct: number;
  status: 'ok-3' | 'ok-5' | 'fail';
  statusText: string;
  recommendedMm2_3pct: number;
  recommendedMm2_5pct: number;
}

const STD_CABLE_SECTIONS = [0.5, 0.75, 1, 1.5, 2.5, 4, 6, 10, 16, 25, 35, 50, 70, 95, 120, 150, 185, 240];

export function calculateCableVoltageDrop(params: {
  system: CableSystem;
  currentA: number;
  lengthM: number;
  sectionMm2: number;
  cosPhi?: number;
  conductor?: 'cu' | 'al';
}): CableVoltageDropResult {
  const I = Math.max(0.1, Number.isFinite(params.currentA) ? params.currentA : 10);
  const L = Math.max(1, Number.isFinite(params.lengthM) ? params.lengthM : 30);
  const S = Math.max(0.25, Number.isFinite(params.sectionMm2) ? params.sectionMm2 : 2.5);
  const cosPhi = Math.max(0.5, Math.min(1, params.cosPhi ?? 0.85));
  // Resistivity at ~70°C operating temperature (Ω·mm²/m)
  const rho = params.conductor === 'al' ? 0.036 : 0.0225;
  const voltage = params.system === '3p-400' ? 400 : params.system === '1p-220' ? 220 : 24;
  const factor = params.system === '3p-400' ? Math.sqrt(3) * cosPhi : params.system === '1p-220' ? 2 * cosPhi : 2;

  const calcDropV = (sec: number) => (factor * I * L * rho) / sec;
  const dropV = calcDropV(S);
  const dropPct = (dropV / voltage) * 100;

  let status: CableVoltageDropResult['status'] = 'ok-3';
  let statusText = 'Đạt chuẩn IEC (ΔU ≤ 3%) — phù hợp chiếu sáng & tín hiệu/điều khiển.';
  if (dropPct > 5) {
    status = 'fail';
    statusText = 'Vượt quá 5% — cần tăng tiết diện dây để tránh nóng cáp & sụt áp lỗi thiết bị.';
  } else if (dropPct > 3) {
    status = 'ok-5';
    statusText = 'Chấp nhận được cho tải động lực (3% < ΔU ≤ 5%), chưa đạt cho nguồn 24VDC nhạy cảm.';
  }

  const pickSection = (maxPct: number) => {
    const minS = (factor * I * L * rho) / ((maxPct / 100) * voltage);
    return STD_CABLE_SECTIONS.find((st) => st >= minS) || STD_CABLE_SECTIONS[STD_CABLE_SECTIONS.length - 1];
  };

  return {
    dropV: Number(dropV.toFixed(2)),
    dropPct: Number(dropPct.toFixed(2)),
    status,
    statusText,
    recommendedMm2_3pct: pickSection(3),
    recommendedMm2_5pct: pickSection(5),
  };
}

// ================= 7. CABINET THERMAL & COOLING SIZER (IEC 60890) =================

export type CabinetMounting = 'free' | 'wall' | 'bayed';

export interface CabinetThermalResult {
  surfaceAreaM2: number;
  passiveDissipationW: number;
  netCoolingW: number;
  recommendation: 'natural' | 'fan' | 'ac';
  fanFlowM3h: number;
  recommendedAcW: number;
  summary: string;
}

export function calculateCabinetThermal(params: {
  widthMm: number;
  heightMm: number;
  depthMm: number;
  mounting: CabinetMounting;
  ambientC: number;
  targetInternalC: number;
  heatLoadW: number;
}): CabinetThermalResult {
  const W = Math.max(0.2, params.widthMm / 1000);
  const H = Math.max(0.2, params.heightMm / 1000);
  const D = Math.max(0.15, params.depthMm / 1000);
  const heatW = Math.max(0, Number.isFinite(params.heatLoadW) ? params.heatLoadW : 0);

  // Effective exposed heat-dissipation surface area (simplified IEC 60890 factors)
  let surfaceAreaM2 = 0;
  if (params.mounting === 'free') {
    surfaceAreaM2 = 1.8 * H * (W + D) + 1.4 * W * D;
  } else if (params.mounting === 'wall') {
    surfaceAreaM2 = 1.4 * W * (H + D) + 1.8 * D * H;
  } else {
    surfaceAreaM2 = 1.4 * W * H + 0.7 * W * D + 0.9 * D * H;
  }

  const deltaT = params.targetInternalC - params.ambientC;
  const kCoeff = 5.5; // painted sheet steel W/(m²·K)
  const passiveDissipationW = deltaT > 0 ? kCoeff * surfaceAreaM2 * deltaT : 0;
  const netCoolingW = Math.max(0, heatW - passiveDissipationW);

  let recommendation: CabinetThermalResult['recommendation'] = 'natural';
  let fanFlowM3h = 0;
  let recommendedAcW = 0;
  let summary = '';

  if (deltaT <= 0) {
    recommendation = 'ac';
    recommendedAcW = Math.ceil((heatW + Math.abs(deltaT) * kCoeff * surfaceAreaM2) / 100) * 100;
    summary = 'Nhiệt độ môi trường ≥ nhiệt độ tủ mục tiêu — bắt buộc dùng Điều hòa tủ điện (Enclosure AC).';
  } else if (netCoolingW <= 0) {
    recommendation = 'natural';
    summary = 'Tản nhiệt tự nhiên qua vỏ tủ đủ đáp ứng — có thể cân nhắc lắp thêm điện trở sấy nếu khu vực ẩm.';
  } else if (deltaT >= 5) {
    recommendation = 'fan';
    // V (m³/h) = 3.1 * P_net / ΔT
    fanFlowM3h = Math.ceil((3.1 * netCoolingW) / deltaT);
    summary = `Cần quạt lọc gió cưỡng bức lưu lượng tối thiểu ${fanFlowM3h} m³/h (môi trường sạch bụi). Nếu môi trường nhiều bụi/dầu nên đổi sang điều hòa tủ.`;
  } else {
    recommendation = 'ac';
    recommendedAcW = Math.ceil((netCoolingW * 1.15) / 100) * 100;
    summary = 'Chênh lệch nhiệt độ quá nhỏ (< 5°C) để quạt lọc hiệu quả — khuyến nghị dùng Điều hòa tủ điện.';
  }

  return {
    surfaceAreaM2: Number(surfaceAreaM2.toFixed(2)),
    passiveDissipationW: Math.round(passiveDissipationW),
    netCoolingW: Math.round(netCoolingW),
    recommendation,
    fanFlowM3h,
    recommendedAcW,
    summary,
  };
}

// ================= 8. PNEUMATIC CYLINDER FORCE & AIR FLOW =================

export interface PneumaticCylinderResult {
  pushForceN: number;
  pullForceN: number;
  safePushKgf: number;
  safePullKgf: number;
  airFlowNlMin: number;
  recommendedPort: string;
}

export function calculatePneumaticCylinder(params: {
  boreMm: number;
  rodMm: number;
  pressureBar: number;
  strokeMm: number;
  cyclesPerMin: number;
  loadFactor?: number;
}): PneumaticCylinderResult {
  const bore = Math.max(8, Number.isFinite(params.boreMm) ? params.boreMm : 63);
  const rod = Math.max(0, Math.min(bore - 2, Number.isFinite(params.rodMm) ? params.rodMm : 20));
  const bar = Math.max(0.5, Number.isFinite(params.pressureBar) ? params.pressureBar : 6);
  const strokeM = Math.max(0.01, (Number.isFinite(params.strokeMm) ? params.strokeMm : 100) / 1000);
  const cpm = Math.max(1, Number.isFinite(params.cyclesPerMin) ? params.cyclesPerMin : 20);
  const lf = Math.max(0.2, Math.min(0.9, params.loadFactor ?? 0.65));

  const areaPushM2 = (Math.PI * (bore / 1000) ** 2) / 4;
  const areaRodM2 = (Math.PI * (rod / 1000) ** 2) / 4;
  const areaPullM2 = Math.max(0, areaPushM2 - areaRodM2);
  const pressurePa = bar * 1e5;

  const pushForceN = areaPushM2 * pressurePa;
  const pullForceN = areaPullM2 * pressurePa;
  const safePushKgf = (pushForceN * lf) / 9.81;
  const safePullKgf = (pullForceN * lf) / 9.81;

  // Normal Liters/min (absolute pressure = gauge bar + 1.013)
  const volCycleL = (areaPushM2 + areaPullM2) * strokeM * 1000;
  const airFlowNlMin = volCycleL * (bar + 1.013) * cpm;

  let recommendedPort = 'G1/8" (Ø4/6 tube)';
  if (bore >= 100) recommendedPort = 'G1/2" (Ø12 tube)';
  else if (bore >= 63) recommendedPort = 'G3/8" (Ø10 tube)';
  else if (bore >= 40) recommendedPort = 'G1/4" (Ø8 tube)';

  return {
    pushForceN: Math.round(pushForceN),
    pullForceN: Math.round(pullForceN),
    safePushKgf: Number(safePushKgf.toFixed(1)),
    safePullKgf: Number(safePullKgf.toFixed(1)),
    airFlowNlMin: Number(airFlowNlMin.toFixed(1)),
    recommendedPort,
  };
}
