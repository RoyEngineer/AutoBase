import { family } from './helpers.mjs';

export const MODELS_SENSORS_PROCESS = [
  // ================= 027 INDUCTIVE SENSOR =================
  ...family(
    { deviceId: 'inductive-sensor', brandId: 'omron', seriesName: 'E2E NEXT / E2B', voltage: '10–30VDC', protocolOrSignal: 'PNP / NPN 3 dây', ipRating: 'IP67', certifications: ['CE', 'UL', 'IEC 60947-5-2'] },
    [
      ['E2E-X2ME1', 'M8 · 2mm · Shielded · NPN NO', 'Cảm biến tiệm cận kim loại kinh điển Nhật Bản'],
      ['E2E-X5ME1', 'M12 · 5mm · Shielded · NPN NO', 'Phổ biến nhất trên máy tự động châu Á'],
      ['E2E-X5F1', 'M12 · 4mm · Shielded · PNP NO', 'Chuẩn PNP cấp thẳng vào DI PLC Siemens/Beckhoff'],
      ['E2E-X10MF1', 'M18 · 10mm · Unshielded · PNP', 'Khoảng cách xa cho phát hiện pallet/bánh răng'],
      ['E2E-X14MD1', 'M18 · 14mm · 2 dây DC NO', 'Rút gọn dây đấu nối trên băng tải dài'],
      ['E2B-M12KS04-WP-B1', 'M12 · 4mm · PNP NO · Cáp 2m', 'Dòng kinh tế E2B thay thế nhanh cho nhà máy'],
    ],
  ),
  ...family(
    { deviceId: 'inductive-sensor', brandId: 'ifm', seriesName: 'IG / IF / II', voltage: '10–30VDC', protocolOrSignal: 'PNP NO / IO-Link', ipRating: 'IP67', certifications: ['CE', 'UL', 'IP69K'] },
    [
      ['IF5896', 'M12 · 4mm · Flush · M12 Plug', 'Vỏ inox, giắc M12 chống dầu cắt gọt'],
      ['IGT203', 'M18 · 8mm · Washdown IP69K', 'Chuyên cho thực phẩm/bia sữa rửa nước nóng'],
      ['IIS204', 'M30 · 15mm · Flush · PNP', 'Khoảng phát hiện xa chống nhiễu hàn'],
    ],
  ),
  ...family(
    { deviceId: 'inductive-sensor', brandId: 'sick', seriesName: 'IME', voltage: '10–30VDC', protocolOrSignal: 'PNP / NPN NO', ipRating: 'IP67', certifications: ['CE', 'UL'] },
    [
      ['IME12-04BPSZC0S', 'M12 · 4mm · Flush · M12 Plug', 'Cảm biến SICK chuẩn châu Âu chính xác cao'],
      ['IME18-08BPSZC0S', 'M18 · 8mm · Flush · M12 Plug', 'Bền bỉ trong môi trường rung sốc công nghiệp'],
    ],
  ),
  ...family(
    { deviceId: 'inductive-sensor', brandId: 'turck', seriesName: 'uprox+ Bi / Ni', voltage: '10–30VDC', protocolOrSignal: 'PNP NO / IO-Link', ipRating: 'IP68', certifications: ['CE', 'UL', 'Factor 1'] },
    [
      ['BI5U-M18-AP6X-H1141', 'M18 · 5mm · Factor 1', 'Nhận thép, inox, đồng, nhôm CÙNG khoảng cách'],
      ['BI10U-M18-AP6X-H1141', 'M18 · 10mm · Chống từ hàn', 'Chống nhiễu từ trường máy hàn điểm ô tô'],
    ],
  ),
  ...family(
    { deviceId: 'inductive-sensor', brandId: 'pepperl-fuchs', seriesName: 'NBB / NBN', voltage: '10–30VDC', protocolOrSignal: 'PNP / NAMUR Ex', ipRating: 'IP67', certifications: ['CE', 'UL', 'ATEX (opt)'] },
    [
      ['NBB4-12GM50-E2', 'M12 · 4mm · PNP NO', 'Chuẩn lắp máy toàn cầu của P+F'],
      ['NBB2-8GM30-E2', 'M8 · 2mm · PNP NO', 'Nhỏ gọn gắn trên tay gắp robot'],
      ['NBB5-18GM50-E2-V1', 'M18 · 5mm · M12 Plug', 'Độ tin cậy cao chống ngược cực'],
      ['NCB4-12GM40-N0', 'M12 · 4mm · NAMUR Ex ia', 'Dùng trong vùng cháy nổ Zone 0/1 qua IS Barrier', { tier: 'Ex', certifications: ['ATEX', 'IECEx', 'NAMUR'] }],
    ],
  ),
  ...family(
    { deviceId: 'inductive-sensor', brandId: 'autonics', seriesName: 'PR Series', voltage: '12–24VDC', protocolOrSignal: 'NPN / PNP NO', ipRating: 'IP67', certifications: ['CE', 'KC'] },
    [
      ['PR12-4DN', 'M12 · 4mm · NPN NO', 'Giá kinh tế, phổ biến nhất xưởng máy VN'],
      ['PR18-8DN', 'M18 · 8mm · NPN NO', 'Dùng nhiều trên băng tải đóng gói'],
    ],
  ),
  ...family(
    { deviceId: 'inductive-sensor', brandId: 'balluff', seriesName: 'BES', voltage: '10–30VDC', protocolOrSignal: 'PNP NO', ipRating: 'IP68', certifications: ['CE', 'UL'] },
    [
      ['BES M12MI-PSC40B-S04G', 'M12 · 4mm · Flush · M12', 'Chống nhiễu EMC xuất sắc trong dây chuyền ô tô'],
    ],
  ),
  ...family(
    { deviceId: 'inductive-sensor', brandId: 'schneider', seriesName: 'OsiSense XS', voltage: '12–24VDC', protocolOrSignal: 'PNP / NPN', ipRating: 'IP67', certifications: ['CE', 'UL'] },
    [
      ['XS612B1PAL2', 'M12 · 4mm · PNP NO', 'Vỏ đồng mạ niken chịu va đập'],
    ],
  ),

  // ================= 028 CAPACITIVE SENSOR =================
  ...family(
    { deviceId: 'capacitive-sensor', brandId: 'pepperl-fuchs', seriesName: 'CBN / CBB', voltage: '10–30VDC', protocolOrSignal: 'PNP NO/NC', ipRating: 'IP67', certifications: ['CE', 'UL'] },
    [
      ['CBN10-F46-E2', 'M18/Flat · 10mm · Nhựa/Chất lỏng', 'Phát hiện hạt nhựa, nước qua thành bồn không kim loại'],
      ['CJ10-30GM-E2-V1', 'M30 · 10mm · Flush', 'Chỉnh độ nhạy bằng biến trở trên thân'],
    ],
  ),
  ...family(
    { deviceId: 'capacitive-sensor', brandId: 'ifm', seriesName: 'KI / KG', voltage: '10–36VDC', protocolOrSignal: 'PNP / IO-Link', ipRating: 'IP67', certifications: ['CE', 'UL'] },
    [
      ['KI5082', 'M30 · 15mm · Chống bám dính', 'Nhận diện mức bột/hạt nhựa trong phễu cấp liệu'],
      ['KI0203', 'M30 · 15mm · 2 dây AC/DC', 'Dễ thay thế công tắc báo đầy bồn'],
    ],
  ),
  ...family(
    { deviceId: 'capacitive-sensor', brandId: 'autonics', seriesName: 'CR Series', voltage: '12–24VDC', protocolOrSignal: 'NPN NO', ipRating: 'IP66', certifications: ['CE'] },
    [
      ['CR18-8DN', 'M18 · 8mm · NPN NO', 'Cảm biến điện dung giá kinh tế'],
      ['CR30-15DN', 'M30 · 15mm · NPN NO', 'Phát hiện mực nước, gạo, cà phê trong silo nhựa'],
    ],
  ),

  // ================= 029 MAGNETIC CYLINDER SWITCH =================
  ...family(
    { deviceId: 'magnetic-cylinder-switch', brandId: 'smc', seriesName: 'D-M9 / D-A93', voltage: '5–24VDC', protocolOrSignal: '3-wire Solid State / Reed', ipRating: 'IP67', certifications: ['CE', 'UL'] },
    [
      ['D-M9B', '2 dây Solid-state · Rãnh chữ T', 'Cảm biến hành trình gắn rãnh xi-lanh SMC'],
      ['D-M9P', '3 dây PNP · LED đỏ', 'Nối thẳng PLC Siemens/Beckhoff'],
      ['D-M9N', '3 dây NPN · LED đỏ', 'Nối thẳng PLC Mitsubishi/Omron'],
      ['D-A93', 'Reed switch 2 dây · 24VDC/100VAC', 'Cảm biến từ cơ khí đa năng'],
    ],
  ),
  ...family(
    { deviceId: 'magnetic-cylinder-switch', brandId: 'festo', seriesName: 'SMT-8M', voltage: '10–30VDC', protocolOrSignal: 'PNP NO · M8', ipRating: 'IP68', certifications: ['CE', 'UL'] },
    [
      ['SMT-8M-A-PS-24V-E-0,3-M8D', 'Rãnh chữ T · PNP NO · Cáp M8', 'Chuyên cho xi-lanh Festo DSBC/ADN, chống từ hàn'],
    ],
  ),
  ...family(
    { deviceId: 'magnetic-cylinder-switch', brandId: 'airtac', seriesName: 'DMSH / CS1-J', voltage: '5–240V AC/DC', protocolOrSignal: 'Reed 2 dây', ipRating: 'IP67', certifications: ['CE'] },
    [
      ['DMSH-020', 'Reed 2 dây · Xy lanh AirTAC', 'Phổ biến cho xi-lanh SC/SDA/MAL'],
      ['DS1-J', 'Solid-state 3 dây · NPN/PNP', 'Tuổi thọ đóng cắt vô hạn cho chu kỳ nhanh'],
    ],
  ),

  // ================= 030 PHOTOELECTRIC SENSOR =================
  ...family(
    { deviceId: 'photo-sensor', brandId: 'omron', seriesName: 'E3Z / E3FA', voltage: '12–24VDC', protocolOrSignal: 'PNP / NPN (L-ON/D-ON)', ipRating: 'IP67', certifications: ['CE', 'UL'] },
    [
      ['E3Z-D61', 'Khuếch tán 100mm · NPN', 'Nhỏ gọn vuông chuẩn công nghiệp máy đóng gói'],
      ['E3Z-R61', 'Phản xạ gương 4m · NPN', 'Có phân cực chống phản chiếu nhầm vật bóng'],
      ['E3Z-T61', 'Thu-phát 15m · NPN', 'Độ tin cậy cao nhất trong môi trường bụi'],
      ['E3Z-LS61', 'BGS nền 200mm · NPN', 'Chống nhận nhầm màu nền phía sau băng tải'],
      ['E3FA-RP11', 'M18 · Phản xạ gương 4m · PNP', 'Thân trụ dễ lắp đặt thay thế nhanh'],
    ],
  ),
  ...family(
    { deviceId: 'photo-sensor', brandId: 'sick', seriesName: 'W16 / WTB4', voltage: '10–30VDC', protocolOrSignal: 'PNP / IO-Link', ipRating: 'IP67', certifications: ['CE', 'UL', 'IP69K'] },
    [
      ['WTB4FP-22161120A00', 'WTB4 · BGS · IO-Link', 'Cảm biến quang siêu nhỏ chính xác cao phát hiện màng mỏng'],
      ['WLD16P-241621A0ZZZ', 'W16 · Phản xạ gương · PinPoint', 'Tia LED đỏ siêu sáng dễ căn chỉnh gương'],
    ],
  ),
  ...family(
    { deviceId: 'photo-sensor', brandId: 'keyence', seriesName: 'PZ-G / LR-Z', voltage: '10–30VDC', protocolOrSignal: 'PNP / NPN / IO-Link', ipRating: 'IP67', certifications: ['CE', 'UL'] },
    [
      ['PZ-G51N', 'Phản xạ gương 4m · NPN', 'Cảm biến quang vỏ kín IP69K siêu bền'],
      ['PZ-G61P', 'Thu-phát 20m · PNP', 'Phù hợp dây chuyền nước giải khát rửa nước'],
    ],
  ),
  ...family(
    { deviceId: 'photo-sensor', brandId: 'banner', seriesName: 'QS18', voltage: '10–30VDC', protocolOrSignal: 'PNP / NPN Bipolar', ipRating: 'IP67', certifications: ['UL', 'CE'] },
    [
      ['QS18VP6LP', 'Phản xạ gương phân cực · PNP', 'Chuẩn cảm biến quang phổ biến số 1 Bắc Mỹ'],
      ['QS18VN6FF100', 'BGS cố định 100mm · NPN', 'Phát hiện chính xác không phụ thuộc màu sản phẩm'],
    ],
  ),
  ...family(
    { deviceId: 'photo-sensor', brandId: 'autonics', seriesName: 'BJ Series', voltage: '12–24VDC', protocolOrSignal: 'NPN / PNP', ipRating: 'IP65', certifications: ['CE', 'KC'] },
    [
      ['BJ3M-PDT', 'Phản xạ gương 3m · BGS', 'Nhận vật đen/bóng ổn định giá kinh tế'],
      ['BJ15M-TDT', 'Thu-phát 15m', 'Lắp cổng đếm thùng carton trên băng tải'],
    ],
  ),
  ...family(
    { deviceId: 'photo-sensor', brandId: 'panasonic', seriesName: 'EX-10 / CX-400', voltage: '12–24VDC', protocolOrSignal: 'NPN / PNP', ipRating: 'IP67', certifications: ['JIS', 'CE', 'UL'] },
    [
      ['EX-13A', 'Thu-phát siêu mỏng 3.5mm', 'Lắp khe hẹp máy dán nhãn/PCB'],
      ['CX-441', 'BGS 100mm · LED đỏ rõ', 'Chống nhiễu nền băng tải sáng bóng'],
    ],
  ),

  // ================= 031 FIBER OPTIC SENSOR =================
  ...family(
    { deviceId: 'fiber-optic-sensor', brandId: 'keyence', seriesName: 'FS-N40 / FU', voltage: '12–24VDC', protocolOrSignal: 'PNP / NPN / IO-Link', ipRating: 'IP40 (Amp)', certifications: ['CE', 'UL'] },
    [
      ['FS-N41N', 'Bộ khuếch đại sợi quang · NPN', 'Tự hiệu chỉnh Auto-tuning 1 nút nhấn, màn OLED'],
      ['FS-N41P', 'Bộ khuếch đại sợi quang · PNP', 'Phát hiện cực nhỏ (mũi kim, IC, sợi chỉ)'],
      ['FU-35FA', 'Đầu sợi quang phản xạ M4', 'Chịu nhiệt, luồn sâu vào vị trí chật hẹp'],
    ],
  ),
  ...family(
    { deviceId: 'fiber-optic-sensor', brandId: 'omron', seriesName: 'E3X-HD / E32', voltage: '12–24VDC', protocolOrSignal: 'NPN / PNP', ipRating: 'IP50', certifications: ['CE', 'UL'] },
    [
      ['E3X-HD11', 'Bộ khuếch đại Smart Fiber · NPN', 'Tự bù suy hao bụi bẩn lâu dài'],
      ['E3X-HD41', 'Bộ khuếch đại Smart Fiber · PNP', 'Đáp ứng siêu nhanh 50µs'],
    ],
  ),
  ...family(
    { deviceId: 'fiber-optic-sensor', brandId: 'panasonic', seriesName: 'FX-500', voltage: '12–24VDC', protocolOrSignal: 'NPN / PNP', ipRating: 'IP40', certifications: ['JIS', 'CE'] },
    [
      ['FX-501', 'Khuếch đại màn số đôi · NPN', 'Dễ đọc ngưỡng & giá trị thực thời'],
    ],
  ),

  // ================= 032 LASER DISTANCE SENSOR =================
  ...family(
    { deviceId: 'laser-distance-sensor', brandId: 'keyence', seriesName: 'LR-Z / IL', voltage: '10–30VDC', protocolOrSignal: '4–20mA / IO-Link / PNP', ipRating: 'IP67', certifications: ['CE', 'UL', 'Class 1/2'] },
    [
      ['LR-ZB100N', 'CMOS Laser 100mm · NPN', 'Phát hiện vật đen bóng, nghiêng, trong suốt không lệch'],
      ['LR-ZB250P', 'CMOS Laser 250mm · PNP', 'Vỏ thép không gỉ SUS316L IP69K'],
      ['IL-100', 'Đo độ dày/cao 75–130mm · ±4µm', 'Đo kiểm kích thước trực tiếp trên dây chuyền'],
    ],
  ),
  ...family(
    { deviceId: 'laser-distance-sensor', brandId: 'sick', seriesName: 'DT35 / OD2000', voltage: '12–30VDC', protocolOrSignal: '4–20mA / 0–10V / IO-Link', ipRating: 'IP67', certifications: ['CE', 'UL'] },
    [
      ['DT35-B15251', 'ToF Laser 0.05–12m · IO-Link', 'Định vị xe nâng, độ cao chồng pallet, cuộn thép'],
      ['OD2000-0301', 'Triangulation 30mm · ±1µm', 'Đo độ phẳng pin EV & chi tiết cơ khí chính xác'],
    ],
  ),
  ...family(
    { deviceId: 'laser-distance-sensor', brandId: 'banner', seriesName: 'Q4X', voltage: '10–30VDC', protocolOrSignal: 'PNP / 4–20mA / IO-Link', ipRating: 'IP69K', certifications: ['UL', 'CE'] },
    [
      ['Q4XTKLAF300-Q8', 'Laser 25–300mm · M12', 'Màn hình số rõ, phát hiện sai khác màu đen trên nền đen'],
    ],
  ),
  ...family(
    { deviceId: 'laser-distance-sensor', brandId: 'ifm', seriesName: 'O1D', voltage: '18–30VDC', protocolOrSignal: '4–20mA / IO-Link', ipRating: 'IP67', certifications: ['CE', 'UL'] },
    [
      ['O1D100', 'PMD ToF Laser 0.2–10m', 'Chống nhiễu ánh sáng mặt trời/đèn nhà xưởng'],
    ],
  ),
  ...family(
    { deviceId: 'laser-distance-sensor', brandId: 'panasonic', seriesName: 'HG-C', voltage: '12–24VDC', protocolOrSignal: '0–5V / 4–20mA', ipRating: 'IP67', certifications: ['JIS', 'CE'] },
    [
      ['HG-C1100', 'Đo dịch chuyển 100±35mm · ±70µm', 'Nhỏ gọn, giá hợp lý cho đo độ võng/chiều cao'],
    ],
  ),

  // ================= 033 ULTRASONIC SENSOR =================
  ...family(
    { deviceId: 'ultrasonic-sensor', brandId: 'pepperl-fuchs', seriesName: 'UC Series', voltage: '10–30VDC', protocolOrSignal: '4–20mA / 0–10V / IO-Link', ipRating: 'IP67', certifications: ['CE', 'UL'] },
    [
      ['UC500-30GM-IUR2-V15', 'M30 · 500mm · Analog + PNP', 'Đo vật trong suốt, bọt lỏng, màng film bóng'],
      ['UC2000-30GM-IUR2-V15', 'M30 · 2000mm · Analog', 'Đo mức bồn nước/cuộn giấy không tiếp xúc'],
    ],
  ),
  ...family(
    { deviceId: 'ultrasonic-sensor', brandId: 'sick', seriesName: 'UM30', voltage: '9–30VDC', protocolOrSignal: '4–20mA / 0–10V / PNP', ipRating: 'IP67', certifications: ['CE', 'UL'] },
    [
      ['UM30-213111', '30–250mm · Bù nhiệt tự động', 'Chính xác cao không phụ thuộc màu/độ trong suốt'],
      ['UM30-214111', '200–1300mm · Analog', 'Đo mức phễu hạt nhựa & nước thải'],
    ],
  ),
  ...family(
    { deviceId: 'ultrasonic-sensor', brandId: 'banner', seriesName: 'T30UX', voltage: '12–24VDC', protocolOrSignal: '4–20mA / 0–10V', ipRating: 'IP67', certifications: ['UL', 'CE'] },
    [
      ['T30UXUA', '100–1000mm · Compact', 'Thích hợp đo mức bồn nhỏ ngoài trời'],
    ],
  ),

  // ================= 034 LIMIT SWITCH =================
  ...family(
    { deviceId: 'limit-switch', brandId: 'omron', seriesName: 'WLCA / D4C', voltage: '125–250VAC / 24VDC', protocolOrSignal: '1NO + 1NC cơ khí', ipRating: 'IP67', certifications: ['JIS', 'CE', 'UL'] },
    [
      ['WLCA2-N', 'Cần lăn tiêu chuẩn · Chịu tải', 'Công tắc hành trình huyền thoại trên máy nặng/cẩu trục'],
      ['WLNJ-N', 'Cần lò xo đa hướng', 'Phát hiện vật chạm từ nhiều góc'],
      ['D4C-1620', 'Gọn kín IP67 · Cáp đúc', 'Chống dầu tưới nguội máy CNC'],
    ],
  ),
  ...family(
    { deviceId: 'limit-switch', brandId: 'schneider', seriesName: 'OsiSense XCK', voltage: '240VAC / 24VDC', protocolOrSignal: '1NO + 1NC', ipRating: 'IP66', certifications: ['CE', 'UL', 'IEC 60947-5-1'] },
    [
      ['XCKN2118P20', 'Vỏ nhựa · Cần lăn', 'Kinh tế, độ bền cơ khí >10 triệu lần'],
      ['XCMD2115L1', 'Vỏ kim loại nhỏ · Cáp 1m', 'Đóng gói nhỏ gọn trên đồ gá'],
    ],
  ),
  ...family(
    { deviceId: 'limit-switch', brandId: 'azbil', seriesName: 'SL1 / 1LS', voltage: '125–250VAC', protocolOrSignal: 'SPDT cơ khí', ipRating: 'IP67', certifications: ['JIS', 'UL', 'CE'] },
    [
      ['SL1-A', 'Thân siêu mỏng · Con lăn', 'Siêu phổ biến trong máy lắp ráp Nhật'],
    ],
  ),

  // ================= 035 INCREMENTAL ENCODER =================
  ...family(
    { deviceId: 'incremental-encoder', brandId: 'omron', seriesName: 'E6B2-CWZ', voltage: '5–24VDC', protocolOrSignal: 'A/B/Z · Open Collector / Line Driver', ipRating: 'IP50', certifications: ['CE', 'JIS'] },
    [
      ['E6B2-CWZ6C 1000P/R', 'Ø40mm · 1000 PPR · NPN', 'Đo tốc độ băng tải & đếm chiều dài cắt'],
      ['E6B2-CWZ6C 2000P/R', 'Ø40mm · 2000 PPR · NPN', 'Độ phân giải cao gắn trục động cơ'],
      ['E6B2-CWZ1X 1000P/R', '5VDC · Line Driver RS422', 'Chống nhiễu tốt cho khoảng cách kéo cáp xa'],
    ],
  ),
  ...family(
    { deviceId: 'incremental-encoder', brandId: 'sick', seriesName: 'DBS60', voltage: '10–30VDC', protocolOrSignal: 'HTL / TTL (A/B/Z)', ipRating: 'IP65', certifications: ['CE', 'UL'] },
    [
      ['DBS60E-S4EA01024', 'Ø58mm · 1024 PPR · Trục đặc', 'Encoder công nghiệp nặng chống bụi ẩm'],
      ['DBS60E-B4EA02048', 'Ø58mm · 2048 PPR · Trục rỗng', 'Gắn thẳng lên đuôi động cơ băng tải/cẩu'],
    ],
  ),
  ...family(
    { deviceId: 'incremental-encoder', brandId: 'autonics', seriesName: 'E40S / E50S', voltage: '12–24VDC', protocolOrSignal: 'Totem Pole / Line Driver', ipRating: 'IP50', certifications: ['CE', 'KC'] },
    [
      ['E40S6-1000-3-T-24', 'Ø40mm · 1000 PPR · Totem', 'Tương thích cả NPN lẫn PNP kinh tế'],
      ['E50S8-2000-3-N-24', 'Ø50mm · 2000 PPR · NPN', 'Chịu tải trục khỏe cho máy bao bì'],
    ],
  ),

  // ================= 036 ABSOLUTE ENCODER =================
  ...family(
    { deviceId: 'absolute-encoder', brandId: 'sick', seriesName: 'AFM60 / AVM58', voltage: '10–32VDC', protocolOrSignal: 'PROFINET / EtherNet/IP / SSI', ipRating: 'IP65', certifications: ['CE', 'UL'] },
    [
      ['AFM60A-S4PB018x12', 'Multi-turn 30-bit · PROFINET', 'Nhớ chính xác góc & số vòng kể cả khi mất điện'],
      ['AFM60B-S4AA012x12', 'Multi-turn · SSI', 'Nối thẳng module SSI tốc độ cao'],
    ],
  ),
  ...family(
    { deviceId: 'absolute-encoder', brandId: 'pepperl-fuchs', seriesName: 'PVM58', voltage: '10–30VDC', protocolOrSignal: 'PROFINET / PROFIBUS DP', ipRating: 'IP65', certifications: ['CE', 'UL'] },
    [
      ['PVM58N-011AGR0BN-1213', 'Multi-turn 25-bit · PROFIBUS', 'Chuẩn định vị cẩu trục/cửa đập thủy điện'],
    ],
  ),
  ...family(
    { deviceId: 'absolute-encoder', brandId: 'balluff', seriesName: 'BRG Absolute', voltage: '10–30VDC', protocolOrSignal: 'IO-Link / PROFINET', ipRating: 'IP67', certifications: ['CE', 'UL'] },
    [
      ['BRG0001', 'Single/Multi-turn · IO-Link', 'Thiết lập điểm 0 dễ dàng qua mạng IO-Link'],
    ],
  ),

  // ================= 037 MAGNETOSTRICTIVE SENSOR =================
  ...family(
    { deviceId: 'magnetostrictive-sensor', brandId: 'balluff', seriesName: 'Micropulse BTL7', voltage: '10–30VDC', protocolOrSignal: '4–20mA / SSI / PROFINET', ipRating: 'IP67', certifications: ['CE', 'UL'] },
    [
      ['BTL7-A501-M0500-B-S32', 'Hành trình 500mm · 0–10V/4–20mA', 'Đo vị trí pít-tông máy ép nhựa/đúc không mòn'],
      ['BTL7-E500-M1000-B-S32', 'Hành trình 1000mm · 4–20mA', 'Độ lặp lại tới ±2µm trong xi-lanh thủy lực'],
    ],
  ),
  ...family(
    { deviceId: 'magnetostrictive-sensor', brandId: 'turck', seriesName: 'WIM / Li Linear', voltage: '15–30VDC', protocolOrSignal: '4–20mA / IO-Link', ipRating: 'IP67', certifications: ['CE', 'UL'] },
    [
      ['LI500P0-Q25LM0-LIU5X3-H1151', 'Inductive Linear 500mm · IO-Link', 'Đo không tiếp xúc chống nhiễu từ tốt'],
    ],
  ),

  // ================= 038 VISION CAMERA =================
  ...family(
    { deviceId: 'vision-camera', brandId: 'cognex', seriesName: 'In-Sight 2800 / 3800', voltage: '24VDC / PoE', protocolOrSignal: 'EtherNet/IP / PROFINET / Modbus', ipRating: 'IP67', certifications: ['CE', 'UL'] },
    [
      ['IS2800C-011', 'In-Sight 2800 · AI Edge Learning', 'Phát hiện lỗi ngoại quan/OCR dạy nhanh chỉ với vài ảnh mẫu'],
      ['IS3801M', 'In-Sight 3800 · 1.6MP Mono', 'Tốc độ cao, đèn & ống kính mô-đun thay linh hoạt'],
      ['DM280-1400', 'DataMan 280 · Barcode AI', 'Đọc mã 1D/2D/DPM khắc laser bị mờ/xước'],
    ],
  ),
  ...family(
    { deviceId: 'vision-camera', brandId: 'keyence', seriesName: 'IV3 / CV-X', voltage: '24VDC', protocolOrSignal: 'EtherNet/IP / PROFINET', ipRating: 'IP67', certifications: ['CE', 'UL'] },
    [
      ['IV3-G500CA', 'IV3 AI Vision · Color · Auto-Focus', 'Cảm biến thị giác AI dễ cài đặt nhất cho kiểm lỗi hiện diện'],
      ['CV-X450F', 'CV-X Controller · Multi-Cam', 'Hỗ trợ tới 4 camera độ phân giải cao/3D'],
      ['SR-X100', 'Barcode Reader AI', 'Đọc mã QR/DataMatrix đa khoảng cách 50–1000mm'],
    ],
  ),
  ...family(
    { deviceId: 'vision-camera', brandId: 'ifm', seriesName: 'O2D500', voltage: '24VDC', protocolOrSignal: 'EtherNet/IP / PROFINET', ipRating: 'IP67', certifications: ['CE', 'UL'] },
    [
      ['O2D500', 'Contour Recognition · Integrated LED', 'Kiểm tra hình dáng & đếm chi tiết cơ khí'],
    ],
  ),

  // ================= 039 INDUSTRIAL RFID =================
  ...family(
    { deviceId: 'industrial-rfid', brandId: 'sick', seriesName: 'RFU620', voltage: '10–30VDC', protocolOrSignal: 'PROFINET / EtherNet/IP / PoE', ipRating: 'IP67', certifications: ['CE', 'FCC'] },
    [
      ['RFU620-10100', 'UHF · Đọc xa 2m · Ăng-ten sẵn', 'Theo dõi pallet/khay hàng tự động qua cổng kho'],
    ],
  ),
  ...family(
    { deviceId: 'industrial-rfid', brandId: 'balluff', seriesName: 'BIS M / BIS V', voltage: '24VDC', protocolOrSignal: 'IO-Link / PROFINET', ipRating: 'IP67', certifications: ['CE', 'UL'] },
    [
      ['BIS M-4008-001-002-S4', 'HF 13.56MHz · IO-Link', 'Định danh pallet lắp ráp ô tô & pin EV'],
    ],
  ),
  ...family(
    { deviceId: 'industrial-rfid', brandId: 'turck', seriesName: 'BLident TN', voltage: '24VDC', protocolOrSignal: 'PROFINET / Modbus TCP', ipRating: 'IP67', certifications: ['CE', 'UL'] },
    [
      ['TN-Q14-0.15-RS4.47T', 'HF 13.56MHz · Chịu dầu', 'Đọc thẻ bền trên đồ gá CNC & kho thông minh'],
    ],
  ),

  // ================= 040 PT100 RTD =================
  ...family(
    { deviceId: 'pt100', brandId: 'wika', seriesName: 'TR10 / TR30', voltage: 'Thụ động / 24VDC (TX)', protocolOrSignal: '3-wire Pt100 / 4–20mA HART', ipRating: 'IP65', certifications: ['IEC 60751', 'ATEX (opt)', 'CE'] },
    [
      ['TR10-B-100-A', 'Pt100 Class A · 3 dây · Ren G1/2', 'Cảm biến nhiệt độ có đầu củ hành lắp thermowell'],
      ['TR10-C-TX-HART', 'Pt100 + Transmitter 4–20mA HART', 'Truyền xa chống nhiễu sụt áp dây dẫn'],
      ['TR34-M12-200', 'Nhỏ gọn ren M12 · 4–20mA', 'Chuyên lắp ống dẫn dầu/khí/thực phẩm'],
    ],
  ),
  ...family(
    { deviceId: 'pt100', brandId: 'endress-hauser', seriesName: 'iTHERM TM411', voltage: '24VDC (TMT)', protocolOrSignal: '4–20mA HART / IO-Link', ipRating: 'IP66/67', certifications: ['IEC 60751', 'ATEX', '3-A', 'SIL 2'] },
    [
      ['TM411-A1B2C1', 'QuickSens Pt100 · Hygienic', 'Đáp ứng siêu nhanh 0.75s cho tiệt trùng UHT thực phẩm'],
    ],
  ),
  ...family(
    { deviceId: 'pt100', brandId: 'ifm', seriesName: 'TA / TN', voltage: '18–32VDC', protocolOrSignal: '4–20mA / IO-Link', ipRating: 'IP69K', certifications: ['CE', 'UL'] },
    [
      ['TA2115', 'Pt1000/Pt100 · Que 50mm · IO-Link', 'Báo nhiệt trực tiếp, không cần bộ chuyển đổi rời'],
    ],
  ),

  // ================= 041 THERMOCOUPLE =================
  ...family(
    { deviceId: 'thermocouple', brandId: 'wika', seriesName: 'TC10', voltage: 'Thụ động (mV)', protocolOrSignal: 'Type K / J / S / B', ipRating: 'IP65', certifications: ['IEC 60584', 'ATEX (opt)', 'CE'] },
    [
      ['TC10-B-K-300', 'Type K · 0–1100°C · Inconel', 'Cặp nhiệt điện lò hơi/lò nung công nghiệp'],
      ['TC10-B-J-200', 'Type J · 0–750°C', 'Nhiệt máy ép nhựa, máy hàn túi'],
      ['TC10-H-S-800', 'Type S · 0–1600°C · Sứ', 'Lò luyện thép, thủy tinh nhiệt độ cực cao'],
    ],
  ),
  ...family(
    { deviceId: 'thermocouple', brandId: 'omron', seriesName: 'E52-CA', voltage: 'Thụ động (mV)', protocolOrSignal: 'Type K', ipRating: 'IP50', certifications: ['JIS', 'CE'] },
    [
      ['E52-CA20AY-D3.2', 'Type K · Đầu dò lò xo', 'Phổ biến nhất trên máy đóng gói & nhựa'],
    ],
  ),

  // ================= 042 IR PYROMETER =================
  ...family(
    { deviceId: 'ir-pyrometer', brandId: 'ifm', seriesName: 'TW2000', voltage: '18–32VDC', protocolOrSignal: '4–20mA / IO-Link', ipRating: 'IP65', certifications: ['CE'] },
    [
      ['TW2000', '0–1000°C · Tỷ lệ quang 20:1', 'Đo nhiệt phôi thép nóng, con lăn đang quay'],
    ],
  ),
  ...family(
    { deviceId: 'ir-pyrometer', brandId: 'flir', seriesName: 'Extech / Fixed IR', voltage: '24VDC / Pin', protocolOrSignal: 'Laser spot', ipRating: 'IP54', certifications: ['CE'] },
    [
      ['FLIR TG54-2', '-30 đến +850°C · 24:1', 'Súng đo nhiệt hồng ngoại cầm tay bảo trì cơ điện'],
    ],
  ),

  // ================= 043 PRESSURE TRANSMITTER =================
  ...family(
    { deviceId: 'pressure-tx', brandId: 'wika', seriesName: 'A-10 / S-20', voltage: '8–30VDC', protocolOrSignal: '4–20mA 2 dây', ipRating: 'IP67', certifications: ['CE', 'UL', 'IEC 61298'] },
    [
      ['A-10 0–10 bar G1/4', '0–10 bar · ±0.5% FS · 4–20mA', 'Cảm biến áp suất khí nén/bơm nước phổ biến nhất'],
      ['A-10 0–16 bar G1/4', '0–16 bar · ±0.5% FS · 4–20mA', 'Đo áp suất đường ống cấp nước/chiller'],
      ['S-20 0–250 bar G1/2', '0–250 bar · ±0.25% FS', 'Đo áp suất hệ thống thủy lực công nghiệp nặng'],
    ],
  ),
  ...family(
    { deviceId: 'pressure-tx', brandId: 'danfoss', seriesName: 'MBS 3000', voltage: '10–30VDC', protocolOrSignal: '4–20mA 2 dây', ipRating: 'IP65', certifications: ['CE', 'UL'] },
    [
      ['060G1124', 'MBS 3000 · 0–10 bar · G1/4', 'Chuẩn công nghiệp bơm tăng áp & máy nén khí'],
      ['060G1125', 'MBS 3000 · 0–16 bar · G1/4', 'Chống rung sốc thủy lực rất tốt'],
    ],
  ),
  ...family(
    { deviceId: 'pressure-tx', brandId: 'ifm', seriesName: 'PN7094 / PN2094', voltage: '18–30VDC', protocolOrSignal: '4–20mA + 2×PNP / IO-Link', ipRating: 'IP67', certifications: ['CE', 'UL', 'IP69K'] },
    [
      ['PN7094', '0–10 bar · Màn hình LED', 'Cảm biến áp suất số 2 ngõ ra công tắc, xoay được đầu'],
      ['PN2092', '0–100 bar · Thủy lực · IO-Link', 'Bền bỉ tới 50 triệu chu kỳ màng gốm'],
    ],
  ),
  ...family(
    { deviceId: 'pressure-tx', brandId: 'endress-hauser', seriesName: 'Cerabar PMP51 / PMP71', voltage: '10.5–45VDC', protocolOrSignal: '4–20mA HART', ipRating: 'IP66/68', certifications: ['ATEX', 'SIL 3', 'HART'], tier: 'Ex' },
    [
      ['PMP51-AA21JA1', 'Cerabar M · Màng kim loại · HART', 'Đo áp suất hơi/hóa chất có độ chính xác ±0.15%'],
      ['PMP71-ABA1P21', 'Cerabar S · ±0.075% · SIL 3', 'Dùng cho lọc hóa dầu, nồi hơi cao áp'],
    ],
  ),
  ...family(
    { deviceId: 'pressure-tx', brandId: 'ashcroft', seriesName: 'G2 / T2', voltage: '9–36VDC', protocolOrSignal: '4–20mA / 0–5V', ipRating: 'IP67', certifications: ['UL', 'CE'] },
    [
      ['G2-7-M02-42-F2-0-10BAR', '0–10 bar · ±1% FS · Heavy', 'Chuyên cho bơm, thủy lực Bắc Mỹ'],
    ],
  ),
  ...family(
    { deviceId: 'pressure-tx', brandId: 'fuji-electric', seriesName: 'FCX-AIV', voltage: '10.5–45VDC', protocolOrSignal: '4–20mA HART', ipRating: 'IP67', certifications: ['ATEX', 'SIL 2', 'HART'], tier: 'Ex' },
    [
      ['FKG-AIV-G', 'Gauge · ±0.04% · Silicon chip', 'Ổn định lâu dài 15 năm không trôi điểm 0'],
    ],
  ),

  // ================= 044 DP TRANSMITTER =================
  ...family(
    { deviceId: 'dp-transmitter', brandId: 'emerson', seriesName: 'Rosemount 3051 / 2051', voltage: '10.5–42.4VDC', protocolOrSignal: '4–20mA HART / FF', ipRating: 'IP66/68', certifications: ['ATEX', 'SIL 3', 'CSA', 'HART'], tier: 'Ex' },
    [
      ['3051CD2A22A1A', '3051CD · -622..+622 mbar · HART', 'Transmitter chênh áp huyền thoại toàn cầu'],
      ['3051S1CD', '3051S · Ultra ±0.025% · SIL 3', 'Chuẩn đo lưu lượng orifice & mức bồn cao áp'],
      ['2051CD2A', '2051CD · Kinh tế · HART', 'Lựa chọn tối ưu chi phí cho tiện ích hơi/nước'],
    ],
  ),
  ...family(
    { deviceId: 'dp-transmitter', brandId: 'yokogawa', seriesName: 'EJX / EJA110E', voltage: '10.5–42VDC', protocolOrSignal: '4–20mA HART', ipRating: 'IP67', certifications: ['ATEX', 'SIL 2', 'HART'], tier: 'Ex' },
    [
      ['EJA110E-JHS5G-912NN', 'EJA110E · DPharp · ±0.055%', 'Cảm biến cộng hưởng silicon siêu ổn định Nhật Bản'],
      ['EJX110A-JHS5G', 'EJX110A · SIL 3 · High Perf', 'Chủ lực nhà máy điện & lọc hóa dầu châu Á'],
    ],
  ),
  ...family(
    { deviceId: 'dp-transmitter', brandId: 'endress-hauser', seriesName: 'Deltabar PMD75', voltage: '10.5–45VDC', protocolOrSignal: '4–20mA HART', ipRating: 'IP66/68', certifications: ['ATEX', 'SIL 3', 'HART'], tier: 'Ex' },
    [
      ['PMD75-ABA7H21', 'Deltabar S · Chênh áp SIL 3', 'Đo lưu lượng, mức bồn kín áp suất cao'],
    ],
  ),
  ...family(
    { deviceId: 'dp-transmitter', brandId: 'honeywell', seriesName: 'SmartLine STD800', voltage: '10.8–42.4VDC', protocolOrSignal: '4–20mA HART / FF', ipRating: 'IP67', certifications: ['ATEX', 'SIL 3', 'CSA'] },
    [
      ['STD820-E1AC4AS', 'STD820 · 0–100 kPa · ±0.0375%', 'Thiết kế mô-đun thay sensor dễ bảo trì'],
    ],
  ),

  // ================= 045 PRESSURE SWITCH =================
  ...family(
    { deviceId: 'pressure-switch', brandId: 'danfoss', seriesName: 'KP / KPI', voltage: '250VAC / 24VDC', protocolOrSignal: 'SPDT cơ khí', ipRating: 'IP30/44', certifications: ['CE', 'UL'] },
    [
      ['060-121766', 'KPI 35 · -0.2..8 bar', 'Công tắc áp suất cơ khí bảo vệ bơm chạy khô'],
      ['060-121966', 'KPI 36 · 4–12 bar', 'Cài đặt điểm cắt & hysteresis cơ khí trực quan'],
    ],
  ),
  ...family(
    { deviceId: 'pressure-switch', brandId: 'smc', seriesName: 'ISE30A / ISE20', voltage: '12–24VDC', protocolOrSignal: 'PNP / NPN + Analog', ipRating: 'IP40', certifications: ['CE', 'UL'] },
    [
      ['ISE30A-01-N-L', 'Khí nén 0–1 MPa · NPN', 'Hiển thị LED xanh/đỏ ngay trên cụm FRL'],
      ['ISE20A-R-01-P', 'Khí nén 0–1 MPa · PNP', 'Cảnh báo tụt áp khí nén cho hệ thống robot'],
    ],
  ),
  ...family(
    { deviceId: 'pressure-switch', brandId: 'ashcroft', seriesName: 'B400', voltage: '250VAC', protocolOrSignal: 'SPDT Snap Action', ipRating: 'IP66', certifications: ['UL', 'ATEX (opt)'] },
    [
      ['B424V', '0–10 bar · Vỏ NEMA 4X', 'Chuyên cho nhà máy ngoài trời ăn mòn hóa chất'],
    ],
  ),

  // ================= 046 MAG FLOWMETER =================
  ...family(
    { deviceId: 'mag-flowmeter', brandId: 'endress-hauser', seriesName: 'Promag P300 / W400', voltage: '100–230VAC / 24VDC', protocolOrSignal: '4–20mA HART / PROFINET', ipRating: 'IP67/68', certifications: ['ATEX', 'SIL 2', 'MID'] },
    [
      ['5P3B50-AAIBAEA', 'Promag P300 · DN50 · PTFE', 'Đo lưu lượng hóa chất ăn mòn, chịu nhiệt 150°C'],
      ['5W4C1H-ALHA0', 'Promag W400 · DN100 · Nước', 'Chuyên nước cấp & nước thải, Heartbeat tự chẩn đoán'],
      ['5W4C2H-ALHA0', 'Promag W400 · DN200 · IP68', 'Chôn ngầm được dưới hố van ngập nước'],
    ],
  ),
  ...family(
    { deviceId: 'mag-flowmeter', brandId: 'krohne', seriesName: 'OPTIFLUX 2300 / 4300', voltage: '100–230VAC / 24VDC', protocolOrSignal: '4–20mA HART / Modbus', ipRating: 'IP67', certifications: ['MID', 'ATEX', 'SIL 2'] },
    [
      ['OPTIFLUX 2300 C DN80', 'DN80 · Hard Rubber · Nước', 'Chuẩn mực nhà máy xử lý nước đô thị/CN'],
      ['OPTIFLUX 4300 C DN50', 'DN50 · PFA · Hóa chất', 'Chịu axit/kiềm nồng độ cao, độ chính xác ±0.2%'],
    ],
  ),
  ...family(
    { deviceId: 'mag-flowmeter', brandId: 'yokogawa', seriesName: 'ADMAG Total Insight AXG', voltage: '24VDC / 230VAC', protocolOrSignal: '4–20mA HART / Modbus', ipRating: 'IP67', certifications: ['ATEX', 'SIL 2', 'HART'] },
    [
      ['AXG050-GA000', 'AXG · DN50 · Dual Freq', 'Khử nhiễu bùn đặc/bột giấy cực tốt'],
    ],
  ),
  ...family(
    { deviceId: 'mag-flowmeter', brandId: 'emerson', seriesName: 'Rosemount 8705', voltage: '24VDC / 230VAC', protocolOrSignal: '4–20mA HART', ipRating: 'IP68', certifications: ['CSA', 'ATEX', 'FM'] },
    [
      ['8705TSA040', 'DN100 · Flanged · PTFE', 'Độ bền thân hàn kín cho ngành giấy & khai khoáng'],
    ],
  ),

  // ================= 047 CORIOLIS FLOWMETER =================
  ...family(
    { deviceId: 'coriolis-flowmeter', brandId: 'endress-hauser', seriesName: 'Promass F300 / E300', voltage: '24VDC / 100–230VAC', protocolOrSignal: '4–20mA HART / PROFINET', ipRating: 'IP67', certifications: ['ATEX', 'SIL 3', 'MID'], tier: 'Ex' },
    [
      ['8F3B25-AAIBAAA', 'Promass F300 · DN25 · ±0.1%', 'Đo đồng thời lưu lượng khối, tỷ trọng & nhiệt độ'],
      ['8E3B50-AAIBAAA', 'Promass E300 · DN50 · ±0.15%', 'Kinh tế cho định lượng hóa chất & phụ gia'],
    ],
  ),
  ...family(
    { deviceId: 'coriolis-flowmeter', brandId: 'emerson', seriesName: 'Micro Motion F-Series', voltage: '24VDC / 230VAC', protocolOrSignal: '4–20mA HART / Modbus', ipRating: 'IP67', certifications: ['ATEX', 'SIL 3', 'Custody'], tier: 'Ex' },
    [
      ['F100S129', 'DN25 · ±0.1% · 316L', 'Tiêu chuẩn vàng toàn cầu cho pha trộn dầu khí/thực phẩm'],
    ],
  ),
  ...family(
    { deviceId: 'coriolis-flowmeter', brandId: 'krohne', seriesName: 'OPTIMASS 6400', voltage: '24VDC / 230VAC', protocolOrSignal: '4–20mA HART', ipRating: 'IP67', certifications: ['ATEX', 'SIL 3', 'MID'], tier: 'Ex' },
    [
      ['OPTIMASS 6400 C S25', 'DN25 · Twin-tube · ±0.1%', 'Hỗ trợ chất lỏng có bọt khí (Entrained Gas)'],
    ],
  ),
  ...family(
    { deviceId: 'coriolis-flowmeter', brandId: 'yokogawa', seriesName: 'ROTAMASS Total Insight', voltage: '24VDC / 230VAC', protocolOrSignal: '4–20mA HART', ipRating: 'IP67', certifications: ['ATEX', 'SIL 2'] },
    [
      ['RCCF31-DN25', 'DN25 · ±0.1% · High Temp', 'Chống rung đường ống rất tốt'],
    ],
  ),

  // ================= 048 VORTEX / ULTRASONIC FLOW =================
  ...family(
    { deviceId: 'vortex-ultrasonic-flow', brandId: 'endress-hauser', seriesName: 'Prowirl F200', voltage: '12–35VDC', protocolOrSignal: '4–20mA HART', ipRating: 'IP67', certifications: ['ATEX', 'SIL 2', 'HART'] },
    [
      ['7F2B50-AAIB', 'Vortex DN50 · Hơi bão hòa', 'Bù nhiệt/áp suất tính lưu lượng khối hơi trực tiếp'],
      ['7F2B80-AAIB', 'Vortex DN80 · Hơi/Khí nén', 'Đo đường ống hơi chính nhà máy thực phẩm/dệt'],
    ],
  ),
  ...family(
    { deviceId: 'vortex-ultrasonic-flow', brandId: 'krohne', seriesName: 'OPTISWIRL 4200', voltage: '14–36VDC', protocolOrSignal: '4–20mA HART', ipRating: 'IP67', certifications: ['ATEX', 'SIL 2'] },
    [
      ['OPTISWIRL 4200 C DN50', 'Vortex DN50 · Tích hợp Pt1000', 'Đo năng lượng hơi nước & khí kỹ thuật'],
    ],
  ),
  ...family(
    { deviceId: 'vortex-ultrasonic-flow', brandId: 'ifm', seriesName: 'SM / SU Series', voltage: '18–32VDC', protocolOrSignal: '4–20mA / IO-Link', ipRating: 'IP67', certifications: ['CE', 'UL'] },
    [
      ['SM8020', 'Mag-meter DN25 · Nước làm mát', 'Hiển thị lưu lượng + nhiệt độ trên màn LED'],
      ['SU8020', 'Ultrasonic DN25 · Inline', 'Đo nước khử khoáng/glycol không dẫn điện'],
    ],
  ),

  // ================= 049 RADAR LEVEL =================
  ...family(
    { deviceId: 'radar-level', brandId: 'vega', seriesName: 'VEGAPULS 6X / C21', voltage: '12–35VDC', protocolOrSignal: '4–20mA HART / Bluetooth', ipRating: 'IP66/68', certifications: ['ATEX', 'SIL 2', 'HART'] },
    [
      ['VEGAPULS C 21', '80GHz · 15m · IP68 · Compact', 'Chuyên hố bơm nước thải, bồn hóa chất nhỏ'],
      ['VEGAPULS C 23', '80GHz · 30m · IP68', 'Đo mức silo hạt nhựa/xi măng/sông kênh'],
      ['VEGAPULS 6X', '80GHz · 120m · SIL 2', 'Flagship thế hệ mới đo mọi chất lỏng lẫn rắn'],
      ['VEGAFLEX 81', 'Radar sóng dẫn GWR · Cáp/Que', 'Xuyên qua bọt dày và hơi nước đặc trên bồn nóng'],
    ],
  ),
  ...family(
    { deviceId: 'radar-level', brandId: 'endress-hauser', seriesName: 'Micropilot FMR60B / FMR20', voltage: '12–35VDC', protocolOrSignal: '4–20mA HART / Bluetooth', ipRating: 'IP66/68', certifications: ['ATEX', 'SIL 3', 'HART'] },
    [
      ['FMR20-AAAB', '80GHz · 20m · Compact', 'Cài đặt không dây qua app SmartBlue'],
      ['FMR60B-AAAB', '80GHz · 50m · SIL 3', 'Phủ sóng chính xác cao bồn chứa công nghiệp'],
    ],
  ),
  ...family(
    { deviceId: 'radar-level', brandId: 'krohne', seriesName: 'OPTIWAVE 7400', voltage: '16–30VDC', protocolOrSignal: '4–20mA HART', ipRating: 'IP67', certifications: ['ATEX', 'SIL 2'] },
    [
      ['OPTIWAVE 7400 C', 'FMCW 24GHz · Chất lỏng', 'Góc chùm hẹp không nhiễu cánh khuấy bồn'],
    ],
  ),

  // ================= 050 VIBRATING FORK LEVEL =================
  ...family(
    { deviceId: 'vibrating-fork-level', brandId: 'endress-hauser', seriesName: 'Liquiphant FTL51B', voltage: '10–55VDC / 24–253VAC', protocolOrSignal: 'PNP / Relay / NAMUR', ipRating: 'IP66/67', certifications: ['ATEX', 'SIL 3', 'WHG'], tier: 'Safety' },
    [
      ['FTL51B-AAAB', 'Báo đầy/cạn chất lỏng · SIL 3', 'Không cần hiệu chuẩn, không ảnh hưởng bọt hay độ dẫn'],
    ],
  ),
  ...family(
    { deviceId: 'vibrating-fork-level', brandId: 'vega', seriesName: 'VEGASWING 61 / VEGAWAVE 61', voltage: '20–253VAC/DC', protocolOrSignal: 'Relay / Transistor', ipRating: 'IP66/67', certifications: ['ATEX', 'SIL 2', 'WHG'] },
    [
      ['SWING61.CAG', 'Chất lỏng · Điểm cắt ±1mm', 'Bảo vệ bơm chạy khô và chống tràn bồn'],
      ['WAVE61.CAG', 'Chất rắn (Bột/Hạt) · Silo', 'Báo đầy/cạn phễu xi măng, thức ăn chăn nuôi'],
    ],
  ),

  // ================= 051 PH / CONDUCTIVITY =================
  ...family(
    { deviceId: 'ph-conductivity', brandId: 'endress-hauser', seriesName: 'Liquiline CM442 / Memosens', voltage: '24VDC / 100–230VAC', protocolOrSignal: '4–20mA HART / Modbus / PROFINET', ipRating: 'IP66/67', certifications: ['CE', 'UL', 'ATEX (opt)'] },
    [
      ['CM442-AAM1A2F010A', 'Bộ hiển thị 1–2 kênh Liquiline', 'Cắm nóng đầu dò số Memosens không cần calib hiện trường'],
      ['CPS11E-AA7BAA2', 'Đầu dò pH Memosens 2.0 · 0–14 pH', 'Chịu nước thải công nghiệp & hóa chất'],
      ['CLS21E-AA1', 'Đầu dò độ dẫn điện 10µS–20mS/cm', 'Kiểm soát nước RO/DI và CIP thực phẩm'],
    ],
  ),
  ...family(
    { deviceId: 'ph-conductivity', brandId: 'yokogawa', seriesName: 'FLXA402', voltage: '24VDC / 230VAC', protocolOrSignal: '4–20mA HART / Modbus TCP', ipRating: 'IP66', certifications: ['CE', 'ATEX'] },
    [
      ['FLXA402-A-B-A', 'Bộ phân tích 4 dây đa thông số', 'Đo pH, ORP, Độ dẫn, Oxy hòa tan DO'],
    ],
  ),

  // ================= 052 LOAD CELL =================
  ...family(
    { deviceId: 'load-cell', brandId: 'siemens', seriesName: 'SIWAREX WL200 / WP231', voltage: '5–12VDC Excitation', protocolOrSignal: 'mV/V → PROFINET/Modbus', ipRating: 'IP67/68', certifications: ['OIML R60', 'CE'] },
    [
      ['7MH5102-2KD00', 'WL230 BB · 50kg · Bending Beam', 'Cân định lượng bao bì/băng tải chính xác cao'],
      ['7MH5103-4AD00', 'WL270 · 10t · Compression', 'Cân bồn chứa silo nguyên liệu'],
      ['7MH4960-2AA01', 'SIWAREX WP231 · Module cân S7-1200', 'Kết nối trực tiếp loadcell với PLC Siemens'],
    ],
  ),
  ...family(
    { deviceId: 'load-cell', brandId: 'wika', seriesName: 'F3831 / F1211', voltage: '10VDC Excitation', protocolOrSignal: '2 mV/V', ipRating: 'IP67', certifications: ['CE', 'OIML'] },
    [
      ['F3831-100KG', 'Single Point 100kg · Cân bàn', 'Nhôm/inox cho cân kiểm tra trọng lượng Checkweigher'],
      ['F1211-5T', 'Shear Beam 5 tấn · Silo', 'Đo khối lượng bồn khuấy hóa chất/xi măng'],
    ],
  ),

  // ================= 053 VIBRATION SENSOR =================
  ...family(
    { deviceId: 'vibration-sensor', brandId: 'ifm', seriesName: 'VVB / VSE', voltage: '18–30VDC', protocolOrSignal: 'IO-Link / 4–20mA', ipRating: 'IP67', certifications: ['CE', 'UL'], tier: 'IIoT' },
    [
      ['VVB001', 'Cảm biến rung RMS/Peak · IO-Link', 'Theo dõi sức khỏe ổ bi động cơ/bơm/quạt theo ISO 10816'],
      ['VVB011', 'Cảm biến rung + nhiệt độ · IO-Link', 'Phát hiện sớm mất cân bằng & lệch trục'],
      ['VSE150', 'Bộ chẩn đoán rung 4 kênh · EtherNet/IP', 'Phân tích phổ FFT chuyên sâu bảo trì dự đoán'],
    ],
  ),
  ...family(
    { deviceId: 'vibration-sensor', brandId: 'banner', seriesName: 'QM30VT', voltage: '10–30VDC', protocolOrSignal: 'Modbus RTU', ipRating: 'IP67', certifications: ['CE', 'UL'], tier: 'IIoT' },
    [
      ['QM30VT2', 'Rung 3 trục + Nhiệt độ · RS485', 'Gắn nam châm lên vỏ motor cực nhanh'],
    ],
  ),

  // ================= 054 DEW POINT SENSOR =================
  ...family(
    { deviceId: 'dew-point-sensor', brandId: 'vaisala', seriesName: 'DMT143 / DMT152', voltage: '12–28VDC', protocolOrSignal: '4–20mA / Modbus RTU', ipRating: 'IP66', certifications: ['CE', 'UL', 'ISO 8573-1'] },
    [
      ['DMT143', '-80 đến +60°C Td · Miniature', 'Giám sát điểm sương máy sấy khí nén toàn cầu'],
      ['DMT152', '-80 đến -10°C Td · Low DP', 'Chuyên phòng khô pin Lithium & khí đặc biệt'],
    ],
  ),
  ...family(
    { deviceId: 'dew-point-sensor', brandId: 'ifm', seriesName: 'LDH / LD', voltage: '18–30VDC', protocolOrSignal: '4–20mA / IO-Link', ipRating: 'IP67', certifications: ['CE'] },
    [
      ['LDH100', 'Độ ẩm/điểm sương khí nén', 'Tích hợp dễ dàng vào hệ giám sát năng lượng khí'],
    ],
  ),

  // ================= 055 HUMIDITY TRANSMITTER =================
  ...family(
    { deviceId: 'humidity-transmitter', brandId: 'vaisala', seriesName: 'HMP110 / HMT330', voltage: '10–35VDC', protocolOrSignal: '4–20mA / 0–10V / Modbus', ipRating: 'IP65', certifications: ['CE', 'UL'] },
    [
      ['HMP110', '0–100% RH · ±1.5% RH · Gọn', 'Giám sát độ ẩm phòng sạch, kho dược phẩm GDP/GMP'],
      ['HMT333', '0–100% RH · -40..+80°C · High Acc', 'Màn hình lớn, sai số cực thấp ±1% RH'],
    ],
  ),
  ...family(
    { deviceId: 'humidity-transmitter', brandId: 'honeywell', seriesName: 'H7080', voltage: '18–30VDC', protocolOrSignal: '4–20mA / 0–10V', ipRating: 'IP65', certifications: ['CE', 'UL'] },
    [
      ['H7080B1002', 'Gắn ống gió HVAC · ±2% RH', 'Đo độ ẩm & nhiệt độ gió cấp AHU'],
    ],
  ),

  // ================= 056 MECHANICAL PRESSURE GAUGE =================
  ...family(
    { deviceId: 'mechanical-pressure-gauge', brandId: 'wika', seriesName: '213.53 / 232.50', voltage: 'Không dùng điện', protocolOrSignal: 'Đọc kim Bourdon', ipRating: 'IP65', certifications: ['EN 837-1', 'CE'] },
    [
      ['213.53.063 0-10 bar', 'Ø63mm · Vỏ inox · Dầu Glycerin', 'Chống rung kim cho máy bơm & khí nén'],
      ['213.53.100 0-16 bar', 'Ø100mm · Dầu Glycerin · G1/2', 'Lắp đường ống chính dễ đọc từ xa'],
      ['232.50.100 0-250 bar', 'Ø100mm · Full 316L · Thủy lực', 'Chống ăn mòn hóa chất & dầu thủy lực áp cao'],
    ],
  ),
  ...family(
    { deviceId: 'mechanical-pressure-gauge', brandId: 'ashcroft', seriesName: 'T5500 / 1009', voltage: 'Không dùng điện', protocolOrSignal: 'Đọc kim Bourdon', ipRating: 'IP66', certifications: ['ASME B40.100'] },
    [
      ['1009SW 0-100 PSI', 'Ø100mm · Full 316L · Dry/Filled', 'Đồng hồ chuẩn công nghiệp dầu khí Bắc Mỹ'],
      ['T5500 0-16 bar', 'Ø100mm · Đỉnh cao an toàn mặt rắn', 'Có vách ngăn bảo vệ an toàn khi nổ ống Bourdon'],
    ],
  ),
];
