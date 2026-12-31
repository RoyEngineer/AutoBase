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
    id: 'hikrobot',
    name: 'Hikrobot',
    country: 'Trung Quốc',
    region: 'asia-other',
    headquarters: 'Hàng Châu, Chiết Giang, Trung Quốc',
    standardsFocus: ['CE', 'UL', 'GigE Vision', 'GenICam', 'PROFINET'],
    strengths: ['discrete-sensors', 'robotics-intralogistics'],
    flagshipEcosystem: 'MV-CS / MV-CA Camera · MV-SC Smart Camera · ID3000/ID5000 Barcode · Q3/F4 AMR',
    summary: 'Hãng dẫn đầu Trung Quốc và top đầu thế giới về camera thị giác máy công nghiệp, đầu đọc mã DPM và robot tự hành AMR kho vận.',
    website: 'https://www.hikrobotics.com/',
  },
  {
    id: 'estun',
    name: 'Estun Automation',
    country: 'Trung Quốc',
    region: 'asia-other',
    headquarters: 'Nam Kinh, Giang Tô, Trung Quốc',
    standardsFocus: ['CE', 'ISO 10218', 'EtherCAT', 'PROFINET', 'Modbus'],
    strengths: ['robotics-intralogistics', 'motor-control'],
    flagshipEcosystem: 'ER6 / ER20 / ER50 / ER210 6-Axis · ER3/ER10 SCARA · Delta · ED3L Servo',
    summary: 'Nhà sản xuất robot công nghiệp nội địa số 1 Trung Quốc, nổi bật ở robot hàn, bốc xếp pallet, gia công kim loại và servo đồng bộ.',
    website: 'https://en.estun.com/',
  },
  {
    id: 'dobot',
    name: 'Dobot Robotics',
    country: 'Trung Quốc',
    region: 'asia-other',
    headquarters: 'Thâm Quyến, Trung Quốc',
    standardsFocus: ['CE', 'ISO/TS 15066', 'PL d', 'Modbus TCP', 'PROFINET'],
    strengths: ['robotics-intralogistics'],
    flagshipEcosystem: 'CR3A / CR5A / CR10A / CR20A Cobot · Nova 5 · M1 Pro SCARA · MG400',
    summary: 'Hãng cobot top đầu châu Á với cảm biến an toàn chạm SafeSkin, tốc độ triển khai nhanh cho điện tử, đóng gói và giáo dục.',
    website: 'https://www.dobot-robots.com/',
  },
  {
    id: 'jaka',
    name: 'JAKA Robotics',
    country: 'Trung Quốc',
    region: 'asia-other',
    headquarters: 'Thượng Hải, Trung Quốc',
    standardsFocus: ['CE', 'UL', 'ISO/TS 15066', 'PROFINET', 'EtherNet/IP'],
    strengths: ['robotics-intralogistics'],
    flagshipEcosystem: 'JAKA Zu 3 / Zu 5 / Zu 7 / Zu 12 / Zu 20 · JAKA Pro IP68',
    summary: 'Thương hiệu cobot không dây (lập trình qua tablet) rất phổ biến trong các nhà máy ô tô, điện tử và thực phẩm.',
    website: 'https://www.jakarobotics.com/',
  },
  {
    id: 'aubo',
    name: 'AUBO Robotics',
    country: 'Trung Quốc',
    region: 'asia-other',
    headquarters: 'Bắc Kinh / Thường Châu, Trung Quốc',
    standardsFocus: ['CE', 'UL', 'ISO/TS 15066', 'Modbus TCP', 'PROFINET'],
    strengths: ['robotics-intralogistics'],
    flagshipEcosystem: 'AUBO-i5 / i10 / i16 / i20 · AUBO-E5 / S5 Cobot',
    summary: 'Nhà tiên phong cobot mô-đun tại Trung Quốc với độ ổn định cao, dễ tích hợp ROS và chi phí cạnh tranh với Universal Robots.',
    website: 'https://www.aubo-cobot.com/',
  },
];

let addedBrands = 0;
for (const b of NEW_BRANDS) {
  if (!gallery.brands.some((x) => x.id === b.id)) {
    gallery.brands.push(b);
    addedBrands += 1;
  }
}

const brandMap = new Map(gallery.brands.map((b) => [b.id, b]));

const OFFICIAL_SEARCH = {
  hikrobot: (code) => `https://www.hikrobotics.com/en/search?keyword=${encodeURIComponent(code)}`,
  estun: (code) => `https://en.estun.com/search?q=${encodeURIComponent(code)}`,
  dobot: (code) => `https://www.dobot-robots.com/search?q=${encodeURIComponent(code)}`,
  jaka: (code) => `https://www.jakarobotics.com/search?q=${encodeURIComponent(code)}`,
  aubo: (code) => `https://www.aubo-cobot.com/search?q=${encodeURIComponent(code)}`,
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
  // === Hikrobot (10) ===
  makeModel('hikrobot', 'vision-camera', 'MV-CS050-10GM', 'CS Area Scan', '5.0MP · GigE · Mono · 24fps', '12–24VDC / PoE', 'GigE Vision / GenICam', 'IP30', ['CE', 'FCC', 'UL'], 'Camera công nghiệp cảm biến CMOS Sony IMX264 độ nhiễu cực thấp cho kiểm tra ngoại quan', 'Standard'),
  makeModel('hikrobot', 'vision-camera', 'MV-CA016-10GM', 'CA Area Scan', '1.6MP · GigE · Mono · 60fps', '12–24VDC / PoE', 'GigE Vision / GenICam', 'IP30', ['CE', 'FCC', 'UL'], 'Camera Global Shutter tốc độ cao chụp vật thể chuyển động trên băng tải', 'Compact'),
  makeModel('hikrobot', 'vision-camera', 'MV-CU120-10GM', 'CU High-Res', '12MP · GigE · Mono · 9.6fps', '12–24VDC / PoE', 'GigE Vision / GenICam', 'IP30', ['CE', 'FCC', 'UL'], 'Camera độ phân giải 12MP chuyên kiểm tra bo mạch PCB, màn hình và pin EV', 'Heavy Duty'),
  makeModel('hikrobot', 'vision-camera', 'MV-SC2005M', 'SC2000 Smart', '0.5MP · AI Smart Camera · All-in-One', '24VDC', 'PROFINET / Modbus TCP / Ethernet/IP', 'IP67', ['CE', 'UL'], 'Camera thông minh tích hợp đèn LED, ống kính và thuật toán nhận diện lỗi AI', 'IIoT'),
  makeModel('hikrobot', 'vision-camera', 'MV-ID3016M', 'ID3000 Reader', '1.6MP · Code Reader · DPM', '24VDC', 'PROFINET / EtherNet/IP / TCP', 'IP67', ['CE', 'FCC'], 'Đầu đọc mã vạch 1D/2D & khắc laser DPM tốc độ cao trên kim loại/nhựa', 'Standard'),
  makeModel('hikrobot', 'vision-camera', 'MV-ID5050M', 'ID5000 Reader', '5.0MP · Wide-FOV Barcode', '24VDC', 'PROFINET / EtherNet/IP / Modbus', 'IP67', ['CE', 'FCC', 'UL'], 'Đầu đọc mã vạch trường nhìn rộng đọc cùng lúc hàng chục mã trên thùng carton', 'Heavy Duty'),
  makeModel('hikrobot', 'vision-camera', 'MV-DP2305-04H', 'DP 3D Laser', '3D Laser Profiler · 2048 pts', '24VDC', 'GigE Vision / GenICam', 'IP67', ['CE'], 'Cảm biến quét biên dạng 3D laser kiểm tra độ phẳng, mối hàn và keo dán', 'Heavy Duty'),
  makeModel('hikrobot', 'agv-amr', 'MR-Q3-600D-C', 'AMR Q3 Series', '600kg · Lifting AMR · SLAM', '48VDC LiFePO4', 'Wi-Fi 5G / VDA 5050 / RCS', 'IP20', ['CE', 'ISO 3691-4'], 'Xe tự hành nâng kệ kho hàng 600kg, định vị laser SLAM + đọc QR dưới sàn', 'Standard'),
  makeModel('hikrobot', 'agv-amr', 'MR-Q7-1000D', 'AMR Q7 Series', '1000kg · Heavy Lifting AMR', '48VDC LiFePO4', 'Wi-Fi 5G / VDA 5050 / RCS', 'IP20', ['CE', 'ISO 3691-4'], 'AMR tải nặng 1 tấn phục vụ cấp liệu tự động dây chuyền ô tô & điện tử', 'Heavy Duty'),
  makeModel('hikrobot', 'agv-amr', 'MR-F4-1500', 'AMR F4 Forklift', '1500kg · Autonomous Forklift', '48VDC LiFePO4', 'Wi-Fi 5G / VDA 5050 / RCS', 'IP20', ['CE', 'ISO 3691-4'], 'Xe nâng tự hành pallet 1.5 tấn tích hợp LiDAR an toàn 360° & né vật cản', 'Heavy Duty'),

  // === Estun (9) ===
  makeModel('estun', 'robot-6axis', 'ER8-1450-HW', 'ER Welding', '8kg · 1450mm · Hollow Wrist', '3×380VAC', 'EtherCAT / PROFINET / ArcWeld', 'IP54', ['CE', 'ISO 10218'], 'Robot hàn hồ quang 6 trục cổ tay rỗng giấu cáp hàn chống vướng đồ gá', 'Standard'),
  makeModel('estun', 'robot-6axis', 'ER20-1780', 'ER General', '20kg · 1780mm · 6-Axis', '3×380VAC', 'EtherCAT / PROFINET / Modbus', 'IP54 / IP65 (cổ tay)', ['CE', 'ISO 10218'], 'Robot đa năng 20kg phổ biến nhất cho gắp phôi CNC, bôi keo và lắp ráp', 'Standard'),
  makeModel('estun', 'robot-6axis', 'ER50B-2100', 'ER Heavy', '50kg · 2100mm · Heavy Duty', '3×380VAC', 'EtherCAT / PROFINET / EtherNet/IP', 'IP54 / IP65 (cổ tay)', ['CE', 'ISO 10218'], 'Robot tải trung-nặng 50kg chuyên xếp bao, bốc dỡ khuôn và xử lý vật liệu', 'Heavy Duty'),
  makeModel('estun', 'robot-6axis', 'ER210B-2700', 'ER Palletizing', '210kg · 2700mm · Heavy 6-Axis', '3×380VAC', 'EtherCAT / PROFINET / EtherNet/IP', 'IP54 / IP65 (cổ tay)', ['CE', 'ISO 10218'], 'Robot tải siêu nặng 210kg cho hàn điểm ô tô và xếp pallet công suất lớn', 'Heavy Duty'),
  makeModel('estun', 'robot-scara', 'ER3-400-SR', 'ER SCARA', '3kg · 400mm · 4-Axis High-Speed', '1×220VAC', 'EtherCAT / Modbus TCP', 'IP20', ['CE'], 'Robot SCARA nhỏ gọn chu kỳ 0.36s chuyên lắp ráp điện tử & bắt vít', 'Compact'),
  makeModel('estun', 'robot-scara', 'ER10-800-SR', 'ER SCARA', '10kg · 800mm · 4-Axis', '1×220VAC', 'EtherCAT / PROFINET / Modbus', 'IP20', ['CE'], 'Robot SCARA tải 10kg tầm với xa cho đóng gói pin lithium & thực phẩm', 'Standard'),
  makeModel('estun', 'robot-delta', 'ER3-1100-PD', 'ER Delta', '3kg · Ø1100mm · Pick & Place', '3×380VAC', 'EtherCAT / Vision Tracking', 'IP65 (cánh tay)', ['CE'], 'Robot nhện tốc độ cao đồng bộ băng tải & camera phân loại thực phẩm/dược', 'Heavy Duty'),
  makeModel('estun', 'servo-drive', 'ED3L-04DEA', 'ED3L Servo', '400W · 220V · EtherCAT Servo', '1×220VAC', 'EtherCAT / CoE / STO', 'IP20', ['CE', 'UL'], 'Servo AC đồng bộ hệ sinh thái Estun, 23-bit tuyệt đối, STO an toàn', 'Standard'),
  makeModel('estun', 'servo-drive', 'ED3L-10DEA', 'ED3L Servo', '1.0kW · 220V · EtherCAT Servo', '1×220VAC', 'EtherCAT / CoE / STO', 'IP20', ['CE', 'UL'], 'Servo AC 1kW đáp ứng nhanh chuyên máy ép, đóng gói & trục phụ robot', 'Standard'),

  // === Dobot (8) ===
  makeModel('dobot', 'cobot', 'CR3A', 'CRA Series', '3kg · 620mm · 6-Axis Cobot', '1×100–240VAC', 'Modbus TCP / PROFINET / TCP', 'IP54', ['CE', 'ISO/TS 15066', 'PL d'], 'Cobot 3kg nhỏ gọn lắp ráp chính xác, lặp lại ±0.02mm, an toàn SafeSkin', 'Compact'),
  makeModel('dobot', 'cobot', 'CR5A', 'CRA Series', '5kg · 900mm · 6-Axis Cobot', '1×100–240VAC', 'Modbus TCP / PROFINET / EtherNet/IP', 'IP54', ['CE', 'ISO/TS 15066', 'PL d'], 'Cobot đa dụng 5kg cạnh tranh trực tiếp UR5e, hỗ trợ lập trình kéo thả', 'Safety'),
  makeModel('dobot', 'cobot', 'CR10A', 'CRA Series', '10kg · 1300mm · 6-Axis Cobot', '1×100–240VAC', 'Modbus TCP / PROFINET / EtherNet/IP', 'IP54', ['CE', 'ISO/TS 15066', 'PL d'], 'Cobot 10kg tầm với dài 1.3m cho cấp phôi máy CNC & xếp thùng carton', 'Safety'),
  makeModel('dobot', 'cobot', 'CR16A', 'CRA Series', '16kg · 1000mm · 6-Axis Cobot', '1×100–240VAC', 'Modbus TCP / PROFINET / EtherNet/IP', 'IP54', ['CE', 'ISO/TS 15066', 'PL d'], 'Cobot tải cao 16kg chuyên bốc dỡ chi tiết kim loại và dán keo tự động', 'Safety'),
  makeModel('dobot', 'cobot', 'CR20A', 'CRA Series', '20kg · 1700mm · Palletizing Cobot', '1×100–240VAC', 'Modbus TCP / PROFINET / EtherNet/IP', 'IP54', ['CE', 'ISO/TS 15066', 'PL d'], 'Cobot tải nặng tầm với 1.7m tối ưu cho trạm xếp pallet cuối chuyền', 'Heavy Duty'),
  makeModel('dobot', 'cobot', 'Nova 5', 'Nova Series', '5kg · 850mm · Lightweight Cobot', '48VDC', 'Modbus TCP / App Wireless', 'IP54', ['CE', 'ISO/TS 15066'], 'Cobot siêu nhẹ thiết kế thẩm mỹ cho thương mại, pha chế và kiểm tra nhẹ', 'Compact'),
  makeModel('dobot', 'robot-scara', 'M1 Pro', 'M1 Pro SCARA', '1.5kg · 400mm · Desktop SCARA', '48VDC', 'Modbus TCP / Ethernet / IO', 'IP20', ['CE'], 'Robot SCARA để bàn chi phí thấp cho kiểm tra linh kiện, phân loại & hàn thiếc', 'Compact'),
  makeModel('dobot', 'robot-6axis', 'MG400', 'MG400 Desktop', '0.75kg · 440mm · Desktop Arm', '48VDC', 'Modbus TCP / Python / Lua', 'IP20', ['CE'], 'Cánh tay robot để bàn cực gọn cho thử nghiệm phòng lab, SME và lắp ráp vi mô', 'Compact'),

  // === JAKA (7) ===
  makeModel('jaka', 'cobot', 'JAKA Zu 3', 'Zu Series', '3kg · 626mm · Wireless Cobot', '48VDC', 'Modbus TCP / PROFINET / EtherNet/IP', 'IP54', ['CE', 'UL', 'ISO/TS 15066'], 'Cobot 3kg lập trình không dây qua máy tính bảng, gọn nhẹ cho điện tử', 'Compact'),
  makeModel('jaka', 'cobot', 'JAKA Zu 5', 'Zu Series', '5kg · 954mm · Wireless Cobot', '48VDC', 'Modbus TCP / PROFINET / EtherNet/IP', 'IP54', ['CE', 'UL', 'ISO/TS 15066'], 'Cobot chủ lực 5kg của JAKA, lặp lại ±0.02mm, tích hợp sẵn camera tùy chọn', 'Safety'),
  makeModel('jaka', 'cobot', 'JAKA Zu 7', 'Zu Series', '7kg · 819mm · Wireless Cobot', '48VDC', 'Modbus TCP / PROFINET / EtherNet/IP', 'IP54', ['CE', 'UL', 'ISO/TS 15066'], 'Cobot tải 7kg tầm gọn độ cứng vững cao cho máy CNC và bắt vít chính xác', 'Safety'),
  makeModel('jaka', 'cobot', 'JAKA Zu 12', 'Zu Series', '12kg · 1327mm · Wireless Cobot', '48VDC', 'Modbus TCP / PROFINET / EtherNet/IP', 'IP54', ['CE', 'UL', 'ISO/TS 15066'], 'Cobot 12kg tầm với 1.33m phù hợp cấp phôi công nghiệp & xếp pallet nhẹ', 'Safety'),
  makeModel('jaka', 'cobot', 'JAKA Zu 18', 'Zu Series', '18kg · 1073mm · Heavy Cobot', '48VDC', 'Modbus TCP / PROFINET / EtherNet/IP', 'IP54', ['CE', 'UL', 'ISO/TS 15066'], 'Cobot tải nặng 18kg cho đồ gá kẹp kép (dual gripper) máy tiện/phay', 'Heavy Duty'),
  makeModel('jaka', 'cobot', 'JAKA Zu 20', 'Zu Series', '20kg · 1780mm · Long-Reach Cobot', '48VDC', 'Modbus TCP / PROFINET / EtherNet/IP', 'IP54', ['CE', 'UL', 'ISO/TS 15066'], 'Cobot tầm với xa 1.78m tải 20kg chuyên xếp thùng pallet 2 đầu chuyền', 'Heavy Duty'),
  makeModel('jaka', 'cobot', 'JAKA Pro 12', 'Pro IP68 Series', '12kg · 1327mm · IP68 Harsh', '48VDC', 'Modbus TCP / PROFINET / EtherNet/IP', 'IP68', ['CE', 'UL', 'ISO/TS 15066'], 'Cobot kín nước/bụi IP68 làm việc trực tiếp trong buồng tưới nguội CNC & rửa áp lực', 'Heavy Duty'),

  // === AUBO (6) ===
  makeModel('aubo', 'cobot', 'AUBO-i5', 'i-Series', '5kg · 886mm · 6-Axis Cobot', '48VDC', 'Modbus TCP / PROFINET / ROS', 'IP54', ['CE', 'UL', 'ISO/TS 15066'], 'Cobot i5 bán chạy nhất của AUBO, hỗ trợ SDK mở C++/Python/ROS', 'Safety'),
  makeModel('aubo', 'cobot', 'AUBO-i10', 'i-Series', '10kg · 1350mm · 6-Axis Cobot', '48VDC', 'Modbus TCP / PROFINET / ROS', 'IP54', ['CE', 'UL', 'ISO/TS 15066'], 'Cobot 10kg tầm với 1.35m tối ưu cho bốc xếp thùng và hàn bán tự động', 'Safety'),
  makeModel('aubo', 'cobot', 'AUBO-i16', 'i-Series', '16kg · 967mm · Heavy Cobot', '48VDC', 'Modbus TCP / PROFINET / ROS', 'IP54', ['CE', 'UL', 'ISO/TS 15066'], 'Cobot tải cao 16kg thân gọn chuyên mài, đánh bóng và cấp phôi phay', 'Heavy Duty'),
  makeModel('aubo', 'cobot', 'AUBO-i20', 'i-Series', '20kg · 1650mm · Palletizing Cobot', '48VDC', 'Modbus TCP / PROFINET / ROS', 'IP54', ['CE', 'UL', 'ISO/TS 15066'], 'Cobot 20kg tầm với dài cạnh tranh phân khúc xếp pallet tải nặng', 'Heavy Duty'),
  makeModel('aubo', 'cobot', 'AUBO-E5', 'E-Series', '5kg · 886mm · Eco Cobot', '48VDC', 'Modbus TCP / Ethernet / IO', 'IP54', ['CE', 'ISO/TS 15066'], 'Phiên bản kinh tế tối ưu chi phí đầu tư cho doanh nghiệp SME & đào tạo', 'Compact'),
  makeModel('aubo', 'cobot', 'AUBO-S5', 'S-Series', '5kg · 924mm · Next-Gen Cobot', '48VDC', 'Modbus TCP / PROFINET / EtherCAT', 'IP54', ['CE', 'UL', 'ISO/TS 15066'], 'Dòng S-Series thế hệ mới nâng cấp tốc độ khớp và độ ổn định quỹ đạo', 'Safety'),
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
      newBrandsCount: NEW_BRANDS.map((b) => ({
        id: b.id,
        count: catalog.models.filter((m) => m.brandId === b.id).length,
      })),
    },
    null,
    2,
  ),
);
