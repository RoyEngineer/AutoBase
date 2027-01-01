import type { CatalogModel } from '../types/gallery';
import { buildSearchHaystack, matchesSearch } from './searchUtils';

export type BudgetTierKey = 'premium' | 'balanced' | 'economy';

export interface WizardSlot {
  roleLabel: string;
  deviceId: string;
  keyword?: string;
}

export interface WizardScenario {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  slots: WizardSlot[];
}

export interface ThreeTierResult {
  premium: CatalogModel[];
  balanced: CatalogModel[];
  economy: CatalogModel[];
}

export const TIER_META: Record<
  BudgetTierKey,
  { label: string; subtitle: string; badge: string }
> = {
  premium: {
    label: 'Cao cấp',
    subtitle: 'Châu Âu · Nhật Bản · Mỹ',
    badge: 'EU / JP / US',
  },
  balanced: {
    label: 'Cân bằng',
    subtitle: 'Đài Loan · Hàn Quốc',
    badge: 'TW / KR',
  },
  economy: {
    label: 'Kinh tế',
    subtitle: 'Trung Quốc',
    badge: 'CN',
  },
};

export const WIZARD_QUICK_DEVICES: Array<{ id: string; label: string; hint: string }> = [
  { id: 'vfd', label: 'Biến tần (VFD)', hint: '1.5kW · 5.5kW · 15kW · 37kW' },
  { id: 'plc-compact', label: 'PLC Compact', hint: '32 · Ethernet · Transistor' },
  { id: 'plc-modular', label: 'PLC Modular', hint: 'EtherCAT · PROFINET · Motion' },
  { id: 'hmi-panel', label: 'Màn hình HMI', hint: '7" · 10" · Ethernet' },
  { id: 'servo-drive', label: 'Servo Drive & Motor', hint: '400W · 750W · EtherCAT' },
  { id: 'contactor', label: 'Contactor 3 pha', hint: '9A · 18A · 25A · 32A' },
  { id: 'mcb', label: 'MCB (Aptomat tép)', hint: '1P · 3P · C16 · C32' },
  { id: 'mccb', label: 'MCCB (Aptomat khối)', hint: '100A · 250A · 400A' },
  { id: 'psu-24v', label: 'Nguồn DIN-rail 24VDC', hint: '60W · 120W · 240W · 480W' },
  { id: 'inductive-sensor', label: 'Cảm biến tiệm cận', hint: 'M12 · M18 · PNP · NPN' },
  { id: 'photo-sensor', label: 'Cảm biến quang', hint: 'Diffuse · Through-beam · PNP' },
  { id: 'mag-flowmeter', label: 'Lưu lượng điện từ', hint: 'DN50 · DN100 · HART' },
  { id: 'industrial-switch', label: 'Switch Managed CN', hint: '8 · 10 · SFP · PROFINET' },
  { id: 'cobot', label: 'Cobot cộng tác', hint: '5kg · 10kg · 20kg' },
];

export const WIZARD_SCENARIOS: WizardScenario[] = [
  {
    id: 'pump-vfd-15',
    title: 'Bơm / Quạt 15kW 3P 380V',
    subtitle: 'Trạm bơm tăng áp, HVAC điều khiển PID giữ áp ổn định',
    badge: 'Động lực · HVAC',
    slots: [
      { roleLabel: 'Biến tần 15kW (3P 380V)', deviceId: 'vfd', keyword: '15kw' },
      { roleLabel: 'Contactor cách ly / bypass 32A', deviceId: 'contactor', keyword: '32' },
      { roleLabel: 'Cảm biến áp suất đường ống', deviceId: 'pressure-tx', keyword: '4-20ma' },
    ],
  },
  {
    id: 'conveyor-2kw',
    title: 'Băng tải 2.2kW + Cảm biến đếm',
    subtitle: 'Cụm băng tải dây chuyền đóng gói nhỏ gọn',
    badge: 'Băng tải',
    slots: [
      { roleLabel: 'Biến tần 2.2kW Compact', deviceId: 'vfd', keyword: '2.2kw' },
      { roleLabel: 'Cảm biến quang phát hiện sản phẩm', deviceId: 'photo-sensor', keyword: '' },
      { roleLabel: 'Nguồn DIN-rail 24VDC 120W', deviceId: 'psu-24v', keyword: '120w' },
    ],
  },
  {
    id: 'oem-plc-servo',
    title: 'Máy đóng gói OEM (PLC + HMI + Servo)',
    subtitle: 'Cấu hình kinh điển cho máy cắt dán, chiết rót & dán nhãn',
    badge: 'Chế tạo máy',
    slots: [
      { roleLabel: 'PLC Compact ~32 I/O', deviceId: 'plc-compact', keyword: '32' },
      { roleLabel: 'Màn hình cảm ứng HMI 7"', deviceId: 'hmi-panel', keyword: '7' },
      { roleLabel: 'Bộ Servo Drive 750W', deviceId: 'servo-drive', keyword: '750w' },
    ],
  },
  {
    id: 'water-treatment',
    title: 'Trạm xử lý nước & Bồn hóa chất',
    subtitle: 'Đo lưu lượng, mức bồn không tiếp xúc & phân tích pH/EC',
    badge: 'Quá trình',
    slots: [
      { roleLabel: 'Đồng hồ lưu lượng điện từ DN50', deviceId: 'mag-flowmeter', keyword: 'dn50' },
      { roleLabel: 'Cảm biến mức Radar 80GHz', deviceId: 'radar-level', keyword: '' },
      { roleLabel: 'Bộ phân tích pH / Độ dẫn', deviceId: 'ph-conductivity', keyword: '' },
    ],
  },
  {
    id: 'mcc-panel',
    title: 'Tủ phân phối & Động lực MCC',
    subtitle: 'Bộ khí cụ bảo vệ nhánh, đóng cắt động lực & nguồn 24VDC',
    badge: 'Tủ điện',
    slots: [
      { roleLabel: 'MCB nhánh 3 cực', deviceId: 'mcb', keyword: '3p' },
      { roleLabel: 'MCCB tổng khối ~250A', deviceId: 'mccb', keyword: '250' },
      { roleLabel: 'Contactor động lực 25A', deviceId: 'contactor', keyword: '25a' },
      { roleLabel: 'Nguồn 24VDC 240W', deviceId: 'psu-24v', keyword: '240w' },
    ],
  },
  {
    id: 'cobot-vision',
    title: 'Trạm Cobot + Camera Vision',
    subtitle: 'Tế bào gắp thả & kiểm tra ngoại quan linh kiện tự động',
    badge: 'Robot & AI',
    slots: [
      { roleLabel: 'Cobot cộng tác ~5kg', deviceId: 'cobot', keyword: '5kg' },
      { roleLabel: 'Camera Vision công nghiệp', deviceId: 'vision-camera', keyword: '' },
      { roleLabel: 'Switch PoE cấp nguồn camera', deviceId: 'poe-switch', keyword: '' },
    ],
  },
  {
    id: 'cnc-motion',
    title: 'Máy Motion / CNC đa trục EtherCAT',
    subtitle: 'Điều khiển đồng bộ nhiều trục cam điện tử thời gian thực',
    badge: 'Motion',
    slots: [
      { roleLabel: 'PLC Motion EtherCAT', deviceId: 'plc-modular', keyword: 'ethercat' },
      { roleLabel: 'Servo Drive EtherCAT', deviceId: 'servo-drive', keyword: 'ethercat' },
      { roleLabel: 'Trạm Remote I/O phân tán', deviceId: 'remote-io', keyword: '' },
    ],
  },
  {
    id: 'ot-network',
    title: 'Hạ tầng Mạng OT & Thu thập SCADA',
    subtitle: 'Kết nối PLC, đồng hồ điện RS485 & đẩy dữ liệu lên Cloud',
    badge: 'Mạng OT',
    slots: [
      { roleLabel: 'Switch Ethernet Managed DIN-rail', deviceId: 'industrial-switch', keyword: '' },
      { roleLabel: 'Gateway RS485 Modbus RTU ↔ TCP', deviceId: 'rs485-gateway', keyword: '' },
      { roleLabel: 'IIoT Edge Gateway', deviceId: 'iiot-gateway', keyword: '' },
    ],
  },
];

export function classifyBudgetTier(m: CatalogModel): BudgetTierKey {
  const c = m.country || '';
  if (/trung quốc/i.test(c)) return 'economy';
  if (/đài loan|hàn quốc/i.test(c)) return 'balanced';
  return 'premium';
}

function modelHay(m: CatalogModel): string {
  return buildSearchHaystack([
    m.modelCode,
    m.seriesName,
    m.variantLabel,
    m.brandName,
    m.voltage,
    m.protocolOrSignal,
    m.ipRating,
    m.keySpecs,
    ...m.certifications,
  ]);
}

function pickDiverse(list: CatalogModel[], limit: number, excludeIds: Set<string>): CatalogModel[] {
  const out: CatalogModel[] = [];
  const usedBrands = new Set<string>();
  for (const m of list) {
    if (out.length >= limit) break;
    if (excludeIds.has(m.id) || usedBrands.has(m.brandId)) continue;
    out.push(m);
    usedBrands.add(m.brandId);
  }
  if (out.length < limit) {
    for (const m of list) {
      if (out.length >= limit) break;
      if (excludeIds.has(m.id) || out.some((x) => x.id === m.id)) continue;
      out.push(m);
    }
  }
  return out;
}

export function buildThreeTierComparison(
  catalogModels: CatalogModel[],
  deviceId: string,
  specKeyword = '',
  perTier = 2,
): ThreeTierResult {
  const pool = catalogModels.filter((m) => m.deviceId === deviceId);
  const kw = specKeyword.trim();

  const scoreModel = (m: CatalogModel): number => {
    if (!kw) return 1;
    const hay = modelHay(m);
    if (matchesSearch(hay, kw)) return 10;
    const tokens = kw.toLowerCase().split(/\s+/).filter(Boolean);
    let score = 0;
    for (const t of tokens) {
      if (matchesSearch(hay, t)) score += 3;
    }
    return score;
  };

  const sortByScore = (arr: CatalogModel[]) =>
    [...arr].sort((a, b) => scoreModel(b) - scoreModel(a));

  const premiumPool = sortByScore(pool.filter((m) => classifyBudgetTier(m) === 'premium'));
  const balancedPool = sortByScore(pool.filter((m) => classifyBudgetTier(m) === 'balanced'));
  const economyPool = sortByScore(pool.filter((m) => classifyBudgetTier(m) === 'economy'));

  const chosen = new Set<string>();
  const premium = pickDiverse(premiumPool, perTier, chosen);
  premium.forEach((m) => chosen.add(m.id));

  let balanced = pickDiverse(balancedPool, perTier, chosen);
  if (balanced.length === 0) {
    balanced = pickDiverse(premiumPool, perTier, chosen);
  }
  if (balanced.length === 0) {
    balanced = pickDiverse(economyPool, perTier, chosen);
  }
  balanced.forEach((m) => chosen.add(m.id));

  let economy = pickDiverse(economyPool, perTier, chosen);
  if (economy.length === 0) {
    economy = pickDiverse(balancedPool, perTier, chosen);
  }
  if (economy.length === 0) {
    economy = pickDiverse(premiumPool, perTier, chosen);
  }

  return { premium, balanced, economy };
}
