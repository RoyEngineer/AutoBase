import { buildSearchHaystack, matchesSearch } from '../utils/searchUtils';

export type VfdBrand =
  | 'Siemens'
  | 'Schneider'
  | 'Mitsubishi'
  | 'Delta'
  | 'INVT'
  | 'Inovance';

export type FaultCategory =
  | 'Quá dòng'
  | 'Quá áp'
  | 'Thấp áp'
  | 'Quá nhiệt'
  | 'Quá tải'
  | 'Chạm đất / Ngắn mạch'
  | 'Mất pha'
  | 'An toàn STO'
  | 'Truyền thông';

export interface VfdFaultCode {
  id: string;
  brand: VfdBrand;
  series: string;
  code: string;
  title: string;
  category: FaultCategory;
  severity: 'critical' | 'warning' | 'info';
  causes: string[];
  vomChecks: string[];
  fixes: string[];
}

export const VFD_BRANDS: VfdBrand[] = [
  'Siemens',
  'Schneider',
  'Mitsubishi',
  'Delta',
  'INVT',
  'Inovance',
];

export const FAULT_CATEGORIES: FaultCategory[] = [
  'Quá dòng',
  'Quá áp',
  'Thấp áp',
  'Quá nhiệt',
  'Quá tải',
  'Chạm đất / Ngắn mạch',
  'Mất pha',
  'An toàn STO',
  'Truyền thông',
];

export const POPULAR_FAULT_CHIPS = [
  'OCF',
  'F30001',
  'E.OV3',
  'Err05',
  'GFF',
  'STO',
  'OH1',
  'Err23',
];

export const VFD_FAULT_CODES: VfdFaultCode[] = [
  // === SIEMENS (8) ===
  {
    id: 'siemens-f30001',
    brand: 'Siemens',
    series: 'SINAMICS G120 / V20',
    code: 'F0001 / F30001',
    title: 'Quá dòng ngõ ra (Overcurrent)',
    category: 'Quá dòng',
    severity: 'critical',
    causes: [
      'Thời gian tăng tốc (P1120) đặt quá ngắn so với quán tính tải.',
      'Động cơ bị kẹt cơ khí, phanh từ chưa nhả hoặc đấu nhầm Δ/Y.',
      'Chạm chập cáp motor hoặc chạm pha giữa U/V/W.',
    ],
    vomChecks: [
      'Cắt nguồn chờ xả tụ DC Bus (>5 phút), tháo dây U/V/W khỏi biến tần.',
      'Đo điện trở 3 cặp cuộn dây motor (U–V, V–W, W–U) phải cân bằng nhau (<5% lệch).',
      'Đo cách điện Megohm (500VDC) giữa U/V/W với PE phải ≥ 1 MΩ.',
    ],
    fixes: [
      'Tăng thời gian tăng tốc P1120 và kiểm tra tham số công suất/dòng định mức motor.',
      'Gỡ kẹt cơ khí, kiểm tra phanh động cơ và chiều đấu cuộn dây trên nhãn.',
      'Nếu không gắn motor vẫn báo F30001: nghi ngờ hỏng module IGBT.',
    ],
  },
  {
    id: 'siemens-f30002',
    brand: 'Siemens',
    series: 'SINAMICS G120 / V20',
    code: 'F0002 / F30002',
    title: 'Quá áp DC-Link (Overvoltage)',
    category: 'Quá áp',
    severity: 'critical',
    causes: [
      'Giảm tốc (P1121) quá nhanh ở tải quán tính lớn (băng tải, máy cắt, quạt ly tâm).',
      'Điện áp nguồn lưới 3 pha cao bất thường (>440VAC).',
      'Chưa lắp điện trở xả hoặc điện trở xả bị đứt.',
    ],
    vomChecks: [
      'Đo điện áp nguồn đầu vào L1–L2–L3 (phải nằm trong dải 380–415VAC ±10%).',
      'Đo thông mạch & điện trở R của điện trở xả ngoài (thường 10–150Ω tùy kW).',
    ],
    fixes: [
      'Tăng thời gian giảm tốc P1121 hoặc bật chức năng Vdc_max Controller (P1240).',
      'Lắp bổ sung bộ/điện trở xả đúng giá trị Ohm và công suất Watt.',
    ],
  },
  {
    id: 'siemens-f30003',
    brand: 'Siemens',
    series: 'SINAMICS G120 / V20',
    code: 'F0003 / F30003',
    title: 'Thấp áp DC-Link (Undervoltage)',
    category: 'Thấp áp',
    severity: 'warning',
    causes: [
      'Nguồn lưới sụt áp, mất điện chớp nhoáng hoặc lỏng cầu đấu L1/L2/L3.',
      'Cáp nguồn quá nhỏ gây sụt áp lớn khi động cơ tăng tốc.',
      'Hỏng cầu chỉnh lưu hoặc điện trở nạp mềm (pre-charge resistor).',
    ],
    vomChecks: [
      'Đo điện áp 3 pha tại ngay đầu vào R/S/T của biến tần lúc không tải và lúc chạy.',
      'Kiểm tra xem có pha nào bị mất hoặc lệch áp >5% không.',
    ],
    fixes: [
      'Siết chặt lại cầu đấu MCB/Contactor đầu vào và tăng tiết diện cáp nguồn.',
      'Nếu cần vượt sụt áp thoáng qua, kích hoạt tính năng Kinetic Buffering / Flying Restart.',
    ],
  },
  {
    id: 'siemens-f30004',
    brand: 'Siemens',
    series: 'SINAMICS G120 / V20',
    code: 'F0004 / F30004',
    title: 'Quá nhiệt biến tần (Inverter Overtemperature)',
    category: 'Quá nhiệt',
    severity: 'warning',
    causes: [
      'Quạt làm mát biến tần bị kẹt bụi/cháy hoặc khe hút gió tủ bị bít.',
      'Nhiệt độ môi trường trong tủ vượt quá 40–50°C.',
      'Chạy tần số mang (Pulse frequency P1800) quá cao khi tải nặng.',
    ],
    vomChecks: [
      'Quan sát quạt tản nhiệt VFD & quạt lọc cửa tủ có quay mạnh không.',
      'Đo nhiệt độ không khí trong tủ điện (mục tiêu < 40°C).',
    ],
    fixes: [
      'Vệ sinh bụi cánh tản nhiệt, thay lưới lọc gió và kiểm tra quạt VFD.',
      'Giảm tần số mang P1800 từ 8–16kHz xuống 4kHz để giảm tỏa nhiệt IGBT.',
    ],
  },
  {
    id: 'siemens-f0011',
    brand: 'Siemens',
    series: 'SINAMICS G120 / V20',
    code: 'F0011 / F07900',
    title: 'Quá tải động cơ / Motor bị khóa (I²t / Blocked)',
    category: 'Quá tải',
    severity: 'warning',
    causes: [
      'Động cơ chạy quá dòng định mức kéo dài ở tốc độ thấp (quạt tự làm mát yếu).',
      'Kẹt trục, vòng bi hỏng hoặc tải cơ khí nặng bất thường.',
      'Cài sai dòng định mức motor (P0305) thấp hơn nhãn thực tế.',
    ],
    vomChecks: [
      'Dùng ampe kìm kẹp cả 3 dây U, V, W lúc chạy có tải và so với dòng In trên nhãn.',
      'Ngắt điện, quay thử trục động cơ bằng tay xem có sượng/kẹt bi không.',
    ],
    fixes: [
      'Cài đúng thông số nhãn motor (P0304, P0305, P0307, P0310, P0311) và thực hiện Auto-tuning.',
      'Giảm tải hoặc lắp quạt làm mát cưỡng bức nếu động cơ thường chạy <25Hz.',
    ],
  },
  {
    id: 'siemens-f30005',
    brand: 'Siemens',
    series: 'SINAMICS G120',
    code: 'F30005',
    title: 'Quá tải công suất biến tần (Power Unit I²t)',
    category: 'Quá tải',
    severity: 'warning',
    causes: [
      'Chọn biến tần dòng ND (Light Duty) lắp cho tải nặng HD (máy nghiền, nâng hạ).',
      'Dòng khởi động liên tục lặp lại quá dày.',
    ],
    vomChecks: [
      'Đối chiếu dòng định mức biến tần (label LO/HO) với dòng ampe kìm thực tế khi tăng tốc.',
    ],
    fixes: [
      'Giảm tốc độ tăng/giảm tải, giãn chu kỳ khởi động hoặc nâng 1 cấp công suất VFD.',
    ],
  },
  {
    id: 'siemens-f30021',
    brand: 'Siemens',
    series: 'SINAMICS G120',
    code: 'F30021',
    title: 'Chạm đất ngõ ra (Ground Fault)',
    category: 'Chạm đất / Ngắn mạch',
    severity: 'critical',
    causes: [
      'Dây động cơ bị trầy vỏ chạm vỏ tủ/máng cáp hoặc cuộn dây motor bị ẩm.',
      'Cáp motor bọc giáp quá dài tạo dòng rò điện dung cao (nhất là khi tần số mang cao).',
    ],
    vomChecks: [
      'Tháo cáp khỏi cực U/V/W, dùng Megohmmeter 500VDC đo từng pha U/V/W xuống PE.',
      'Đo riêng phần motor và phần cáp để khoanh vùng vị trí chạm đất.',
    ],
    fixes: [
      'Sấy khô / quấn lại motor nếu cách điện < 1 MΩ; thay đoạn cáp bị trầy/ẩm nước.',
      'Nếu cáp dài >50m, lắp cuộn kháng đầu ra (Output Reactor / dV/dt filter).',
    ],
  },
  {
    id: 'siemens-sto',
    brand: 'Siemens',
    series: 'SINAMICS G120',
    code: 'F01600 / STO',
    title: 'Kích hoạt / Lỗi kênh an toàn STO (Safe Torque Off)',
    category: 'An toàn STO',
    severity: 'warning',
    causes: [
      'Chân STO (T1/T2 hoặc DI4/DI5) chưa được cấp đủ 24VDC hoặc nhấn E-Stop.',
      '2 kênh an toàn ngắt không đồng thời (discrepancy time exceeded).',
    ],
    vomChecks: [
      'Đo áp tại cả 2 chân STO so với 0VDC chung: phải cùng có +24VDC khi hệ sẵn sàng chạy.',
      'Kiểm tra trạng thái tiếp điểm Safety Relay / F-PLC cấp cho VFD.',
    ],
    fixes: [
      'Nhả nút E-Stop, reset Safety Relay; nếu dùng thử không qua mạch an toàn thì cầu nối đúng sơ đồ hãng.',
      'Kiểm tra dây tín hiệu 2 kênh có bị lỏng hoặc tiếp điểm rơ-le mòn lệch pha không.',
    ],
  },

  // === SCHNEIDER (8) ===
  {
    id: 'se-ocf',
    brand: 'Schneider',
    series: 'Altivar ATV320 / ATV630 / ATV930',
    code: 'OCF',
    title: 'Quá dòng (Overcurrent Fault)',
    category: 'Quá dòng',
    severity: 'critical',
    causes: [
      'Tham số ACC (tăng tốc) quá ngắn hoặc quán tính tải lớn.',
      'Ngắn mạch đầu ra motor, kẹt cơ khí hoặc hỏng phanh từ.',
      'Cài đặt sai tham số motor hoặc điện trở stator (Auto-tune sai).',
    ],
    vomChecks: [
      'Tắt nguồn chờ 5 phút, tháo U/V/W, đo điện trở pha motor phải cân bằng.',
      'Đo thang Megohm 500V kiểm tra cách điện pha–đất.',
    ],
    fixes: [
      'Tăng tham số ACC, chạy lại Auto-tuning (tUn) khi động cơ nguội.',
      'Kiểm tra hộp đấu dây motor xem cầu nối Δ/Y có lỏng hoặc cháy xém không.',
    ],
  },
  {
    id: 'se-obf',
    brand: 'Schneider',
    series: 'Altivar ATV320 / ATV630',
    code: 'OBF',
    title: 'Quá áp khi hãm / giảm tốc (Overbraking)',
    category: 'Quá áp',
    severity: 'warning',
    causes: [
      'Giảm tốc (DEC) quá gấp khiến động cơ trả năng lượng mạnh về DC Bus.',
      'Tải quán tính cao hoặc tải thế năng (tời/thang) không có điện trở xả.',
    ],
    vomChecks: [
      'Đo điện trở xả gắn tại cực PA/+ và PB (kiểm tra có bị đứt vô cực không).',
    ],
    fixes: [
      'Tăng thời gian DEC, bật brA (Deceleration ramp adaptation) hoặc lắp điện trở xả ngoài.',
    ],
  },
  {
    id: 'se-usf',
    brand: 'Schneider',
    series: 'Altivar ATV320 / ATV630',
    code: 'USF',
    title: 'Thấp áp nguồn cấp (Undervoltage)',
    category: 'Thấp áp',
    severity: 'warning',
    causes: [
      'Sụt áp lưới điện khi khởi động tải lớn cùng nhánh.',
      'Đứt cầu chì, lỏng contactor cấp nguồn trước biến tần.',
    ],
    vomChecks: [
      'Đo áp 3 pha ngay cực R/L1, S/L2, T/L3 của biến tần.',
    ],
    fixes: [
      'Kiểm tra ổn định nguồn cấp, siết lại cos đầu vào và kiểm tra contactor nguồn.',
    ],
  },
  {
    id: 'se-ohf',
    brand: 'Schneider',
    series: 'Altivar ATV320 / ATV630',
    code: 'OHF',
    title: 'Quá nhiệt biến tần (Drive Overheat)',
    category: 'Quá nhiệt',
    severity: 'warning',
    causes: [
      'Nghẹt bụi tản nhiệt hoặc quạt biến tần ngừng quay.',
      'Nhiệt độ phòng/tủ cao hơn định mức hoặc chạy quá tải liên tục.',
    ],
    vomChecks: [
      'Kiểm tra luồng gió hút–đẩy của quạt biến tần và nhiệt kế trong tủ điện.',
    ],
    fixes: [
      'Thổi sạch khe tản nhiệt bằng khí nén khô, thay quạt VFD hoặc hạ tần số mang SFr.',
    ],
  },
  {
    id: 'se-olf',
    brand: 'Schneider',
    series: 'Altivar ATV320 / ATV630',
    code: 'OLF',
    title: 'Quá tải nhiệt động cơ (Motor Overload)',
    category: 'Quá tải',
    severity: 'warning',
    causes: [
      'Động cơ chạy quá dòng ItH cài đặt trong biến tần.',
      'Tải kẹt, bơm khô hoặc mất cân bằng áp lực đường ống.',
    ],
    vomChecks: [
      'Kẹp ampe kìm 3 dây ra motor so sánh với dòng định mức trên nhãn (In).',
    ],
    fixes: [
      'Chỉnh đúng ItH theo nhãn động cơ; kiểm tra nguyên nhân tải tăng cơ khí.',
    ],
  },
  {
    id: 'se-scf',
    brand: 'Schneider',
    series: 'Altivar ATV320 / ATV630',
    code: 'SCF1 / SCF3',
    title: 'Ngắn mạch motor hoặc chạm đất (Short Circuit / Ground)',
    category: 'Chạm đất / Ngắn mạch',
    severity: 'critical',
    causes: [
      'SCF1: ngắn mạch pha–pha đầu ra motor; SCF3: chạm đất trực tiếp.',
      'Hỏng cách điện dây cáp motor hoặc thấm nước trong hộp đấu dây.',
    ],
    vomChecks: [
      'Ngắt nguồn, tháo U/V/W, đo Megohm từng pha với vỏ PE và đo thông mạch giữa 3 pha.',
    ],
    fixes: [
      'Sửa chữa hoặc thay cáp/motor hỏng cách điện trước khi cấp điện lại cho VFD.',
    ],
  },
  {
    id: 'se-opf-phf',
    brand: 'Schneider',
    series: 'Altivar ATV320 / ATV630',
    code: 'OPF1 / PHF',
    title: 'Mất pha ngõ ra (OPF) hoặc mất pha đầu vào (PHF)',
    category: 'Mất pha',
    severity: 'warning',
    causes: [
      'Lỏng/cháy cos cáp motor (OPF) hoặc cầu chì/MCB nguồn vào mất 1 pha (PHF).',
      'Công suất motor quá nhỏ (<1/10 công suất biến tần) nên biến tần tưởng mất pha.',
    ],
    vomChecks: [
      'Đo điện áp 3 pha đầu vào (PHF) và kẹp dòng 3 pha đầu ra (OPF) phải đều nhau.',
    ],
    fixes: [
      'Siết chặt lại cầu đấu, kiểm tra contactor đầu ra (nếu có) không bị rỗ tiếp điểm.',
    ],
  },
  {
    id: 'se-sto-slf',
    brand: 'Schneider',
    series: 'Altivar ATV320 / ATV630',
    code: 'STO / SLF1',
    title: 'Ngắt mô-men an toàn (STO) hoặc lỗi Modbus (SLF1)',
    category: 'An toàn STO',
    severity: 'info',
    causes: [
      'STO: chân STO chưa có +24VDC từ nút dừng khẩn / rơ-le an toàn.',
      'SLF1: đứt cáp RS485 Modbus, lỏng đầu nối RJ45 hoặc timeout truyền thông PLC.',
    ],
    vomChecks: [
      'Đo áp chân STO so với COM (phải là +24VDC). Với SLF1, kiểm tra cặp dây A/B & điện trở 120Ω.',
    ],
    fixes: [
      'Reset mạch an toàn cho STO; với SLF1 kiểm tra địa chỉ Add, baudrate tbr và thời gian tto.',
    ],
  },

  // === MITSUBISHI (8) ===
  {
    id: 'mitsu-eoc',
    brand: 'Mitsubishi',
    series: 'FR-E800 / FR-A800 / FR-D700',
    code: 'E.OC1 / E.OC2 / E.OC3',
    title: 'Quá dòng tăng tốc / ổn định / giảm tốc',
    category: 'Quá dòng',
    severity: 'critical',
    causes: [
      'E.OC1 (lúc tăng tốc): thời gian tăng tốc Pr.7 quá ngắn hoặc kẹt tải.',
      'E.OC2 (chạy đều): tải va đập/quá tải đột ngột.',
      'E.OC3 (giảm tốc): giảm tốc Pr.8 quá nhanh hoặc phanh từ đóng sớm.',
    ],
    vomChecks: [
      'Tắt nguồn chờ xả tụ, tháo dây U/V/W, kiểm tra cân bằng điện trở cuộn dây motor.',
      'Đo cách điện 500V giữa U/V/W và PE.',
    ],
    fixes: [
      'Tăng Pr.7 / Pr.8; kiểm tra độ rơ/kẹt cơ khí và thời điểm mở phanh động cơ.',
    ],
  },
  {
    id: 'mitsu-eov',
    brand: 'Mitsubishi',
    series: 'FR-E800 / FR-A800',
    code: 'E.OV1 / E.OV2 / E.OV3',
    title: 'Quá áp DC Bus tái sinh (Regenerative Overvoltage)',
    category: 'Quá áp',
    severity: 'critical',
    causes: [
      'Năng lượng tái sinh từ tải quán tính lớn khi giảm tốc nhanh.',
      'Chưa lắp điện trở xả hoặc sai giá trị Pr.70 (hệ số phanh).',
    ],
    vomChecks: [
      'Đo điện trở xả giữa P/+ và PR; đo điện áp 3 pha đầu vào R/S/T.',
    ],
    fixes: [
      'Tăng thời gian giảm tốc Pr.8 hoặc lắp thêm điện trở xả đúng công suất.',
    ],
  },
  {
    id: 'mitsu-ethm',
    brand: 'Mitsubishi',
    series: 'FR-E800 / FR-A800',
    code: 'E.THM / E.THT',
    title: 'Rơ-le nhiệt điện tử ngắt (Motor / Inverter Overload)',
    category: 'Quá tải',
    severity: 'warning',
    causes: [
      'E.THM bảo vệ quá tải motor; E.THT bảo vệ quá tải biến tần.',
      'Dòng thực tế vượt quá thông số Pr.9 (Electronic thermal O/L relay).',
    ],
    vomChecks: [
      'Kẹp ampe kìm đo dòng 3 pha đầu ra trong suốt chu kỳ chạy tải nặng nhất.',
    ],
    fixes: [
      'Cài đúng Pr.9 bằng dòng định mức motor; kiểm tra quạt làm mát motor & VFD.',
    ],
  },
  {
    id: 'mitsu-efin',
    brand: 'Mitsubishi',
    series: 'FR-E800 / FR-A800',
    code: 'E.FIN',
    title: 'Quá nhiệt cánh tản nhiệt (Fin Overheat)',
    category: 'Quá nhiệt',
    severity: 'warning',
    causes: [
      'Cánh tản nhiệt bám đầy bụi dầu/gỗ hoặc quạt làm mát hỏng.',
      'Tủ điện lắp sát vách không đủ khoảng hở tản nhiệt.',
    ],
    vomChecks: [
      'Kiểm tra quạt tản nhiệt và nhiệt độ không khí xung quanh biến tần.',
    ],
    fixes: [
      'Vệ sinh biến tần, thay quạt (nếu đã kêu/kẹt) và đảm bảo luồng thông gió tủ.',
    ],
  },
  {
    id: 'mitsu-egf',
    brand: 'Mitsubishi',
    series: 'FR-E800 / FR-A800',
    code: 'E.GF',
    title: 'Chạm đất ngõ ra (Output Ground Fault)',
    category: 'Chạm đất / Ngắn mạch',
    severity: 'critical',
    causes: [
      'Dây motor rò xuống vỏ máy/máng cáp hoặc cuộn dây motor bị ẩm.',
    ],
    vomChecks: [
      'Tháo cáp khỏi cực U/V/W, đo Megohm 500VDC xuống PE.',
    ],
    fixes: [
      'Khắc phục điểm rò đất/ẩm nước trên cáp hoặc motor trước khi bật lại.',
    ],
  },
  {
    id: 'mitsu-elf',
    brand: 'Mitsubishi',
    series: 'FR-E800 / FR-A800',
    code: 'E.LF',
    title: 'Mất pha ngõ ra (Output Phase Loss)',
    category: 'Mất pha',
    severity: 'warning',
    causes: [
      'Đứt dây 1 pha ra động cơ, lỏng vít cực U/V/W hoặc tiếp điểm contactor hỏng.',
    ],
    vomChecks: [
      'Đo thông mạch 3 dây U/V/W và kẹp dòng cân bằng 3 pha.',
    ],
    fixes: [
      'Bấm lại đầu cos, siết chặt vít terminal và kiểm tra hộp đấu dây motor.',
    ],
  },
  {
    id: 'mitsu-euvt',
    brand: 'Mitsubishi',
    series: 'FR-E800 / FR-A800',
    code: 'E.UVT',
    title: 'Thấp áp nguồn (Undervoltage)',
    category: 'Thấp áp',
    severity: 'warning',
    causes: [
      'Nguồn lưới sụt áp, mất pha đầu vào hoặc lỏng jumper nguồn mạch điều khiển.',
    ],
    vomChecks: [
      'Đo điện áp AC tại R/L1, S/L2, T/L3.',
    ],
    fixes: [
      'Xử lý nguồn lưới sụt áp, kiểm tra cầu chì/MCCB đầu vào.',
    ],
  },
  {
    id: 'mitsu-esaf',
    brand: 'Mitsubishi',
    series: 'FR-E800 / FR-A800',
    code: 'E.SAF',
    title: 'Lỗi mạch an toàn Safety Stop (STO)',
    category: 'An toàn STO',
    severity: 'critical',
    causes: [
      'Mất 1 trong 2 kênh S1/S2 an toàn hoặc chập dây tín hiệu STO.',
    ],
    vomChecks: [
      'Đo áp tại S1 và S2 so với SC: cả 2 phải đồng mức +24VDC khi reset xong.',
    ],
    fixes: [
      'Kiểm tra nút E-Stop, Safety Relay và cáp nối 2 kênh S1/S2.',
    ],
  },

  // === DELTA (8) ===
  {
    id: 'delta-oc',
    brand: 'Delta',
    series: 'MS300 / C2000 / VFD-E',
    code: 'ocA / ocd / ocn',
    title: 'Quá dòng tăng tốc / giảm tốc / chạy ổn định',
    category: 'Quá dòng',
    severity: 'critical',
    causes: [
      'Cài đặt tăng/giảm tốc quá nhanh hoặc tăng Boost momen (01-03) quá cao.',
      'Chạm dây đầu ra motor hoặc kẹt cơ khí.',
    ],
    vomChecks: [
      'Tắt điện chờ xả tụ, tháo U/V/W, đo cân bằng cuộn dây & cách điện PE.',
    ],
    fixes: [
      'Tăng thời gian tăng/giảm tốc (01-12 / 01-13), giảm Torque Boost và kiểm tra motor.',
    ],
  },
  {
    id: 'delta-ov',
    brand: 'Delta',
    series: 'MS300 / C2000',
    code: 'ovA / ovd / ovn',
    title: 'Quá áp DC Bus (Overvoltage)',
    category: 'Quá áp',
    severity: 'critical',
    causes: [
      'Tải quán tính cao đẩy áp ngược lúc giảm tốc.',
      'Nguồn cấp vào cao hơn định mức hoặc chưa gắn điện trở xả.',
    ],
    vomChecks: [
      'Đo áp AC đầu vào R/S/T và kiểm tra thông mạch điện trở xả (+1/B1/B2).',
    ],
    fixes: [
      'Tăng thời gian giảm tốc, bật Overvoltage Stall Prevention hoặc lắp điện trở xả.',
    ],
  },
  {
    id: 'delta-lv',
    brand: 'Delta',
    series: 'MS300 / C2000',
    code: 'LvA / Lvd',
    title: 'Thấp áp nguồn (Low Voltage)',
    category: 'Thấp áp',
    severity: 'warning',
    causes: [
      'Sụt áp lưới điện khi vận hành, đứt cầu chì đầu vào.',
    ],
    vomChecks: [
      'Đo 3 pha tại cực R/S/T khi biến tần có tải.',
    ],
    fixes: [
      'Kiểm tra nguồn cấp tổng, siết cầu đấu và loại bỏ tiếp xúc kém ở MCB.',
    ],
  },
  {
    id: 'delta-oh1',
    brand: 'Delta',
    series: 'MS300 / C2000',
    code: 'oH1',
    title: 'Quá nhiệt IGBT (IGBT Overheat)',
    category: 'Quá nhiệt',
    severity: 'warning',
    causes: [
      'Tắc bụi tản nhiệt, hỏng quạt làm mát hoặc nhiệt độ tủ quá nóng.',
      'Tần số sóng mang (00-17) đặt quá cao.',
    ],
    vomChecks: [
      'Kiểm tra quạt VFD có quay không và đo nhiệt độ bên trong tủ.',
    ],
    fixes: [
      'Vệ sinh cánh tản nhiệt, kiểm tra quạt gió tủ và giảm carrier frequency.',
    ],
  },
  {
    id: 'delta-ol',
    brand: 'Delta',
    series: 'MS300 / C2000',
    code: 'oL / EoL1',
    title: 'Quá tải biến tần (oL) / Quá tải nhiệt motor (EoL1)',
    category: 'Quá tải',
    severity: 'warning',
    causes: [
      'Dòng tải thực tế vượt quá định mức biến tần hoặc thông số dòng motor (05-01).',
    ],
    vomChecks: [
      'Kẹp dòng thực tế 3 pha U/V/W lúc tải nặng nhất.',
    ],
    fixes: [
      'Kiểm tra tải cơ khí, cài lại đúng dòng định mức motor hoặc nâng cấp VFD.',
    ],
  },
  {
    id: 'delta-gff',
    brand: 'Delta',
    series: 'MS300 / C2000',
    code: 'GFF',
    title: 'Chạm đất ngõ ra (Ground Fault)',
    category: 'Chạm đất / Ngắn mạch',
    severity: 'critical',
    causes: [
      'Rò cách điện pha–đất trên dây cáp motor hoặc cuộn dây motor bị ẩm/cháy.',
    ],
    vomChecks: [
      'Tháo cáp khỏi cực U/V/W, dùng Megohm 500V đo từng pha xuống mass đất PE.',
    ],
    fixes: [
      'Thay cáp/sửa motor nếu cách điện < 1 MΩ; nếu tháo motor vẫn lỗi thì kiểm tra board cảm biến dòng.',
    ],
  },
  {
    id: 'delta-sto',
    brand: 'Delta',
    series: 'MS300 / C2000',
    code: 'STo',
    title: 'Ngắt mô-men an toàn (Safe Torque Off)',
    category: 'An toàn STO',
    severity: 'warning',
    causes: [
      'Nút E-Stop đang nhấn hoặc hở cầu đấu S1/S2–DCM.',
    ],
    vomChecks: [
      'Kiểm tra trạng thái tiếp điểm S1, S2 và áp +24VDC cấp cho kênh STO.',
    ],
    fixes: [
      'Reset mạch dừng khẩn cấp / gắn đúng jumper STO theo sơ đồ nhà sản xuất.',
    ],
  },
  {
    id: 'delta-ce',
    brand: 'Delta',
    series: 'MS300 / C2000',
    code: 'cE01 / cE10',
    title: 'Lỗi truyền thông Modbus RTU (Timeout / Command)',
    category: 'Truyền thông',
    severity: 'info',
    causes: [
      'Sai baudrate, parity, địa chỉ Slave ID hoặc đứt/nhiễu đường dây RS485.',
    ],
    vomChecks: [
      'Đo thông mạch cáp xoắn đôi A(+)/B(-) và kiểm tra điện trở đầu cuối 120Ω.',
    ],
    fixes: [
      'Đồng bộ nhóm tham số 09-xx trên VFD khớp hoàn toàn cấu hình PLC Master.',
    ],
  },

  // === INVT (8) ===
  {
    id: 'invt-oc',
    brand: 'INVT',
    series: 'GD20 / GD200A / GD350A',
    code: 'OC1 / OC2 / OC3',
    title: 'Quá dòng tăng tốc / giảm tốc / tốc độ ổn định',
    category: 'Quá dòng',
    severity: 'critical',
    causes: [
      'Thời gian tăng tốc (P00.11) / giảm tốc (P00.12) quá ngắn.',
      'Chạm chập pha ngõ ra, kẹt cơ khí hoặc sai công suất motor.',
    ],
    vomChecks: [
      'Ngắt điện, tháo U/V/W, đo điện trở 3 pha motor & cách điện xuống đất PE.',
    ],
    fixes: [
      'Tăng P00.11 / P00.12, kiểm tra tải cơ khí và thực hiện Auto-tuning (P00.15).',
    ],
  },
  {
    id: 'invt-ov',
    brand: 'INVT',
    series: 'GD20 / GD200A / GD350A',
    code: 'OV1 / OV2 / OV3',
    title: 'Quá áp DC Bus (Overvoltage)',
    category: 'Quá áp',
    severity: 'critical',
    causes: [
      'Điện áp nguồn lưới quá cao hoặc năng lượng trả về lúc giảm tốc tải nặng.',
      'Chưa lắp điện trở xả vào cực PB / (+).',
    ],
    vomChecks: [
      'Đo áp đầu vào R/S/T và đo giá trị Ohm của điện trở xả ngoài.',
    ],
    fixes: [
      'Tăng thời gian giảm tốc P00.12 hoặc lắp điện trở xả phù hợp công suất kW.',
    ],
  },
  {
    id: 'invt-uv',
    brand: 'INVT',
    series: 'GD20 / GD200A',
    code: 'UV',
    title: 'Thấp áp DC Bus (Undervoltage)',
    category: 'Thấp áp',
    severity: 'warning',
    causes: [
      'Mất pha/sụt áp nguồn lưới hoặc hở tiếp điểm contactor cấp nguồn.',
    ],
    vomChecks: [
      'Đo điện áp AC 3 pha ngay tại cọc R, S, T của biến tần.',
    ],
    fixes: [
      'Siết chặt các đầu nối động lực đầu vào và kiểm tra nguồn điện tổng.',
    ],
  },
  {
    id: 'invt-oh',
    brand: 'INVT',
    series: 'GD20 / GD200A',
    code: 'OH1 / OH2',
    title: 'Quá nhiệt chỉnh lưu (OH1) / Quá nhiệt IGBT (OH2)',
    category: 'Quá nhiệt',
    severity: 'warning',
    causes: [
      'Quạt làm mát hỏng, bám bụi dầu dày đặc hoặc nhiệt độ tủ quá cao.',
    ],
    vomChecks: [
      'Kiểm tra quạt tản nhiệt VFD và nhiệt độ không khí bên trong tủ điện.',
    ],
    fixes: [
      'Thổi bụi khe gió, thay quạt hỏng và cải thiện thông gió/điều hòa tủ.',
    ],
  },
  {
    id: 'invt-ol',
    brand: 'INVT',
    series: 'GD20 / GD200A',
    code: 'OL1 / OL2',
    title: 'Quá tải động cơ (OL1) / Quá tải biến tần (OL2)',
    category: 'Quá tải',
    severity: 'warning',
    causes: [
      'Cài đặt sai dòng định mức motor (P02.04) hoặc tải nặng kéo dài.',
    ],
    vomChecks: [
      'Kẹp ampe kìm đo dòng 3 dây ra motor so với nhãn máy.',
    ],
    fixes: [
      'Cài chuẩn nhóm tham số P02 (Motor), kiểm tra bôi trơn/vòng bi cơ khí.',
    ],
  },
  {
    id: 'invt-spi-spo',
    brand: 'INVT',
    series: 'GD200A / GD350A',
    code: 'SPI / SPO',
    title: 'Mất pha ngõ vào (SPI) / Mất pha ngõ ra (SPO)',
    category: 'Mất pha',
    severity: 'warning',
    causes: [
      'Đứt dây/lỏng ốc 1 pha đầu vào R/S/T hoặc ngõ ra U/V/W.',
    ],
    vomChecks: [
      'Đo điện áp đầu vào và dòng cân bằng 3 pha đầu ra.',
    ],
    fixes: [
      'Kiểm tra MCB, contactor và siết chặt lại đầu cos trên cầu đấu động lực.',
    ],
  },
  {
    id: 'invt-out',
    brand: 'INVT',
    series: 'GD200A / GD350A',
    code: 'OUT1 / OUT2 / OUT3',
    title: 'Lỗi mô-đun IGBT pha U / V / W',
    category: 'Chạm đất / Ngắn mạch',
    severity: 'critical',
    causes: [
      'Chập ngắn mạch motor, chạm đất nặng hoặc chết IGBT do quá dòng đột biến.',
    ],
    vomChecks: [
      'Tắt điện chờ xả tụ, tháo U/V/W, đo diode cực IGBT và đo Megohm motor.',
    ],
    fixes: [
      'Xác định chắc chắn motor & cáp không chập; nếu chạy không tải vẫn báo OUT → thay/sửa module IGBT.',
    ],
  },
  {
    id: 'invt-ce',
    brand: 'INVT',
    series: 'GD20 / GD200A',
    code: 'CE',
    title: 'Lỗi truyền thông Modbus (Communication Error)',
    category: 'Truyền thông',
    severity: 'info',
    causes: [
      'Đứt/nhiễu cáp RS485 hoặc lệch thông số truyền thông (nhóm P14).',
    ],
    vomChecks: [
      'Đo thông mạch A+/B- và kiểm tra tiếp địa giáp chống nhiễu 1 đầu.',
    ],
    fixes: [
      'Kiểm tra lại P14.00 (Slave ID), P14.01 (Baudrate), P14.02 (Data format).',
    ],
  },

  // === INOVANCE (8) ===
  {
    id: 'ino-err02-04',
    brand: 'Inovance',
    series: 'MD200 / MD290 / MD500 / MD520',
    code: 'Err02 / Err03 / Err04',
    title: 'Quá dòng tăng tốc / giảm tốc / tốc độ đều',
    category: 'Quá dòng',
    severity: 'critical',
    causes: [
      'Thời gian tăng tốc (F0-17) / giảm tốc (F0-18) quá ngắn.',
      'Chạm pha đầu ra, sai thông số motor (F1-xx) hoặc kẹt cơ khí.',
    ],
    vomChecks: [
      'Ngắt điện chờ xả tụ, tháo dây motor đo cân bằng cuộn dây & cách điện PE.',
    ],
    fixes: [
      'Tăng F0-17 / F0-18, thực hiện Auto-tuning (F1-37) và kiểm tra cơ khí.',
    ],
  },
  {
    id: 'ino-err05-07',
    brand: 'Inovance',
    series: 'MD200 / MD290 / MD500 / MD520',
    code: 'Err05 / Err06 / Err07',
    title: 'Quá áp tăng tốc / giảm tốc / tốc độ đều',
    category: 'Quá áp',
    severity: 'critical',
    causes: [
      'Tải quán tính trả năng lượng ngược về tụ DC Bus.',
      'Điện áp nguồn lưới quá cao hoặc chưa gắn điện trở xả.',
    ],
    vomChecks: [
      'Đo điện áp nguồn AC đầu vào và đo điện trở xả nối tại (+)/PB.',
    ],
    fixes: [
      'Tăng thời gian giảm tốc F0-18 hoặc lắp thêm điện trở xả ngoài.',
    ],
  },
  {
    id: 'ino-err09',
    brand: 'Inovance',
    series: 'MD200 / MD290 / MD500',
    code: 'Err09',
    title: 'Thấp áp nguồn (Undervoltage)',
    category: 'Thấp áp',
    severity: 'warning',
    causes: [
      'Sụt áp lưới điện, mất pha đầu vào hoặc hỏng mạch nạp tụ.',
    ],
    vomChecks: [
      'Đo 3 pha tại cực R/S/T ngay khi cấp điện và lúc bắt đầu chạy.',
    ],
    fixes: [
      'Ổn định nguồn cấp, siết lại cos đầu vào và kiểm tra contactor nguồn.',
    ],
  },
  {
    id: 'ino-err10-11',
    brand: 'Inovance',
    series: 'MD200 / MD500',
    code: 'Err10 / Err11',
    title: 'Quá tải biến tần (Err10) / Quá tải motor (Err11)',
    category: 'Quá tải',
    severity: 'warning',
    causes: [
      'Tải nặng vượt quá dòng định mức hoặc cài sai F1-03 (dòng motor).',
    ],
    vomChecks: [
      'Kẹp ampe kìm 3 pha U/V/W kiểm tra dòng thực tế và độ cân bằng pha.',
    ],
    fixes: [
      'Cài chuẩn thông số motor F1-01 → F1-05; giảm tải hoặc nâng cấp công suất VFD.',
    ],
  },
  {
    id: 'ino-err12-13',
    brand: 'Inovance',
    series: 'MD290 / MD500',
    code: 'Err12 / Err13',
    title: 'Mất pha đầu vào (Err12) / Mất pha ngõ ra (Err13)',
    category: 'Mất pha',
    severity: 'warning',
    causes: [
      'Lỏng/cháy dây 1 pha tại R/S/T hoặc U/V/W, đứt cầu chì nhánh.',
    ],
    vomChecks: [
      'Đo áp 3 pha đầu vào và thông mạch cáp từ VFD tới hộp đấu dây motor.',
    ],
    fixes: [
      'Thay thế/bấm lại cos bị cháy xém, siết chặt vít cầu đấu.',
    ],
  },
  {
    id: 'ino-err14',
    brand: 'Inovance',
    series: 'MD200 / MD500',
    code: 'Err14',
    title: 'Quá nhiệt module IGBT (Module Overheat)',
    category: 'Quá nhiệt',
    severity: 'warning',
    causes: [
      'Tắc nghẽn khe gió tản nhiệt, hỏng quạt hoặc tủ điện quá nóng.',
    ],
    vomChecks: [
      'Kiểm tra quạt làm mát biến tần và đo nhiệt độ bên trong tủ.',
    ],
    fixes: [
      'Vệ sinh tản nhiệt, thay quạt VFD và giảm tần số mang F0-15.',
    ],
  },
  {
    id: 'ino-err16',
    brand: 'Inovance',
    series: 'MD200 / MD500',
    code: 'Err16',
    title: 'Lỗi truyền thông (Communication Fault)',
    category: 'Truyền thông',
    severity: 'info',
    causes: [
      'Đứt/nhiễu đường RS485 hoặc lệch cấu hình Modbus/CANopen (nhóm Fd).',
    ],
    vomChecks: [
      'Kiểm tra cực tính 485+/485- và điện trở đầu cuối 120Ω.',
    ],
    fixes: [
      'Đồng bộ baudrate Fd-00, định dạng Fd-01 và địa chỉ Slave Fd-02 với PLC.',
    ],
  },
  {
    id: 'ino-err23',
    brand: 'Inovance',
    series: 'MD290 / MD500 / MD520',
    code: 'Err23',
    title: 'Chạm đất ngõ ra (Short Circuit to Ground)',
    category: 'Chạm đất / Ngắn mạch',
    severity: 'critical',
    causes: [
      'Dây motor rò đất, nước thấm vào hộp đấu dây motor hoặc hỏng cách điện cuộn dây.',
    ],
    vomChecks: [
      'Tháo cáp khỏi cực U/V/W, dùng đồng hồ Megohm 500VDC đo cách điện từng pha xuống đất PE.',
    ],
    fixes: [
      'Khắc phục điểm chạm đất/ẩm nước trên cáp và motor trước khi cấp điện lại.',
    ],
  },
];

const FAULT_HAYSTACKS = new Map(
  VFD_FAULT_CODES.map((f) => [
    f.id,
    buildSearchHaystack([
      f.brand,
      f.series,
      f.code,
      f.title,
      f.category,
      ...f.causes,
      ...f.vomChecks,
      ...f.fixes,
    ]),
  ]),
);

export function searchVfdFaults(
  query: string,
  brand: VfdBrand | 'all',
  category: FaultCategory | 'all',
): VfdFaultCode[] {
  return VFD_FAULT_CODES.filter((f) => {
    if (brand !== 'all' && f.brand !== brand) return false;
    if (category !== 'all' && f.category !== category) return false;
    if (query.trim()) {
      const hay = FAULT_HAYSTACKS.get(f.id) || '';
      if (!matchesSearch(hay, query)) return false;
    }
    return true;
  });
}
