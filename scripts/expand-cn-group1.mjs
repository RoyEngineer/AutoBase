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
    id: 'invt',
    name: 'INVT Electric',
    country: 'Trung Quốc',
    region: 'asia-other',
    headquarters: 'Thâm Quyến, Trung Quốc',
    standardsFocus: ['CE', 'IEC', 'Modbus', 'EtherCAT', 'PROFINET'],
    strengths: ['motor-control', 'control-hmi'],
    flagshipEcosystem: 'GD20 / GD200A / GD350A VFD · DA200 Servo · IVC1L / IVC3 PLC · VS HMI',
    summary: 'Hãng biến tần & tự động hóa hàng đầu Trung Quốc, cực kỳ phổ biến tại Việt Nam ở mảng bơm, quạt, băng tải và máy công nghiệp.',
    website: 'https://www.invt.com/',
  },
  {
    id: 'xinje',
    name: 'Xinje Electric',
    country: 'Trung Quốc',
    region: 'asia-other',
    headquarters: 'Vô Tích, Giang Tô, Trung Quốc',
    standardsFocus: ['CE', 'IEC', 'Modbus', 'EtherCAT', 'CANopen'],
    strengths: ['control-hmi', 'motor-control'],
    flagshipEcosystem: 'XD3 / XD5 / XL5 PLC · DS5C / DS5K Servo · TG765 / TS3 HMI',
    summary: 'Thương hiệu PLC/Servo/HMI rất mạnh trong máy đóng gói, dệt may, cắt dán bao bì và chế tạo máy OEM tại Việt Nam.',
    website: 'https://www.xinje.com/',
  },
  {
    id: 'leadshine',
    name: 'Leadshine Technology',
    country: 'Trung Quốc',
    region: 'asia-other',
    headquarters: 'Thâm Quyến, Trung Quốc',
    standardsFocus: ['CE', 'UL', 'EtherCAT', 'CANopen', 'Modbus'],
    strengths: ['motor-control', 'control-hmi'],
    flagshipEcosystem: 'DM542 / CL57T / HBS86H Stepper · EL7 / EL8 EtherCAT Servo · MC500 Motion PLC',
    summary: 'Hãng dẫn đầu toàn cầu về driver động cơ bước (Stepper vòng hở & vòng kín) và Servo EtherCAT chi phí tối ưu cho máy CNC/điện tử.',
    website: 'https://www.leadshine.com/',
  },
  {
    id: 'veichi',
    name: 'VEICHI Electric',
    country: 'Trung Quốc',
    region: 'asia-other',
    headquarters: 'Tô Châu, Giang Tô, Trung Quốc',
    standardsFocus: ['CE', 'IEC', 'Modbus', 'EtherCAT', 'CANopen'],
    strengths: ['motor-control', 'control-hmi'],
    flagshipEcosystem: 'AC10 / AC310 VFD · SD700 Servo · VC5 PLC · VI20 HMI',
    summary: 'Hãng biến tần vector và điều khiển chuyển động phát triển mạnh ở mảng cẩu trục, máy nhựa, bơm năng lượng mặt trời và OEM.',
    website: 'https://www.veichi.com/',
  },
  {
    id: 'kinco',
    name: 'Kinco Automation',
    country: 'Trung Quốc',
    region: 'asia-other',
    headquarters: 'Thượng Hải / Thâm Quyến, Trung Quốc',
    standardsFocus: ['CE', 'UL', 'EtherCAT', 'CANopen', 'Modbus'],
    strengths: ['control-hmi', 'motor-control'],
    flagshipEcosystem: 'GL070E / GT100E2 HMI · FD5 / CD3 Servo · K6 / MK PLC',
    summary: 'Thương hiệu nổi tiếng về màn hình HMI Green Series, servo điện áp thấp (24–48VDC cho AGV/AMR) và PLC tích hợp HMI.',
    website: 'https://en.kinco.cn/',
  },
  {
    id: 'wecon',
    name: 'WECON Technology',
    country: 'Trung Quốc',
    region: 'asia-other',
    headquarters: 'Phúc Châu, Phúc Kiến, Trung Quốc',
    standardsFocus: ['CE', 'IEC', 'Modbus', 'EtherCAT', 'MQTT'],
    strengths: ['control-hmi', 'networking', 'motor-control'],
    flagshipEcosystem: 'PI3070ig / PI8070 HMI · LX5V / LX6V PLC · V-BOX IIoT Gateway · VD2 Servo',
    summary: 'Hãng mạnh về HMI kết nối cloud (PI ig), bộ thu thập dữ liệu IIoT V-BOX và PLC dòng LX5V/LX6V tương thích hệ lệnh FX.',
    website: 'https://www.we-con.com.cn/',
  },
];

// Upsert brands
let addedBrands = 0;
for (const b of NEW_BRANDS) {
  if (!gallery.brands.some((x) => x.id === b.id)) {
    gallery.brands.push(b);
    addedBrands += 1;
  }
}

// Update Inovance flagship ecosystem
const inovance = gallery.brands.find((b) => b.id === 'inovance');
if (inovance) {
  inovance.flagshipEcosystem =
    'MD200 / MD290 / MD500 / MD520 VFD · SV630P / SV660N Servo · H5U / Easy320 / Easy521 / AM400 PLC · GL20 Remote I/O · IT7000 HMI';
}

const brandMap = new Map(gallery.brands.map((b) => [b.id, b]));

const OFFICIAL_SEARCH = {
  invt: (code) => `https://www.invt.com/search?q=${encodeURIComponent(code)}`,
  xinje: (code) => `https://www.xinje.com/en/search?keyword=${encodeURIComponent(code)}`,
  leadshine: (code) => `https://www.leadshine.com/search.html?keyword=${encodeURIComponent(code)}`,
  veichi: (code) => `https://www.veichi.com/search?q=${encodeURIComponent(code)}`,
  kinco: (code) => `https://en.kinco.cn/search?q=${encodeURIComponent(code)}`,
  wecon: (code) => `https://www.we-con.com.cn/en/search.html?q=${encodeURIComponent(code)}`,
  inovance: (code) => `https://www.inovance.eu/search?q=${encodeURIComponent(code)}`,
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
  // === INVT (12) ===
  makeModel('invt', 'vfd', 'GD20-0R7G-S2', 'Goodrive20', '0.75kW · 1P 220V · Compact', '1×220VAC', 'Modbus RTU · 0–10V / 4–20mA', 'IP20', ['CE', 'IEC 61800'], 'Biến tần đa năng cỡ nhỏ, tích hợp bộ phanh và lọc C3 tùy chọn', 'Compact'),
  makeModel('invt', 'vfd', 'GD20-2R2G-4', 'Goodrive20', '2.2kW · 3P 380V · Compact', '3×380–440VAC', 'Modbus RTU · 0–10V / 4–20mA', 'IP20', ['CE', 'IEC 61800'], 'Biến tần băng tải/máy đóng gói, vector vòng hở (SVC)', 'Compact'),
  makeModel('invt', 'vfd', 'GD200A-5R5G/7R5P-4', 'Goodrive200A', '5.5kW(G) / 7.5kW(P) · 3P 380V', '3×380–440VAC', 'Modbus RTU · PROFINET (opt)', 'IP20', ['CE', 'IEC 61800'], 'Biến tần phổ thông tải nặng G & bơm quạt P, tích hợp keypad rời', 'Standard'),
  makeModel('invt', 'vfd', 'GD200A-015G/018P-4', 'Goodrive200A', '15kW(G) / 18.5kW(P) · 3P 380V', '3×380–440VAC', 'Modbus RTU · 4–20mA / PID', 'IP20', ['CE', 'IEC 61800'], 'Biến tần công nghiệp đa năng, tích hợp cuộn kháng DC Reactor', 'Heavy Duty'),
  makeModel('invt', 'vfd', 'GD200A-037G/045P-4', 'Goodrive200A', '37kW(G) / 45kW(P) · 3P 380V', '3×380–440VAC', 'Modbus RTU · PID bơm quạt', 'IP20', ['CE', 'IEC 61800'], 'Biến tần công suất lớn cho hệ HVAC, trạm bơm và máy nén', 'Heavy Duty'),
  makeModel('invt', 'vfd', 'GD350A-011G-4', 'Goodrive350A', '11kW · 3P 380V · Vector cao cấp', '3×380–440VAC', 'EtherCAT / PROFINET / CANopen', 'IP20', ['CE', 'UL', 'IEC 61800'], 'Biến tần hiệu suất cao hỗ trợ cả động cơ không đồng bộ & đồng bộ PM, STO SIL3', 'Heavy Duty'),
  makeModel('invt', 'servo-drive', 'DA200-S2R8-S2', 'DA200', '400W · 220V · High-Perf Servo', '1×220VAC', 'Pulse / Modbus / EtherCAT (opt)', 'IP20', ['CE', 'IEC'], 'Servo AC đáp ứng nhanh, tự động tinh chỉnh (Auto-tuning) chống rung', 'Standard'),
  makeModel('invt', 'servo-drive', 'DA200-S5R5-S2', 'DA200', '750W · 220V · High-Perf Servo', '1×220VAC', 'Pulse / Modbus / EtherCAT (opt)', 'IP20', ['CE', 'IEC'], 'Servo AC 750W, encoder tuyệt đối 23-bit tùy chọn', 'Standard'),
  makeModel('invt', 'servo-drive', 'DA180A-S2R8-S2', 'DA180A', '400W · 220V · Compact Servo', '1×220VAC', 'Pulse / RS485 Modbus', 'IP20', ['CE'], 'Servo thế hệ mới thân nhỏ gọn tối ưu chi phí cho máy OEM', 'Compact'),
  makeModel('invt', 'plc-compact', 'IVC1L-1614MAT', 'IVC1L', '16DI / 14DO Transistor · AC', '100–240VAC', 'Modbus RTU · 3×100kHz Pulse', 'IP20', ['CE'], 'PLC dòng kinh tế nhỏ gọn, tích hợp 2 cổng RS485', 'Compact'),
  makeModel('invt', 'plc-compact', 'IVC3-1616MAT', 'IVC3', '16DI / 16DO Transistor · AC', '100–240VAC', 'Ethernet / CANopen / 8×200kHz', 'IP20', ['CE'], 'PLC phát xung tốc độ cao 8 trục cho máy cắt và đóng gói', 'Standard'),
  makeModel('invt', 'hmi-panel', 'VS-070QS', 'VS Series', '7" TFT · Ethernet · 24VDC', '24VDC', 'RS485 / Ethernet / Modbus', 'IP65 (mặt)', ['CE'], 'Màn hình HMI 7 inch 800×480 thông dụng, phần mềm VTDesigner', 'Standard'),

  // === Xinje (10) ===
  makeModel('xinje', 'plc-compact', 'XD3-32T-E', 'XD3', '18DI / 14DO Transistor · 220VAC', '100–240VAC', 'RS232 / RS485 Modbus', 'IP20', ['CE'], 'PLC phổ thông giá tốt nhất cho máy đóng gói nhỏ & tủ OEM', 'Compact'),
  makeModel('xinje', 'plc-compact', 'XD5-32T4-E', 'XD5', '18DI / 14DO · 4 trục xung', '100–240VAC', 'Modbus RTU / 4×100kHz', 'IP20', ['CE'], 'PLC phát xung 4 trục điều khiển servo/stepper độc lập', 'Standard'),
  makeModel('xinje', 'plc-compact', 'XD5E-32T4-E', 'XD5E', '18DI / 14DO · Ethernet + 4 trục', '100–240VAC', 'Modbus TCP / RTU · 4×100kHz', 'IP20', ['CE'], 'Bản XD5 tích hợp cổng Ethernet chuẩn lập trình & SCADA', 'Standard'),
  makeModel('xinje', 'plc-compact', 'XL5E-32T', 'XL5E', '18DI / 14DO · Slim Card', '24VDC', 'Ethernet / RS485 / 4 trục xung', 'IP20', ['CE'], 'PLC dạng thẻ mỏng tiết kiệm không gian tủ máy tự động', 'Compact'),
  makeModel('xinje', 'plc-modular', 'XDH-60T4-E', 'XDH', '36DI / 24DO · EtherCAT Motion', '100–240VAC', 'EtherCAT (32 trục) / Ethernet', 'IP20', ['CE'], 'PLC EtherCAT điều khiển đồng bộ nhiều trục servo cam điện tử', 'Heavy Duty'),
  makeModel('xinje', 'servo-drive', 'DS5C-20P4-PTA', 'DS5C', '400W · 220V · Pulse Servo', '1×220VAC', 'Pulse / Modbus RTU', 'IP20', ['CE'], 'Servo DS5C nhỏ gọn, băng thông tốc độ 2kHz, 17-bit encoder', 'Compact'),
  makeModel('xinje', 'servo-drive', 'DS5C-20P7-PTA', 'DS5C', '750W · 220V · Pulse Servo', '1×220VAC', 'Pulse / Modbus RTU', 'IP20', ['CE'], 'Servo DS5C 750W cho băng tải định vị và máy dán nhãn', 'Standard'),
  makeModel('xinje', 'servo-drive', 'DS5K1-20P7-PTA', 'DS5K1', '750W · 220V · EtherCAT', '1×220VAC', 'EtherCAT / CoE', 'IP20', ['CE'], 'Servo DS5K hỗ trợ đồng bộ EtherCAT & 23-bit tuyệt đối', 'Standard'),
  makeModel('xinje', 'hmi-panel', 'TG765S-MT', 'TouchWin TG', '7" TFT · Serial RS232/485', '24VDC', 'Modbus RTU / XINJE PLC', 'IP65 (mặt)', ['CE'], 'HMI 7" bền bỉ, phổ biến đi kèm PLC Xinje XD3/XD5', 'Standard'),
  makeModel('xinje', 'hmi-panel', 'TS3-700-E', 'TS3 Series', '7" IPS · Ethernet · 24VDC', '24VDC', 'Ethernet / Modbus TCP / IIoT', 'IP65 (mặt)', ['CE'], 'HMI thế hệ mới độ nét cao, hỗ trợ script và truy cập từ xa', 'IIoT'),

  // === Leadshine (10) ===
  makeModel('leadshine', 'stepper-drive', 'DM542', 'DM Digital', '24–50VDC · 4.2A · Open-Loop', '24–50VDC', 'Pulse / Dir (200kHz)', 'IP20', ['CE'], 'Driver bước kỹ thuật số bán chạy nhất cho máy CNC/3D/đóng gói', 'Compact'),
  makeModel('leadshine', 'stepper-drive', 'DM860H', 'DM Digital', '24–80VAC / 36–110VDC · 7.2A', '24–80VAC', 'Pulse / Dir (200kHz)', 'IP20', ['CE'], 'Driver bước dòng lớn chuyên cho động cơ Nema 34', 'Heavy Duty'),
  makeModel('leadshine', 'stepper-drive', 'CL57T', 'CL Closed-Loop', '24–48VDC · 8.0A · Step-Servo', '24–48VDC', 'Pulse / Dir · Encoder 1000PPR', 'IP20', ['CE'], 'Driver bước vòng kín chống mất bước cho Nema 23/24', 'Standard'),
  makeModel('leadshine', 'stepper-drive', 'HBS86H', 'HBS Closed-Loop', '20–70VAC · 8.2A · Nema 34', '20–70VAC', 'Pulse / Dir · Closed-Loop', 'IP20', ['CE'], 'Driver bước vòng kín công suất lớn thay thế servo kinh tế', 'Heavy Duty'),
  makeModel('leadshine', 'stepper-drive', 'EM3E-556', 'EM3E EtherCAT', '24–50VDC · 5.6A · EtherCAT', '24–50VDC', 'EtherCAT / CoE', 'IP20', ['CE'], 'Driver bước điều khiển trực tiếp qua mạng EtherCAT', 'Standard'),
  makeModel('leadshine', 'servo-drive', 'EL7-EC400F', 'EL7 EtherCAT', '400W · 220V · EtherCAT Servo', '1×220VAC', 'EtherCAT / 23-bit Encoder', 'IP20', ['CE', 'UL'], 'Servo EtherCAT đáp ứng cao 3.2kHz cho máy SMT và robot gắp', 'Standard'),
  makeModel('leadshine', 'servo-drive', 'EL7-EC750F', 'EL7 EtherCAT', '750W · 220V · EtherCAT Servo', '1×220VAC', 'EtherCAT / STO', 'IP20', ['CE', 'UL'], 'Servo AC 750W tích hợp STO an toàn & chống rung tự động', 'Standard'),
  makeModel('leadshine', 'servo-drive', 'EL8-EC1500F', 'EL8 EtherCAT', '1.5kW · 220V · Flagship Servo', '1×220VAC', 'EtherCAT / CoE / STO', 'IP20', ['CE', 'UL'], 'Dòng servo flagship EL8 băng thông cao cho máy gia công chính xác', 'Heavy Duty'),
  makeModel('leadshine', 'plc-modular', 'MC504', 'MC500 Motion', 'PLC Motion · 4–32 trục EtherCAT', '24VDC', 'EtherCAT / Modbus TCP / OPC UA', 'IP20', ['CE'], 'Bộ điều khiển chuyển động CODESYS hỗ trợ nội suy CNC & Cam', 'Heavy Duty'),
  makeModel('leadshine', 'remote-io', 'R2EC-1616', 'R2EC EtherCAT IO', '16DI / 16DO · Coupler + IO', '24VDC', 'EtherCAT', 'IP20', ['CE'], 'Trạm Remote I/O EtherCAT gọn nhẹ đồng bộ với EL7/MC504', 'Standard'),

  // === VEICHI (9) ===
  makeModel('veichi', 'vfd', 'AC10-S2-R75G-B', 'AC10', '0.75kW · 1P 220V · Micro VFD', '1×220VAC', 'Modbus RTU · 0–10V / 4–20mA', 'IP20', ['CE'], 'Biến tần micro siêu nhỏ gắn DIN-rail, có sẵn bộ phanh B', 'Compact'),
  makeModel('veichi', 'vfd', 'AC10-T3-2R2G-B', 'AC10', '2.2kW · 3P 380V · Micro VFD', '3×380–480VAC', 'Modbus RTU · 0–10V / 4–20mA', 'IP20', ['CE'], 'Biến tần AC10 3 pha tiết kiệm diện tích tủ cho băng tải nhỏ', 'Compact'),
  makeModel('veichi', 'vfd', 'AC310-T3-5R5G/7R5P', 'AC310', '5.5kW(G) / 7.5kW(P) · 3P 380V', '3×380–480VAC', 'Modbus RTU · CANopen (opt)', 'IP20', ['CE', 'IEC 61800'], 'Biến tần vector hiệu suất cao thiết kế dạng sách mỏng Book', 'Standard'),
  makeModel('veichi', 'vfd', 'AC310-T3-015G/018P', 'AC310', '15kW(G) / 18.5kW(P) · 3P 380V', '3×380–480VAC', 'Modbus RTU · PROFINET (opt)', 'IP20', ['CE', 'IEC 61800'], 'Hỗ trợ cả IM & PM motor, dải mở rộng thẻ IO/truyền thông', 'Heavy Duty'),
  makeModel('veichi', 'vfd', 'AC310-T3-037G/045P', 'AC310', '37kW(G) / 45kW(P) · 3P 380V', '3×380–480VAC', 'Modbus RTU · PID bơm quạt', 'IP20', ['CE', 'IEC 61800'], 'Dòng AC310 công suất lớn cho cẩu trục, máy ép nhựa & quạt hút', 'Heavy Duty'),
  makeModel('veichi', 'servo-drive', 'SD700-2004-A', 'SD700', '400W · 220V · Pulse Servo', '1×220VAC', 'Pulse / Modbus RTU', 'IP20', ['CE'], 'Servo SD700 400W tương thích đa dạng encoder 17/23-bit', 'Standard'),
  makeModel('veichi', 'servo-drive', 'SD700-2007-EC', 'SD700', '750W · 220V · EtherCAT Servo', '1×220VAC', 'EtherCAT / CoE', 'IP20', ['CE'], 'Servo SD700 tích hợp mạng EtherCAT tốc độ cao', 'Standard'),
  makeModel('veichi', 'plc-compact', 'VC5-1616MAT', 'VC5', '16DI / 16DO · Dual Ethernet', '100–240VAC', 'EtherCAT / Ethernet / Modbus', 'IP20', ['CE'], 'PLC dòng VC5 tích hợp 8 trục xung + truyền thông công nghiệp', 'Standard'),
  makeModel('veichi', 'hmi-panel', 'VI20-070S-FE', 'VI20', '7" TFT · Ethernet · 24VDC', '24VDC', 'Ethernet / RS485 / Modbus', 'IP65 (mặt)', ['CE'], 'Màn hình HMI 7 inch kết nối tốt với PLC VC5 & biến tần AC310', 'Standard'),

  // === Kinco (8) ===
  makeModel('kinco', 'hmi-panel', 'GL070E', 'Green GL Series', '7" TFT · Ethernet · 24VDC', '24VDC', 'Ethernet / RS485 / Modbus TCP', 'IP65 (mặt)', ['CE'], 'HMI Kinco bán chạy nhất, chip ARM Cortex-A7 chạy mượt DTools', 'Standard'),
  makeModel('kinco', 'hmi-panel', 'GL100E', 'Green GL Series', '10.1" TFT · Ethernet · 24VDC', '24VDC', 'Ethernet / RS485 / Modbus TCP', 'IP65 (mặt)', ['CE'], 'HMI 10.1 inch viền mỏng độ phân giải 1024×600 cho tủ máy', 'Standard'),
  makeModel('kinco', 'hmi-panel', 'GT100E2', 'Green GT Series', '10.1" IPS · Aluminum Bezel', '24VDC', 'Ethernet / MQTT / OPC UA', 'IP65 (mặt)', ['CE', 'UL'], 'HMI cao cấp chuẩn công nghiệp nặng, hỗ trợ IIoT & MQTT', 'IIoT'),
  makeModel('kinco', 'servo-drive', 'FD422S-LA-000', 'FD5 / FD4 Servo', '400W · 220V · Pulse/CANopen', '1×220VAC', 'Pulse / CANopen / RS485', 'IP20', ['CE', 'UL'], 'Servo AC 400W phổ biến trên máy dệt và dây chuyền đóng gói', 'Standard'),
  makeModel('kinco', 'servo-drive', 'FD432S-CA-000', 'FD5 / FD4 Servo', '750W · 220V · CANopen Servo', '1×220VAC', 'CANopen / RS485', 'IP20', ['CE', 'UL'], 'Servo AC 750W hỗ trợ mạng CANopen cho hệ thống nhiều trục', 'Standard'),
  makeModel('kinco', 'servo-drive', 'FD124S-LA-000', 'FD DC Low-Volt', '400W · 24–48VDC · AGV Servo', '24–48VDC', 'CANopen / RS485 / STO', 'IP20', ['CE'], 'Servo DC điện áp thấp chuyên dụng cho xe tự hành AGV / AMR', 'Standard'),
  makeModel('kinco', 'plc-compact', 'K606-24DT', 'K6 Series', '14DI / 10DO · Compact PLC', '24VDC', 'Ethernet / RS485 / Modbus', 'IP20', ['CE'], 'PLC dòng K6 thế hệ mới, mở rộng module IO linh hoạt', 'Compact'),
  makeModel('kinco', 'plc-compact', 'MK070E-33DT', 'MK HMI+PLC', 'HMI 7" + 16DI/16DO All-in-One', '24VDC', 'Ethernet / RS485 / CANopen', 'IP65 (mặt)', ['CE'], 'Bộ kết hợp HMI + PLC tiết kiệm chi phí tủ điều khiển gọn', 'Compact'),

  // === WECON (8) ===
  makeModel('wecon', 'hmi-panel', 'PI3070ig', 'PI ig Cloud HMI', '7" TFT · Cloud / MQTT · 24VDC', '24VDC', 'Ethernet / RS485 / MQTT', 'IP65 (mặt)', ['CE'], 'HMI đám mây hỗ trợ giám sát & lập trình từ xa qua điện thoại', 'IIoT'),
  makeModel('wecon', 'hmi-panel', 'PI3102ig', 'PI ig Cloud HMI', '10.2" TFT · Cloud / MQTT', '24VDC', 'Ethernet / RS485 / MQTT', 'IP65 (mặt)', ['CE'], 'HMI 10.2 inch tích hợp sẵn dịch vụ cloud V-NET miễn phí', 'IIoT'),
  makeModel('wecon', 'hmi-panel', 'PI8070', 'PI8000 Standard', '7" TFT · Ethernet · Dual COM', '24VDC', 'Ethernet / Modbus TCP & RTU', 'IP65 (mặt)', ['CE'], 'HMI tiêu chuẩn 2 cổng serial chạy song song nhiều PLC', 'Standard'),
  makeModel('wecon', 'plc-compact', 'LX5V-1616MT-A', 'LX5V Series', '16DI / 16DO · AC · High-Speed', '100–240VAC', 'Modbus RTU / 8×200kHz Pulse', 'IP20', ['CE'], 'PLC tương thích lệnh Mitsubishi FX với tốc độ xử lý nhanh & 8 trục xung', 'Standard'),
  makeModel('wecon', 'plc-compact', 'LX5V-3624MT-A', 'LX5V Series', '36DI / 24DO · AC · 60 I/O', '100–240VAC', 'Modbus RTU / BD Board mở rộng', 'IP20', ['CE'], 'PLC cỡ trung 60 I/O cho máy chiết rót & hệ băng tải tự động', 'Standard'),
  makeModel('wecon', 'plc-modular', 'LX6V-0808MT-D', 'LX6V EtherCAT', 'PLC Motion · 16–32 trục EtherCAT', '24VDC', 'EtherCAT / Modbus TCP / OPC UA', 'IP20', ['CE'], 'PLC EtherCAT cỡ vừa hỗ trợ module mở rộng GL20', 'Heavy Duty'),
  makeModel('wecon', 'iiot-gateway', 'V-BOX E-4G', 'V-BOX IIoT', 'Edge Gateway · Ethernet + 4G', '24VDC', 'MQTT / Modbus / OPC UA / 4G', 'IP20', ['CE'], 'Gateway thu thập dữ liệu PLC đẩy lên SCADA Cloud & cảnh báo SMS/App', 'IIoT'),
  makeModel('wecon', 'servo-drive', 'VD2-015SA1G', 'VD2 Servo', '400W · 220V · Compact Servo', '1×220VAC', 'Pulse / Modbus RTU', 'IP20', ['CE'], 'Servo AC nhỏ gọn đồng bộ tốt với PLC dòng LX5V', 'Compact'),

  // === Inovance deepened (+12) ===
  makeModel('inovance', 'vfd', 'MD290T5.5G/7.5PB', 'MD290', '5.5kW(G) / 7.5kW(P) · 3P 380V', '3×380–480VAC', 'Modbus RTU · CANopen (opt)', 'IP20', ['CE', 'UL'], 'Biến tần V/F nâng cấp có sẵn bộ phanh B, cạnh tranh trực tiếp GD200A', 'Standard'),
  makeModel('inovance', 'vfd', 'MD290T15G/18.5PB', 'MD290', '15kW(G) / 18.5kW(P) · 3P 380V', '3×380–480VAC', 'Modbus RTU · PID bơm quạt', 'IP20', ['CE', 'UL'], 'Biến tần công suất trung bình cho trạm bơm, HVAC và băng tải', 'Heavy Duty'),
  makeModel('inovance', 'vfd', 'MD310T1.5B', 'MD310', '1.5kW · 3P 380V · Compact', '3×380–480VAC', 'Modbus RTU · Vector vòng hở', 'IP20', ['CE', 'UL'], 'Biến tần dòng sách siêu nhỏ gọn có sẵn điện trở xả ngoài', 'Compact'),
  makeModel('inovance', 'vfd', 'MD520T11GB', 'MD520', '11kW · 3P 380V · Flagship VFD', '3×380–480VAC', 'EtherCAT / PROFINET / STO SIL3', 'IP20', ['CE', 'UL', 'IEC 61800'], 'Thế hệ mới thay thế MD500, tích hợp STO kép & hỗ trợ đa giao thức', 'Heavy Duty'),
  makeModel('inovance', 'servo-drive', 'SV630PS2R8I', 'SV630P', '400W · 220V · Pulse Servo', '1×220VAC', 'Pulse / Modbus RTU', 'IP20', ['CE', 'UL'], 'Phiên bản phát xung của SV660 với 23-bit encoder & chống rung', 'Standard'),
  makeModel('inovance', 'servo-drive', 'SV660NS1R6I', 'SV660N', '200W · 220V · EtherCAT Servo', '1×220VAC', 'EtherCAT / CoE / STO', 'IP20', ['CE', 'UL'], 'Servo EtherCAT cỡ nhỏ 200W cho máy lắp ráp điện tử & SMT', 'Compact'),
  makeModel('inovance', 'servo-drive', 'SV660NT8R4I', 'SV660N', '2.0kW · 380V · EtherCAT Servo', '3×380–480VAC', 'EtherCAT / CoE / STO', 'IP20', ['CE', 'UL'], 'Servo 3 pha 380V công suất lớn cho máy ép, CNC & palletizer', 'Heavy Duty'),
  makeModel('inovance', 'plc-compact', 'Easy320-0808TN', 'Easy320', '8DI / 8DO · Ethernet · 24VDC', '24VDC', 'Modbus TCP / Ethernet/IP / CAN', 'IP20', ['CE', 'UL'], 'PLC siêu mỏng dòng Easy thế hệ mới thay thế H3U nhỏ', 'Compact'),
  makeModel('inovance', 'plc-compact', 'Easy521-0808TN', 'Easy521', '8DI / 8DO · EtherCAT 32 trục', '24VDC', 'EtherCAT / Modbus TCP / OPC UA', 'IP20', ['CE', 'UL'], 'PLC compact tích hợp EtherCAT Master & gắn tối đa 16 module GL20', 'Standard'),
  makeModel('inovance', 'plc-modular', 'AM401-CPU1608TN', 'AM400 Motion', 'PLC Motion · 32 trục EtherCAT', '24VDC', 'EtherCAT / Ethernet/IP / OPC UA', 'IP20', ['CE', 'UL'], 'Bộ điều khiển chuyển động trung cấp chạy nền tảng CODESYS InoProShop', 'Heavy Duty'),
  makeModel('inovance', 'remote-io', 'GL20-RTU-ECTA', 'GL20 Remote IO', 'Coupler EtherCAT siêu mỏng', '24VDC', 'EtherCAT (tới 16 module IO)', 'IP20', ['CE', 'UL'], 'Mô-đun ghép nối I/O phân tán GL20 rộng chỉ 12mm dạng cắm nhanh', 'Standard'),
  makeModel('inovance', 'hmi-panel', 'IT7070E', 'IT7000 Series', '7" TFT · Ethernet · 24VDC', '24VDC', 'Ethernet / Modbus TCP / InoTouch', 'IP65 (mặt)', ['CE'], 'Màn hình HMI 7 inch thế hệ mới kết nối native PLC H5U / Easy521', 'Standard'),
];

// Deduplicate strictly by id or brandId+modelCode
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
      perBrand: cnBrands.map((b) => ({
        id: b.id,
        count: catalog.models.filter((m) => m.brandId === b.id).length,
      })),
    },
    null,
    2,
  ),
);
