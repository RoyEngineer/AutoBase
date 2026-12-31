import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const GALLERY_PATH = path.join(ROOT, 'public', 'data', 'gallery-data.json');
const CATALOG_PATH = path.join(ROOT, 'public', 'data', 'catalog-models.json');

const gallery = JSON.parse(fs.readFileSync(GALLERY_PATH, 'utf8'));
const catalog = JSON.parse(fs.readFileSync(CATALOG_PATH, 'utf8'));

const deviceMap = new Map(gallery.devices.map((d) => [d.id, d]));

function slugify(str) {
  return String(str)
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60);
}

const NEW_BRANDS = [
  {
    id: 'delixi',
    name: 'Delixi Electric',
    country: 'Trung Quốc',
    region: 'asia-other',
    headquarters: 'Ôn Châu, Chiết Giang, Trung Quốc',
    standardsFocus: ['CE', 'IEC 60947', 'IEC 60898', 'CCC'],
    strengths: ['power-protection', 'motor-control'],
    flagshipEcosystem: 'CDB6i / DZ47s MCB · CDM3 MCCB · CDW3 ACB · CJX2s Contactor · CDI-E102 VFD',
    summary: 'Liên doanh chiến lược giữa Tập đoàn Delixi và Schneider Electric tại Trung Quốc, nổi bật về khí cụ điện đóng cắt hạ thế chi phí tối ưu.',
    website: 'https://www.delixi-electric.com/',
  },
  {
    id: 'mornsun',
    name: 'Mornsun Power',
    country: 'Trung Quốc',
    region: 'asia-other',
    headquarters: 'Quảng Châu, Quảng Đông, Trung Quốc',
    standardsFocus: ['CE', 'UL', 'IEC 62368', 'IEC 61010'],
    strengths: ['power-protection', 'panel-accessories'],
    flagshipEcosystem: 'LI / LIF / LIMF / LITF DIN-Rail PSU · TA Signal Isolator',
    summary: 'Nhà sản xuất bộ nguồn DIN-rail và bộ cách ly tín hiệu công nghiệp hàng đầu Trung Quốc, cạnh tranh trực tiếp với Mean Well.',
    website: 'https://www.mornsun-power.com/',
  },
  {
    id: 'supmea',
    name: 'Supmea Automation',
    country: 'Trung Quốc',
    region: 'asia-other',
    headquarters: 'Hàng Châu, Chiết Giang, Trung Quốc',
    standardsFocus: ['CE', 'HART', 'Modbus', 'ISO 9001'],
    strengths: ['process-instruments'],
    flagshipEcosystem: 'SUP-LDG Electromagnetic Flow · SUP-RD90X Radar · SUP-P300 · SUP-PH6.0',
    summary: 'Hãng thiết bị đo lường quá trình (lưu lượng, áp suất, mức, phân tích nước pH/EC/DO) rất phổ biến ở trạm xử lý nước & thực phẩm VN.',
    website: 'https://www.supmea.com/',
  },
  {
    id: 'lanbao',
    name: 'Lanbao Sensing',
    country: 'Trung Quốc',
    region: 'asia-other',
    headquarters: 'Thượng Hải, Trung Quốc',
    standardsFocus: ['CE', 'UL', 'IO-Link', 'IP67'],
    strengths: ['discrete-sensors'],
    flagshipEcosystem: 'LE Inductive · CR Capacitive · PSE/PST Photoelectric · LRD Laser',
    summary: 'Nhà sản xuất cảm biến tiệm cận, quang, siêu âm và laser hàng đầu Trung Quốc cho máy đóng gói, điện tử và logistics.',
    website: 'https://www.lanbaosensor.com/',
  },
  {
    id: 'supcon',
    name: 'SUPCON Technology',
    country: 'Trung Quốc',
    region: 'asia-other',
    headquarters: 'Hàng Châu, Chiết Giang, Trung Quốc',
    standardsFocus: ['CE', 'TÜV SIL 3', 'HART', 'PROFINET', 'IEC 61850'],
    strengths: ['control-hmi', 'process-instruments', 'safety-machines'],
    flagshipEcosystem: 'WebField ECS-700 / JX-300XP DCS · TCS-900 SIS · G5 PLC',
    summary: 'Tập đoàn dẫn đầu Trung Quốc về hệ điều khiển phân tán DCS, hệ an toàn quá trình SIS (SIL 3) cho lọc hóa dầu, nhiệt điện và xi măng.',
    website: 'https://global.supcon.com/',
  },
  {
    id: 'hollysys',
    name: 'HollySys Automation',
    country: 'Trung Quốc',
    region: 'asia-other',
    headquarters: 'Bắc Kinh, Trung Quốc',
    standardsFocus: ['CE', 'TÜV SIL 3', 'PROFIBUS', 'EtherCAT', 'Modbus'],
    strengths: ['control-hmi', 'safety-machines'],
    flagshipEcosystem: 'HOLLiAS MACS-K / MACS-V DCS · HiaGuard SIS · LK / LM / LX PLC',
    summary: 'Nhà cung cấp giải pháp DCS nhà máy điện, hóa chất, SIS an toàn quá trình và PLC công nghiệp lớn hàng đầu châu Á.',
    website: 'https://www.hollysys.com/',
  },
  {
    id: '3onedata',
    name: '3onedata',
    country: 'Trung Quốc',
    region: 'asia-other',
    headquarters: 'Thâm Quyến, Trung Quốc',
    standardsFocus: ['CE', 'UL', 'IEC 61850-3', 'PROFINET', 'Modbus TCP'],
    strengths: ['networking'],
    flagshipEcosystem: 'IES / MIS Industrial Switch · PoE+ · IMC Fiber · NP301/NP304 Serial Gateway',
    summary: 'Hãng mạng Ethernet công nghiệp, switch trạm điện IEC 61850 và gateway serial RS485↔TCP cạnh tranh trực tiếp với Moxa.',
    website: 'https://www.3onedata.com/',
  },
];

let addedBrands = 0;
for (const b of NEW_BRANDS) {
  if (!gallery.brands.some((x) => x.id === b.id)) {
    gallery.brands.push(b);
    addedBrands += 1;
  }
}

const chint = gallery.brands.find((b) => b.id === 'chint');
if (chint) {
  chint.flagshipEcosystem =
    'NXB / NXM / NA8 / NXA · NS2 MPCB · NXBLE RCBO · NXC Contactor · NJR2 Soft Starter · NVF2G VFD · NXZ ATS · DTSU666';
}

const brandMap = new Map(gallery.brands.map((b) => [b.id, b]));

const OFFICIAL_SEARCH = {
  delixi: (code) => `https://www.delixi-electric.com/en/search?q=${encodeURIComponent(code)}`,
  mornsun: (code) => `https://www.mornsun-power.com/index/search/index.html?keyword=${encodeURIComponent(code)}`,
  supmea: (code) => `https://www.supmea.com/search?q=${encodeURIComponent(code)}`,
  lanbao: (code) => `https://www.lanbaosensor.com/search?keyword=${encodeURIComponent(code)}`,
  supcon: (code) => `https://global.supcon.com/search?q=${encodeURIComponent(code)}`,
  hollysys: (code) => `https://www.hollysys.com/search?q=${encodeURIComponent(code)}`,
  '3onedata': (code) => `https://www.3onedata.com/search?keyword=${encodeURIComponent(code)}`,
  chint: (code) => `https://www.chintglobal.com/global/en/search.html?keyword=${encodeURIComponent(code)}`,
};

function makeModel(brandId, deviceId, modelCode, seriesName, variantLabel, voltage, protocolOrSignal, ipRating, certs, keySpecs, tier) {
  const brand = brandMap.get(brandId);
  const dev = deviceMap.get(deviceId);
  if (!brand) throw new Error(`Unknown brandId: ${brandId}`);
  if (!dev) throw new Error(`Unknown deviceId: ${deviceId}`);
  const pdfQ = encodeURIComponent(`${brand.name} ${modelCode} ${seriesName} datasheet filetype:pdf`);
  return {
    id: `m-${brandId}-${slugify(modelCode)}`,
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
    certifications: certs,
    keySpecs,
    tier,
    officialUrl: OFFICIAL_SEARCH[brandId](modelCode),
    pdfSearchUrl: `https://www.google.com/search?q=${pdfQ}`,
  };
}

const NEW_MODELS = [
  // === Delixi (10) ===
  makeModel('delixi', 'mcb', 'CDB6i-63 1P C16', 'CDB6i', '1P · C16 · 6kA', '230/400VAC', 'Power 1P', 'IP20', ['CE', 'IEC 60898', 'CCC'], 'MCB tép 1 cực bảo vệ chiếu sáng và nhánh điều khiển', 'Compact'),
  makeModel('delixi', 'mcb', 'CDB6i-63 3P C32', 'CDB6i', '3P · C32 · 6kA', '400VAC 3P', 'Power 3P', 'IP20', ['CE', 'IEC 60898', 'CCC'], 'MCB tép 3 cực bảo vệ nguồn nhánh động cơ và ổ cắm 3 pha', 'Standard'),
  makeModel('delixi', 'rccb-rcbo', 'DZ47sLE-63 2P C32 30mA', 'DZ47sLE RCBO', '2P · 32A · 30mA · Type AC', '230VAC', 'Power 1P+N', 'IP20', ['CE', 'IEC 61009', 'CCC'], 'Aptomat chống giật kiêm quá tải bảo vệ mạch điều khiển & ổ cắm', 'Safety'),
  makeModel('delixi', 'mccb', 'CDM3-125S/3300 100A', 'CDM3', '3P · 100A · 35kA', '400VAC 3P', 'Power 3P', 'IP20', ['CE', 'IEC 60947-2', 'CCC'], 'MCCB khối khung 125A cắt ngắn mạch cao cho tủ phân phối DB', 'Standard'),
  makeModel('delixi', 'mccb', 'CDM3-250S/3300 250A', 'CDM3', '3P · 250A · 35kA', '400VAC 3P', 'Power 3P', 'IP20', ['CE', 'IEC 60947-2', 'CCC'], 'MCCB tổng tủ phụ tải 250A, tùy chọn cuộn cắt MX/UVT', 'Heavy Duty'),
  makeModel('delixi', 'acb', 'CDW3-2000/3P-D', 'CDW3 Draw-out', '3P · 2000A · 65kA · Draw-out', '400VAC 3P', 'Modbus RTU (opt)', 'IP30', ['CE', 'IEC 60947-2', 'CCC'], 'Máy cắt không khí kéo rút bảo vệ LSIG cho tủ MSB trạm biến áp', 'Heavy Duty'),
  makeModel('delixi', 'contactor', 'CJX2s-1810', 'CJX2s', '3P · 18A · 1NO · AC-3', '220VAC / 380VAC Coil', 'Power 3P + 1NO', 'IP20', ['CE', 'IEC 60947-4-1', 'CCC'], 'Contactor 3 pha phổ biến 18A (7.5kW) kiểu dáng đồng bộ LC1D', 'Standard'),
  makeModel('delixi', 'contactor', 'CJX2s-3210', 'CJX2s', '3P · 32A · 1NO · AC-3', '220VAC / 380VAC Coil', 'Power 3P + 1NO', 'IP20', ['CE', 'IEC 60947-4-1', 'CCC'], 'Contactor 3 pha 32A (15kW) dùng cho khởi động bơm, quạt & máy nén', 'Standard'),
  makeModel('delixi', 'overload-relay', 'JRS1Ds-25', 'JRS1Ds', 'Thermal OLR · 1.6–25A', '690VAC', '1NO + 1NC Trip', 'IP20', ['CE', 'IEC 60947-4-1', 'CCC'], 'Rơ-le nhiệt gắn trực tiếp dưới contactor CJX2s, bảo vệ mất pha', 'Standard'),
  makeModel('delixi', 'vfd', 'CDI-E102G2R2T4B', 'CDI-E102', '2.2kW · 3P 380V · Built-in Brake', '3×380–440VAC', 'Modbus RTU · 0–10V / 4–20mA', 'IP20', ['CE', 'CCC'], 'Biến tần kinh tế có sẵn bộ phanh B cho băng tải & quạt hút nhỏ', 'Compact'),

  // === Mornsun (8) ===
  makeModel('mornsun', 'psu-24v', 'LI60-20B24PR2', 'LI Plastic DIN', '60W · 24VDC · 2.5A · Slim', '85–264VAC', 'DC OK LED', 'IP20', ['CE', 'UL', 'IEC 62368'], 'Nguồn DIN-rail vỏ nhựa siêu mỏng 35mm cạnh tranh HDR-60-24', 'Compact'),
  makeModel('mornsun', 'psu-24v', 'LI120-20B24PR2', 'LI Metal DIN', '120W · 24VDC · 5A · Eco', '90–264VAC', 'DC OK LED', 'IP20', ['CE', 'UL', 'IEC 62368'], 'Nguồn DIN-rail kinh tế 120W cho tủ PLC & cảm biến tiêu chuẩn', 'Standard'),
  makeModel('mornsun', 'psu-24v', 'LIF240-10B24R2', 'LIF Active PFC', '240W · 24VDC · 10A · PFC', '85–264VAC', 'DC OK Relay', 'IP20', ['CE', 'UL', 'IEC 62368'], 'Nguồn công nghiệp có PFC chủ động, hiệu suất 94%, chịu đỉnh 150%', 'Standard'),
  makeModel('mornsun', 'psu-24v', 'LIMF480-23B24', 'LIMF Industrial', '480W · 24VDC · 20A · Peak 150%', '90–264VAC', 'DC OK Relay / Parallel', 'IP20', ['CE', 'UL', 'IEC 61010'], 'Nguồn cao cấp công suất 480W chạy song song chia tải dự phòng', 'Heavy Duty'),
  makeModel('mornsun', 'psu-24v', 'LITF960-26B24', 'LITF 3-Phase', '960W · 24VDC · 40A · 3P', '3×340–550VAC', 'DC OK Relay / Parallel', 'IP20', ['CE', 'UL', 'IEC 62368'], 'Nguồn 3 pha công suất lớn cho hệ tủ tự động hóa tải nặng', 'Heavy Duty'),
  makeModel('mornsun', 'dc-ups', 'LI20A-24-RED', 'LI Redundancy', '20A · 24VDC · Diode ORing', '24VDC', 'Alarm Relay', 'IP20', ['CE', 'UL'], 'Module dự phòng nguồn kép N+1 chống sập nguồn 24VDC cho PLC', 'Safety'),
  makeModel('mornsun', 'signal-isolator', 'TA0511-24', 'TA Isolator', '1-in-1 · 4–20mA · 3-Way Iso', '24VDC', '4–20mA / 0–10V', 'IP20', ['CE', 'UL'], 'Bộ cách ly tín hiệu analog siêu mỏng chống nhiễu ground loop 2.5kV', 'Standard'),
  makeModel('mornsun', 'signal-isolator', 'TA1211-24', 'TA Isolator', '1-in-2 Splitter · 4–20mA', '24VDC', 'Dual 4–20mA / 0–10V', 'IP20', ['CE', 'UL'], 'Bộ chia 1 tín hiệu cảm biến ra 2 ngõ độc lập về PLC & bộ hiển thị', 'Standard'),

  // === Supmea (9) ===
  makeModel('supmea', 'mag-flowmeter', 'SUP-LDG-DN50', 'SUP-LDG', 'DN50 · PTFE · 316L · IP65', '24VDC / 220VAC', '4–20mA / Pulse / Modbus RTU', 'IP65 / IP68 (sensor)', ['CE', 'ISO 9001'], 'Đồng hồ lưu lượng điện từ ống DN50 cho nước cấp, nước thải & hóa chất', 'Standard'),
  makeModel('supmea', 'mag-flowmeter', 'SUP-LDG-DN100', 'SUP-LDG', 'DN100 · Rubber/PTFE · Flanged', '24VDC / 220VAC', '4–20mA / HART / Modbus', 'IP65 / IP68 (sensor)', ['CE', 'ISO 9001'], 'Lưu lượng kế điện từ DN100 độ chính xác ±0.5%, hiển thị LCD tổng', 'Heavy Duty'),
  makeModel('supmea', 'vortex-ultrasonic-flow', 'SUP-2000H', 'SUP-2000H', 'Clamp-on Ultrasonic · DN50–700', '24VDC / 220VAC', '4–20mA / Modbus RTU', 'IP65 (host) / IP68 (sensor)', ['CE'], 'Đồng hồ lưu lượng siêu âm kẹp ngoài ống không cần cắt đường ống', 'Standard'),
  makeModel('supmea', 'vortex-ultrasonic-flow', 'SUP-LUGB-DN50', 'SUP-LUGB', 'Vortex Flow · Hơi bão hòa / Khí', '24VDC', '4–20mA / Pulse / HART', 'IP65', ['CE'], 'Lưu lượng kế Vortex đo hơi nóng lò hơi, khí nén và chất lỏng sạch', 'Standard'),
  makeModel('supmea', 'radar-level', 'SUP-RD906', 'SUP-RD90X', '80GHz FMCW · 30m · PTFE', '24VDC (2-wire)', '4–20mA / HART / Modbus', 'IP67', ['CE'], 'Cảm biến mức radar không tiếp xúc 80GHz chùm sóng hẹp cho bồn hóa chất', 'IIoT'),
  makeModel('supmea', 'pressure-tx', 'SUP-P300', 'SUP-P300', '0–10/100 bar · SS316L · G1/2', '24VDC (2-wire)', '4–20mA / HART (opt)', 'IP65', ['CE'], 'Cảm biến áp suất piezoresistive giá tốt cho bơm, khí nén & đường ống', 'Compact'),
  makeModel('supmea', 'dp-transmitter', 'SUP-3051DP', 'SUP-3051', 'DP Cell · 0–40kPa · Manifold', '24VDC (2-wire)', '4–20mA / HART', 'IP67', ['CE', 'Ex d (opt)'], 'Bộ truyền chênh áp kiểu 3051 đo mức bồn kín & chênh áp lọc gió/ống', 'Heavy Duty'),
  makeModel('supmea', 'ph-conductivity', 'SUP-PH6.0', 'SUP-PH6.0', 'Online pH/ORP Controller · 0–14pH', '24VDC / 220VAC', '4–20mA / Modbus RTU / Relay', 'IP65', ['CE'], 'Bộ đo pH/ORP online kèm 2 relay điều khiển bơm định lượng hóa chất', 'Standard'),
  makeModel('supmea', 'ph-conductivity', 'SUP-EC8.0', 'SUP-EC8.0', 'Online Conductivity / TDS · 0–20mS', '24VDC / 220VAC', '4–20mA / Modbus RTU / Relay', 'IP65', ['CE'], 'Bộ phân tích độ dẫn điện nước RO/DI và nước thải công nghiệp', 'Standard'),

  // === Lanbao (8) ===
  makeModel('lanbao', 'inductive-sensor', 'LE12SF04DPO', 'LE Series', 'M12 · Sn 4mm · PNP NO · Flush', '10–30VDC', 'PNP 3-wire (NO)', 'IP67', ['CE', 'UL'], 'Cảm biến tiệm cận cảm ứng M12 lắp chìm phát hiện kim loại giá cạnh tranh', 'Compact'),
  makeModel('lanbao', 'inductive-sensor', 'LE18SF08DPO', 'LE Series', 'M18 · Sn 8mm · PNP NO · Flush', '10–30VDC', 'PNP 3-wire (NO)', 'IP67', ['CE', 'UL'], 'Cảm biến tiệm cận M18 tầm đo dài gấp đôi chuẩn thông thường', 'Standard'),
  makeModel('lanbao', 'capacitive-sensor', 'CR18CF08DPO', 'CR Series', 'M18 · Sn 8mm · Nhựa / Nước / Hạt', '10–30VDC', 'PNP 3-wire (NO)', 'IP67', ['CE'], 'Cảm biến điện dung phát hiện mức hạt nhựa, dầu và chai lọ qua thành bồn', 'Standard'),
  makeModel('lanbao', 'photo-sensor', 'PSE-BC20DPO', 'PSE Photo', 'Diffuse 20cm · PNP NO/NC', '10–30VDC', 'PNP 4-wire (NO/NC)', 'IP67', ['CE'], 'Cảm biến quang phản xạ khuếch tán thân vuông nhỏ gọn cho băng tải', 'Compact'),
  makeModel('lanbao', 'photo-sensor', 'PST-TM20DPO', 'PST Photo', 'Through-beam · 20m · PNP', '10–30VDC', 'PNP 4-wire (NO/NC)', 'IP67', ['CE'], 'Cảm biến quang thu-phát độc lập tầm xa 20m chống bụi môi trường gỗ/xi măng', 'Standard'),
  makeModel('lanbao', 'laser-distance-sensor', 'LRD21-0100A4', 'LRD Laser', '30–100mm · CMOS · 4–20mA', '12–24VDC', '4–20mA + IO-Link / PNP', 'IP67', ['CE'], 'Cảm biến đo khoảng cách laser tam giác độ chính xác micromet', 'IIoT'),
  makeModel('lanbao', 'ultrasonic-sensor', 'UT18GM-1000-I', 'UT18 Series', 'M18 · 100–1000mm · Analog', '15–30VDC', '4–20mA + PNP', 'IP67', ['CE'], 'Cảm biến siêu âm đo mức & khoảng cách vật liệu trong suốt/hạt rời', 'Standard'),
  makeModel('lanbao', 'color-contrast-sensor', 'PSQ-CM20DPO', 'PSQ Contrast', 'RGB Mark Sensor · 100µs', '12–24VDC', 'PNP / NPN (Teach-in)', 'IP67', ['CE'], 'Cảm biến bắt vạch màu bao bì tốc độ cao cho máy đóng gói & dán nhãn', 'Standard'),

  // === SUPCON (6) ===
  makeModel('supcon', 'dcs-controller', 'ECS-700 FCU712-S', 'WebField ECS-700', 'Redundant DCS Controller · 1024 IO', '24VDC', 'EPA / HART / Modbus / PROFINET', 'IP20', ['CE', 'TÜV SIL 2'], 'Bộ điều khiển DCS dự phòng nóng chủ lực cho nhà máy lọc dầu & hóa chất', 'Heavy Duty'),
  makeModel('supcon', 'dcs-controller', 'JX-300XP SCX301', 'JX-300XP', 'Classic Process DCS · Redundant', '24VDC', 'SBUS / Modbus / HART', 'IP20', ['CE'], 'Hệ DCS phổ biến rộng rãi tại nhà máy điện, giấy, xi măng & thực phẩm', 'Heavy Duty'),
  makeModel('supcon', 'dcs-controller', 'TCS-900 SIS', 'TCS-900', 'Safety Instrumented System · SIL 3', '24VDC', 'TMR 2oo3 / HART / Modbus TCP', 'IP20', ['CE', 'TÜV SIL 3'], 'Hệ thống an toàn quá trình ESD / BMS kiến trúc biểu quyết 2oo3 chuẩn SIL 3', 'Safety'),
  makeModel('supcon', 'plc-modular', 'G5 Pro CPU', 'G5 Series', 'High-Perf PLC / RTU · Redundant', '24VDC', 'OPC UA / PROFINET / Modbus TCP', 'IP20', ['CE'], 'PLC mô-đun công nghiệp nặng lai giữa PLC và DCS cho trạm bơm & xử lý nước', 'Heavy Duty'),
  makeModel('supcon', 'dp-transmitter', 'SUPCON JT3051DP', 'JT3051 Series', 'DP Transmitter · 0.075% · HART', '24VDC (2-wire)', '4–20mA / HART', 'IP67', ['CE', 'Ex d'], 'Bộ truyền chênh áp độ chính xác cao tích hợp trong hệ sinh thái DCS SUPCON', 'Heavy Duty'),
  makeModel('supcon', 'mag-flowmeter', 'SUPCON EMF800', 'EMF800', 'Magnetic Flow · ±0.2% · HART', '24VDC / 220VAC', '4–20mA / HART / Modbus', 'IP67 / IP68', ['CE'], 'Đồng hồ lưu lượng điện từ độ chính xác cao cho công nghiệp hóa chất/nước', 'Standard'),

  // === HollySys (6) ===
  makeModel('hollysys', 'dcs-controller', 'MACS-K FM801A', 'HOLLiAS MACS-K', 'Dual-Redundant DCS · SIL 2', '24VDC', 'M-NET / PROFIBUS DP / HART', 'IP20', ['CE', 'TÜV'], 'Bộ điều khiển DCS thế hệ K rất mạnh ở nhà máy nhiệt điện & hóa dầu', 'Heavy Duty'),
  makeModel('hollysys', 'dcs-controller', 'MACS-V FM802', 'HOLLiAS MACS-V', 'Next-Gen DCS · High Capacity', '24VDC', 'Industrial Ethernet / HART / OPC UA', 'IP20', ['CE'], 'Hệ DCS MACS-V mở rộng lớn, hỗ trợ chẩn đoán thiết bị trường thông minh', 'IIoT'),
  makeModel('hollysys', 'dcs-controller', 'HiaGuard SIS-SIL3', 'HiaGuard SIS', 'Safety Controller · SIL 3 / TMR', '24VDC', 'Safety Ethernet / HART / Modbus', 'IP20', ['CE', 'TÜV SIL 3'], 'Bộ điều khiển an toàn ESD/F&G đạt chuẩn IEC 61508 SIL 3', 'Safety'),
  makeModel('hollysys', 'plc-modular', 'LK210-CPU', 'LK Large PLC', 'Redundant Large PLC · 4096 IO', '24VDC', 'PROFIBUS DP / Ethernet / Modbus', 'IP20', ['CE'], 'PLC công suất lớn dự phòng kép CPU & nguồn cho hạ tầng tàu điện/nước', 'Heavy Duty'),
  makeModel('hollysys', 'plc-modular', 'LX100-CPU', 'LX Medium PLC', 'Motion & Logic PLC · EtherCAT', '24VDC', 'EtherCAT / Modbus TCP / OPC UA', 'IP20', ['CE'], 'PLC tầm trung thế hệ mới tích hợp điều khiển chuyển động đa trục', 'Standard'),
  makeModel('hollysys', 'plc-compact', 'LM3109', 'LM Small PLC', '24DI / 16DO · Compact PLC', '24VDC / 220VAC', 'RS485 Modbus / Ethernet (opt)', 'IP20', ['CE'], 'PLC nhỏ gọn dòng LM lập trình theo chuẩn IEC 61131-3', 'Compact'),

  // === 3onedata (7) ===
  makeModel('3onedata', 'unmanaged-switch', 'IES2005', 'IES2000', '5×FE RJ45 · DIN-Rail · -40~75°C', '12–48VDC', '10/100Base-TX', 'IP40', ['CE', 'UL'], 'Switch công nghiệp 5 cổng nhỏ gọn vỏ kim loại thay thế EDS-205A', 'Compact'),
  makeModel('3onedata', 'industrial-switch', 'IES3010-2GS', 'IES3000 Managed', '8×FE + 2×Gigabit SFP · SW-Ring', '12–48VDC', 'SW-Ring / SNMP / RSTP / VLAN', 'IP40', ['CE', 'UL'], 'Switch managed 10 cổng hỗ trợ mạch vòng dự phòng <20ms cho nhà máy', 'Standard'),
  makeModel('3onedata', 'industrial-switch', 'MIS5016G-4GF', 'MIS5000 Substation', '12×GE + 4×SFP · IEC 61850-3', '24–48VDC / 110–220V', 'IEC 61850-3 / HSR/PRP / SNMP', 'IP40', ['CE', 'IEC 61850-3'], 'Switch managed chống nhiễu cao chuyên dùng cho trạm biến áp & năng lượng', 'Heavy Duty'),
  makeModel('3onedata', 'poe-switch', 'IES2008P-4P', 'IES PoE+', '4×PoE+ (30W) + 4×FE · DIN-Rail', '48–57VDC', 'IEEE 802.3af/at PoE+', 'IP40', ['CE', 'UL'], 'Switch PoE+ cấp nguồn trực tiếp cho camera IP, Wi-Fi AP & đầu đọc mã', 'Standard'),
  makeModel('3onedata', 'fiber-media-converter', 'IMC101-1F', 'IMC Fiber', '1×FE RJ45 ↔ 1×SC/ST Fiber', '12–48VDC', '100Base-FX Multi/Single-mode', 'IP40', ['CE'], 'Bộ chuyển đổi quang điện công nghiệp truyền xa 2km–40km chống sét nhiễu', 'Compact'),
  makeModel('3onedata', 'rs485-gateway', 'NP301-RS485', 'NP300 Serial', '1×RS485 ↔ 1×RJ45 · Modbus GW', '12–48VDC', 'Modbus RTU ↔ TCP / Transparent', 'IP40', ['CE'], 'Gateway chuyển đổi Modbus RTU sang TCP siêu gọn cạnh tranh Moxa MGate', 'Compact'),
  makeModel('3onedata', 'rs485-gateway', 'NP304T-4D', 'NP300 Serial', '4×RS485/422 ↔ Ethernet · 4-Port', '12–48VDC', 'Modbus RTU ↔ TCP / Virtual COM', 'IP40', ['CE', 'UL'], 'Device server 4 cổng serial cách ly quang gom đồng hồ điện & biến tần', 'Standard'),

  // === CHINT deepened (+8) ===
  makeModel('chint', 'mpcb', 'NS2-25 10A', 'NS2 MPCB', '3P · 6–10A · Pushbutton · ~4kW', '400VAC 3P', 'Power 3P', 'IP20', ['CE', 'IEC 60947-4-1'], 'Aptomat bảo vệ động cơ nút nhấn tương đương GV2ME14', 'Standard'),
  makeModel('chint', 'mpcb', 'NS2-25 25A', 'NS2 MPCB', '3P · 20–25A · Pushbutton · ~11kW', '400VAC 3P', 'Power 3P', 'IP20', ['CE', 'IEC 60947-4-1'], 'MPCB bảo vệ quá tải & ngắn mạch động cơ 11kW phổ thông tại VN', 'Standard'),
  makeModel('chint', 'rccb-rcbo', 'NXBLE-63 2P C20 30mA', 'NXBLE RCBO', '1P+N · C20 · 30mA · 6kA', '230VAC', 'Power 1P+N', 'IP20', ['CE', 'IEC 61009'], 'RCBO chống dòng rò kiêm bảo vệ quá tải/ngắn mạch cho tủ điều khiển', 'Safety'),
  makeModel('chint', 'spd', 'NU6-II 40kA 4P', 'NU6 SPD', 'Type 2 · Imax 40kA · 385VAC · 4P', '3P+N 400VAC', 'Remote Alarm (opt)', 'IP20', ['CE', 'IEC 61643-11'], 'Chống sét lan truyền nguồn Type 2 bảo vệ tủ điện tổng khỏi xung áp', 'Safety'),
  makeModel('chint', 'soft-starter', 'NJR2-22D', 'NJR2 Soft Starter', '22kW · 3P 380V · Built-in Bypass', '3×380VAC', 'Modbus RTU · Start/Stop/Fault', 'IP20', ['CE', 'IEC 60947-4-2'], 'Khởi động mềm kinh tế cho bơm chữa cháy, quạt ly tâm & máy nghiền', 'Standard'),
  makeModel('chint', 'vfd', 'NVF2G-7.5/TS4', 'NVF2G VFD', '7.5kW · 3P 380V · Vector', '3×380–440VAC', 'Modbus RTU · 0–10V / 4–20mA', 'IP20', ['CE', 'IEC 61800'], 'Biến tần CHINT đa năng dải công suất rộng cho HVAC & trạm bơm', 'Standard'),
  makeModel('chint', 'ats-switch', 'NXZ-125S/4P', 'NXZ ATS', '4P · 125A · Automatic Transfer', '400VAC 3P+N', 'Auto / Manual + Fire Signal', 'IP20', ['CE', 'IEC 60947-6-1'], 'Bộ chuyển nguồn tự động lưới – máy phát tích hợp bộ điều khiển thông minh', 'Heavy Duty'),
  makeModel('chint', 'power-meter', 'DTSU666', 'DTSU666 Smart Meter', '3P4W · DIN-Rail · RS485 Modbus', '3×230/400VAC', 'RS485 Modbus RTU', 'IP20', ['CE', 'IEC 62053'], 'Đồng hồ đo điện năng 3 pha gắn thanh DIN cực phổ biến cho Solar & SCADA', 'IIoT'),
];

const existingIds = new Set(catalog.models.map((m) => m.id));
const existingBrandCodes = new Set(catalog.models.map((m) => `${m.brandId}::${m.modelCode.toLowerCase()}`));

let addedModels = 0;
for (const m of NEW_MODELS) {
  const key = `${m.brandId}::${m.modelCode.toLowerCase()}`;
  if (existingIds.has(m.id) || existingBrandCodes.has(key)) continue;
  catalog.models.push(m);
  existingIds.add(m.id);
  existingBrandCodes.add(key);
  addedModels += 1;
}

fs.writeFileSync(GALLERY_PATH, JSON.stringify(gallery, null, 2) + '\n', 'utf8');
fs.writeFileSync(CATALOG_PATH, JSON.stringify(catalog, null, 2) + '\n', 'utf8');

const cnBrands = gallery.brands.filter((b) => /trung quốc/i.test(b.country || ''));
const cnModels = catalog.models.filter((m) => /trung quốc/i.test(m.country || ''));

console.log(
  JSON.stringify(
    {
      addedBrands,
      addedModels,
      totalBrands: gallery.brands.length,
      totalDevices: gallery.devices.length,
      totalModels: catalog.models.length,
      chinaBrands: cnBrands.length,
      chinaModels: cnModels.length,
      newAndDeepened: [...NEW_BRANDS.map((b) => b.id), 'chint'].map((id) => ({
        id,
        count: catalog.models.filter((m) => m.brandId === id).length,
      })),
    },
    null,
    2,
  ),
);
