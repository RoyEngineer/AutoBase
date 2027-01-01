import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const GALLERY_PATH = path.join(ROOT, 'public', 'data', 'gallery-data.json');

const gallery = JSON.parse(fs.readFileSync(GALLERY_PATH, 'utf8'));
const deviceIds = new Set(gallery.devices.map((d) => d.id));

const NEW_PANELS = [
  {
    id: 'panel-pid-water-04',
    name: 'P&ID Trạm bơm & Xử lý nước (ISA-5.1)',
    description: 'Sơ đồ công nghệ vòng điều khiển PID lưu lượng/áp suất bồn chứa với 10 thiết bị đo & chấp hành.',
    hotspots: [
      { id: 'hs-pid-lit', label: 'LIT-101', deviceId: 'radar-level', x: 20, y: 18, note: 'Cảm biến đo mức Radar 80GHz đỉnh bồn (4–20mA / HART)' },
      { id: 'hs-pid-lshh', label: 'LSHH-102', deviceId: 'vibrating-fork-level', x: 34, y: 29, note: 'Công tắc mức rung báo tràn mức CAO–CAO khẩn cấp' },
      { id: 'hs-pid-lsl', label: 'LSL-103', deviceId: 'float-conductive-level', x: 34, y: 66, note: 'Phao / Rơ-le điện cực 61F khóa bảo vệ bơm chống chạy khô' },
      { id: 'hs-pid-ait', label: 'AIT-101', deviceId: 'ph-conductivity', x: 20, y: 78, note: 'Bộ phân tích pH / Độ dẫn điện nước liên tục' },
      { id: 'hs-pid-tt', label: 'TT-101', deviceId: 'pt100', x: 10, y: 50, note: 'Cảm biến nhiệt độ PT100 (3 dây) thành bồn' },
      { id: 'hs-pid-p101', label: 'P-101', deviceId: 'ac-induction-motor', x: 50, y: 68, note: 'Bơm ly tâm dẫn động động cơ 3 pha IE3' },
      { id: 'hs-pid-vfd', label: 'VFD-101', deviceId: 'vfd', x: 50, y: 86, note: 'Biến tần điều tốc PID giữ áp suất đường ống ổn định' },
      { id: 'hs-pid-pit', label: 'PIT-101', deviceId: 'pressure-tx', x: 64, y: 42, note: 'Cảm biến áp suất đường đẩy 4–20mA hồi tiếp về PID' },
      { id: 'hs-pid-fit', label: 'FIT-101', deviceId: 'mag-flowmeter', x: 78, y: 55, note: 'Đồng hồ lưu lượng điện từ inline DN50/DN100' },
      { id: 'hs-pid-fcv', label: 'FCV-101', deviceId: 'control-valve', x: 90, y: 55, note: 'Van điều khiển tuyến tính 4–20mA tiết lưu đầu ra' },
    ],
  },
  {
    id: 'panel-robot-cell-05',
    name: 'Cell Đóng gói & Cobot / Vision (ISO/TS 15066)',
    description: 'Mặt bằng tương tác cell đóng gói tốc độ cao: băng tải VFD, dao cắt Servo, Camera AI, Cobot và hệ an toàn PL e.',
    hotspots: [
      { id: 'hs-rob-vfd', label: 'VFD-01', deviceId: 'vfd', x: 13, y: 78, note: 'Biến tần điều khiển tốc độ băng tải cấp liệu chính' },
      { id: 'hs-rob-bph', label: 'B-PH', deviceId: 'photo-sensor', x: 20, y: 48, note: 'Cảm biến quang phát hiện & đếm sản phẩm đầu vào' },
      { id: 'hs-rob-bmark', label: 'B-MARK', deviceId: 'color-contrast-sensor', x: 36, y: 42, note: 'Cảm biến vạch màu tốc độ cao đồng bộ dao cắt' },
      { id: 'hs-rob-srv', label: 'SRV-01', deviceId: 'servo-drive', x: 36, y: 72, note: 'Hệ Servo dẫn động trục dao cắt / định vị sản phẩm' },
      { id: 'hs-rob-cam', label: 'CAM-01', deviceId: 'vision-camera', x: 54, y: 30, note: 'Camera thị giác máy kiểm tra ngoại quan & đọc mã vạch' },
      { id: 'hs-rob-cobot', label: 'ROB-01', deviceId: 'cobot', x: 72, y: 48, note: 'Cobot 6 trục gắp thả sản phẩm đạt chuẩn vào thùng pallet' },
      { id: 'hs-rob-lc', label: 'LC-01', deviceId: 'safety-light-curtain', x: 72, y: 84, note: 'Rèm quang an toàn lối ra/vào thùng hàng' },
      { id: 'hs-rob-estop', label: 'E-STOP', deviceId: 'estop-button', x: 89, y: 78, note: 'Nút dừng khẩn cấp 2 kênh NC ngay tầm với người vận hành' },
      { id: 'hs-rob-sf', label: 'SF-01', deviceId: 'safety-relay', x: 89, y: 58, note: 'Rơ-le an toàn PL e giám sát E-Stop & Light Curtain, ngắt STO' },
      { id: 'hs-rob-andon', label: 'ANDON', deviceId: 'stack-light', x: 89, y: 20, note: 'Đèn tháp 3 màu báo trạng thái Running / Idle / Fault' },
      { id: 'hs-rob-hmi', label: 'HMI-01', deviceId: 'hmi-panel', x: 89, y: 38, note: 'Màn hình cảm ứng HMI cài công thức & giám sát OEE' },
    ],
  },
];

let added = 0;
for (const panel of NEW_PANELS) {
  for (const hs of panel.hotspots) {
    if (!deviceIds.has(hs.deviceId)) {
      throw new Error(`Invalid deviceId "${hs.deviceId}" in panel ${panel.id}`);
    }
  }
  if (!gallery.panels.some((p) => p.id === panel.id)) {
    gallery.panels.push(panel);
    added += 1;
  }
}

fs.writeFileSync(GALLERY_PATH, JSON.stringify(gallery, null, 2) + '\n', 'utf8');
console.log(
  JSON.stringify(
    {
      addedPanels: added,
      totalPanels: gallery.panels.length,
      totalHotspots: gallery.panels.reduce((s, p) => s + p.hotspots.length, 0),
    },
    null,
    2,
  ),
);
