import type {
  Device,
  DeviceCategory,
  DeviceLocation,
  FunctionalRole,
  GlossaryCategory,
  Isa95Level,
  MasteryLevel,
  RegionKey,
  VisualPresetKey,
} from '../types/gallery';

export interface CategoryMeta {
  id: DeviceCategory;
  label: string;
  shortLabel: string;
  englishLabel: string;
  color: string;
  softBg: string;
  iecHint: string;
}

export const CATEGORIES: CategoryMeta[] = [
  {
    id: 'power-protection',
    label: 'Nguồn & Bảo vệ',
    shortLabel: 'Nguồn & Bảo vệ',
    englishLabel: 'Power & Protection',
    color: '#b45309',
    softBg: 'rgba(180, 83, 9, 0.08)',
    iecHint: '-F / -Q / -T',
  },
  {
    id: 'motor-control',
    label: 'Động lực & Motion',
    shortLabel: 'Động lực',
    englishLabel: 'Motor Control & Motion',
    color: '#be123c',
    softBg: 'rgba(190, 18, 60, 0.08)',
    iecHint: '-KM / -U / -M',
  },
  {
    id: 'discrete-sensors',
    label: 'Cảm biến rời rạc & Vision',
    shortLabel: 'CB Rời rạc',
    englishLabel: 'Discrete Sensors & Vision',
    color: '#0369a1',
    softBg: 'rgba(3, 105, 161, 0.08)',
    iecHint: '-B / -BG',
  },
  {
    id: 'process-instruments',
    label: 'Đo lường quá trình (P&ID)',
    shortLabel: 'Đo lường P&ID',
    englishLabel: 'Process Instrumentation',
    color: '#0e7490',
    softBg: 'rgba(14, 116, 144, 0.08)',
    iecHint: 'TT / PT / FT / LT',
  },
  {
    id: 'actuators-valves',
    label: 'Van & Cơ cấu chấp hành',
    shortLabel: 'Chấp hành',
    englishLabel: 'Actuators & Valves',
    color: '#047857',
    softBg: 'rgba(4, 120, 87, 0.08)',
    iecHint: '-Y / FV / PV',
  },
  {
    id: 'control-hmi',
    label: 'Điều khiển PLC / DCS / HMI',
    shortLabel: 'PLC & HMI',
    englishLabel: 'Control, DCS & HMI',
    color: '#6d28d9',
    softBg: 'rgba(109, 40, 217, 0.08)',
    iecHint: '-A / -KF',
  },
  {
    id: 'functional-safety',
    label: 'An toàn máy & Chống nổ Ex',
    shortLabel: 'Safety & Ex',
    englishLabel: 'Functional Safety & Ex',
    color: '#c2410c',
    softBg: 'rgba(194, 65, 12, 0.08)',
    iecHint: '-SF / -SB / -Z',
  },
  {
    id: 'networking',
    label: 'Mạng & IIoT Công nghiệp',
    shortLabel: 'Mạng CN',
    englishLabel: 'Industrial Networking & IIoT',
    color: '#1d4ed8',
    softBg: 'rgba(29, 78, 216, 0.08)',
    iecHint: '-SW / -GW',
  },
  {
    id: 'panel-accessories',
    label: 'Phụ kiện tủ điện',
    shortLabel: 'Phụ kiện tủ',
    englishLabel: 'Panel Accessories',
    color: '#475569',
    softBg: 'rgba(71, 85, 105, 0.08)',
    iecHint: '-K / -X / -S / -H',
  },
  {
    id: 'robotics-intralogistics',
    label: 'Robot & Intralogistics',
    shortLabel: 'Robotics',
    englishLabel: 'Robotics & AGV/AMR',
    color: '#a21caf',
    softBg: 'rgba(162, 28, 175, 0.08)',
    iecHint: '-R / -AGV',
  },
  {
    id: 'field-test-tools',
    label: 'Đo kiểm & Hiệu chuẩn',
    shortLabel: 'Đo kiểm',
    englishLabel: 'Field Testing & Calibration',
    color: '#a16207',
    softBg: 'rgba(161, 98, 7, 0.08)',
    iecHint: 'TEST / CAL',
  },
];

export const CATEGORY_MAP: Record<DeviceCategory, CategoryMeta> =
  CATEGORIES.reduce(
    (acc, cat) => {
      acc[cat.id] = cat;
      return acc;
    },
    {} as Record<DeviceCategory, CategoryMeta>,
  );

export function normalizeCategory(raw: string): DeviceCategory {
  if (raw === 'sensors') return 'discrete-sensors';
  if (raw === 'actuators') return 'actuators-valves';
  if (raw in CATEGORY_MAP) return raw as DeviceCategory;
  return 'panel-accessories';
}

export const REGION_META: Record<
  RegionKey,
  { label: string; shortLabel: string; color: string; softBg: string; standardNote: string }
> = {
  europe: {
    label: 'Châu Âu',
    shortLabel: 'EU',
    color: '#1d4ed8',
    softBg: 'rgba(29, 78, 216, 0.08)',
    standardNote: 'IEC / CE / ATEX / PROFINET / EtherCAT',
  },
  americas: {
    label: 'Bắc Mỹ',
    shortLabel: 'US',
    color: '#b45309',
    softBg: 'rgba(180, 83, 9, 0.08)',
    standardNote: 'UL / NEMA / NFPA / EtherNet/IP',
  },
  japan: {
    label: 'Nhật Bản',
    shortLabel: 'JP',
    color: '#be123c',
    softBg: 'rgba(190, 18, 60, 0.08)',
    standardNote: 'JIS / CE / CC-Link IE / MECHATROLINK',
  },
  'asia-other': {
    label: 'Hàn / Đài / Trung',
    shortLabel: 'APAC',
    color: '#047857',
    softBg: 'rgba(4, 120, 87, 0.08)',
    standardNote: 'IEC / KC / UL / Modbus / EtherCAT',
  },
};

export const SIGNAL_PRESETS: string[] = [
  'Power 3P',
  'Power 1P',
  '24VDC',
  'DI',
  'DO',
  'AI 4-20mA',
  'AI 0-10V',
  'AO 4-20mA',
  'RTD/TC',
  'HART',
  'Pulse/Encoder',
  'PROFINET',
  'EtherNet/IP',
  'Modbus RTU/TCP',
  'EtherCAT',
  'IO-Link',
  'CANopen',
  'PROFIBUS PA/DP',
  'OPC UA',
  'MQTT',
  'FSoE/PROFIsafe',
  'Pneumatic',
  'Hydraulic',
  'Fiber Optic',
];

export const VOLTAGE_PRESETS: string[] = [
  '24VDC',
  '12–24VDC',
  '48VDC',
  '100–240VAC',
  '220VAC 1P',
  '380–480VAC 3P',
  '230/400VAC',
  '690VAC 3P',
];

export const STANDARD_PRESETS: string[] = [
  'IEC 60947',
  'IEC 61131-3',
  'CE',
  'UL 508A',
  'SIL 3',
  'PL e',
  'ISO 13849-1',
  'ATEX / IECEx',
  'NAMUR NE 43',
  'IP67 / IP69K',
];

export const LOCATION_LABELS: Record<DeviceLocation, string> = {
  cabinet: 'Trong tủ điện',
  field: 'Hiện trường',
  both: 'Tủ / Hiện trường',
};

export const MASTERY_META: Record<
  MasteryLevel,
  { label: string; color: string; softBg: string }
> = {
  new: {
    label: 'Mới',
    color: '#6b7280',
    softBg: 'rgba(107, 114, 128, 0.1)',
  },
  learning: {
    label: 'Đang học',
    color: '#b45309',
    softBg: 'rgba(180, 83, 9, 0.08)',
  },
  mastered: {
    label: 'Nắm vững',
    color: '#047857',
    softBg: 'rgba(4, 120, 87, 0.08)',
  },
};

export const VISUAL_PRESETS: { value: VisualPresetKey; label: string }[] = [
  { value: 'mcb', label: 'MCB (Aptomat tép)' },
  { value: 'mccb', label: 'MCCB / ACB (Aptomat khối)' },
  { value: 'mpcb', label: 'MPCB (Bảo vệ động cơ)' },
  { value: 'psu-24v', label: 'Nguồn DIN-rail 24VDC / DC-UPS' },
  { value: 'contactor', label: 'Contactor 3 pha' },
  { value: 'ssr', label: 'Rơ-le bán dẫn (SSR)' },
  { value: 'vfd', label: 'Biến tần (VFD)' },
  { value: 'soft-starter', label: 'Khởi động mềm (Soft Starter)' },
  { value: 'servo', label: 'Servo Drive & Motor AC' },
  { value: 'inductive-sensor', label: 'Cảm biến tiệm cận' },
  { value: 'photo-sensor', label: 'Cảm biến quang / Laser' },
  { value: 'encoder', label: 'Encoder quay' },
  { value: 'vision-camera', label: 'Camera Machine Vision / RFID' },
  { value: 'pt100', label: 'Cảm biến nhiệt độ PT100 / TC' },
  { value: 'pressure-tx', label: 'Cảm biến áp suất / DP 4–20mA' },
  { value: 'flowmeter', label: 'Đồng hồ lưu lượng (Coriolis/Mag)' },
  { value: 'radar-level', label: 'Cảm biến đo mức Radar / Siêu âm' },
  { value: 'load-cell', label: 'Load Cell / Cân công nghiệp' },
  { value: 'solenoid-valve', label: 'Van điện từ khí nén 5/2' },
  { value: 'control-valve', label: 'Van điều khiển + Positioner' },
  { value: 'plc-modular', label: 'PLC Modular / DCS / Remote I/O' },
  { value: 'hmi', label: 'HMI Touch Panel / IPC' },
  { value: 'safety-relay', label: 'Safety Relay / Safety PLC' },
  { value: 'safety-curtain', label: 'Rèm quang an toàn / Scanner' },
  { value: 'is-barrier', label: 'Rào cách ly an toàn Ex (IS Barrier)' },
  { value: 'industrial-switch', label: 'Switch Ethernet / Gateway mạng' },
  { value: 'interface-relay', label: 'Rơ-le trung gian / Phụ kiện tủ' },
  { value: 'robot-arm', label: 'Robot công nghiệp / Cobot / AMR' },
  { value: 'multimeter', label: 'Đồng hồ đo kiểm / Ampe kìm / Calibrator' },
  { value: 'thermal-cam', label: 'Camera nhiệt hồng ngoại' },
  { value: 'capacitor-bank', label: 'Tủ tụ bù công suất phản kháng (APFC)' },
  { value: 'generic', label: 'Thiết bị chung (Mặc định)' },
];

export interface ComparePreset {
  label: string;
  leftId: string;
  rightId: string;
  hint: string;
}

export const COMPARE_PRESETS: ComparePreset[] = [
  {
    label: 'VFD vs Soft Starter',
    leftId: 'vfd',
    rightId: 'soft-starter',
    hint: 'Điều khiển tốc độ vs chỉ khởi động/dừng mềm',
  },
  {
    label: 'Servo vs VFD',
    leftId: 'servo-drive',
    rightId: 'vfd',
    hint: 'Định vị chính xác vòng kín vs điều tốc công suất',
  },
  {
    label: 'MCB vs MPCB',
    leftId: 'mcb',
    rightId: 'mpcb',
    hint: 'Bảo vệ đường dây vs bảo vệ động cơ 3 pha',
  },
  {
    label: 'Contactor vs Rơ-le trung gian',
    leftId: 'contactor',
    rightId: 'interface-relay',
    hint: 'Đóng cắt động lực vs cách ly tín hiệu điều khiển',
  },
  {
    label: 'Coriolis vs Điện từ',
    leftId: 'coriolis-flowmeter',
    rightId: 'mag-flowmeter',
    hint: 'Đo khối lượng mọi lưu chất vs đo thể tích chất lỏng dẫn điện',
  },
  {
    label: 'Safety Relay vs Safety PLC',
    leftId: 'safety-relay',
    rightId: 'safety-plc',
    hint: 'Mạch an toàn đơn lẻ vs logic an toàn tích hợp mạng',
  },
  {
    label: 'Encoder tương đối vs Tuyệt đối',
    leftId: 'incremental-encoder',
    rightId: 'absolute-encoder',
    hint: 'Đếm xung mất điện về 0 vs giữ vị trí thực tế sau mất điện',
  },
  {
    label: 'Tiệm cận vs Quang',
    leftId: 'inductive-sensor',
    rightId: 'photo-sensor',
    hint: 'Kim loại cự ly ngắn vs đa vật liệu cự ly xa',
  },
  {
    label: 'PLC Modular vs DCS',
    leftId: 'plc-modular',
    rightId: 'dcs-controller',
    hint: 'Điều khiển máy tốc độ cao vs quá trình nhà máy liên tục dự phòng',
  },
  {
    label: 'Đồng hồ vạn năng vs Ampe kìm',
    leftId: 'digital-multimeter',
    rightId: 'clamp-meter',
    hint: 'Đo áp/Ω/mA chính xác cao vs kẹp đo dòng lớn không ngắt mạch',
  },
  {
    label: 'Cảm biến rung vs Camera nhiệt',
    leftId: 'vibration-sensor',
    rightId: 'thermal-camera',
    hint: 'Giám sát online vòng bi 24/7 vs quét nhanh điểm nóng tủ điện',
  },
  {
    label: 'RCCB vs ELR + ZCT',
    leftId: 'rccb-rcbo',
    rightId: 'earth-leakage-relay',
    hint: 'Chống rò nhánh nhỏ ≤100A vs chống rò tủ tổng MCCB/ACB dòng lớn',
  },
  {
    label: 'SSR vs SCR Thyristor',
    leftId: 'ssr',
    rightId: 'scr-power-controller',
    hint: 'Đóng cắt bật/tắt nhanh vs điều tiết tuyến tính 0–100% cho lò nhiệt',
  },
  {
    label: 'Phao / 61F vs Radar mức',
    leftId: 'float-conductive-level',
    rightId: 'radar-level',
    hint: 'Báo ngưỡng đơn giản giá rẻ vs đo mức liên tục không tiếp xúc 80GHz',
  },
];

// === GLOSSARY & REFERENCE DICTIONARY TAXONOMY ===

export interface GlossaryCategoryMeta {
  id: GlossaryCategory;
  label: string;
  color: string;
  softBg: string;
}

export const GLOSSARY_CATEGORIES: GlossaryCategoryMeta[] = [
  { id: 'signals-wiring', label: 'Tín hiệu & Đấu dây', color: '#0369a1', softBg: 'rgba(3, 105, 161, 0.08)' },
  { id: 'power-protection', label: 'Nguồn & Bảo vệ', color: '#b45309', softBg: 'rgba(180, 83, 9, 0.08)' },
  { id: 'motion-drives', label: 'Biến tần & Motion', color: '#be123c', softBg: 'rgba(190, 18, 60, 0.08)' },
  { id: 'plc-control', label: 'PLC / DCS / Lập trình', color: '#6d28d9', softBg: 'rgba(109, 40, 217, 0.08)' },
  { id: 'networking', label: 'Mạng & Giao thức CN', color: '#1d4ed8', softBg: 'rgba(29, 78, 216, 0.08)' },
  { id: 'process-pid', label: 'Đo lường & P&ID', color: '#0e7490', softBg: 'rgba(14, 116, 144, 0.08)' },
  { id: 'safety-ex', label: 'Safety & Chống nổ Ex', color: '#c2410c', softBg: 'rgba(194, 65, 12, 0.08)' },
  { id: 'standards-codes', label: 'Tiêu chuẩn & Chứng chỉ', color: '#047857', softBg: 'rgba(4, 120, 87, 0.08)' },
];

export const GLOSSARY_CATEGORY_MAP: Record<GlossaryCategory, GlossaryCategoryMeta> =
  GLOSSARY_CATEGORIES.reduce(
    (acc, cat) => {
      acc[cat.id] = cat;
      return acc;
    },
    {} as Record<GlossaryCategory, GlossaryCategoryMeta>,
  );

export interface IecCodeRow {
  code: string;
  english: string;
  vietnamese: string;
  examples: string;
}

export const IEC_81346_CODES: IecCodeRow[] = [
  { code: '-A', english: 'Two or more purposes / Assembly', vietnamese: 'Khối / Cụm thiết bị chức năng', examples: 'PLC, HMI, IPC, Remote I/O, Gateway' },
  { code: '-B', english: 'Converting input variable to signal', vietnamese: 'Cảm biến & Đầu dò đo lường', examples: 'Tiệm cận, Quang, PT100, Áp suất, Encoder' },
  { code: '-C', english: 'Storing energy / information', vietnamese: 'Tụ điện / Bộ lưu trữ', examples: 'Tụ bù công suất phản kháng, Siêu tụ' },
  { code: '-E', english: 'Supplying radiant or thermal energy', vietnamese: 'Gia nhiệt / Chiếu sáng', examples: 'Heater sấy tủ, Đèn chiếu sáng tủ' },
  { code: '-F', english: 'Directly protecting against faults', vietnamese: 'Thiết bị bảo vệ quá dòng / quá áp', examples: 'Cầu chì, SPD chống sét, Rơ-le nhiệt OLR' },
  { code: '-G', english: 'Generating / Supplying energy', vietnamese: 'Nguồn cấp / Phát năng lượng', examples: 'Nguồn DIN-rail 24VDC, DC-UPS, Ắc quy' },
  { code: '-H', english: 'Signaling / Indicating', vietnamese: 'Đèn báo / Còi tín hiệu', examples: 'Đèn mặt tủ, Đèn tháp Andon, Còi hú' },
  { code: '-K / -KA', english: 'Processing signals / Control relay', vietnamese: 'Rơ-le trung gian / Thời gian', examples: 'Interface Relay, Timer KT, Safety Relay KF' },
  { code: '-KM', english: 'Power switching contactor', vietnamese: 'Khởi động từ đóng cắt động lực', examples: 'Contactor 3 pha điều khiển motor / heater' },
  { code: '-L', english: 'Inductor / Reactor', vietnamese: 'Cuộn kháng / Cuộn cảm', examples: 'Line Reactor AC, Output dV/dt Choke' },
  { code: '-M', english: 'Driving mechanical movement', vietnamese: 'Động cơ điện', examples: 'Motor 3 pha, Servo Motor, Stepper, Quạt tủ' },
  { code: '-P', english: 'Presenting information / Metering', vietnamese: 'Đồng hồ đo / Thiết bị hiển thị', examples: 'Power Meter, Đồng hồ nhiệt độ PID' },
  { code: '-Q', english: 'Controlled switching / Circuit breaker', vietnamese: 'Thiết bị đóng cắt mạch chính', examples: 'MCB, MCCB, ACB, MPCB, Cầu dao cách ly' },
  { code: '-R', english: 'Restricting / Stabilizing flow', vietnamese: 'Điện trở / Robot', examples: 'Điện trở xả (Braking Resistor), Robot (-R)' },
  { code: '-S / -SB', english: 'Converting manual action to signal', vietnamese: 'Nút nhấn / Công tắc thao tác', examples: 'Start/Stop, Selector, E-Stop (-SB)' },
  { code: '-T', english: 'Transforming voltage / signal level', vietnamese: 'Biến áp / Bộ biến đổi', examples: 'Control Transformer, Biến dòng CT, PSU' },
  { code: '-U', english: 'Converting / Holding energy & signal', vietnamese: 'Biến tần / Bộ điều khiển truyền động', examples: 'VFD, Soft Starter, Servo Drive' },
  { code: '-W', english: 'Guiding / Transmitting energy & data', vietnamese: 'Cáp dẫn / Thanh cái', examples: 'Cáp động lực, Cáp bọc giáp, Cáp quang' },
  { code: '-X / -XT', english: 'Connecting objects', vietnamese: 'Cầu đấu / Giắc nối', examples: 'Terminal block (-X1), Đầu nối M12/RJ45' },
  { code: '-Y / -YV', english: 'Electro-mechanical actuator', vietnamese: 'Van điện từ / Phanh từ / Chấp hành', examples: 'Solenoid Valve 5/2, Control Valve, Brake' },
  { code: '-Z', english: 'Filtering / Conditioning / Barrier', vietnamese: 'Bộ lọc / Cách ly an toàn', examples: 'EMC Filter, IS Barrier Ex i, FRL khí' },
];

export const ISA_5_1_FIRST_LETTERS: Record<string, { en: string; vi: string }> = {
  A: { en: 'Analysis (pH, EC, O2, Gas)', vi: 'Phân tích hóa chất (pH, độ dẫn, DO, khí)' },
  C: { en: 'User Choice / Conductivity', vi: 'Độ dẫn điện / Tùy chọn' },
  D: { en: 'Density / Specific Gravity', vi: 'Khối lượng riêng / Tỷ trọng' },
  E: { en: 'Voltage (EMF)', vi: 'Điện áp' },
  F: { en: 'Flow Rate', vi: 'Lưu lượng' },
  H: { en: 'Hand (Manual)', vi: 'Thao tác bằng tay' },
  I: { en: 'Electric Current', vi: 'Dòng điện' },
  L: { en: 'Level', vi: 'Mức (chất lỏng / rắn)' },
  M: { en: 'Moisture / Humidity', vi: 'Độ ẩm' },
  P: { en: 'Pressure / Vacuum', vi: 'Áp suất / Chân không' },
  Q: { en: 'Quantity / Totalizer', vi: 'Tổng lưu lượng / Số lượng' },
  S: { en: 'Speed / Frequency', vi: 'Tốc độ / Tần số' },
  T: { en: 'Temperature', vi: 'Nhiệt độ' },
  V: { en: 'Vibration / Mechanical Analysis', vi: 'Độ rung cơ khí' },
  W: { en: 'Weight / Force', vi: 'Trọng lượng / Lực (Load Cell)' },
  X: { en: 'Unclassified (On/Off Valve XV)', vi: 'Chưa phân loại / Van đóng mở On-Off' },
  Z: { en: 'Position / Dimension / Safety', vi: 'Vị trí / Hành trình / Dừng khẩn' },
};

export const ISA_5_1_MODIFIERS: Record<string, { en: string; vi: string }> = {
  D: { en: 'Differential', vi: 'Chênh lệch (VD: PDT = chênh áp)' },
  F: { en: 'Ratio / Fraction', vi: 'Tỷ lệ' },
  Q: { en: 'Integrate / Totalize', vi: 'Tích phân / Tổng cộng dồn' },
  S: { en: 'Safety', vi: 'An toàn (VD: PSV = van xả an toàn)' },
};

export const ISA_5_1_SUCCEEDING_LETTERS: Record<string, { en: string; vi: string }> = {
  A: { en: 'Alarm', vi: 'Cảnh báo (Alarm)' },
  C: { en: 'Controller', vi: 'Bộ điều khiển (PID/Logic)' },
  E: { en: 'Sensor / Primary Element', vi: 'Phần tử cảm biến sơ cấp' },
  G: { en: 'Glass / Gauge', vi: 'Đồng hồ cơ / Kính quan sát mức' },
  H: { en: 'High (Limit)', vi: 'Ngưỡng CAO (High)' },
  I: { en: 'Indicator', vi: 'Hiển thị giá trị' },
  L: { en: 'Low (Limit)', vi: 'Ngưỡng THẤP (Low)' },
  R: { en: 'Recorder', vi: 'Bộ ghi biểu đồ / lưu dữ liệu' },
  S: { en: 'Switch', vi: 'Công tắc đóng/ngắt (ON/OFF)' },
  T: { en: 'Transmitter', vi: 'Bộ truyền tín hiệu (4–20mA / HART)' },
  V: { en: 'Valve / Damper', vi: 'Van điều khiển / Cánh gió' },
  Y: { en: 'Relay / Compute / Convert', vi: 'Bộ chuyển đổi I/P, tính toán' },
  Z: { en: 'Driver / Final Actuator', vi: 'Cơ cấu chấp hành cuối (ESD)' },
};

export interface DecodedPidPart {
  letter: string;
  role: string;
  en: string;
  vi: string;
}

export function decodePidTag(rawTag: string): {
  tag: string;
  parts: DecodedPidPart[];
  summary: string;
} {
  const cleaned = rawTag.toUpperCase().replace(/[^A-Z]/g, '').slice(0, 5);
  if (!cleaned) {
    return { tag: '', parts: [], summary: '' };
  }

  const parts: DecodedPidPart[] = [];
  const first = cleaned[0];
  const firstMeta = ISA_5_1_FIRST_LETTERS[first];
  parts.push({
    letter: first,
    role: 'Đại lượng đo',
    en: firstMeta?.en || 'Unknown variable',
    vi: firstMeta?.vi || 'Chưa rõ đại lượng',
  });

  let idx = 1;
  if (idx < cleaned.length && cleaned[idx] in ISA_5_1_MODIFIERS && cleaned.length >= 3) {
    const mod = cleaned[idx];
    const modMeta = ISA_5_1_MODIFIERS[mod];
    parts.push({
      letter: mod,
      role: 'Bổ nghĩa',
      en: modMeta.en,
      vi: modMeta.vi,
    });
    idx += 1;
  }

  for (; idx < cleaned.length; idx++) {
    const ch = cleaned[idx];
    const meta = ISA_5_1_SUCCEEDING_LETTERS[ch];
    parts.push({
      letter: ch,
      role: 'Chức năng',
      en: meta?.en || 'Unknown function',
      vi: meta?.vi || 'Chưa rõ chức năng',
    });
  }

  const summary = parts.map((p) => p.vi).join(' → ');
  return { tag: cleaned, parts, summary };
}

// === MULTI-AXIS ENGINEERING CLASSIFICATION (v4.1) ===
// 1. Functional Role (IEC 81346-2 / Control Loop Role)
// 2. Automation Pyramid (ISA-95 Level)
// 3. Sub-category inside each of the 11 main groups

export interface FunctionalRoleMeta {
  id: FunctionalRole;
  label: string;
  shortLabel: string;
  iecHint: string;
  description: string;
}

export const FUNCTIONAL_ROLES: FunctionalRoleMeta[] = [
  {
    id: 'power-protect',
    label: 'Cấp nguồn & Bảo vệ',
    shortLabel: 'Nguồn & Bảo vệ',
    iecHint: '-Q / -F / -G / -T',
    description: 'Đóng cắt nguồn, bảo vệ quá dòng/dòng rò/mất pha, biến áp và cấp nguồn 24VDC',
  },
  {
    id: 'sensing-input',
    label: 'Cảm biến & Đầu vào (Input)',
    shortLabel: 'Đầu vào / Đo',
    iecHint: '-B / TT / PT / FT',
    description: 'Chuyển đổi đại lượng vật lý/hóa học hoặc trạng thái sang tín hiệu điện/số',
  },
  {
    id: 'control-logic',
    label: 'Xử lý & Điều khiển (Logic)',
    shortLabel: 'Xử lý Logic',
    iecHint: '-A / -K / -KT',
    description: 'Thực thi thuật toán điều khiển tuần tự, PID, motion và liên động',
  },
  {
    id: 'drive-actuate',
    label: 'Truyền động & Chấp hành (Output)',
    shortLabel: 'Chấp hành',
    iecHint: '-U / -M / -KM / -Y / -R',
    description: 'Biến đổi lệnh điều khiển thành chuyển động, đóng cắt tải hoặc điều tiết lưu chất',
  },
  {
    id: 'hmi-signaling',
    label: 'Giao tiếp người–máy & Báo hiệu',
    shortLabel: 'HMI & Báo hiệu',
    iecHint: '-P / -H / -S',
    description: 'Hiển thị trạng thái, thao tác vận hành tại chỗ, đèn tháp và cảnh báo',
  },
  {
    id: 'comms-network',
    label: 'Mạng & Truyền thông dữ liệu',
    shortLabel: 'Truyền thông',
    iecHint: '-SW / -GW / -X',
    description: 'Kết nối fieldbus, Ethernet công nghiệp, cách ly tín hiệu và đẩy dữ liệu IIoT',
  },
  {
    id: 'safety-ex',
    label: 'An toàn máy & Chống nổ Ex',
    shortLabel: 'Safety & Ex',
    iecHint: '-SF / -SB / -Z',
    description: 'Bảo vệ tính mạng người vận hành (ISO 13849/SIL) và môi trường dễ cháy nổ (ATEX)',
  },
  {
    id: 'infra-test',
    label: 'Hạ tầng tủ & Đo kiểm bảo trì',
    shortLabel: 'Hạ tầng & Đo kiểm',
    iecHint: '=CAB / TEST / CAL',
    description: 'Vỏ tủ, làm mát, đấu nối cơ khí, đồng hồ đo kiểm và thiết bị hiệu chuẩn',
  },
];

export const FUNCTIONAL_ROLE_MAP: Record<FunctionalRole, FunctionalRoleMeta> =
  FUNCTIONAL_ROLES.reduce(
    (acc, r) => {
      acc[r.id] = r;
      return acc;
    },
    {} as Record<FunctionalRole, FunctionalRoleMeta>,
  );

export interface Isa95LevelMeta {
  id: Isa95Level;
  label: string;
  shortLabel: string;
  description: string;
}

export const ISA95_LEVELS: Isa95LevelMeta[] = [
  {
    id: 'L0-field',
    label: 'Tầng 0 · Hiện trường',
    shortLabel: 'L0 · Hiện trường',
    description: 'Cảm biến, đồng hồ đo quá trình, động cơ, van, xi-lanh, robot và thiết bị tác nghiệp',
  },
  {
    id: 'L1-control',
    label: 'Tầng 1 · Điều khiển',
    shortLabel: 'L1 · Điều khiển',
    description: 'PLC, Remote I/O, DCS, VFD, Servo Drive, Safety PLC và bộ điều khiển PID',
  },
  {
    id: 'L2-supervisory',
    label: 'Tầng 2 · Giám sát & Mạng',
    shortLabel: 'L2 · Giám sát',
    description: 'HMI, IPC, Switch/Firewall OT, Gateway và IIoT Edge thu thập dữ liệu',
  },
  {
    id: 'infra-power',
    label: 'Hạ tầng · Nguồn & Bảo trì',
    shortLabel: 'Hạ tầng & Nguồn',
    description: 'Phân phối nguồn, đóng cắt, bảo vệ điện, vỏ tủ, làm mát và công cụ đo kiểm',
  },
];

export const ISA95_LEVEL_MAP: Record<Isa95Level, Isa95LevelMeta> =
  ISA95_LEVELS.reduce(
    (acc, lv) => {
      acc[lv.id] = lv;
      return acc;
    },
    {} as Record<Isa95Level, Isa95LevelMeta>,
  );

export interface SubCategoryMeta {
  id: string;
  label: string;
}

export const SUBCATEGORIES_BY_CATEGORY: Record<DeviceCategory, SubCategoryMeta[]> = {
  'power-protection': [
    { id: 'switching-protection', label: 'Đóng cắt & Bảo vệ' },
    { id: 'dc-power-tx', label: 'Nguồn DC & Biến áp' },
    { id: 'metering-ats-pf', label: 'Đo đếm, Tụ bù & ATS' },
  ],
  'motor-control': [
    { id: 'starters-switching', label: 'Đóng cắt & Bảo vệ tải' },
    { id: 'drives-motion', label: 'Biến tần & Motion Drives' },
    { id: 'motors', label: 'Động cơ điện' },
    { id: 'emc-braking', label: 'Lọc EMC & Điện trở xả' },
  ],
  'discrete-sensors': [
    { id: 'proximity-switches', label: 'Tiệm cận & Công tắc' },
    { id: 'optical-acoustic', label: 'Quang, Laser & Siêu âm' },
    { id: 'encoders-linear', label: 'Encoder & Vị trí tuyến tính' },
    { id: 'vision-rfid', label: 'Vision & RFID' },
  ],
  'process-instruments': [
    { id: 'temperature', label: 'Nhiệt độ · T' },
    { id: 'pressure', label: 'Áp suất · P' },
    { id: 'flow', label: 'Lưu lượng · F' },
    { id: 'level', label: 'Mức · L' },
    { id: 'analytics-mech', label: 'Phân tích, Lực & Rung' },
  ],
  'actuators-valves': [
    { id: 'pneumatics', label: 'Khí nén' },
    { id: 'process-valves', label: 'Van quá trình' },
    { id: 'hydraulics', label: 'Thủy lực' },
    { id: 'electric-actuators', label: 'Chấp hành điện' },
  ],
  'control-hmi': [
    { id: 'plc-io', label: 'PLC & Remote I/O' },
    { id: 'dcs-ipc', label: 'DCS & IPC' },
    { id: 'hmi-pid', label: 'HMI & PID' },
  ],
  'functional-safety': [
    { id: 'machine-safety', label: 'An toàn máy · ISO 13849' },
    { id: 'hazardous-ex', label: 'Chống nổ Ex & Khí độc' },
  ],
  networking: [
    { id: 'switches-security', label: 'Switch & Firewall OT' },
    { id: 'gateways-media', label: 'Gateway & Quang điện' },
    { id: 'iolink-iiot', label: 'IO-Link & IIoT Edge' },
  ],
  'panel-accessories': [
    { id: 'relays-conditioning', label: 'Rơ-le & Cách ly tín hiệu' },
    { id: 'operator-signaling', label: 'Nút nhấn & Báo hiệu' },
    { id: 'enclosure-thermal', label: 'Vỏ tủ, Làm mát & Đấu nối' },
  ],
  'robotics-intralogistics': [
    { id: 'robot-arms', label: 'Robot & Cobot' },
    { id: 'mobile-shuttles', label: 'AGV/AMR & Băng từ' },
  ],
  'field-test-tools': [
    { id: 'electrical-meters', label: 'Đo kiểm điện' },
    { id: 'calibration-thermal', label: 'Hiệu chuẩn & Nhiệt ảnh' },
  ],
};

export interface DeviceClassification {
  subCategoryId: string;
  subCategoryLabel: string;
  functionalRoles: FunctionalRole[];
  primaryRole: FunctionalRole;
  isaLevel: Isa95Level;
}

type RawClassRule = {
  sub: string;
  roles: FunctionalRole[];
  isa: Isa95Level;
};

const DEVICE_CLASS_RULES: Record<string, RawClassRule> = {
  // power-protection (16)
  mcb: { sub: 'switching-protection', roles: ['power-protect'], isa: 'infra-power' },
  mccb: { sub: 'switching-protection', roles: ['power-protect'], isa: 'infra-power' },
  acb: { sub: 'switching-protection', roles: ['power-protect'], isa: 'infra-power' },
  mpcb: { sub: 'switching-protection', roles: ['power-protect'], isa: 'infra-power' },
  'rccb-rcbo': { sub: 'switching-protection', roles: ['power-protect'], isa: 'infra-power' },
  spd: { sub: 'switching-protection', roles: ['power-protect'], isa: 'infra-power' },
  'industrial-fuse': { sub: 'switching-protection', roles: ['power-protect'], isa: 'infra-power' },
  'load-break-switch': { sub: 'switching-protection', roles: ['power-protect'], isa: 'infra-power' },
  'phase-monitor-relay': { sub: 'switching-protection', roles: ['power-protect', 'sensing-input'], isa: 'infra-power' },
  'psu-24v': { sub: 'dc-power-tx', roles: ['power-protect'], isa: 'infra-power' },
  'dc-ups': { sub: 'dc-power-tx', roles: ['power-protect'], isa: 'infra-power' },
  'control-transformer': { sub: 'dc-power-tx', roles: ['power-protect'], isa: 'infra-power' },
  'power-meter': { sub: 'metering-ats-pf', roles: ['power-protect', 'sensing-input'], isa: 'infra-power' },
  'apfc-capacitor-bank': { sub: 'metering-ats-pf', roles: ['power-protect'], isa: 'infra-power' },
  'ct-vt-instrument': { sub: 'metering-ats-pf', roles: ['power-protect', 'sensing-input'], isa: 'infra-power' },
  'ats-switch': { sub: 'metering-ats-pf', roles: ['power-protect'], isa: 'infra-power' },

  // motor-control (12)
  contactor: { sub: 'starters-switching', roles: ['drive-actuate', 'power-protect'], isa: 'L1-control' },
  'overload-relay': { sub: 'starters-switching', roles: ['power-protect'], isa: 'L1-control' },
  ssr: { sub: 'starters-switching', roles: ['drive-actuate'], isa: 'L1-control' },
  vfd: { sub: 'drives-motion', roles: ['drive-actuate', 'control-logic'], isa: 'L1-control' },
  'soft-starter': { sub: 'drives-motion', roles: ['drive-actuate'], isa: 'L1-control' },
  'servo-drive': { sub: 'drives-motion', roles: ['drive-actuate', 'control-logic'], isa: 'L1-control' },
  'stepper-drive': { sub: 'drives-motion', roles: ['drive-actuate', 'control-logic'], isa: 'L1-control' },
  'bldc-drive': { sub: 'drives-motion', roles: ['drive-actuate', 'control-logic'], isa: 'L1-control' },
  'ac-induction-motor': { sub: 'motors', roles: ['drive-actuate'], isa: 'L0-field' },
  'geared-motor': { sub: 'motors', roles: ['drive-actuate'], isa: 'L0-field' },
  'braking-resistor': { sub: 'emc-braking', roles: ['drive-actuate', 'infra-test'], isa: 'L1-control' },
  'emc-filter': { sub: 'emc-braking', roles: ['power-protect', 'infra-test'], isa: 'infra-power' },

  // discrete-sensors (13)
  'inductive-sensor': { sub: 'proximity-switches', roles: ['sensing-input'], isa: 'L0-field' },
  'capacitive-sensor': { sub: 'proximity-switches', roles: ['sensing-input'], isa: 'L0-field' },
  'magnetic-cylinder-switch': { sub: 'proximity-switches', roles: ['sensing-input'], isa: 'L0-field' },
  'limit-switch': { sub: 'proximity-switches', roles: ['sensing-input'], isa: 'L0-field' },
  'photo-sensor': { sub: 'optical-acoustic', roles: ['sensing-input'], isa: 'L0-field' },
  'fiber-optic-sensor': { sub: 'optical-acoustic', roles: ['sensing-input'], isa: 'L0-field' },
  'laser-distance-sensor': { sub: 'optical-acoustic', roles: ['sensing-input'], isa: 'L0-field' },
  'ultrasonic-sensor': { sub: 'optical-acoustic', roles: ['sensing-input'], isa: 'L0-field' },
  'incremental-encoder': { sub: 'encoders-linear', roles: ['sensing-input'], isa: 'L0-field' },
  'absolute-encoder': { sub: 'encoders-linear', roles: ['sensing-input'], isa: 'L0-field' },
  'magnetostrictive-sensor': { sub: 'encoders-linear', roles: ['sensing-input'], isa: 'L0-field' },
  'vision-camera': { sub: 'vision-rfid', roles: ['sensing-input', 'control-logic'], isa: 'L0-field' },
  'industrial-rfid': { sub: 'vision-rfid', roles: ['sensing-input', 'comms-network'], isa: 'L0-field' },

  // process-instruments (17)
  pt100: { sub: 'temperature', roles: ['sensing-input'], isa: 'L0-field' },
  thermocouple: { sub: 'temperature', roles: ['sensing-input'], isa: 'L0-field' },
  'ir-pyrometer': { sub: 'temperature', roles: ['sensing-input'], isa: 'L0-field' },
  'pressure-tx': { sub: 'pressure', roles: ['sensing-input'], isa: 'L0-field' },
  'dp-transmitter': { sub: 'pressure', roles: ['sensing-input'], isa: 'L0-field' },
  'pressure-switch': { sub: 'pressure', roles: ['sensing-input'], isa: 'L0-field' },
  'mechanical-pressure-gauge': { sub: 'pressure', roles: ['sensing-input', 'hmi-signaling'], isa: 'L0-field' },
  'mag-flowmeter': { sub: 'flow', roles: ['sensing-input'], isa: 'L0-field' },
  'coriolis-flowmeter': { sub: 'flow', roles: ['sensing-input'], isa: 'L0-field' },
  'vortex-ultrasonic-flow': { sub: 'flow', roles: ['sensing-input'], isa: 'L0-field' },
  'radar-level': { sub: 'level', roles: ['sensing-input'], isa: 'L0-field' },
  'vibrating-fork-level': { sub: 'level', roles: ['sensing-input'], isa: 'L0-field' },
  'ph-conductivity': { sub: 'analytics-mech', roles: ['sensing-input'], isa: 'L0-field' },
  'load-cell': { sub: 'analytics-mech', roles: ['sensing-input'], isa: 'L0-field' },
  'vibration-sensor': { sub: 'analytics-mech', roles: ['sensing-input'], isa: 'L0-field' },
  'dew-point-sensor': { sub: 'analytics-mech', roles: ['sensing-input'], isa: 'L0-field' },
  'humidity-transmitter': { sub: 'analytics-mech', roles: ['sensing-input'], isa: 'L0-field' },

  // actuators-valves (11)
  'solenoid-valve': { sub: 'pneumatics', roles: ['drive-actuate'], isa: 'L0-field' },
  'solenoid-valve-53': { sub: 'pneumatics', roles: ['drive-actuate'], isa: 'L0-field' },
  'valve-island': { sub: 'pneumatics', roles: ['drive-actuate', 'comms-network'], isa: 'L0-field' },
  'frl-unit': { sub: 'pneumatics', roles: ['infra-test', 'drive-actuate'], isa: 'L0-field' },
  'proportional-regulator': { sub: 'pneumatics', roles: ['drive-actuate', 'control-logic'], isa: 'L0-field' },
  'pneumatic-cylinder': { sub: 'pneumatics', roles: ['drive-actuate'], isa: 'L0-field' },
  'vacuum-ejector': { sub: 'pneumatics', roles: ['drive-actuate'], isa: 'L0-field' },
  'actuated-ball-valve': { sub: 'process-valves', roles: ['drive-actuate'], isa: 'L0-field' },
  'control-valve': { sub: 'process-valves', roles: ['drive-actuate', 'control-logic'], isa: 'L0-field' },
  'hydraulic-valve': { sub: 'hydraulics', roles: ['drive-actuate'], isa: 'L0-field' },
  'electric-actuator': { sub: 'electric-actuators', roles: ['drive-actuate'], isa: 'L0-field' },

  // control-hmi (8)
  'plc-compact': { sub: 'plc-io', roles: ['control-logic'], isa: 'L1-control' },
  'plc-modular': { sub: 'plc-io', roles: ['control-logic'], isa: 'L1-control' },
  'remote-io': { sub: 'plc-io', roles: ['control-logic', 'comms-network'], isa: 'L1-control' },
  'smart-relay': { sub: 'plc-io', roles: ['control-logic'], isa: 'L1-control' },
  'dcs-controller': { sub: 'dcs-ipc', roles: ['control-logic'], isa: 'L1-control' },
  'industrial-pc': { sub: 'dcs-ipc', roles: ['control-logic', 'hmi-signaling'], isa: 'L2-supervisory' },
  'hmi-panel': { sub: 'hmi-pid', roles: ['hmi-signaling', 'control-logic'], isa: 'L2-supervisory' },
  'pid-controller': { sub: 'hmi-pid', roles: ['control-logic', 'hmi-signaling'], isa: 'L1-control' },

  // functional-safety (11)
  'estop-button': { sub: 'machine-safety', roles: ['safety-ex', 'hmi-signaling'], isa: 'L0-field' },
  'safety-relay': { sub: 'machine-safety', roles: ['safety-ex', 'control-logic'], isa: 'L1-control' },
  'safety-plc': { sub: 'machine-safety', roles: ['safety-ex', 'control-logic'], isa: 'L1-control' },
  'safety-light-curtain': { sub: 'machine-safety', roles: ['safety-ex', 'sensing-input'], isa: 'L0-field' },
  'safety-laser-scanner': { sub: 'machine-safety', roles: ['safety-ex', 'sensing-input'], isa: 'L0-field' },
  'safety-door-interlock': { sub: 'machine-safety', roles: ['safety-ex', 'sensing-input'], isa: 'L0-field' },
  'two-hand-control': { sub: 'machine-safety', roles: ['safety-ex', 'hmi-signaling'], isa: 'L0-field' },
  'safety-mat-bumper': { sub: 'machine-safety', roles: ['safety-ex', 'sensing-input'], isa: 'L0-field' },
  'is-barrier': { sub: 'hazardous-ex', roles: ['safety-ex', 'comms-network'], isa: 'L1-control' },
  'ex-control-station': { sub: 'hazardous-ex', roles: ['safety-ex', 'hmi-signaling'], isa: 'L0-field' },
  'gas-detector': { sub: 'hazardous-ex', roles: ['safety-ex', 'sensing-input'], isa: 'L0-field' },

  // networking (9)
  'unmanaged-switch': { sub: 'switches-security', roles: ['comms-network'], isa: 'L2-supervisory' },
  'industrial-switch': { sub: 'switches-security', roles: ['comms-network'], isa: 'L2-supervisory' },
  'poe-switch': { sub: 'switches-security', roles: ['comms-network', 'power-protect'], isa: 'L2-supervisory' },
  'ot-firewall-vpn': { sub: 'switches-security', roles: ['comms-network', 'safety-ex'], isa: 'L2-supervisory' },
  'fiber-media-converter': { sub: 'gateways-media', roles: ['comms-network'], isa: 'L2-supervisory' },
  'rs485-gateway': { sub: 'gateways-media', roles: ['comms-network'], isa: 'L2-supervisory' },
  'fieldbus-converter': { sub: 'gateways-media', roles: ['comms-network'], isa: 'L2-supervisory' },
  'io-link-master': { sub: 'iolink-iiot', roles: ['comms-network', 'sensing-input'], isa: 'L1-control' },
  'iiot-gateway': { sub: 'iolink-iiot', roles: ['comms-network'], isa: 'L2-supervisory' },

  // panel-accessories (11)
  'interface-relay': { sub: 'relays-conditioning', roles: ['control-logic', 'drive-actuate'], isa: 'L1-control' },
  'timer-relay': { sub: 'relays-conditioning', roles: ['control-logic'], isa: 'L1-control' },
  'signal-isolator': { sub: 'relays-conditioning', roles: ['comms-network', 'infra-test'], isa: 'L1-control' },
  'pushbuttons-pilots': { sub: 'operator-signaling', roles: ['hmi-signaling', 'sensing-input'], isa: 'L0-field' },
  'stack-light': { sub: 'operator-signaling', roles: ['hmi-signaling'], isa: 'L0-field' },
  'panel-potentiometer': { sub: 'operator-signaling', roles: ['hmi-signaling', 'sensing-input'], isa: 'L0-field' },
  'control-enclosure': { sub: 'enclosure-thermal', roles: ['infra-test'], isa: 'infra-power' },
  'terminal-block': { sub: 'enclosure-thermal', roles: ['infra-test'], isa: 'infra-power' },
  'cabinet-fan-heater': { sub: 'enclosure-thermal', roles: ['infra-test'], isa: 'infra-power' },
  'enclosure-ac': { sub: 'enclosure-thermal', roles: ['infra-test'], isa: 'infra-power' },
  'cable-gland-duct': { sub: 'enclosure-thermal', roles: ['infra-test'], isa: 'infra-power' },

  // robotics-intralogistics (6)
  'robot-6axis': { sub: 'robot-arms', roles: ['drive-actuate', 'control-logic'], isa: 'L0-field' },
  'robot-scara': { sub: 'robot-arms', roles: ['drive-actuate', 'control-logic'], isa: 'L0-field' },
  'robot-delta': { sub: 'robot-arms', roles: ['drive-actuate', 'control-logic'], isa: 'L0-field' },
  cobot: { sub: 'robot-arms', roles: ['drive-actuate', 'safety-ex'], isa: 'L0-field' },
  'agv-amr': { sub: 'mobile-shuttles', roles: ['drive-actuate', 'control-logic'], isa: 'L0-field' },
  'linear-shuttle': { sub: 'mobile-shuttles', roles: ['drive-actuate'], isa: 'L0-field' },

  // field-test-tools (5)
  'digital-multimeter': { sub: 'electrical-meters', roles: ['infra-test'], isa: 'infra-power' },
  'clamp-meter': { sub: 'electrical-meters', roles: ['infra-test'], isa: 'infra-power' },
  'insulation-tester': { sub: 'electrical-meters', roles: ['infra-test'], isa: 'infra-power' },
  'loop-calibrator': { sub: 'calibration-thermal', roles: ['infra-test'], isa: 'infra-power' },
  'thermal-camera': { sub: 'calibration-thermal', roles: ['infra-test'], isa: 'infra-power' },

  // v6.0 additions (10 core devices)
  'float-conductive-level': { sub: 'level', roles: ['sensing-input'], isa: 'L0-field' },
  'earth-leakage-relay': { sub: 'switching-protection', roles: ['power-protect', 'sensing-input'], isa: 'infra-power' },
  'ac-ups-online': { sub: 'dc-power-tx', roles: ['power-protect'], isa: 'infra-power' },
  'scr-power-controller': { sub: 'starters-switching', roles: ['drive-actuate', 'control-logic'], isa: 'L1-control' },
  'digital-counter-tachometer': { sub: 'hmi-pid', roles: ['hmi-signaling', 'sensing-input'], isa: 'L1-control' },
  'color-contrast-sensor': { sub: 'optical-acoustic', roles: ['sensing-input'], isa: 'L0-field' },
  'thermal-mass-flowmeter': { sub: 'flow', roles: ['sensing-input'], isa: 'L0-field' },
  'planetary-gearbox': { sub: 'motors', roles: ['drive-actuate'], isa: 'L0-field' },
  'hydraulic-power-unit': { sub: 'hydraulics', roles: ['drive-actuate', 'power-protect'], isa: 'L0-field' },
  'industrial-cables': { sub: 'enclosure-thermal', roles: ['infra-test', 'comms-network'], isa: 'infra-power' },
};

const CATEGORY_DEFAULT_CLASS: Record<DeviceCategory, RawClassRule> = {
  'power-protection': { sub: 'switching-protection', roles: ['power-protect'], isa: 'infra-power' },
  'motor-control': { sub: 'drives-motion', roles: ['drive-actuate'], isa: 'L1-control' },
  'discrete-sensors': { sub: 'proximity-switches', roles: ['sensing-input'], isa: 'L0-field' },
  'process-instruments': { sub: 'pressure', roles: ['sensing-input'], isa: 'L0-field' },
  'actuators-valves': { sub: 'pneumatics', roles: ['drive-actuate'], isa: 'L0-field' },
  'control-hmi': { sub: 'plc-io', roles: ['control-logic'], isa: 'L1-control' },
  'functional-safety': { sub: 'machine-safety', roles: ['safety-ex'], isa: 'L1-control' },
  networking: { sub: 'switches-security', roles: ['comms-network'], isa: 'L2-supervisory' },
  'panel-accessories': { sub: 'enclosure-thermal', roles: ['infra-test'], isa: 'infra-power' },
  'robotics-intralogistics': { sub: 'robot-arms', roles: ['drive-actuate'], isa: 'L0-field' },
  'field-test-tools': { sub: 'electrical-meters', roles: ['infra-test'], isa: 'infra-power' },
};

export function classifyDevice(
  device: Pick<Device, 'id' | 'category' | 'location'>,
): DeviceClassification {
  const rule = DEVICE_CLASS_RULES[device.id] || CATEGORY_DEFAULT_CLASS[device.category];
  const subList = SUBCATEGORIES_BY_CATEGORY[device.category] || [];
  const subMeta = subList.find((s) => s.id === rule.sub) || subList[0];
  return {
    subCategoryId: subMeta ? subMeta.id : rule.sub,
    subCategoryLabel: subMeta ? subMeta.label : rule.sub,
    functionalRoles: rule.roles,
    primaryRole: rule.roles[0],
    isaLevel: rule.isa,
  };
}
