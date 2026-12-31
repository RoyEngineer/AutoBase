import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');

const GALLERY_PATH = path.join(ROOT, 'public', 'data', 'gallery-data.json');
const CATALOG_PATH = path.join(ROOT, 'public', 'data', 'catalog-models.json');

const gallery = JSON.parse(fs.readFileSync(GALLERY_PATH, 'utf8'));
const catalog = JSON.parse(fs.readFileSync(CATALOG_PATH, 'utf8'));

// === 1. 15 MAJOR MISSING GLOBAL & VIETNAM-FACTORY BRANDS (67 -> 82) ===
const NEW_BRANDS = [
  // Europe (8)
  {
    id: 'burkert',
    name: 'Bürkert Fluid Control',
    country: 'Đức',
    region: 'europe',
    headquarters: 'Ingelfingen, Đức',
    standardsFocus: ['IEC', 'CE', 'ATEX', 'FDA', 'EHEDG'],
    strengths: ['actuators-valves', 'process-instruments'],
    flagshipEcosystem: 'ELEMENT · AirLINE · 6213 EV · Type 2000',
    summary: 'Hãng Đức dẫn đầu toàn cầu về van điện từ lưu chất, van góc khí nén, van điều khiển quá trình và cảm biến đo nước/hóa chất cho F&B, dược phẩm.',
    website: 'https://www.burkert.com/en/products',
  },
  {
    id: 'schmersal',
    name: 'Schmersal',
    country: 'Đức',
    region: 'europe',
    headquarters: 'Wuppertal, Đức',
    standardsFocus: ['ISO 13849-1', 'PL e', 'SIL 3', 'CE', 'UL'],
    strengths: ['functional-safety', 'discrete-sensors'],
    flagshipEcosystem: 'AZM201 · SRB-E · SLC440 · PROTECT PSC1',
    summary: 'Chuyên gia an toàn máy hàng đầu châu Âu về khóa cửa liên động, rơ-le an toàn, rèm quang, thảm an toàn và nút nhấn 2 tay.',
    website: 'https://products.schmersal.com/en_IO/',
  },
  {
    id: 'leuze',
    name: 'Leuze Electronic',
    country: 'Đức',
    region: 'europe',
    headquarters: 'Owen, Đức',
    standardsFocus: ['CE', 'UL', 'IO-Link', 'SIL 3', 'PL e'],
    strengths: ['discrete-sensors', 'functional-safety'],
    flagshipEcosystem: '3C Series · ODS · MLC500 · RSL400 · BCL 300i',
    summary: 'Thương hiệu "The Sensor People" của Đức nổi bật với cảm biến quang, đo khoảng cách laser, đầu đọc mã vạch và máy quét laser an toàn.',
    website: 'https://www.leuze.com/en-int/products',
  },
  {
    id: 'baumer',
    name: 'Baumer',
    country: 'Thụy Sĩ',
    region: 'europe',
    headquarters: 'Frauenfeld, Thụy Sĩ',
    standardsFocus: ['CE', 'UL', 'IO-Link', 'PROFINET', 'EHEDG'],
    strengths: ['discrete-sensors', 'process-instruments'],
    flagshipEcosystem: 'HOG Encoder · EAL580 · CleverLevel · CombiTemp',
    summary: 'Hãng Thụy Sĩ nổi tiếng với encoder công nghiệp nặng (HOG), cảm biến siêu âm, đo áp suất/nhiệt độ và báo mức vi sinh F&B.',
    website: 'https://www.baumer.com/int/en/product-overview/a/products',
  },
  {
    id: 'carlo-gavazzi',
    name: 'Carlo Gavazzi',
    country: 'Ý',
    region: 'europe',
    headquarters: 'Lainate, Ý',
    standardsFocus: ['IEC', 'CE', 'UL', 'Modbus RTU/TCP'],
    strengths: ['motor-control', 'power-protection', 'discrete-sensors'],
    flagshipEcosystem: 'RM1A / RG1A SSR · EM24 · DPA51 · CA18',
    summary: 'Hãng châu Âu mạnh về rơ-le bán dẫn (SSR), cảm biến tiệm cận điện dung, đồng hồ năng lượng DIN-rail và rơ-le giám sát pha.',
    website: 'https://www.gavazziautomation.com/en-global',
  },
  {
    id: 'socomec',
    name: 'Socomec',
    country: 'Pháp',
    region: 'europe',
    headquarters: 'Benfeld, Pháp',
    standardsFocus: ['IEC 60947-3', 'IEC 60947-6-1', 'CE', 'UL'],
    strengths: ['power-protection'],
    flagshipEcosystem: 'SIRCO · ATyS · DIRIS A-40 · COUNTIS',
    summary: 'Chuyên gia Pháp về cầu dao cách ly phụ tải (SIRCO), bộ chuyển nguồn tự động ATS (ATyS) và hệ thống đo đếm chất lượng điện năng.',
    website: 'https://www.socomec.com/en/products',
  },
  {
    id: 'lovato',
    name: 'Lovato Electric',
    country: 'Ý',
    region: 'europe',
    headquarters: 'Gorle (Bergamo), Ý',
    standardsFocus: ['IEC 60947', 'CE', 'UL', 'Modbus'],
    strengths: ['power-protection', 'motor-control'],
    flagshipEcosystem: 'PMV Relay · ATL ATS · DCRG Tụ bù · BF Contactor',
    summary: 'Thương hiệu Ý phổ biến trong tủ điện công nghiệp với bộ điều khiển tụ bù (DCRG), ATS (ATL), rơ-le bảo vệ pha và contactor.',
    website: 'https://www.lovatoelectric.com/products/',
  },
  {
    id: 'r-stahl',
    name: 'R. STAHL',
    country: 'Đức',
    region: 'europe',
    headquarters: 'Waldenburg, Đức',
    standardsFocus: ['ATEX', 'IECEx', 'SIL 2', 'SIL 3', 'PROFIBUS PA'],
    strengths: ['functional-safety', 'control-hmi'],
    flagshipEcosystem: 'IS1+ Remote I/O · 9001/9160 Barrier · 8040/8146 Ex',
    summary: 'Nhà sản xuất Đức hàng đầu về thiết bị chống nổ Ex cho dầu khí, hóa chất: rào cách ly IS Barrier, hộp nút nhấn Ex d/e và Remote I/O Zone 1.',
    website: 'https://r-stahl.com/en/global/products/',
  },

  // Americas (1)
  {
    id: 'weg',
    name: 'WEG',
    country: 'Brazil',
    region: 'americas',
    headquarters: 'Jaraguá do Sul, Brazil',
    standardsFocus: ['IEC 60034', 'IE3', 'NEMA', 'UL', 'CE'],
    strengths: ['motor-control', 'power-protection'],
    flagshipEcosystem: 'W22 IE3/IE4 · CFW500/CFW11 · SSW07 · CWB',
    summary: 'Một trong những nhà sản xuất động cơ điện 3 pha, biến tần, khởi động mềm và contactor lớn nhất thế giới, rất phổ biến trong nhà máy công nghiệp.',
    website: 'https://www.weg.net/institutional/VN/en/',
  },

  // Japan (3)
  {
    id: 'ckd',
    name: 'CKD Corporation',
    country: 'Nhật Bản',
    region: 'japan',
    headquarters: 'Komaki, Aichi, Nhật Bản',
    standardsFocus: ['JIS', 'CE', 'RoHS', 'ISO'],
    strengths: ['actuators-valves'],
    flagshipEcosystem: '4GB Solenoid · CMK2 Cylinder · C4000 FRL · EVD',
    summary: 'Hãng khí nén lớn thứ hai Nhật Bản sau SMC, phủ rộng trong dây chuyền lắp ráp ô tô, điện tử, bán dẫn và đóng gói thực phẩm.',
    website: 'https://www.ckd.co.jp/kiki/en/',
  },
  {
    id: 'epson-robots',
    name: 'Epson Robots',
    country: 'Nhật Bản',
    region: 'japan',
    headquarters: 'Suwa, Nagano, Nhật Bản',
    standardsFocus: ['CE', 'UL', 'ISO 10218', 'EtherNet/IP', 'PROFINET'],
    strengths: ['robotics-intralogistics'],
    flagshipEcosystem: 'T3 / LS6 / G6 SCARA · C4 / VT6 6-Axis · RC90',
    summary: 'Thương hiệu số 1 thế giới về robot SCARA tốc độ cao trong lắp ráp điện tử, kiểm tra linh kiện và gắp đặt chính xác.',
    website: 'https://epson.com/robots',
  },
  {
    id: 'patlite',
    name: 'PATLITE',
    country: 'Nhật Bản',
    region: 'japan',
    headquarters: 'Osaka, Nhật Bản',
    standardsFocus: ['CE', 'UL', 'IP65', 'PoE', 'Modbus TCP'],
    strengths: ['panel-accessories', 'networking'],
    flagshipEcosystem: 'LR6 / LA6 Tower Light · NHP Network · WD-Z2 IIoT',
    summary: 'Tiêu chuẩn vàng về đèn tháp báo hiệu Andon, còi cảnh báo mạng LAN/PoE và thiết bị thu thập trạng thái máy không dây tại nhà máy.',
    website: 'https://www.patlite.com/product/',
  },

  // Asia-Other (3)
  {
    id: 'advantech',
    name: 'Advantech',
    country: 'Đài Loan',
    region: 'asia-other',
    headquarters: 'Đài Bắc, Đài Loan',
    standardsFocus: ['CE', 'UL', 'Modbus TCP', 'OPC UA', 'MQTT'],
    strengths: ['control-hmi', 'networking'],
    flagshipEcosystem: 'UNO IPC · ADAM-6000 I/O · EKI Switch · ECU Edge',
    summary: 'Tập đoàn Đài Loan dẫn đầu về máy tính công nghiệp (IPC), module I/O mạng Ethernet (ADAM), gateway IIoT và switch quang công nghiệp.',
    website: 'https://www.advantech.com/en/products',
  },
  {
    id: 'hanyoung-nux',
    name: 'Hanyoung Nux',
    country: 'Hàn Quốc',
    region: 'asia-other',
    headquarters: 'Incheon, Hàn Quốc',
    standardsFocus: ['CE', 'KC', 'UL', 'Modbus RTU'],
    strengths: ['control-hmi', 'panel-accessories', 'motor-control'],
    flagshipEcosystem: 'AX / VX PID · T48N Timer · HSR SSR · CR Switch',
    summary: 'Hãng Hàn Quốc cực kỳ phổ biến tại Việt Nam với đồng hồ nhiệt PID, bộ định thời Timer, rơ-le bán dẫn SSR và phụ kiện mặt tủ giá tốt.',
    website: 'https://hanyoungnux.com/en/',
  },
  {
    id: 'fatek',
    name: 'FATEK Automation',
    country: 'Đài Loan',
    region: 'asia-other',
    headquarters: 'Đài Bắc, Đài Loan',
    standardsFocus: ['CE', 'UL', 'Modbus RTU/TCP', 'EtherNet/IP'],
    strengths: ['control-hmi'],
    flagshipEcosystem: 'FBs PLC · B1 Compact · P5 HMI · WinProladder',
    summary: 'Hãng PLC & HMI Đài Loan bền bỉ, dễ lập trình, rất được ưa chuộng trong các máy đóng gói, dệt, nhựa và xử lý nước tại Việt Nam.',
    website: 'https://www.fatek.com/en/',
  },
];

let addedBrands = 0;
for (const nb of NEW_BRANDS) {
  const idx = gallery.brands.findIndex((b) => b.id === nb.id);
  if (idx >= 0) {
    gallery.brands[idx] = { ...gallery.brands[idx], ...nb };
  } else {
    gallery.brands.push(nb);
    addedBrands += 1;
  }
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

// === 2. FLAGSHIP MODELS FOR ALL 15 NEW BRANDS ===
const NEW_BRAND_MODELS = [
  // Bürkert (6)
  { modelCode: '6213 EV', seriesName: 'Type 6213', variantLabel: '2/2 · DN13–40 · 24VDC', deviceId: 'solenoid-valve', brandId: 'burkert', voltage: '24VDC', protocolOrSignal: 'DO 24VDC', ipRating: 'IP65', certifications: ['CE', 'UL', 'FDA'], keySpecs: 'Van điện từ màng trợ lực 2/2 cho nước, khí nén, chất lỏng trung tính', tier: 'Premium' },
  { modelCode: '2000 Angle Seat', seriesName: 'Type 2000', variantLabel: 'DN25 · Khí nén · Inox 316L', deviceId: 'actuated-ball-valve', brandId: 'burkert', voltage: 'Pneumatic', protocolOrSignal: 'Pneumatic', ipRating: 'IP65', certifications: ['CE', 'ATEX', 'FDA'], keySpecs: 'Van góc khí nén thân inox 316L lưu lượng cao, dùng cho hơi nóng & CIP', tier: 'Premium' },
  { modelCode: '8805', seriesName: 'Type 8805', variantLabel: 'Van bi ON/OFF · DN25–50', deviceId: 'actuated-ball-valve', brandId: 'burkert', voltage: '24VDC / Pneumatic', protocolOrSignal: 'DO / Pneumatic', ipRating: 'IP65', certifications: ['CE', 'ISO 5211'], keySpecs: 'Cụm van bi 2/3 ngả lắp sẵn bộ truyền động khí nén hoặc điện', tier: 'Premium' },
  { modelCode: '8802 Element', seriesName: 'ELEMENT 8802', variantLabel: 'DN25 · Positioner 4–20mA', deviceId: 'control-valve', brandId: 'burkert', voltage: '24VDC', protocolOrSignal: '4–20mA / IO-Link', ipRating: 'IP67', certifications: ['CE', 'EHEDG', 'ATEX'], keySpecs: 'Van điều khiển tuyến tính tích hợp bộ định vị thông minh TopControl', tier: 'Premium' },
  { modelCode: '8035', seriesName: 'Type 8035', variantLabel: 'Inline · 4–20mA / Pulse', deviceId: 'mag-flowmeter', brandId: 'burkert', voltage: '12–36VDC', protocolOrSignal: '4–20mA / Pulse', ipRating: 'IP65', certifications: ['CE', 'UL'], keySpecs: 'Đồng hồ lưu lượng cánh quạt/hiển thị tại chỗ lắp đường ống DN15–DN400', tier: 'Standard' },
  { modelCode: '8202', seriesName: 'ELEMENT 8202', variantLabel: 'pH / ORP · 4–20mA', deviceId: 'ph-conductivity', brandId: 'burkert', voltage: '12–36VDC', protocolOrSignal: '4–20mA', ipRating: 'IP67', certifications: ['CE', 'UL', 'IP67'], keySpecs: 'Bộ đo pH/ORP nhỏ gọn màn hình LCD cho xử lý nước & thực phẩm', tier: 'Premium' },

  // Schmersal (6)
  { modelCode: 'AZM201Z-SK-T-1P2PW', seriesName: 'AZM201', variantLabel: 'Khóa cửa · RFID · PL e', deviceId: 'safety-door-interlock', brandId: 'schmersal', voltage: '24VDC', protocolOrSignal: 'OSSD / SIL 3', ipRating: 'IP67', certifications: ['CE', 'UL', 'PL e', 'SIL 3'], keySpecs: 'Khóa liên động cửa an toàn lực giữ 2000N, mã hóa RFID chống giả mạo', tier: 'Premium' },
  { modelCode: 'SRB-E-201LC', seriesName: 'PROTECT SRB-E', variantLabel: '2NO + 1NC · 24VDC · PL e', deviceId: 'safety-relay', brandId: 'schmersal', voltage: '24VDC', protocolOrSignal: '2CH E-Stop / OSSD', ipRating: 'IP20', certifications: ['CE', 'UL', 'PL e', 'SIL 3'], keySpecs: 'Rơ-le an toàn đa năng cho E-Stop, công tắc cửa bảo vệ & rèm quang', tier: 'Premium' },
  { modelCode: 'SLC440-ER-0730-30', seriesName: 'SLC440', variantLabel: 'Type 4 · 30mm · Cao 730mm', deviceId: 'safety-light-curtain', brandId: 'schmersal', voltage: '24VDC', protocolOrSignal: 'OSSD Dual', ipRating: 'IP67', certifications: ['CE', 'UL', 'PL e', 'SIL 3'], keySpecs: 'Rèm quang an toàn bảo vệ bàn tay Type 4, tích hợp EDM & Restart', tier: 'Premium' },
  { modelCode: 'ZSB 2G', seriesName: 'ZSB Series', variantLabel: 'Nhấn 2 tay · Type IIIC · PL e', deviceId: 'two-hand-control', brandId: 'schmersal', voltage: '24VDC', protocolOrSignal: 'Dual NC/NO', ipRating: 'IP65', certifications: ['CE', 'ISO 13851', 'PL e'], keySpecs: 'Bàn điều khiển nhấn 2 tay an toàn đồng bộ ≤ 0.5s cho máy dập/ép', tier: 'Premium' },
  { modelCode: 'SMS 4-1000-1500', seriesName: 'SMS 4', variantLabel: '1000×1500mm · PL d', deviceId: 'safety-mat-bumper', brandId: 'schmersal', voltage: '24VDC', protocolOrSignal: 'Safety 4-wire', ipRating: 'IP65', certifications: ['CE', 'ISO 13856-1', 'PL d'], keySpecs: 'Thảm cảm ứng an toàn chống trượt bảo vệ vùng robot & máy ép', tier: 'Premium' },
  { modelCode: 'SE-40', seriesName: 'SE Edge', variantLabel: 'Cạnh chạm an toàn · EPDM', deviceId: 'safety-mat-bumper', brandId: 'schmersal', voltage: '24VDC', protocolOrSignal: '8.2kΩ / 4-wire', ipRating: 'IP65', certifications: ['CE', 'ISO 13856-2', 'PL d'], keySpecs: 'Cạnh chạm an toàn đàn hồi cho cửa tự động & xe AGV/AMR', tier: 'Standard' },

  // Leuze (5)
  { modelCode: 'PRK3C.T3/4P-M8', seriesName: 'Series 3C', variantLabel: 'Phản xạ gương · PNP · M8', deviceId: 'photo-sensor', brandId: 'leuze', voltage: '10–30VDC', protocolOrSignal: 'PNP / IO-Link', ipRating: 'IP67 / IP69K', certifications: ['CE', 'UL', 'IO-Link', 'IP69K'], keySpecs: 'Cảm biến quang siêu nhỏ gọn chuyên phát hiện chai trong suốt F&B', tier: 'Premium' },
  { modelCode: 'ODS 10L1.8/LAK-200-M12', seriesName: 'ODS 10', variantLabel: 'Laser · 50–8000mm · IO-Link', deviceId: 'laser-distance-sensor', brandId: 'leuze', voltage: '18–30VDC', protocolOrSignal: '4–20mA / IO-Link', ipRating: 'IP67', certifications: ['CE', 'UL', 'IO-Link'], keySpecs: 'Cảm biến đo khoảng cách laser ToF chính xác cao, ngõ ra kép analog + PNP', tier: 'Premium' },
  { modelCode: 'MLC500T30-900', seriesName: 'MLC 500', variantLabel: 'Type 4 · 30mm · Cao 900mm', deviceId: 'safety-light-curtain', brandId: 'leuze', voltage: '24VDC', protocolOrSignal: 'OSSD Dual', ipRating: 'IP65', certifications: ['CE', 'UL', 'PL e', 'SIL 3'], keySpecs: 'Rèm quang an toàn chuẩn Type 4, cự ly bảo vệ đến 10m', tier: 'Premium' },
  { modelCode: 'RSL420-M/CU408-M12', seriesName: 'RSL 400', variantLabel: '270° · 8.25m · Safety', deviceId: 'safety-laser-scanner', brandId: 'leuze', voltage: '24VDC', protocolOrSignal: 'OSSD / UDP', ipRating: 'IP65', certifications: ['CE', 'UL', 'PL d', 'SIL 2'], keySpecs: 'Máy quét laser an toàn góc rộng 270°, lưu tới 100 vùng bảo vệ linh hoạt', tier: 'Premium' },
  { modelCode: 'BCL 300i', seriesName: 'BCL 300i', variantLabel: '1D Laser · PROFINET · IP65', deviceId: 'vision-camera', brandId: 'leuze', voltage: '18–30VDC', protocolOrSignal: 'PROFINET / EtherNet/IP', ipRating: 'IP65', certifications: ['CE', 'UL', 'PROFINET'], keySpecs: 'Đầu đọc mã vạch công nghiệp tốc độ cao cho băng tải logistics', tier: 'Premium' },

  // Baumer (6)
  { modelCode: 'HOG 10 DN 1024 I', seriesName: 'HOG 10 HeavyDuty', variantLabel: '1024 PPR · HTL · IP66', deviceId: 'incremental-encoder', brandId: 'baumer', voltage: '9–30VDC', protocolOrSignal: 'HTL Push-Pull', ipRating: 'IP66', certifications: ['CE', 'UL'], keySpecs: 'Encoder tải nặng thép/xi măng/cảng biển, chịu rung va đập cực cao', tier: 'Premium' },
  { modelCode: 'EAL580-SC6', seriesName: 'EAL580', variantLabel: 'Multi-turn · PROFINET · 16-bit', deviceId: 'absolute-encoder', brandId: 'baumer', voltage: '10–30VDC', protocolOrSignal: 'PROFINET / EtherCAT', ipRating: 'IP67', certifications: ['CE', 'UL', 'PROFINET'], keySpecs: 'Encoder tuyệt đối đa vòng từ tính tích hợp sẵn cổng Ethernet công nghiệp', tier: 'Premium' },
  { modelCode: 'PBMN-25B', seriesName: 'PBMN', variantLabel: '0–10 bar · 4–20mA · G1/2', deviceId: 'pressure-tx', brandId: 'baumer', voltage: '8–32VDC', protocolOrSignal: '4–20mA', ipRating: 'IP65 / IP67', certifications: ['CE', 'UL', 'ATEX'], keySpecs: 'Cảm biến áp suất công nghiệp màng inox 316L độ chính xác ±0.1% FS', tier: 'Premium' },
  { modelCode: 'TE2 CombiTemp', seriesName: 'CombiSeries', variantLabel: 'PT100 · -50..200°C · HART', deviceId: 'pt100', brandId: 'baumer', voltage: '10–35VDC', protocolOrSignal: '4–20mA / HART', ipRating: 'IP67 / IP69K', certifications: ['CE', 'EHEDG', 'HART'], keySpecs: 'Cảm biến nhiệt độ vi sinh kèm transmitter & màn hình xoay CombiView', tier: 'Premium' },
  { modelCode: 'UNAM 18', seriesName: 'UNAM 18', variantLabel: 'M18 · 100–1000mm · PNP', deviceId: 'ultrasonic-sensor', brandId: 'baumer', voltage: '12–30VDC', protocolOrSignal: 'PNP / 4–20mA', ipRating: 'IP67', certifications: ['CE', 'UL'], keySpecs: 'Cảm biến siêu âm hình trụ M18 đo mức & phát hiện vật trong suốt', tier: 'Premium' },
  { modelCode: 'CleverLevel LBFS', seriesName: 'CleverLevel', variantLabel: 'Báo mức đa chất · IO-Link', deviceId: 'vibrating-fork-level', brandId: 'baumer', voltage: '12–30VDC', protocolOrSignal: 'PNP / IO-Link', ipRating: 'IP67 / IP69K', certifications: ['CE', 'FDA', 'EHEDG', 'IO-Link'], keySpecs: 'Công tắc báo mức quét tần số chống bám dính bọt/mật/sữa trong bồn F&B', tier: 'Premium' },

  // Carlo Gavazzi (5)
  { modelCode: 'RM1A40D50', seriesName: 'RM1A', variantLabel: '1P · 50A · 400VAC · Zero-Cross', deviceId: 'ssr', brandId: 'carlo-gavazzi', voltage: '4–32VDC → 480VAC', protocolOrSignal: 'DC-AC Zero-Cross', ipRating: 'IP20', certifications: ['CE', 'UL', 'IEC 60947'], keySpecs: 'Rơ-le bán dẫn SSR 1 pha 50A đóng cắt điện trở gia nhiệt cực bền', tier: 'Standard' },
  { modelCode: 'RG1A60D42KKE', seriesName: 'RG1A', variantLabel: '1P · 42A · 600VAC · Kèm tản nhiệt', deviceId: 'ssr', brandId: 'carlo-gavazzi', voltage: '4–32VDC → 660VAC', protocolOrSignal: 'DC-AC', ipRating: 'IP20', certifications: ['CE', 'UL', 'CSA'], keySpecs: 'SSR mỏng dạng DIN-rail 17.5mm tích hợp sẵn tản nhiệt & varistor bảo vệ', tier: 'Standard' },
  { modelCode: 'CA18CLN12PA', seriesName: 'CA18', variantLabel: 'M18 · 12mm · PNP NO/NC', deviceId: 'capacitive-sensor', brandId: 'carlo-gavazzi', voltage: '10–40VDC', protocolOrSignal: 'PNP', ipRating: 'IP67 / IP69K', certifications: ['CE', 'UL'], keySpecs: 'Cảm biến tiệm cận điện dung M18 phát hiện hạt nhựa, bột & mức chất lỏng', tier: 'Standard' },
  { modelCode: 'EM24DINAV93XISX', seriesName: 'EM24', variantLabel: '3P · DIN-rail · RS485 Modbus', deviceId: 'power-meter', brandId: 'carlo-gavazzi', voltage: '400VAC 3P', protocolOrSignal: 'Modbus RTU', ipRating: 'IP50 (mặt)', certifications: ['CE', 'UL', 'MID'], keySpecs: 'Đồng hồ đo điện năng 3 pha chuẩn MID quản lý năng lượng & solar', tier: 'Standard' },
  { modelCode: 'DPA51CM44', seriesName: 'DPA51', variantLabel: '3P · Mất/ngược pha · 17.5mm', deviceId: 'phase-monitor-relay', brandId: 'carlo-gavazzi', voltage: '208–480VAC 3P', protocolOrSignal: 'DO Relay 5A', ipRating: 'IP20', certifications: ['CE', 'UL'], keySpecs: 'Rơ-le giám sát mất pha & thứ tự pha siêu mỏng 17.5mm lắp DIN-rail', tier: 'Standard' },

  // Socomec (5)
  { modelCode: 'SIRCO M 63A 3P', seriesName: 'SIRCO M', variantLabel: '3P · 63A · DIN/Door', deviceId: 'load-break-switch', brandId: 'socomec', voltage: '400–690VAC 3P', protocolOrSignal: 'Power 3P', ipRating: 'IP20', certifications: ['CE', 'UL', 'IEC 60947-3'], keySpecs: 'Cầu dao cách ly phụ tải module hóa AC-23A cho tủ điều khiển & phân phối', tier: 'Premium' },
  { modelCode: 'SIRCO 125A 3P', seriesName: 'SIRCO', variantLabel: '3P · 125A · Cắt tải AC-23A', deviceId: 'load-break-switch', brandId: 'socomec', voltage: '415–690VAC 3P', protocolOrSignal: 'Power 3P', ipRating: 'IP20', certifications: ['CE', 'IEC 60947-3'], keySpecs: 'Cầu dao cắt tải 3P 125A có cửa sổ kiểm tra trạng thái tiếp điểm thật', tier: 'Premium' },
  { modelCode: 'ATyS r 125A 4P', seriesName: 'ATyS r', variantLabel: '4P · 125A · Chuyển nguồn ATS', deviceId: 'ats-switch', brandId: 'socomec', voltage: '400VAC 3P+N', protocolOrSignal: 'Remote Control', ipRating: 'IP20', certifications: ['CE', 'IEC 60947-6-1'], keySpecs: 'Bộ chuyển nguồn tự động motorized ATS 3 vị trí I–0–II điều khiển từ xa', tier: 'Premium' },
  { modelCode: 'ATyS t 250A 4P', seriesName: 'ATyS t', variantLabel: '4P · 250A · Tự động tích hợp', deviceId: 'ats-switch', brandId: 'socomec', voltage: '400VAC 3P+N', protocolOrSignal: 'Auto Controller', ipRating: 'IP20', certifications: ['CE', 'IEC 60947-6-1'], keySpecs: 'ATS tự động chuyển lưới–máy phát có sẵn bộ điều khiển logic tích hợp', tier: 'Premium' },
  { modelCode: 'DIRIS A-40', seriesName: 'DIRIS A-40', variantLabel: '96×96mm · Ethernet · PQ', deviceId: 'power-meter', brandId: 'socomec', voltage: '400VAC 3P', protocolOrSignal: 'Modbus TCP / BACnet', ipRating: 'IP52 (mặt)', certifications: ['CE', 'UL', 'IEC 62053'], keySpecs: 'Đồng hồ phân tích chất lượng điện năng, sóng hài THD đến bậc 63', tier: 'Premium' },

  // Lovato (5)
  { modelCode: 'PMV50A480', seriesName: 'PMV Series', variantLabel: '3P · Mất/ngược/quá/thấp áp', deviceId: 'phase-monitor-relay', brandId: 'lovato', voltage: '220–480VAC 3P', protocolOrSignal: 'DO Relay 8A', ipRating: 'IP20', certifications: ['CE', 'UL', 'IEC 60255'], keySpecs: 'Rơ-le giám sát điện áp 3 pha đa năng cho tủ bơm & máy phát dự phòng', tier: 'Standard' },
  { modelCode: 'ATL600', seriesName: 'ATL Series', variantLabel: 'Bộ điều khiển ATS · LCD', deviceId: 'ats-switch', brandId: 'lovato', voltage: '110–480VAC', protocolOrSignal: 'Modbus RTU', ipRating: 'IP65 (mặt)', certifications: ['CE', 'UL', 'IEC 60947'], keySpecs: 'Bộ điều khiển chuyển nguồn tự động LCD đa năng kết nối máy phát', tier: 'Standard' },
  { modelCode: 'DCRG8', seriesName: 'DCRG Series', variantLabel: 'Điều khiển tụ bù · 8 cấp', deviceId: 'apfc-capacitor-bank', brandId: 'lovato', voltage: '100–440VAC', protocolOrSignal: 'Modbus RTU', ipRating: 'IP65 (mặt)', certifications: ['CE', 'UL', 'IEC 61010'], keySpecs: 'Bộ điều khiển tụ bù tự động 8 cấp nâng cosφ kèm phân tích sóng hài', tier: 'Standard' },
  { modelCode: 'BF2500A230', seriesName: 'BF Series', variantLabel: '3P · 25A AC-3 · 230VAC', deviceId: 'contactor', brandId: 'lovato', voltage: '230VAC', protocolOrSignal: 'Power 3P', ipRating: 'IP20', certifications: ['CE', 'UL', 'IEC 60947'], keySpecs: 'Contactor động lực 3 pha 25A (11kW/400V) bền bỉ chuẩn Ý', tier: 'Standard' },
  { modelCode: 'GA063A', seriesName: 'GA Series', variantLabel: '3P · 63A · DIN/Base', deviceId: 'load-break-switch', brandId: 'lovato', voltage: '690VAC 3P', protocolOrSignal: 'Power 3P', ipRating: 'IP20', certifications: ['CE', 'UL', 'IEC 60947-3'], keySpecs: 'Cầu dao cách ly phụ tải 3P 63A nhỏ gọn ghép trục nối dài cửa tủ', tier: 'Standard' },

  // R. STAHL (5)
  { modelCode: '9001/01-280-110-101', seriesName: 'Series 9001', variantLabel: 'Zener Barrier · 28V · Ex ia', deviceId: 'is-barrier', brandId: 'r-stahl', voltage: '24VDC Loop', protocolOrSignal: '4–20mA / Ex ia', ipRating: 'IP20', certifications: ['ATEX', 'IECEx', 'SIL 3'], keySpecs: 'Rào an toàn bản chất Zener cho tín hiệu 4–20mA vùng nguy hiểm Zone 0/1', tier: 'Premium' },
  { modelCode: '9160/13-11-11s', seriesName: 'ISpac 9160', variantLabel: 'Isolator AI · HART · Ex ia', deviceId: 'is-barrier', brandId: 'r-stahl', voltage: '24VDC', protocolOrSignal: '4–20mA / HART', ipRating: 'IP20', certifications: ['ATEX', 'IECEx', 'SIL 2', 'HART'], keySpecs: 'Bộ cách ly tín hiệu Analog 2 chiều hỗ trợ truyền thông HART chống nổ', tier: 'Premium' },
  { modelCode: '8040/1180X-01L07', seriesName: 'conSTAHL 8040', variantLabel: 'Hộp nút nhấn Ex e · IP66', deviceId: 'ex-control-station', brandId: 'r-stahl', voltage: '24VDC / 230VAC', protocolOrSignal: 'DI / DO Ex', ipRating: 'IP66', certifications: ['ATEX', 'IECEx', 'Ex e'], keySpecs: 'Hộp điều khiển hiện trường vỏ GRP chống nổ Zone 1/21 kèm nút E-Stop', tier: 'Premium' },
  { modelCode: '8146/5071', seriesName: 'Series 8146', variantLabel: 'Tủ nối cáp Ex e · Zone 1', deviceId: 'ex-control-station', brandId: 'r-stahl', voltage: '690VAC / 24VDC', protocolOrSignal: 'Ex e Terminal', ipRating: 'IP66', certifications: ['ATEX', 'IECEx', 'Ex e'], keySpecs: 'Tủ đấu nối / điều khiển chống nổ Zone 1 vật liệu nhựa chống tĩnh điện', tier: 'Premium' },
  { modelCode: 'IS1+ 9440/22', seriesName: 'IS1+ Remote I/O', variantLabel: 'Remote I/O Zone 1 · Ex ia', deviceId: 'remote-io', brandId: 'r-stahl', voltage: '24VDC Ex', protocolOrSignal: 'PROFINET / Modbus TCP', ipRating: 'IP20 / IP66', certifications: ['ATEX', 'IECEx', 'SIL 2', 'PROFINET'], keySpecs: 'Hệ Remote I/O lắp trực tiếp trong vùng nguy hiểm Zone 1 thay đổi nóng', tier: 'Premium' },

  // WEG (6)
  { modelCode: 'W22 2.2kW 4P IE3', seriesName: 'W22 IE3', variantLabel: '2.2kW · 4P · B3 · 400V', deviceId: 'ac-induction-motor', brandId: 'weg', voltage: '400VAC 3P', protocolOrSignal: 'Power 3P', ipRating: 'IP55', certifications: ['CE', 'UL', 'IEC 60034', 'IE3'], keySpecs: 'Động cơ 3 pha vỏ gang W22 tản nhiệt WISE chống xung biến tần', tier: 'Standard' },
  { modelCode: 'W22 7.5kW 4P IE3', seriesName: 'W22 IE3', variantLabel: '7.5kW · 4P · B3 · 400V', deviceId: 'ac-induction-motor', brandId: 'weg', voltage: '400VAC 3P', protocolOrSignal: 'Power 3P', ipRating: 'IP55', certifications: ['CE', 'UL', 'IEC 60034', 'IE3'], keySpecs: 'Động cơ 3 pha 7.5kW IE3 khung 132M bền bỉ cho bơm, quạt & máy nghiền', tier: 'Standard' },
  { modelCode: 'CFW500A04P3T4NB20', seriesName: 'CFW500', variantLabel: '1.5kW · 3P 400V · Modbus', deviceId: 'vfd', brandId: 'weg', voltage: '380–480VAC 3P', protocolOrSignal: 'Modbus RTU', ipRating: 'IP20', certifications: ['CE', 'UL'], keySpecs: 'Biến tần compact tích hợp SoftPLC & Modbus RTU cho máy móc đa dụng', tier: 'Standard' },
  { modelCode: 'CFW110031T4ON1Z', seriesName: 'CFW11', variantLabel: '15kW · 3P 400V · Vector', deviceId: 'vfd', brandId: 'weg', voltage: '380–480VAC 3P', protocolOrSignal: 'PROFINET / EtherNet/IP', ipRating: 'IP20', certifications: ['CE', 'UL'], keySpecs: 'Biến tần tải nặng điều khiển Vector Vectrue, tối ưu băng tải & cẩu trục', tier: 'Standard' },
  { modelCode: 'SSW070045T5SZ', seriesName: 'SSW07', variantLabel: '45A · 22kW · Bypass tích hợp', deviceId: 'soft-starter', brandId: 'weg', voltage: '220–575VAC 3P', protocolOrSignal: 'Modbus RTU', ipRating: 'IP20', certifications: ['CE', 'UL'], keySpecs: 'Khởi động mềm tích hợp rơ-le bypass & bảo vệ motor toàn diện', tier: 'Standard' },
  { modelCode: 'CWB25-11-30D23', seriesName: 'CWB Series', variantLabel: '3P · 25A · 24VDC · 1NO+1NC', deviceId: 'contactor', brandId: 'weg', voltage: '24VDC', protocolOrSignal: 'Power 3P', ipRating: 'IP20', certifications: ['CE', 'UL', 'IEC 60947'], keySpecs: 'Contactor 3 pha 25A nhỏ gọn 45mm tích hợp sẵn 1NO+1NC mặt trước', tier: 'Standard' },

  // CKD (5)
  { modelCode: '4GB210-08-E2-3', seriesName: '4GB Series', variantLabel: '5/2 · G1/4 · 24VDC', deviceId: 'solenoid-valve', brandId: 'ckd', voltage: '24VDC', protocolOrSignal: 'DO 24VDC', ipRating: 'IP65', certifications: ['CE', 'RoHS'], keySpecs: 'Van điện từ khí nén 5/2 đơn cuộn 24VDC chuẩn nhà máy Nhật', tier: 'Standard' },
  { modelCode: '4GB230-08-E2-3', seriesName: '4GB Series', variantLabel: '5/3 tâm đóng · G1/4 · 24VDC', deviceId: 'solenoid-valve-53', brandId: 'ckd', voltage: '24VDC', protocolOrSignal: 'DO 24VDC', ipRating: 'IP65', certifications: ['CE', 'RoHS'], keySpecs: 'Van điện từ 5/3 giữ vị trí xi-lanh giữa hành trình, tiết kiệm điện', tier: 'Standard' },
  { modelCode: 'CMK2-00-40-100', seriesName: 'CMK2', variantLabel: 'Ø40mm · Hành trình 100mm', deviceId: 'pneumatic-cylinder', brandId: 'ckd', voltage: 'Pneumatic', protocolOrSignal: 'Pneumatic', ipRating: 'IP65', certifications: ['CE', 'ISO'], keySpecs: 'Xi-lanh khí nén tác động kép bền bỉ, gắn sẵn cảm biến từ rãnh T', tier: 'Standard' },
  { modelCode: 'C4000-15-W', seriesName: 'FRL C4000', variantLabel: 'Bộ lọc+Điều áp+Tra dầu · G1/2', deviceId: 'frl-unit', brandId: 'ckd', voltage: 'Pneumatic', protocolOrSignal: '0.05–0.85 MPa', ipRating: 'IP65', certifications: ['CE'], keySpecs: 'Cụm FRL chuẩn khí nén 5μm có khóa áp suất và đồng hồ mặt trước', tier: 'Standard' },
  { modelCode: 'EVD-1500-008AN', seriesName: 'EVD Series', variantLabel: '0–0.9 MPa · 4–20mA', deviceId: 'proportional-regulator', brandId: 'ckd', voltage: '24VDC', protocolOrSignal: '4–20mA / 0–10V', ipRating: 'IP65', certifications: ['CE', 'RoHS'], keySpecs: 'Van điều áp tỷ lệ điện–khí độ trễ thấp điều khiển lực ép & hàn', tier: 'Standard' },

  // Epson Robots (5)
  { modelCode: 'T3-B401S', seriesName: 'T-Series SCARA', variantLabel: '4 trục · Tầm 400mm · 3kg', deviceId: 'robot-scara', brandId: 'epson-robots', voltage: '220VAC 1P', protocolOrSignal: 'EtherNet/IP / Modbus', ipRating: 'IP20', certifications: ['CE', 'UL'], keySpecs: 'Robot SCARA tích hợp sẵn controller All-in-One, giá thành cực cạnh tranh', tier: 'Premium' },
  { modelCode: 'LS6-B602S', seriesName: 'LS-Series SCARA', variantLabel: '4 trục · Tầm 600mm · 6kg', deviceId: 'robot-scara', brandId: 'epson-robots', voltage: '220VAC 1P', protocolOrSignal: 'EtherNet/IP / PROFINET', ipRating: 'IP20', certifications: ['CE', 'UL'], keySpecs: 'Robot SCARA hiệu năng cao chu kỳ 0.42s, không cần pin giữ vị trí encoder', tier: 'Premium' },
  { modelCode: 'G6-551S', seriesName: 'G-Series SCARA', variantLabel: '4 trục · Tầm 550mm · 6kg', deviceId: 'robot-scara', brandId: 'epson-robots', voltage: '220VAC 1P', protocolOrSignal: 'PROFINET / EtherCAT', ipRating: 'IP20', certifications: ['CE', 'UL'], keySpecs: 'Dòng SCARA tốc độ & độ lặp lại cao ±0.015mm cho điện tử & bán dẫn', tier: 'Premium' },
  { modelCode: 'C4-A601S', seriesName: 'C4 Compact 6-Axis', variantLabel: '6 trục · Tầm 600mm · 4kg', deviceId: 'robot-6axis', brandId: 'epson-robots', voltage: '220VAC 1P', protocolOrSignal: 'PROFINET / EtherNet/IP', ipRating: 'IP20', certifications: ['CE', 'UL'], keySpecs: 'Robot 6 trục nhỏ gọn cổ tay mảnh luồn lách trong không gian máy hẹp', tier: 'Premium' },
  { modelCode: 'VT6-L', seriesName: 'VT6 All-in-One', variantLabel: '6 trục · Tầm 920mm · 6kg', deviceId: 'robot-6axis', brandId: 'epson-robots', voltage: '220VAC 1P', protocolOrSignal: 'EtherNet/IP / TCP', ipRating: 'IP40', certifications: ['CE', 'UL'], keySpecs: 'Robot 6 trục tích hợp bộ điều khiển trong đế, chuyên gắp đặt & kiểm tra', tier: 'Premium' },

  // PATLITE (5)
  { modelCode: 'LR6-302WJBW-RYG', seriesName: 'LR6 Series', variantLabel: 'Ø60 · 3 tầng Đỏ/Vàng/Xanh · 24V', deviceId: 'stack-light', brandId: 'patlite', voltage: '24VDC', protocolOrSignal: 'DO 24VDC', ipRating: 'IP65', certifications: ['CE', 'UL', 'IP65'], keySpecs: 'Đèn tháp Andon 3 tầng kèm còi 88dB, độ sáng LED đều 360° chống bụi nước', tier: 'Premium' },
  { modelCode: 'LA6-5DTNWB-POE', seriesName: 'LA6-POE', variantLabel: 'Ø60 · 5 tầng RGB · PoE LAN', deviceId: 'stack-light', brandId: 'patlite', voltage: 'PoE 48VDC', protocolOrSignal: 'Modbus TCP / HTTP', ipRating: 'IP65', certifications: ['CE', 'UL', 'PoE'], keySpecs: 'Đèn tháp thông minh lập trình 21 màu trực tiếp qua mạng Ethernet PoE', tier: 'Premium' },
  { modelCode: 'NHP-3FB2-RYG', seriesName: 'NH Series', variantLabel: 'Đèn báo mạng · SNMP/Modbus', deviceId: 'stack-light', brandId: 'patlite', voltage: '24VDC', protocolOrSignal: 'Modbus TCP / SNMP', ipRating: 'IP20', certifications: ['CE', 'UL'], keySpecs: 'Đèn tháp cảnh báo tích hợp cổng LAN cho phòng server & giám sát nhà máy', tier: 'Premium' },
  { modelCode: 'LME-302FBW-RYG', seriesName: 'LME Series', variantLabel: 'Ø60 · 3 tầng + Còi · IP65', deviceId: 'stack-light', brandId: 'patlite', voltage: '24VDC', protocolOrSignal: 'DO 24VDC', ipRating: 'IP65', certifications: ['CE', 'UL'], keySpecs: 'Đèn tháp kinh tế chuẩn công nghiệp Nhật cho tủ máy CNC & dây chuyền', tier: 'Standard' },
  { modelCode: 'WD-Z2', seriesName: 'AirGRID Wireless', variantLabel: 'Wireless Andon Gateway', deviceId: 'iiot-gateway', brandId: 'patlite', voltage: '24VDC', protocolOrSignal: 'Modbus TCP / MQTT', ipRating: 'IP20', certifications: ['CE', 'FCC'], keySpecs: 'Gateway thu thập tín hiệu OEE không dây từ đèn tháp Andon lên MES/Cloud', tier: 'Premium' },

  // Advantech (6)
  { modelCode: 'UNO-2484G', seriesName: 'UNO-2000', variantLabel: 'Core i5 · Fanless · 4×GbE', deviceId: 'industrial-pc', brandId: 'advantech', voltage: '10–36VDC', protocolOrSignal: 'OPC UA / EtherCAT', ipRating: 'IP40', certifications: ['CE', 'UL'], keySpecs: 'Máy tính công nghiệp không quạt chịu nhiệt -20..60°C chạy SCADA/Vision', tier: 'Standard' },
  { modelCode: 'ADAM-6050-D', seriesName: 'ADAM-6000', variantLabel: '12DI / 6DO · Modbus TCP / MQTT', deviceId: 'remote-io', brandId: 'advantech', voltage: '10–30VDC', protocolOrSignal: 'Modbus TCP / MQTT', ipRating: 'IP20', certifications: ['CE', 'UL'], keySpecs: 'Module I/O Ethernet phân tán hỗ trợ peer-to-peer & đẩy thẳng MQTT', tier: 'Standard' },
  { modelCode: 'ECU-1251', seriesName: 'ECU-1000', variantLabel: 'Edge Gateway · 4×RS485 · MQTT', deviceId: 'iiot-gateway', brandId: 'advantech', voltage: '10–30VDC', protocolOrSignal: 'Modbus / OPC UA / MQTT', ipRating: 'IP20', certifications: ['CE', 'UL'], keySpecs: 'Edge IIoT Gateway thu thập PLC đa hãng lên AWS/Azure/SCADA', tier: 'Standard' },
  { modelCode: 'EKI-2706G-2FPI', seriesName: 'EKI-2000', variantLabel: '4×PoE+ GbE + 2×SFP Fiber', deviceId: 'poe-switch', brandId: 'advantech', voltage: '48–57VDC', protocolOrSignal: 'Ethernet PoE+', ipRating: 'IP30', certifications: ['CE', 'UL'], keySpecs: 'Switch PoE+ công nghiệp cấp nguồn camera IP & 2 cổng quang uplink', tier: 'Standard' },
  { modelCode: 'IMC-350I-M-SC', seriesName: 'IMC-350I', variantLabel: '100Mbps · Multi-mode SC · DIN', deviceId: 'fiber-media-converter', brandId: 'advantech', voltage: '12–48VDC', protocolOrSignal: 'Fiber Optic', ipRating: 'IP30', certifications: ['CE', 'UL'], keySpecs: 'Bộ chuyển đổi quang–điện công nghiệp chịu nhiệt rộng -40..75°C', tier: 'Standard' },
  { modelCode: 'EKI-1242PNMS', seriesName: 'EKI-1242', variantLabel: 'PROFINET ↔ Modbus TCP/RTU', deviceId: 'fieldbus-converter', brandId: 'advantech', voltage: '12–48VDC', protocolOrSignal: 'PROFINET / Modbus', ipRating: 'IP30', certifications: ['CE', 'UL', 'PROFINET'], keySpecs: 'Gateway chuyển đổi 2 chiều PROFINET với thiết bị Modbus RTU/TCP', tier: 'Standard' },

  // Hanyoung Nux (6)
  { modelCode: 'AX4-1A', seriesName: 'AX Series', variantLabel: '48×48mm · Relay+SSR · 100–240V', deviceId: 'pid-controller', brandId: 'hanyoung-nux', voltage: '100–240VAC', protocolOrSignal: 'TC / RTD → Relay/SSR', ipRating: 'IP66 (mặt)', certifications: ['CE', 'KC'], keySpecs: 'Bộ điều khiển nhiệt độ PID Auto-tune kinh tế cực kỳ phổ biến tủ nhiệt', tier: 'Economy' },
  { modelCode: 'VX4-UMNA-A1', seriesName: 'VX Series', variantLabel: '48×48mm · 4–20mA · RS485', deviceId: 'pid-controller', brandId: 'hanyoung-nux', voltage: '100–240VAC', protocolOrSignal: '4–20mA / Modbus RTU', ipRating: 'IP66 (mặt)', certifications: ['CE', 'KC', 'UL'], keySpecs: 'Bộ điều khiển PID LCD độ chính xác 0.3% có truyền thông Modbus RTU', tier: 'Economy' },
  { modelCode: 'T48N-03A', seriesName: 'T48N', variantLabel: '48×48mm · Đa dải thời gian', deviceId: 'timer-relay', brandId: 'hanyoung-nux', voltage: '100–240VAC', protocolOrSignal: 'DO Relay 5A', ipRating: 'IP40 (mặt)', certifications: ['CE', 'KC'], keySpecs: 'Rơ-le thời gian analog mặt tủ 0.01s–100h, lắp đế 8/11 chân thông dụng', tier: 'Economy' },
  { modelCode: 'HSR-2SLD402Z', seriesName: 'HSR Series', variantLabel: '1P · 40A · Zero-Cross · 24VDC', deviceId: 'ssr', brandId: 'hanyoung-nux', voltage: '4–32VDC → 480VAC', protocolOrSignal: 'DC-AC', ipRating: 'IP20', certifications: ['CE', 'KC'], keySpecs: 'Rơ-le bán dẫn SSR 1 pha 40A giá tốt cho máy ép nhựa & lò sấy', tier: 'Economy' },
  { modelCode: 'HY-VR-5K', seriesName: 'HY-VR', variantLabel: 'Ø22 · 5kΩ · Biến trở mặt tủ', deviceId: 'panel-potentiometer', brandId: 'hanyoung-nux', voltage: '0–10VDC', protocolOrSignal: '0–10V Analog', ipRating: 'IP65', certifications: ['CE'], keySpecs: 'Biến trở xoay gắn cửa tủ 5kΩ chỉnh tần số biến tần 0–50Hz', tier: 'Economy' },
  { modelCode: 'CR-252', seriesName: 'CR Series', variantLabel: 'Ø25 · Nút nhấn phẳng/LED', deviceId: 'pushbuttons-pilots', brandId: 'hanyoung-nux', voltage: '24VDC / 220VAC', protocolOrSignal: 'DI / Indicator', ipRating: 'IP54', certifications: ['CE', 'KC'], keySpecs: 'Nút nhấn & đèn báo mặt tủ bền bỉ giá cạnh tranh cho tủ máy phổ thông', tier: 'Economy' },

  // FATEK (5)
  { modelCode: 'FBs-24MAR2-AC', seriesName: 'FBs Series', variantLabel: '14DI / 10DO Relay · 220VAC', deviceId: 'plc-compact', brandId: 'fatek', voltage: '100–240VAC', protocolOrSignal: 'Modbus RTU', ipRating: 'IP20', certifications: ['CE', 'UL'], keySpecs: 'PLC compact kinh điển máy đóng gói, hỗ trợ 4 trục đếm xung tốc độ cao', tier: 'Economy' },
  { modelCode: 'FBs-32MCT2-AC', seriesName: 'FBs Series', variantLabel: '20DI / 12DO Trans · 200kHz', deviceId: 'plc-compact', brandId: 'fatek', voltage: '100–240VAC', protocolOrSignal: 'Modbus RTU', ipRating: 'IP20', certifications: ['CE', 'UL'], keySpecs: 'PLC phát xung transistor 200kHz điều khiển servo/stepper giá tối ưu', tier: 'Economy' },
  { modelCode: 'FBs-60MAT2-AC', seriesName: 'FBs Series', variantLabel: '36DI / 24DO · Mở rộng 256 I/O', deviceId: 'plc-modular', brandId: 'fatek', voltage: '100–240VAC', protocolOrSignal: 'Modbus RTU/TCP', ipRating: 'IP20', certifications: ['CE', 'UL'], keySpecs: 'Bộ PLC mở rộng nhiều module analog, nhiệt độ & Ethernet TCP/IP', tier: 'Economy' },
  { modelCode: 'B1-24MT2-D24', seriesName: 'B1 Series', variantLabel: '14DI / 10DO Trans · 24VDC', deviceId: 'plc-compact', brandId: 'fatek', voltage: '24VDC', protocolOrSignal: 'Modbus RTU', ipRating: 'IP20', certifications: ['CE'], keySpecs: 'PLC siêu gọn nguồn 24VDC tối ưu chi phí cho máy đơn nhỏ', tier: 'Economy' },
  { modelCode: 'P5070N', seriesName: 'P5 HMI', variantLabel: '7" TFT · Ethernet · RS485', deviceId: 'hmi-panel', brandId: 'fatek', voltage: '24VDC', protocolOrSignal: 'Modbus TCP/RTU', ipRating: 'IP65 (mặt)', certifications: ['CE'], keySpecs: 'Màn hình cảm ứng HMI 7" giao diện sắc nét kết nối trực tiếp FBs/Siemens/Mitsu', tier: 'Economy' },

  // === 3. BOOST 11 EXISTING THIN BRANDS (< 5 models -> >= 6 models) ===
  // Pro-face (+4)
  { modelCode: 'PFXGP4401WADW', seriesName: 'GP4000W', variantLabel: '7" Wide · 24VDC · Ethernet', deviceId: 'hmi-panel', brandId: 'pro-face', voltage: '24VDC', protocolOrSignal: 'Modbus TCP / EtherNet/IP', ipRating: 'IP65F', certifications: ['CE', 'UL'], keySpecs: 'HMI 7" rộng phổ biến trong nhà máy Nhật, hỗ trợ driver hơn 100 hãng PLC', tier: 'Standard' },
  { modelCode: 'PFXGP4501TAA', seriesName: 'GP4000', variantLabel: '10.4" TFT · 100–240VAC', deviceId: 'hmi-panel', brandId: 'pro-face', voltage: '100–240VAC', protocolOrSignal: 'Modbus / CC-Link', ipRating: 'IP65F', certifications: ['CE', 'UL'], keySpecs: 'HMI 10.4" bền bỉ thay thế dễ dàng các dòng GP2000/GP3000 đời cũ', tier: 'Standard' },
  { modelCode: 'PFXST6500WAD', seriesName: 'ST6000', variantLabel: '10.1" Wide · 16M màu · 24VDC', deviceId: 'hmi-panel', brandId: 'pro-face', voltage: '24VDC', protocolOrSignal: 'PROFINET / OPC UA', ipRating: 'IP65F', certifications: ['CE', 'UL'], keySpecs: 'HMI cơ bản thế hệ mới màn hình sắc nét, kết nối kép Ethernet', tier: 'Standard' },
  { modelCode: 'PFXSP5B10', seriesName: 'SP5000', variantLabel: 'Open Box · Smart Portal', deviceId: 'hmi-panel', brandId: 'pro-face', voltage: '24VDC', protocolOrSignal: 'OPC UA / MQTT', ipRating: 'IP65F', certifications: ['CE', 'UL'], keySpecs: 'Module xử lý HMI SP5000 cao cấp kết hợp màn hình rời modular', tier: 'Premium' },

  // B&R Automation (+4)
  { modelCode: 'X20CP1584', seriesName: 'X20 System', variantLabel: 'CPU Atom · POWERLINK · ETH', deviceId: 'plc-modular', brandId: 'br-automation', voltage: '24VDC', protocolOrSignal: 'POWERLINK / Modbus', ipRating: 'IP20', certifications: ['CE', 'UL'], keySpecs: 'PLC hiệu năng cao hệ X20 chu kỳ quét siêu nhanh cho máy bao bì/nhựa', tier: 'Premium' },
  { modelCode: '8EI8X8MWD10.0100-1', seriesName: 'ACOPOS P3', variantLabel: '3-Axis Servo Drive · 400V', deviceId: 'servo-drive', brandId: 'br-automation', voltage: '400VAC 3P', protocolOrSignal: 'POWERLINK / openSAFETY', ipRating: 'IP20', certifications: ['CE', 'UL', 'SIL 3'], keySpecs: 'Servo drive 3 trục trong 1 thân cực gọn chu kỳ dòng 50μs', tier: 'Premium' },
  { modelCode: '5AP1120.101E-000', seriesName: 'Automation Panel 1000', variantLabel: '10.1" Multi-touch · IP65', deviceId: 'hmi-panel', brandId: 'br-automation', voltage: '24VDC', protocolOrSignal: 'SDL / DisplayPort', ipRating: 'IP65 (mặt)', certifications: ['CE', 'UL'], keySpecs: 'Màn hình cảm ứng đa điểm kính cường lực mặt phẳng không viền', tier: 'Premium' },
  { modelCode: 'ACOPOStrak 8F1I01', seriesName: 'ACOPOStrak', variantLabel: 'Linear Track Shuttle Module', deviceId: 'linear-shuttle', brandId: 'br-automation', voltage: '24VDC / DC Bus', protocolOrSignal: 'POWERLINK', ipRating: 'IP65', certifications: ['CE', 'UL'], keySpecs: 'Hệ băng từ thông minh chuyển làn tốc độ cao cho dây chuyền chiết rót', tier: 'Premium' },

  // Parker (+4)
  { modelCode: '10G-42-0055-BF', seriesName: 'AC10 Drive', variantLabel: '2.2kW · 3P 400V · IP20', deviceId: 'vfd', brandId: 'parker', voltage: '380–480VAC 3P', protocolOrSignal: 'Modbus RTU', ipRating: 'IP20', certifications: ['CE', 'UL'], keySpecs: 'Biến tần compact Parker điều khiển động cơ cảm ứng & PM sensorless', tier: 'Standard' },
  { modelCode: 'D1VW020BNJW', seriesName: 'D1VW Series', variantLabel: '4/2 · NG6 CETOP 3 · 24VDC', deviceId: 'hydraulic-valve', brandId: 'parker', voltage: '24VDC', protocolOrSignal: 'DO 24VDC', ipRating: 'IP65', certifications: ['CE', 'ISO 4401'], keySpecs: 'Van đảo chiều thủy lực chuẩn CETOP 3 lưu lượng tối đa 80 l/min', tier: 'Premium' },
  { modelCode: 'P32EA14EGMBNGP', seriesName: 'P32 Global FRL', variantLabel: 'Bộ lọc+Điều áp · G1/2', deviceId: 'frl-unit', brandId: 'parker', voltage: 'Pneumatic', protocolOrSignal: '0–16 bar', ipRating: 'IP65', certifications: ['CE'], keySpecs: 'Cụm FRL module hóa lưu lượng lớn gắn đồng hồ áp suất mặt trước', tier: 'Standard' },
  { modelCode: 'ETH050M05A1B', seriesName: 'ETH Electro Cylinder', variantLabel: 'Vít me bi · Tải 9.3kN · ISO', deviceId: 'electric-actuator', brandId: 'parker', voltage: 'Servo Coupled', protocolOrSignal: 'Servo Feedback', ipRating: 'IP54', certifications: ['CE'], keySpecs: 'Xi-lanh điện thay thế thủy lực/khí nén độ chính xác vị trí cao', tier: 'Premium' },

  // HARTING (+3)
  { modelCode: 'Han 16B-HBM-SL', seriesName: 'Han B Industrial', variantLabel: 'Đầu nối nặng 16 cực · IP65', deviceId: 'terminal-block', brandId: 'harting', voltage: '500VAC / 16A', protocolOrSignal: 'Power / Signal', ipRating: 'IP65', certifications: ['CE', 'UL', 'IEC 61984'], keySpecs: 'Vỏ giắc nối công nghiệp nặng Han 16B tháo lắp nhanh mô-đun máy', tier: 'Premium' },
  { modelCode: 'Ha-VIS eCon 2080B-A', seriesName: 'Ha-VIS eCon 2000', variantLabel: '8×FE RJ45 · Unmanaged · DIN', deviceId: 'unmanaged-switch', brandId: 'harting', voltage: '24VDC', protocolOrSignal: 'Ethernet 100M', ipRating: 'IP30', certifications: ['CE', 'UL'], keySpecs: 'Switch Ethernet công nghiệp không quản lý siêu phẳng gắn thanh DIN', tier: 'Premium' },
  { modelCode: 'Ha-VIS eCon 3080B-A-P', seriesName: 'Ha-VIS eCon 3000', variantLabel: '8×PoE+ · DIN-rail · IP30', deviceId: 'poe-switch', brandId: 'harting', voltage: '48VDC', protocolOrSignal: 'Ethernet PoE+', ipRating: 'IP30', certifications: ['CE', 'UL'], keySpecs: 'Switch PoE+ công nghiệp cấp nguồn camera vision & cảm biến Ethernet', tier: 'Premium' },

  // Red Lion (+4)
  { modelCode: 'DA30D0F000000000', seriesName: 'FlexEdge DA30D', variantLabel: 'Protocol Gateway · 300+ driver', deviceId: 'fieldbus-converter', brandId: 'red-lion', voltage: '12–24VDC', protocolOrSignal: 'Modbus / PROFINET / OPC UA', ipRating: 'IP30', certifications: ['CE', 'UL'], keySpecs: 'Gateway chuyển đổi giao thức hơn 300 dòng PLC hãng khác nhau', tier: 'Premium' },
  { modelCode: 'CR3000-07000-00420', seriesName: 'CR3000 HMI', variantLabel: '7" TFT · Crimson 3.2 · 24VDC', deviceId: 'hmi-panel', brandId: 'red-lion', voltage: '10–30VDC', protocolOrSignal: 'OPC UA / Modbus / EIP', ipRating: 'IP66 (mặt)', certifications: ['CE', 'UL', 'Class I Div 2'], keySpecs: 'HMI công nghiệp đa giao thức tích hợp web server & data logger', tier: 'Premium' },
  { modelCode: 'NT24K-8TX', seriesName: 'N-Tron NT24k', variantLabel: '8×GbE RJ45 · Managed · DIN', deviceId: 'industrial-switch', brandId: 'red-lion', voltage: '10–49VDC', protocolOrSignal: 'Ethernet / EtherNet/IP', ipRating: 'IP30', certifications: ['CE', 'UL', 'ATEX'], keySpecs: 'Switch quản lý Gigabit bền bỉ chịu nhiệt -40..85°C hỗ trợ ring dự phòng', tier: 'Premium' },
  { modelCode: 'DA70A0F000000000', seriesName: 'FlexEdge DA70A', variantLabel: 'IIoT Edge · MQTT / Sparkplug', deviceId: 'iiot-gateway', brandId: 'red-lion', voltage: '12–24VDC', protocolOrSignal: 'OPC UA / MQTT', ipRating: 'IP30', certifications: ['CE', 'UL'], keySpecs: 'Nền tảng IIoT Edge module hóa kết nối OT nhà máy thẳng lên Cloud', tier: 'Premium' },

  // Azbil (+4)
  { modelCode: 'SDC35', seriesName: 'DigitroniK SDC35', variantLabel: '96×96mm · PID · 4–20mA / RS485', deviceId: 'pid-controller', brandId: 'azbil', voltage: '100–240VAC', protocolOrSignal: '4–20mA / Modbus', ipRating: 'IP65 (mặt)', certifications: ['CE', 'UL', 'JIS'], keySpecs: 'Bộ điều khiển nhiệt độ PID chuẩn Nhật độ chính xác ±0.1% cho lò công nghiệp', tier: 'Premium' },
  { modelCode: 'GTX71D', seriesName: 'Smart GTX', variantLabel: 'DP · 4–20mA + HART · SIL 2', deviceId: 'dp-transmitter', brandId: 'azbil', voltage: '12.5–45VDC', protocolOrSignal: '4–20mA / HART', ipRating: 'IP67', certifications: ['CE', 'ATEX', 'SIL 2', 'HART'], keySpecs: 'Bộ truyền chênh áp áp suất quá trình chính xác ±0.04% nhà máy hóa dầu', tier: 'Premium' },
  { modelCode: 'AVP300-HSD3A', seriesName: 'Smart Positioner AVP300', variantLabel: '4–20mA + HART · Auto-cal', deviceId: 'control-valve', brandId: 'azbil', voltage: 'Loop 4–20mA', protocolOrSignal: '4–20mA / HART', ipRating: 'IP66', certifications: ['CE', 'ATEX', 'HART'], keySpecs: 'Bộ định vị van khí nén thông minh tự cân chỉnh Auto-setup một chạm', tier: 'Premium' },
  { modelCode: 'HP7-A11', seriesName: 'HP7 Series', variantLabel: 'Quang phản xạ · 2m · NPN', deviceId: 'photo-sensor', brandId: 'azbil', voltage: '12–24VDC', protocolOrSignal: 'NPN', ipRating: 'IP67', certifications: ['CE', 'UL'], keySpecs: 'Cảm biến quang nhỏ gọn chống nhiễu tốt cho máy lắp ráp & đóng gói', tier: 'Standard' },

  // Cognex (+3)
  { modelCode: 'DM280X', seriesName: 'DataMan 280', variantLabel: '1D/2D DPM · AI · IP67', deviceId: 'vision-camera', brandId: 'cognex', voltage: '24VDC / PoE', protocolOrSignal: 'PROFINET / EtherNet/IP', ipRating: 'IP67', certifications: ['CE', 'UL'], keySpecs: 'Đầu đọc mã vạch/QR khắc laser DPM tốc độ cao tích hợp đèn phân cực', tier: 'Premium' },
  { modelCode: 'IS2801M', seriesName: 'In-Sight 2800', variantLabel: 'Smart Camera AI · Edge Learn', deviceId: 'vision-camera', brandId: 'cognex', voltage: '24VDC / PoE', protocolOrSignal: 'PROFINET / EtherNet/IP', ipRating: 'IP67', certifications: ['CE', 'UL'], keySpecs: 'Camera thị giác máy kiểm tra lỗi ngoại quan & phân loại bằng AI nhanh', tier: 'Premium' },
  { modelCode: 'IS3805C', seriesName: 'In-Sight 3800', variantLabel: '5MP Color · High-Speed AI', deviceId: 'vision-camera', brandId: 'cognex', voltage: '24VDC', protocolOrSignal: 'PROFINET / EtherNet/IP', ipRating: 'IP67', certifications: ['CE', 'UL'], keySpecs: 'Camera vision màu 5MP xử lý nhanh gấp đôi cho dây chuyền đóng gói', tier: 'Premium' },

  // Murrelektronik (+3)
  { modelCode: '85402 Emparro 24V/10A', seriesName: 'Emparro', variantLabel: '24VDC · 10A · 240W · DIN', deviceId: 'psu-24v', brandId: 'murrelektronik', voltage: '100–240VAC → 24VDC', protocolOrSignal: '24VDC / DC-OK', ipRating: 'IP20', certifications: ['CE', 'UL'], keySpecs: 'Nguồn DIN-rail hiệu suất 95% dự phòng tải tăng cường Power Boost 150%', tier: 'Premium' },
  { modelCode: '55510 MVK Pro IO-Link', seriesName: 'MVK Pro', variantLabel: '8×IO-Link · PROFINET · IP67', deviceId: 'io-link-master', brandId: 'murrelektronik', voltage: '24VDC', protocolOrSignal: 'PROFINET / IO-Link', ipRating: 'IP67', certifications: ['CE', 'UL', 'IO-Link', 'PROFINET'], keySpecs: 'IO-Link Master gắn trực tiếp trên máy không cần tủ điện IP67', tier: 'Premium' },
  { modelCode: '56601 Cube67', seriesName: 'Cube67', variantLabel: 'Remote I/O · IP67 · M12', deviceId: 'remote-io', brandId: 'murrelektronik', voltage: '24VDC', protocolOrSignal: 'PROFINET / EtherCAT', ipRating: 'IP67', certifications: ['CE', 'UL'], keySpecs: 'Hệ Remote I/O fieldbus cáp đơn truyền đồng thời nguồn & dữ liệu máy', tier: 'Premium' },

  // Hirschmann (+3)
  { modelCode: 'BRS20-08009999', seriesName: 'BOBCAT BRS20', variantLabel: '8×FE RJ45 · Managed · TSN', deviceId: 'industrial-switch', brandId: 'hirschmann', voltage: '12–24VDC', protocolOrSignal: 'Ethernet / PROFINET', ipRating: 'IP30', certifications: ['CE', 'UL', 'PROFINET'], keySpecs: 'Switch quản lý thế hệ mới hỗ trợ TSN & bảo mật lớp 2 chuẩn OT', tier: 'Premium' },
  { modelCode: 'SPIDER-PL-20-01T1M2', seriesName: 'SPIDER III', variantLabel: '1×RJ45 + 1×MM Fiber SC', deviceId: 'fiber-media-converter', brandId: 'hirschmann', voltage: '12–24VDC', protocolOrSignal: 'Fiber Optic', ipRating: 'IP40', certifications: ['CE', 'UL'], keySpecs: 'Bộ chuyển đổi quang–điện chịu nhiễu công nghiệp lắp thanh DIN', tier: 'Premium' },
  { modelCode: 'SPIDER-SL-20-08T1-POE', seriesName: 'SPIDER III PoE', variantLabel: '8×PoE+ · DIN-rail · -40..70°C', deviceId: 'poe-switch', brandId: 'hirschmann', voltage: '24–48VDC', protocolOrSignal: 'Ethernet PoE+', ipRating: 'IP30', certifications: ['CE', 'UL'], keySpecs: 'Switch PoE+ plug-and-play công nghiệp nhiệt độ mở rộng', tier: 'Premium' },

  // Nidec Control Techniques (+3)
  { modelCode: 'C200-03400073A', seriesName: 'Commander C200', variantLabel: '3kW · 3P 400V · Sensorless', deviceId: 'vfd', brandId: 'nidec', voltage: '380–480VAC 3P', protocolOrSignal: 'Modbus RTU', ipRating: 'IP20', certifications: ['CE', 'UL'], keySpecs: 'Biến tần đa dụng nhỏ gọn dễ cài đặt chỉ với 4 tham số cơ bản', tier: 'Standard' },
  { modelCode: 'M700-04400170A', seriesName: 'Unidrive M700', variantLabel: '7.5kW · 3P 400V · EtherCAT', deviceId: 'vfd', brandId: 'nidec', voltage: '380–480VAC 3P', protocolOrSignal: 'EtherCAT / PROFINET', ipRating: 'IP20', certifications: ['CE', 'UL', 'SIL 3'], keySpecs: 'Biến tần hiệu suất cao vòng kín điều khiển cả motor AC và Servo PM', tier: 'Premium' },
  { modelCode: 'CSX-018-V4-C1', seriesName: 'Digistart CSX', variantLabel: '18A · 7.5kW · Bypass tích hợp', deviceId: 'soft-starter', brandId: 'nidec', voltage: '200–440VAC 3P', protocolOrSignal: 'Modbus RTU', ipRating: 'IP20', certifications: ['CE', 'UL'], keySpecs: 'Khởi động mềm nhỏ gọn tích hợp rơ-le bypass giảm nhiệt trong tủ', tier: 'Standard' },

  // Ashcroft (+3)
  { modelCode: 'T2-7-M02-42-10BR', seriesName: 'T2 Series', variantLabel: '0–10 bar · 4–20mA · G1/4', deviceId: 'pressure-tx', brandId: 'ashcroft', voltage: '9–36VDC', protocolOrSignal: '4–20mA', ipRating: 'IP67', certifications: ['CE', 'UL'], keySpecs: 'Cảm biến áp suất vỏ inox hàn kín chống rung cho thủy lực & máy nén', tier: 'Standard' },
  { modelCode: 'GC52-7-F02-42', seriesName: 'GC52 Differential', variantLabel: 'DP · LCD · 4–20mA · HVAC', deviceId: 'dp-transmitter', brandId: 'ashcroft', voltage: '12–36VDC', protocolOrSignal: '4–20mA', ipRating: 'IP65', certifications: ['CE', 'UL'], keySpecs: 'Cảm biến chênh áp có màn hình LED/LCD chuyên đo lọc khí phòng sạch', tier: 'Standard' },
  { modelCode: '1009SW02L10BR', seriesName: '1009 Duralife', variantLabel: 'Ø63mm · 0–10 bar · Inox Glycerin', deviceId: 'mechanical-pressure-gauge', brandId: 'ashcroft', voltage: 'Cơ khí', protocolOrSignal: 'Bourdon Tube', ipRating: 'IP65', certifications: ['ASME B40.100', 'CE'], keySpecs: 'Đồng hồ áp suất cơ mặt 63mm điền dầu glycerin chống rung chuẩn Mỹ', tier: 'Standard' },

  // === 4. BOOST REMAINING LOW-COUNT DEVICES (< 5 models -> >= 6 models) ===
  { modelCode: 'P2HZ X1 774340', seriesName: 'P2HZ Series', variantLabel: 'Nhấn 2 tay · Type IIIC · 24VDC', deviceId: 'two-hand-control', brandId: 'pilz', voltage: '24VDC', protocolOrSignal: 'Dual NO/NC', ipRating: 'IP20', certifications: ['CE', 'UL', 'PL e', 'SIL 3'], keySpecs: 'Bộ giám sát nút nhấn 2 tay an toàn chuẩn EN ISO 13851 cho máy dập', tier: 'Premium' },
  { modelCode: 'M22-ZHT', seriesName: 'RMQ-Titan', variantLabel: 'Hộp nhấn 2 tay · Đã khoan 3 lỗ', deviceId: 'two-hand-control', brandId: 'eaton', voltage: '24VDC', protocolOrSignal: 'DI Safety', ipRating: 'IP65', certifications: ['CE', 'UL'], keySpecs: 'Vỏ bàn điều khiển nhấn 2 tay kèm vành che chống tác động nhầm', tier: 'Standard' },

  { modelCode: 'TG56', seriesName: 'FLIR TG', variantLabel: 'IR Pyrometer · -30..650°C', deviceId: 'ir-pyrometer', brandId: 'flir', voltage: 'Pin AA', protocolOrSignal: 'LCD / Laser', ipRating: 'IP20', certifications: ['CE'], keySpecs: 'Súng đo nhiệt độ hồng ngoại cầm tay tỷ lệ quang học 24:1', tier: 'Standard' },
  { modelCode: '568', seriesName: 'Fluke 568', variantLabel: 'IR + K-Type · -40..800°C', deviceId: 'ir-pyrometer', brandId: 'fluke', voltage: 'Pin AA / USB', protocolOrSignal: 'USB Log', ipRating: 'IP20', certifications: ['CE', 'CSA'], keySpecs: 'Nhiệt kế hồng ngoại công nghiệp 50:1 kèm ngõ cắm đầu dò loại K', tier: 'Premium' },
  { modelCode: 'FT-H30', seriesName: 'FT Series', variantLabel: 'Inline IR · 0..500°C · 4–20mA', deviceId: 'ir-pyrometer', brandId: 'keyence', voltage: '12–24VDC', protocolOrSignal: '4–20mA / PNP', ipRating: 'IP67', certifications: ['CE', 'UL'], keySpecs: 'Đầu đo nhiệt hồng ngoại lắp cố định không tiếp xúc tốc độ 100ms', tier: 'Premium' },

  { modelCode: 'DMT143', seriesName: 'DRYCAP DMT143', variantLabel: 'Điểm sương -70..+60°C · G1/2', deviceId: 'dew-point-sensor', brandId: 'vaisala', voltage: '12–28VDC', protocolOrSignal: '4–20mA / RS485', ipRating: 'IP66', certifications: ['CE'], keySpecs: 'Cảm biến điểm sương khí nén nhỏ gọn tích hợp tự hiệu chuẩn DRYCAP', tier: 'Premium' },
  { modelCode: 'DMT152', seriesName: 'DRYCAP DMT152', variantLabel: 'Điểm sương cực thấp -80°C', deviceId: 'dew-point-sensor', brandId: 'vaisala', voltage: '18–28VDC', protocolOrSignal: '4–20mA / RS485', ipRating: 'IP65', certifications: ['CE'], keySpecs: 'Đầu dò điểm sương siêu khô chuyên dụng cho máy sấy hạt nhựa & bán dẫn', tier: 'Premium' },
  { modelCode: 'DP2200', seriesName: 'DP Series', variantLabel: 'Khí nén · 4–20mA · IO-Link', deviceId: 'dew-point-sensor', brandId: 'ifm', voltage: '18–30VDC', protocolOrSignal: '4–20mA / IO-Link', ipRating: 'IP65', certifications: ['CE', 'UL', 'IO-Link'], keySpecs: 'Cảm biến đo điểm sương & nhiệt độ khí nén trực tuyến cho máy sấy lạnh', tier: 'Standard' },

  { modelCode: 'SR3B261BD', seriesName: 'Zelio Logic', variantLabel: '16DI / 10DO · 24VDC · LCD', deviceId: 'smart-relay', brandId: 'schneider', voltage: '24VDC', protocolOrSignal: 'Modbus / Ladder', ipRating: 'IP20', certifications: ['CE', 'UL'], keySpecs: 'Rơ-le lập trình mini 26 I/O màn hình LCD lập trình FBD/Ladder', tier: 'Standard' },
  { modelCode: 'EASY-E4-DC-12TC1', seriesName: 'easyE4', variantLabel: '8DI / 4DO Trans · Ethernet', deviceId: 'smart-relay', brandId: 'eaton', voltage: '24VDC', protocolOrSignal: 'Modbus TCP', ipRating: 'IP20', certifications: ['CE', 'UL'], keySpecs: 'Smart relay thế hệ mới tích hợp Ethernet & lập trình ST/Ladder/FBD', tier: 'Standard' },
  { modelCode: 'FL1F-H12RCE', seriesName: 'SmartAXIS Lite', variantLabel: '8DI / 4DO Relay · 100–240V', deviceId: 'smart-relay', brandId: 'idec', voltage: '100–240VAC', protocolOrSignal: 'Modbus TCP', ipRating: 'IP20', certifications: ['CE', 'UL'], keySpecs: 'Rơ-le lập trình tích hợp Ethernet & khe thẻ nhớ MicroSD', tier: 'Standard' },

  { modelCode: 'XB4BD912R4K7', seriesName: 'Harmony XB4', variantLabel: 'Ø22 · 4.7kΩ · IP66 Kim loại', deviceId: 'panel-potentiometer', brandId: 'schneider', voltage: '0–10VDC', protocolOrSignal: '0–10V Analog', ipRating: 'IP66 / IP69K', certifications: ['CE', 'UL'], keySpecs: 'Biến trở xoay kim loại Ø22 chỉnh tốc độ biến tần gắn mặt tủ', tier: 'Standard' },
  { modelCode: 'M22-R4K7', seriesName: 'RMQ-Titan', variantLabel: 'Ø22 · 4.7kΩ · IP66', deviceId: 'panel-potentiometer', brandId: 'eaton', voltage: '0–10VDC', protocolOrSignal: '0–10V Analog', ipRating: 'IP66', certifications: ['CE', 'UL'], keySpecs: 'Biến trở mặt tủ nguyên khối Ø22 có thang chia 0–100% rõ nét', tier: 'Standard' },
  { modelCode: 'ARN4-5K', seriesName: 'ARN Series', variantLabel: 'Ø22 · 5kΩ · IP65', deviceId: 'panel-potentiometer', brandId: 'idec', voltage: '0–10VDC', protocolOrSignal: '0–10V Analog', ipRating: 'IP65', certifications: ['CE', 'UL'], keySpecs: 'Biến trở xoay công nghiệp Nhật nhỏ gọn cho tủ điều khiển máy', tier: 'Standard' },

  { modelCode: 'IR4056-20', seriesName: 'IR4056', variantLabel: '5 dải 50–1000V · True-RMS', deviceId: 'insulation-tester', brandId: 'hioki', voltage: 'Pin AA', protocolOrSignal: '50–1000VDC Test', ipRating: 'IP40', certifications: ['CE', 'CAT III 600V'], keySpecs: 'Đồng hồ đo cách điện tốc độ cao 0.8s đánh giá nhanh motor & cáp', tier: 'Premium' },
  { modelCode: '1507', seriesName: 'Fluke 1507', variantLabel: '50–1000V · 0.01MΩ–10GΩ · PI/DAR', deviceId: 'insulation-tester', brandId: 'fluke', voltage: 'Pin AA', protocolOrSignal: 'PI / DAR Test', ipRating: 'IP40', certifications: ['CE', 'UL', 'CAT IV 600V'], keySpecs: 'Megohmmeter tiêu chuẩn bảo trì nhà máy hỗ trợ đo PI/DAR tự động', tier: 'Premium' },
];

for (const nm of NEW_BRAND_MODELS) {
  addModel(nm);
}

fs.writeFileSync(GALLERY_PATH, JSON.stringify(gallery, null, 2) + '\n', 'utf8');
fs.writeFileSync(CATALOG_PATH, JSON.stringify(catalog, null, 2) + '\n', 'utf8');

// Final coverage audit
const byBrand = new Map();
for (const b of gallery.brands) byBrand.set(b.id, 0);
const byDev = new Map();
for (const d of gallery.devices) byDev.set(d.id, 0);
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
console.log('Min brand count:', Math.min(...byBrand.values()), '| Min device count:', Math.min(...byDev.values()));
