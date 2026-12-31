import { family } from './helpers.mjs';

export const MODELS_ACTUATORS_CONTROL_SAFETY = [
  // ================= 057 SOLENOID VALVE (5/2) =================
  ...family(
    { deviceId: 'solenoid-valve', brandId: 'smc', seriesName: 'SY3000 / SY5000 / SY7000', voltage: '24VDC / 220VAC', protocolOrSignal: 'Coil đơn / đôi', ipRating: 'IP65', certifications: ['CE', 'JIS', 'RoHS'] },
    [
      ['SY3120-5LZD-C6', '5/2 đơn · 24VDC · Ống Ø6', 'Van khí nén nhỏ gọn cho đồ gá điện tử'],
      ['SY5120-5LZD-01', '5/2 đơn · 24VDC · Ren 1/8"', 'Mã van khí nén phổ biến nhất thế giới của SMC'],
      ['SY5220-5LZD-01', '5/2 đôi · 24VDC · Ren 1/8"', 'Nhớ trạng thái kể cả khi mất điện (Bistable)'],
      ['SY7120-5LZD-02', '5/2 đơn · 24VDC · Ren 1/4"', 'Lưu lượng lớn cho xi-lanh Ø63–Ø100'],
    ],
  ),
  ...family(
    { deviceId: 'solenoid-valve', brandId: 'festo', seriesName: 'VUVG / MFH', voltage: '24VDC', protocolOrSignal: 'Coil 24VDC', ipRating: 'IP65', certifications: ['CE', 'UL', 'ISO 1219'] },
    [
      ['VUVG-L14-M52-AT-G18-1R8L', 'VUVG · 5/2 đơn · G1/8"', 'Tốc độ đóng mở nhanh, nhỏ gọn chuẩn Đức'],
      ['VUVG-L14-B52-T-G18-1R8L', 'VUVG · 5/2 đôi · G1/8"', 'Lưu lượng cao trong thân nhôm siêu nhẹ'],
      ['MFH-5-1/4', 'MFH · 5/2 · G1/4"', 'Huyền thoại độ bền Festo trong nhà máy nặng'],
    ],
  ),
  ...family(
    { deviceId: 'solenoid-valve', brandId: 'airtac', seriesName: '4V200 / 4V300', voltage: '24VDC / 220VAC', protocolOrSignal: 'Coil đơn / đôi', ipRating: 'IP65', certifications: ['CE', 'ISO'] },
    [
      ['4V210-08 24VDC', '5/2 đơn · Ren 1/4" · 24VDC', 'Van điện từ phổ thông nhất máy tự động kinh tế'],
      ['4V220-08 24VDC', '5/2 đôi · Ren 1/4" · 24VDC', 'Giữ nguyên vị trí xi-lanh khi mất áp điện'],
      ['4V310-10 24VDC', '5/2 đơn · Ren 3/8" · 24VDC', 'Lưu lượng lớn cho kẹp/đẩy tải nặng'],
    ],
  ),
  ...family(
    { deviceId: 'solenoid-valve', brandId: 'danfoss', seriesName: 'EV220B', voltage: '24VDC / 220VAC', protocolOrSignal: '2/2 Thường đóng (NC)', ipRating: 'IP65', certifications: ['CE', 'WRAS'] },
    [
      ['032U7115', 'EV220B 15B · 2/2 NC · G1/2"', 'Van điện từ nước/khí/dầu nhẹ công nghiệp'],
    ],
  ),

  // ================= 058 SOLENOID VALVE 5/3 =================
  ...family(
    { deviceId: 'solenoid-valve-53', brandId: 'smc', seriesName: 'SY5320 / SY5420 / SY5520', voltage: '24VDC', protocolOrSignal: '3 vị trí · 2 cuộn hút', ipRating: 'IP65', certifications: ['CE', 'JIS'] },
    [
      ['SY5320-5LZD-01', '5/3 Closed Center · Ren 1/8"', 'Khóa giữa cả 2 buồng khí để dừng xi-lanh giữa hành trình'],
      ['SY5420-5LZD-01', '5/3 Exhaust Center · Ren 1/8"', 'Xả hết khí 2 buồng để đẩy tay an toàn khi dừng khẩn'],
      ['SY5520-5LZD-01', '5/3 Pressure Center · Ren 1/8"', 'Cấp áp cả 2 buồng cho kẹp giữ cân bằng'],
    ],
  ),
  ...family(
    { deviceId: 'solenoid-valve-53', brandId: 'airtac', seriesName: '4V230 / 4V330', voltage: '24VDC / 220VAC', protocolOrSignal: '3 vị trí giữa đóng/xả', ipRating: 'IP65', certifications: ['CE'] },
    [
      ['4V230C-08 24VDC', '5/3 Closed Center · Ren 1/4"', 'Van 5/3 tâm đóng kinh tế phổ biến'],
      ['4V230E-08 24VDC', '5/3 Exhaust Center · Ren 1/4"', 'Xả áp khi ngắt điện cuộn hút'],
    ],
  ),
  ...family(
    { deviceId: 'solenoid-valve-53', brandId: 'festo', seriesName: 'VUVG 5/3', voltage: '24VDC', protocolOrSignal: '2 coil', ipRating: 'IP65', certifications: ['CE', 'UL'] },
    [
      ['VUVG-L14-P53C-T-G18', '5/3 Closed Center · G1/8"', 'Dừng chính xác cơ cấu kẹp/nâng khí nén'],
    ],
  ),

  // ================= 059 VALVE ISLAND =================
  ...family(
    { deviceId: 'valve-island', brandId: 'festo', seriesName: 'VTSA / MPA / VTUG', voltage: '24VDC', protocolOrSignal: 'PROFINET / EtherCAT / IO-Link', ipRating: 'IP65', certifications: ['CE', 'UL'] },
    [
      ['CPX-MPA-L', 'MPA · Tới 32 cuộn · CPX', 'Cụm đảo van khí nén kết hợp I/O số/analog trên 1 cáp mạng'],
      ['VTSA-FB-E', 'VTSA ISO · Heavy Duty', 'Tiêu chuẩn ngành hàn ô tô, tích hợp khóa an toàn xả khí'],
      ['VTUG-10-VI', 'VTUG · Nhỏ gọn · IO-Link', 'Tiết kiệm không gian cho máy đóng gói/thực phẩm'],
    ],
  ),
  ...family(
    { deviceId: 'valve-island', brandId: 'smc', seriesName: 'EX600 / EX260', voltage: '24VDC', protocolOrSignal: 'PROFINET / EtherNet/IP / EtherCAT', ipRating: 'IP67', certifications: ['CE', 'UL'] },
    [
      ['EX600-WPN', 'EX600 · Tới 32 solenoid · Wireless/PN', 'Đảo van khí nén gắn trực tiếp lên khung máy'],
      ['EX260-SEN1', 'EX260 · Siêu gọn · EtherNet/IP', 'Nối thẳng với PLC Rockwell/Omron giảm dây dẫn'],
    ],
  ),

  // ================= 060 FRL UNIT =================
  ...family(
    { deviceId: 'frl-unit', brandId: 'smc', seriesName: 'AC20–AC40 / AW', voltage: 'Không dùng điện', protocolOrSignal: 'Cơ khí · 0.05–0.85 MPa', ipRating: 'IP65', certifications: ['CE', 'ISO'] },
    [
      ['AC20B-02G-A', 'AW+AL · Ren 1/4" · Lọc 5µm', 'Bộ đôi lọc + điều áp cho máy nhỏ gọn'],
      ['AC30-03G-A', 'AF+AR+AL · Ren 3/8" · Bộ 3', 'Bộ ba FRL chuẩn cho dây chuyền đóng gói'],
      ['AC40-04G-A', 'AF+AR+AL · Ren 1/2" · Lưu lượng lớn', 'Cụm nguồn khí nén chính cấp cho toàn máy'],
    ],
  ),
  ...family(
    { deviceId: 'frl-unit', brandId: 'festo', seriesName: 'MS4 / MS6', voltage: 'Không dùng điện (opt cảm biến)', protocolOrSignal: 'Khí nén 0.5–12 bar', ipRating: 'IP65', certifications: ['CE', 'ISO'] },
    [
      ['MS4-LFR-1/4', 'Lọc + Điều áp · G1/4"', 'Tích hợp đồng hồ áp mặt trước gọn gàng'],
      ['MS6-LFR-1/2', 'Lọc + Điều áp · G1/2" · Xả tự động', 'Có thể ghép thêm van khởi động mềm khí nén MS6-EE'],
    ],
  ),
  ...family(
    { deviceId: 'frl-unit', brandId: 'airtac', seriesName: 'AC / BC Series', voltage: 'Không dùng điện', protocolOrSignal: 'Cơ khí · 0.05–0.9 MPa', ipRating: 'IP65', certifications: ['CE'] },
    [
      ['AC2010-02', 'Bộ đôi Lọc + Điều áp · Ren 1/4"', 'Lựa chọn FRL kinh tế phổ biến nhất'],
      ['BC3000-03', 'Bộ ba FRL · Ren 3/8"', 'Có cốc bảo vệ bằng kim loại chịu va đập'],
    ],
  ),

  // ================= 061 PROPORTIONAL REGULATOR =================
  ...family(
    { deviceId: 'proportional-regulator', brandId: 'smc', seriesName: 'ITV1050 / ITV2050', voltage: '24VDC', protocolOrSignal: '4–20mA / 0–10V / IO-Link', ipRating: 'IP65', certifications: ['CE', 'UL'] },
    [
      ['ITV1050-312L', '0.005–0.9 MPa · Ren 1/8" · 4–20mA', 'Chỉnh lực kẹp/căng cuộn vô cấp từ tín hiệu PLC'],
      ['ITV2050-312L', '0.005–0.9 MPa · Ren 1/4" · 4–20mA', 'Lưu lượng cao cho máy đánh bóng/ép khí nén'],
      ['ITV2050-IL2L', 'IO-Link · Ren 1/4"', 'Đọc lại áp suất thực tế & cảnh báo qua 1 cáp M12'],
    ],
  ),
  ...family(
    { deviceId: 'proportional-regulator', brandId: 'festo', seriesName: 'VPPM', voltage: '24VDC', protocolOrSignal: '4–20mA / 0–10V / IO-Link', ipRating: 'IP65', certifications: ['CE', 'UL'] },
    [
      ['VPPM-6L-L-1-G18-0L10H', '0.1–10 bar · G1/8" · PID nội', 'Bộ điều áp tỷ lệ chính xác ±0.5% FS'],
    ],
  ),

  // ================= 062 PNEUMATIC CYLINDER =================
  ...family(
    { deviceId: 'pneumatic-cylinder', brandId: 'smc', seriesName: 'CQ2 / CP96 / CM2', voltage: 'Không dùng điện', protocolOrSignal: 'Khí nén 0.1–1.0 MPa', ipRating: 'IP65', certifications: ['ISO 15552', 'CE'] },
    [
      ['CDQ2B32-25DZ', 'Compact Ø32 · Hành trình 25mm', 'Xi-lanh mỏng có vòng từ gắn cảm biến D-M9'],
      ['CDQ2B50-50DZ', 'Compact Ø50 · Hành trình 50mm', 'Lực đẩy lớn ~120kg ở 6 bar, tiết kiệm chiều dài'],
      ['CP96SDB63-200', 'ISO 15552 Ø63 · Hành trình 200mm', 'Xi-lanh tiêu chuẩn hạng nặng, giảm chấn cuối hành trình'],
    ],
  ),
  ...family(
    { deviceId: 'pneumatic-cylinder', brandId: 'festo', seriesName: 'DSBC / ADN', voltage: 'Không dùng điện', protocolOrSignal: 'Khí nén 0.6–12 bar', ipRating: 'IP65', certifications: ['ISO 15552', 'ISO 21287'] },
    [
      ['DSBC-50-100-PPVA-N3', 'ISO Ø50 · 100mm · Tự giảm chấn PPS', 'Tự điều chỉnh đệm khí cuối hành trình'],
      ['ADN-32-50-A-P-A', 'Compact Ø32 · 50mm', 'Xi-lanh compact chuẩn ISO 21287 cực bền'],
    ],
  ),
  ...family(
    { deviceId: 'pneumatic-cylinder', brandId: 'airtac', seriesName: 'SC / SDA / MAL', voltage: 'Không dùng điện', protocolOrSignal: 'Khí nén 0.15–1.0 MPa', ipRating: 'IP65', certifications: ['ISO 15552'] },
    [
      ['SC50X100S', 'Tiêu chuẩn Ø50 · 100mm · Có từ', 'Xi-lanh vuông phổ biến nhất cho cơ cấu đẩy/kẹp'],
      ['SDA32X30S', 'Compact Ø32 · 30mm · Có từ', 'Thiết kế siêu ngắn gọn lắp không gian hẹp'],
      ['MAL25X75SCA', 'Tròn nhôm Ø25 · 75mm', 'Nhẹ, kinh tế cho tay gắp/chặn sản phẩm nhỏ'],
    ],
  ),

  // ================= 063 VACUUM EJECTOR =================
  ...family(
    { deviceId: 'vacuum-ejector', brandId: 'smc', seriesName: 'ZK2 / ZH', voltage: '24VDC (ZK2)', protocolOrSignal: 'Cảm biến chân không tích hợp', ipRating: 'IP65', certifications: ['CE', 'JIS'] },
    [
      ['ZK2A10K5ALA-06', 'Ejector đa tầng + Van + Công tắc', 'Tự ngắt khí tiết kiệm năng lượng khi đạt áp chân không'],
      ['ZH10DS-06-06', 'Venturi cơ học · Ống Ø6', 'Siêu nhẹ gắn sát giác hút robot Pick & Place'],
    ],
  ),
  ...family(
    { deviceId: 'vacuum-ejector', brandId: 'festo', seriesName: 'OVEM', voltage: '24VDC', protocolOrSignal: 'IO-Link / PNP', ipRating: 'IP65', certifications: ['CE', 'UL'] },
    [
      ['OVEM-10-H-B-QO-CE-N-1P', 'Smart Vacuum · IO-Link', 'Theo dõi rò rỉ giác hút & dự đoán tắc lọc'],
    ],
  ),

  // ================= 064 ACTUATED BALL VALVE =================
  ...family(
    { deviceId: 'actuated-ball-valve', brandId: 'festo', seriesName: 'VZBA + DFPD', voltage: '24VDC (Namur) / Khí nén', protocolOrSignal: 'Switch box hồi tiếp Mở/Đóng', ipRating: 'IP67', certifications: ['CE', 'ATEX (opt)'] },
    [
      ['VZBA-1"-GG-63', 'Van bi DN25 + Đầu khí DFPD', 'Đóng mở On/Off nước, khí, hóa chất tin cậy'],
    ],
  ),
  ...family(
    { deviceId: 'actuated-ball-valve', brandId: 'emerson', seriesName: 'Keystone / Bettis', voltage: 'Khí nén / 24VDC / 220VAC', protocolOrSignal: '4–20mA / NAMUR', ipRating: 'IP67', certifications: ['ATEX', 'SIL 3'] },
    [
      ['BETTIS-RPC-DN50', 'Van bi mặt bích DN50 · Pneumatic', 'Van đóng ngắt khẩn cấp ESD nhà máy dầu khí'],
    ],
  ),

  // ================= 065 CONTROL VALVE =================
  ...family(
    { deviceId: 'control-valve', brandId: 'emerson', seriesName: 'Fisher ED / EZ + DVC6200', voltage: 'Loop powered 4–20mA', protocolOrSignal: '4–20mA HART / FF', ipRating: 'IP66', certifications: ['ATEX', 'SIL 3', 'HART'], tier: 'Ex' },
    [
      ['Fisher ED DN50 + DVC6200', 'Globe Valve DN50 · Smart Pos', 'Chuẩn mực vàng toàn cầu cho điều tiết hơi/lỏng/PID'],
      ['Fisher EZ DN25 + DVC6200', 'Globe Valve DN25 · Tight Shutoff', 'Chuyên lưu lượng nhỏ chính xác cao & áp cao'],
    ],
  ),
  ...family(
    { deviceId: 'control-valve', brandId: 'azbil', seriesName: 'CV3000 + AVP300', voltage: 'Loop powered 4–20mA', protocolOrSignal: '4–20mA HART', ipRating: 'IP66', certifications: ['JIS', 'ATEX', 'SIL 2'] },
    [
      ['CV3000 Alphaplus DN50', 'Van cầu điều khiển · AVP300', 'Cực phổ biến nhà máy điện, giấy, hóa chất châu Á'],
    ],
  ),
  ...family(
    { deviceId: 'control-valve', brandId: 'siemens', seriesName: 'SIPART PS2', voltage: 'Loop powered 4–20mA', protocolOrSignal: '4–20mA HART / PROFINET', ipRating: 'IP66', certifications: ['ATEX', 'SIL 2', 'CE'] },
    [
      ['6DR5010-0NG00-0AA0', 'Smart Positioner · 4–20mA', 'Bộ định vị van thông minh bán chạy nhất châu Âu'],
    ],
  ),

  // ================= 066 HYDRAULIC VALVE =================
  ...family(
    { deviceId: 'hydraulic-valve', brandId: 'bosch-rexroth', seriesName: '4WE6 / 4WE10 / 4WREE', voltage: '24VDC', protocolOrSignal: 'Solenoid On/Off / Analog ±10V', ipRating: 'IP65', certifications: ['CE', 'ISO 4401'], tier: 'Heavy Duty' },
    [
      ['4WE6 D6X/EG24N9K4', 'NG6 · 4/2 · 315 bar · 24VDC', 'Van phân phối thủy lực tiêu chuẩn toàn cầu'],
      ['4WE6 J6X/EG24N9K4', 'NG6 · 4/3 · 315 bar · 24VDC', 'Tâm xả về bể P-block, A/B->T cho xi-lanh thủy lực'],
      ['4WE10 J5X/EG24N9K4', 'NG10 · Lưu lượng lớn · 350 bar', 'Dùng cho máy ép nhựa, máy chấn thủy lực lớn'],
      ['4WREE 6 E16-2X/G24K31', 'NG6 · Van tỷ lệ 4/3 · ±10V', 'Điều khiển tốc độ & lực ép mượt vòng kín'],
    ],
  ),
  ...family(
    { deviceId: 'hydraulic-valve', brandId: 'parker', seriesName: 'D1VW / D3W', voltage: '24VDC', protocolOrSignal: 'Solenoid 24VDC', ipRating: 'IP65', certifications: ['CE', 'UL'], tier: 'Heavy Duty' },
    [
      ['D1VW004CNJW', 'NG6 (CETOP 3) · 350 bar', 'Thay thế tương thích trực tiếp đế Rexroth 4WE6'],
      ['D3W004CNJW', 'NG10 (CETOP 5) · 350 bar', 'Bền bỉ trong hệ thống ép & khai khoáng'],
    ],
  ),

  // ================= 067 PLC COMPACT =================
  ...family(
    { deviceId: 'plc-compact', brandId: 'siemens', seriesName: 'SIMATIC S7-1200', voltage: '24VDC / 100–240VAC', protocolOrSignal: 'PROFINET / Modbus TCP / OPC UA', ipRating: 'IP20', certifications: ['CE', 'UL', 'IEC 61131-3'] },
    [
      ['6ES7211-1AE40-0XB0', 'CPU 1211C DC/DC/DC · 6DI/4DO/2AI', 'PLC nhỏ nhất lập trình TIA Portal cho máy đơn'],
      ['6ES7212-1AE40-0XB0', 'CPU 1212C DC/DC/DC · 8DI/6DO/2AI', 'Tích hợp 2 ngõ AI 0–10V và PWM phát xung'],
      ['6ES7214-1AG40-0XB0', 'CPU 1214C DC/DC/DC · 14DI/10DO/2AI', 'PLC quốc dân tại Việt Nam, 4 trục PTO/PID'],
      ['6ES7214-1HG40-0XB0', 'CPU 1214C DC/DC/RLY · Relay DO', 'Ngõ ra tiếp điểm relay đóng trực tiếp contactor'],
      ['6ES7215-1AG40-0XB0', 'CPU 1215C · 2×PROFINET · 2AO', '2 cổng mạng Ethernet daisy-chain + sẵn 2 ngõ ra AO'],
      ['6ES7217-1AG40-0XB0', 'CPU 1217C · 1MHz HSC · Line Driver', 'Bắt xung encoder & điều khiển bước tốc độ cao'],
    ],
  ),
  ...family(
    { deviceId: 'plc-compact', brandId: 'mitsubishi', seriesName: 'MELSEC iQ-F FX5U', voltage: '24VDC / 100–240VAC', protocolOrSignal: 'Ethernet / CC-Link IE / RS485', ipRating: 'IP20', certifications: ['JIS', 'CE', 'UL'] },
    [
      ['FX5U-32MT/ES', '32 I/O · Transistor Sink · 24V/AC', 'Tích hợp Ethernet, RS485, 2AI/1AO & 4 trục phát xung'],
      ['FX5U-32MR/ES', '32 I/O · Relay Out', 'Phổ biến trong tủ máy đóng gói/bơm/xử lý nước'],
      ['FX5U-64MT/ES', '64 I/O · Transistor · High Speed', 'Kế thừa huyền thoại FX3U với tốc độ CPU nhanh gấp 3'],
      ['FX5UC-32MT/D', '32 I/O · Siêu mỏng · 24VDC', 'Giắc cắm MIL tiết kiệm 50% diện tích tủ điện'],
    ],
  ),
  ...family(
    { deviceId: 'plc-compact', brandId: 'schneider', seriesName: 'Modicon M221 / M241 / M262', voltage: '24VDC / 100–240VAC', protocolOrSignal: 'Modbus TCP / EtherNet/IP / OPC UA', ipRating: 'IP20', certifications: ['CE', 'UL'] },
    [
      ['TM221CE24T', 'M221 · 24 I/O · Ethernet', 'Lập trình miễn phí EcoStruxure Machine Expert Basic'],
      ['TM241CE24T', 'M241 · 24 I/O · CANopen/TCP', 'Chuẩn CODESYS, hỗ trợ đồng bộ servo/biến tần'],
      ['TM262M25MESS8T', 'M262 · IIoT Motion · OPC UA', 'Tích hợp MQTT/OPC UA kết nối thẳng Cloud', { tier: 'IIoT' }],
    ],
  ),
  ...family(
    { deviceId: 'plc-compact', brandId: 'omron', seriesName: 'CP2E / NX1P2', voltage: '24VDC / 100–240VAC', protocolOrSignal: 'Ethernet / EtherCAT (NX)', ipRating: 'IP20', certifications: ['JIS', 'CE', 'UL'] },
    [
      ['CP2E-N30DT-D', 'CP2E · 30 I/O · Dual Ethernet', 'Thay thế CP1E, có 2 cổng Ethernet switch'],
      ['NX1P2-1040DT', 'NX1P2 · 40 I/O · EtherCAT', 'Nền tảng Sysmac tích hợp PLC + Motion 4 trục'],
    ],
  ),
  ...family(
    { deviceId: 'plc-compact', brandId: 'delta', seriesName: 'DVP-ES3 / AS200 / AS300', voltage: '24VDC / 220VAC', protocolOrSignal: 'Modbus TCP / EtherCAT / CANopen', ipRating: 'IP20', certifications: ['CE', 'UL'] },
    [
      ['DVP32ES300T', 'DVP-ES3 · 32 I/O · Ethernet', 'Chi phí cực tối ưu cho máy đóng gói/HVAC'],
      ['AS228T-A', 'AS200 · 28 I/O · EtherNet/IP', 'CPU 32-bit hiệu năng cao, hỗ trợ mở rộng 1024 I/O'],
    ],
  ),
  ...family(
    { deviceId: 'plc-compact', brandId: 'rockwell', seriesName: 'Micro850', voltage: '24VDC', protocolOrSignal: 'EtherNet/IP / Modbus TCP', ipRating: 'IP20', certifications: ['UL', 'CE'] },
    [
      ['2080-LC50-24QBB', '24 I/O · 24VDC Sink/Source', 'Lập trình CCW miễn phí chuẩn Bắc Mỹ'],
      ['2080-LC50-48QBB', '48 I/O · EtherNet/IP', 'Tương thích mượt với PanelView 800 & PowerFlex'],
    ],
  ),
  ...family(
    { deviceId: 'plc-compact', brandId: 'panasonic', seriesName: 'FP0H', voltage: '24VDC', protocolOrSignal: 'EtherNet/IP / Modbus TCP', ipRating: 'IP20', certifications: ['JIS', 'CE', 'UL'] },
    [
      ['AFP0HC32ET', '32 I/O · Dual Ethernet · Compact', 'Tốc độ xử lý nhanh, siêu nhỏ gọn cho máy điện tử'],
    ],
  ),
  ...family(
    { deviceId: 'plc-compact', brandId: 'ls-electric', seriesName: 'XGB Series', voltage: '24VDC / 220VAC', protocolOrSignal: 'Modbus TCP / RS485', ipRating: 'IP20', certifications: ['KC', 'CE', 'UL'] },
    [
      ['XBC-DR32H', '32 I/O · Relay Out', 'Rất phổ biến tại các nhà máy Hàn Quốc tại VN'],
    ],
  ),

  // ================= 068 PLC MODULAR =================
  ...family(
    { deviceId: 'plc-modular', brandId: 'siemens', seriesName: 'SIMATIC S7-1500', voltage: '24VDC', protocolOrSignal: 'PROFINET / OPC UA / S7', ipRating: 'IP20', certifications: ['CE', 'UL', 'IEC 61131-3'], tier: 'Heavy Duty' },
    [
      ['6ES7511-1AL03-0AB0', 'CPU 1511-1 PN · 300KB/1.5MB', 'Dòng modular khởi điểm màn hình chẩn đoán tích hợp'],
      ['6ES7513-1AM03-0AB0', 'CPU 1513-1 PN · 600KB/2.5MB', 'Cân bằng hiệu năng cho dây chuyền sản xuất vừa'],
      ['6ES7515-2AN03-0AB0', 'CPU 1515-2 PN · 1MB/4.5MB · 2 LAN', '2 cổng Ethernet tách biệt mạng IT/OT & SCADA'],
      ['6ES7517-3AP00-0AB0', 'CPU 1517-3 PN/DP · Flagship', 'Dành cho nhà máy lớn với hàng nghìn I/O tốc độ cao'],
    ],
  ),
  ...family(
    { deviceId: 'plc-modular', brandId: 'rockwell', seriesName: 'CompactLogix 5380 / ControlLogix 5580', voltage: '24VDC', protocolOrSignal: 'EtherNet/IP · Dual Port', ipRating: 'IP20', certifications: ['UL', 'CSA', 'CE'], tier: 'Heavy Duty' },
    [
      ['5069-L306ER', 'CompactLogix 5380 · 0.6MB', 'Chuẩn máy tự động tốc độ cao tại Mỹ'],
      ['5069-L320ER', 'CompactLogix 5380 · 2MB · 2×1GbE', 'Hỗ trợ CIP Motion 8 trục qua Studio 5000'],
      ['1756-L81E', 'ControlLogix 5580 · 3MB · Rack', 'Bộ điều khiển nhà máy lớn độ tin cậy cực cao'],
      ['1756-L83E', 'ControlLogix 5580 · 10MB · High Perf', 'Chủ lực ngành thực phẩm, ô tô, dược phẩm Mỹ'],
    ],
  ),
  ...family(
    { deviceId: 'plc-modular', brandId: 'mitsubishi', seriesName: 'MELSEC iQ-R', voltage: '24VDC', protocolOrSignal: 'CC-Link IE TSN / Ethernet', ipRating: 'IP20', certifications: ['JIS', 'CE', 'UL'], tier: 'Heavy Duty' },
    [
      ['R04CPU', '40K Steps · High Speed', 'Chuẩn rack công nghiệp cho dây chuyền ô tô/điện tử'],
      ['R16CPU', '160K Steps · Multi-Core', 'Xử lý đồng bộ Motion, Robot & Vision tốc độ nano giây'],
    ],
  ),
  ...family(
    { deviceId: 'plc-modular', brandId: 'beckhoff', seriesName: 'CX5140 / CX5240 Embedded PC', voltage: '24VDC', protocolOrSignal: 'EtherCAT / OPC UA / ADS', ipRating: 'IP20', certifications: ['CE', 'UL'] },
    [
      ['CX5140-0155', 'Intel Atom Quad · TwinCAT 3', 'Nhúng Windows IoT chạy PLC + HMI + Motion + C++'],
      ['CX5240-0175', 'Intel Atom x6425E · Next-Gen', 'Thay thế CX5140 với hiệu năng cao & DDR4'],
      ['CX9020-0115', 'ARM Cortex-A8 · Compact', 'Bộ điều khiển EtherCAT kinh tế không quạt'],
    ],
  ),
  ...family(
    { deviceId: 'plc-modular', brandId: 'omron', seriesName: 'Sysmac NX102 / NJ501', voltage: '24VDC', protocolOrSignal: 'EtherCAT / EtherNet/IP / OPC UA', ipRating: 'IP20', certifications: ['JIS', 'CE', 'UL'] },
    [
      ['NX102-1000', 'Sysmac NX102 · SQL + OPC UA', 'Ghi thẳng dữ liệu sản xuất vào cơ sở dữ liệu SQL'],
      ['NJ501-1300', 'Sysmac NJ501 · 16 trục Motion', 'Điều khiển máy bao bì tốc độ cực cao'],
    ],
  ),
  ...family(
    { deviceId: 'plc-modular', brandId: 'schneider', seriesName: 'Modicon M580', voltage: '24VDC', protocolOrSignal: 'EtherNet/IP / Modbus TCP', ipRating: 'IP20', certifications: ['CE', 'UL', 'ATEX'] },
    [
      ['BMEP582040', 'M580 ePAC · Dual Ring', 'Hỗ trợ dự phòng nóng Hot-Standby cho nhà máy nước/xi măng'],
    ],
  ),
  ...family(
    { deviceId: 'plc-modular', brandId: 'phoenix-contact', seriesName: 'PLCnext AXC F', voltage: '24VDC', protocolOrSignal: 'PROFINET / OPC UA / MQTT', ipRating: 'IP20', certifications: ['CE', 'UL', 'IEC 62443'], tier: 'IIoT' },
    [
      ['AXC F 2152', 'PLCnext mở · Linux + IEC 61131', 'Lập trình kết hợp Ladder, C++, Python, Docker'],
      ['AXC F 3152', 'Dual-core x86 · Edge PLC', 'Chạy AI edge analytics ngay cạnh dây chuyền'],
    ],
  ),
  ...family(
    { deviceId: 'plc-modular', brandId: 'wago', seriesName: 'PFC200', voltage: '24VDC', protocolOrSignal: 'Modbus TCP / OPC UA / MQTT', ipRating: 'IP20', certifications: ['CE', 'UL', 'ATEX'] },
    [
      ['750-8212', 'PFC200 Gen 2 · CODESYS 3.5', 'PLC Linux bảo mật cao cho trạm bơm & năng lượng mặt trời'],
    ],
  ),
  ...family(
    { deviceId: 'plc-modular', brandId: 'br-automation', seriesName: 'X20 System', voltage: '24VDC', protocolOrSignal: 'POWERLINK / OPC UA', ipRating: 'IP20', certifications: ['CE', 'UL'] },
    [
      ['X20CP1586', 'Intel Atom · Fast Real-time', 'Chuyên máy in, nhựa, dược phẩm tốc độ cao châu Âu'],
    ],
  ),
  ...family(
    { deviceId: 'plc-modular', brandId: 'inovance', seriesName: 'H5U / AM400', voltage: '24VDC', protocolOrSignal: 'EtherCAT / Modbus TCP', ipRating: 'IP20', certifications: ['CE'] },
    [
      ['H5U-1614MTD-A8', 'EtherCAT 32 trục · Compact', 'Chuẩn CODESYS/InoProShop cho máy pin lithium'],
    ],
  ),

  // ================= 069 REMOTE I/O =================
  ...family(
    { deviceId: 'remote-io', brandId: 'siemens', seriesName: 'SIMATIC ET 200SP', voltage: '24VDC', protocolOrSignal: 'PROFINET / PROFIBUS', ipRating: 'IP20', certifications: ['CE', 'UL', 'ATEX'] },
    [
      ['6ES7155-6AU01-0BN0', 'IM 155-6 PN ST · Interface', 'Trạm Remote I/O phân tán phổ biến nhất châu Âu'],
      ['6ES7131-6BH01-0BA0', 'DI 16×24VDC ST', 'Module 16 ngõ vào số siêu gọn tiết kiệm không gian'],
      ['6ES7132-6BH01-0BA0', 'DQ 16×24VDC/0.5A ST', 'Module 16 ngõ ra số bán dẫn'],
      ['6ES7134-6GD01-0BA1', 'AI 4×I 2-/4-wire ST', 'Đọc 4 kênh dòng 4–20mA độ phân giải 16-bit'],
    ],
  ),
  ...family(
    { deviceId: 'remote-io', brandId: 'beckhoff', seriesName: 'EtherCAT Terminals EK/EL', voltage: '24VDC', protocolOrSignal: 'EtherCAT', ipRating: 'IP20', certifications: ['CE', 'UL'] },
    [
      ['EK1100', 'EtherCAT Coupler · E-bus', 'Bộ nối đầu trạm EtherCAT phổ biến nhất thế giới'],
      ['EL1008', '8×DI 24VDC · 3ms', 'Module 8 ngõ vào số chuẩn gọn 12mm'],
      ['EL2008', '8×DO 24VDC · 0.5A', 'Module 8 ngõ ra số bán dẫn'],
      ['EL3054', '4×AI 4–20mA · 12-bit', 'Đọc cảm biến áp suất/mức hiện trường'],
      ['EL4024', '4×AO 4–20mA · 12-bit', 'Điều khiển van tỷ lệ/biến tần'],
    ],
  ),
  ...family(
    { deviceId: 'remote-io', brandId: 'rockwell', seriesName: 'POINT I/O 1734', voltage: '24VDC', protocolOrSignal: 'EtherNet/IP · Dual Port', ipRating: 'IP20', certifications: ['UL', 'CE'] },
    [
      ['1734-AENTR', 'Adapter EtherNet/IP · DLR', 'Đầu nối trạm I/O hỗ trợ mạng vòng DLR'],
      ['1734-IB8', '8×DI 24VDC Sink', 'Module 8 ngõ vào số'],
      ['1734-OB8E', '8×DO 24VDC Protected', 'Module 8 ngõ ra số có bảo vệ ngắn mạch điện tử'],
    ],
  ),
  ...family(
    { deviceId: 'remote-io', brandId: 'turck', seriesName: 'TBEN-S2 / BL20', voltage: '24VDC', protocolOrSignal: 'PROFINET / EtherNet/IP / Modbus', ipRating: 'IP67', certifications: ['CE', 'UL', 'ATEX'] },
    [
      ['TBEN-S2-8DXP', 'IP67 · 8 kênh số đa năng', 'Gắn thẳng ngoài khung máy không cần tủ phụ'],
    ],
  ),
  ...family(
    { deviceId: 'remote-io', brandId: 'murrelektronik', seriesName: 'MVK Pro', voltage: '24VDC', protocolOrSignal: 'PROFINET / EtherNet/IP / IO-Link', ipRating: 'IP67', certifications: ['CE', 'UL'] },
    [
      ['54630', '8×M12 IO-Link Master IP67', 'Đấu dây trực tiếp ngoài hiện trường chuẩn L-coded'],
    ],
  ),
  ...family(
    { deviceId: 'remote-io', brandId: 'wago', seriesName: '750 I/O System', voltage: '24VDC', protocolOrSignal: 'Modbus TCP / PROFINET', ipRating: 'IP20', certifications: ['CE', 'UL', 'ATEX'] },
    [
      ['750-362', 'Coupler Modbus TCP Gen 2', 'Ghép hàng trăm loại module I/O chuyên biệt tòa nhà/năng lượng'],
    ],
  ),

  // ================= 070 DCS CONTROLLER =================
  ...family(
    { deviceId: 'dcs-controller', brandId: 'yokogawa', seriesName: 'CENTUM VP', voltage: '24VDC / Redundant', protocolOrSignal: 'Vnet/IP · HART · FF', ipRating: 'IP20', certifications: ['ATEX', 'IEC 61508', 'CE'], tier: 'Heavy Duty' },
    [
      ['AFV30D', 'Field Control Unit (Duplex)', 'Bộ điều khiển dự phòng kép nhà máy lọc dầu/điện'],
    ],
  ),
  ...family(
    { deviceId: 'dcs-controller', brandId: 'emerson', seriesName: 'DeltaV', voltage: '24VDC', protocolOrSignal: 'CHARMs · HART · FF', ipRating: 'IP20', certifications: ['CSA', 'ATEX', 'SIL 3'], tier: 'Heavy Duty' },
    [
      ['DeltaV MQ / SX Controller', 'DCS Controller · Redundant', 'Chuẩn vàng ngành dược phẩm & hóa dầu Bắc Mỹ'],
    ],
  ),
  ...family(
    { deviceId: 'dcs-controller', brandId: 'siemens', seriesName: 'SIMATIC PCS 7', voltage: '24VDC', protocolOrSignal: 'PROFINET / PROFIBUS PA', ipRating: 'IP20', certifications: ['CE', 'ATEX', 'SIL 3'], tier: 'Heavy Duty' },
    [
      ['AS 410H', 'CPU 410-5H Redundant', 'Bộ điều khiển quá trình dự phòng nóng toàn cầu'],
    ],
  ),
  ...family(
    { deviceId: 'dcs-controller', brandId: 'honeywell', seriesName: 'Experion PKS', voltage: '24VDC', protocolOrSignal: 'FTE / HART / FF', ipRating: 'IP20', certifications: ['UL', 'CSA', 'ATEX'], tier: 'Heavy Duty' },
    [
      ['C300 Controller', 'Control Firewall & Redundant', 'Xương sống của các tổ hợp lọc hóa dầu & xi măng'],
    ],
  ),

  // ================= 071 INDUSTRIAL PC =================
  ...family(
    { deviceId: 'industrial-pc', brandId: 'siemens', seriesName: 'SIMATIC IPC', voltage: '24VDC', protocolOrSignal: '2×GbE / OPC UA / WinCC', ipRating: 'IP40', certifications: ['CE', 'UL'], tier: 'Heavy Duty' },
    [
      ['6AG4141-5BC30-0FA0', 'IPC427E · Box PC Fanless', 'Không quạt chạy 24/7 làm server SCADA/AI cạnh máy'],
      ['6AG4112-2GB20-0XX0', 'IPC647E · Rack 19" 2U', 'Server WinCC/MES chạy nóng nhiều năm liên tục'],
    ],
  ),
  ...family(
    { deviceId: 'industrial-pc', brandId: 'beckhoff', seriesName: 'C6015 / C6030', voltage: '24VDC', protocolOrSignal: 'EtherCAT / Dual GbE', ipRating: 'IP20', certifications: ['CE', 'UL'] },
    [
      ['C6015-0010', 'Ultra-Compact · Intel Atom', 'Chỉ nhỏ bằng lòng bàn tay, chạy TwinCAT 3'],
      ['C6030-0070', 'High-Perf Core i5/i7', 'Điều khiển đa trục + Vision + AI cùng lúc'],
    ],
  ),

  // ================= 072 HMI PANEL =================
  ...family(
    { deviceId: 'hmi-panel', brandId: 'weintek', seriesName: 'MT8000iE / cMT X', voltage: '24VDC', protocolOrSignal: 'Ethernet / RS485 / MQTT / OPC UA', ipRating: 'IP65', certifications: ['CE', 'UL'] },
    [
      ['MT8071iE', '7" · 800×480 · Ethernet', 'HMI quốc dân số 1 Việt Nam giá hợp lý, EasyBuilder Pro'],
      ['cMT2078X', '7" · 1024×600 · Quad-Core', 'Hiệu năng mượt, hỗ trợ VNC/EasyAccess 2.0 từ xa'],
      ['cMT2108X2', '10.1" · 1024×600 · 2×LAN', '2 cổng mạng tách biệt IT/OT, kết nối 300+ driver PLC'],
      ['cMT3102X', '10.1" · OPC UA / SQL · Edge', 'Tích hợp sẵn Codesys option & truy vấn trực tiếp MySQL', { tier: 'IIoT' }],
    ],
  ),
  ...family(
    { deviceId: 'hmi-panel', brandId: 'siemens', seriesName: 'SIMATIC KTP / TP / MTP Unified', voltage: '24VDC', protocolOrSignal: 'PROFINET / OPC UA', ipRating: 'IP65', certifications: ['CE', 'UL', 'ATEX (opt)'] },
    [
      ['6AV2123-2GB03-0AX0', 'KTP700 Basic · 7" · Phím+Cảm ứng', 'Bộ đôi kinh điển ghép PLC S7-1200'],
      ['6AV2124-0JC01-0AX0', 'TP900 Comfort · 9" · Widescreen', 'Hỗ trợ VBScript, logging CSV & Web server'],
      ['6AV2128-3KB06-0AX1', 'MTP1000 Unified · 10" · HTML5', 'Thế hệ WinCC Unified đa chạm cảm ứng mượt như tablet'],
    ],
  ),
  ...family(
    { deviceId: 'hmi-panel', brandId: 'pro-face', seriesName: 'GP4000 / ST6000 / SP5000', voltage: '24VDC', protocolOrSignal: 'Ethernet / RS485 / Đa hãng', ipRating: 'IP65F', certifications: ['JIS', 'CE', 'UL'] },
    [
      ['PFXGP4402WADW', 'GP-4402WW · 7" · Widescreen', 'Cực bền tại nhà máy Nhật, nối tốt Mitsubishi/Siemens/Omron'],
      ['PFXST6500WAD', 'ST6000 · 10.4" · 16M màu', 'Thiết kế mặt kính phẳng không viền sang trọng'],
    ],
  ),
  ...family(
    { deviceId: 'hmi-panel', brandId: 'mitsubishi', seriesName: 'GOT2000', voltage: '24VDC', protocolOrSignal: 'Ethernet / CC-Link IE / RS422', ipRating: 'IP67F', certifications: ['JIS', 'CE', 'UL'] },
    [
      ['GT2507-WTBD', '7" · Widescreen · Dual LAN', 'Gói tính năng FA đầy đủ ghép FX5U / iQ-R'],
      ['GT2710-VTBA', '10.4" · Multi-touch · Flagship', 'Giám sát video, lưu log & backup chương trình PLC'],
    ],
  ),
  ...family(
    { deviceId: 'hmi-panel', brandId: 'delta', seriesName: 'DOP-100', voltage: '24VDC', protocolOrSignal: 'Ethernet / RS485 / Modbus', ipRating: 'IP65', certifications: ['CE', 'UL'] },
    [
      ['DOP-107EV', '7" · 800×480 · Ethernet', 'HMI kinh tế rất phổ biến cho máy OEM nhỏ'],
      ['DOP-110WS', '10.1" · 1024×600 · Widescreen', 'Màn hình rộng sắc nét, dễ thiết kế giao diện'],
    ],
  ),
  ...family(
    { deviceId: 'hmi-panel', brandId: 'rockwell', seriesName: 'PanelView Plus 7', voltage: '24VDC', protocolOrSignal: 'EtherNet/IP · DLR', ipRating: 'NEMA 4X', certifications: ['UL', 'CE'] },
    [
      ['2711P-T10C22D9P', '10.4" · Performance · Dual LAN', 'Chuẩn FactoryTalk View ME tại nhà máy Mỹ'],
    ],
  ),
  ...family(
    { deviceId: 'hmi-panel', brandId: 'red-lion', seriesName: 'CR3000', voltage: '10–30VDC', protocolOrSignal: '300+ Protocols · MQTT · OPC UA', ipRating: 'IP66', certifications: ['UL', 'CE', 'ATEX'] },
    [
      ['CR3000-07000-00310', '7" · Chuyển đổi giao thức', 'Nổi tiếng về khả năng tích hợp thiết bị đa hãng cũ/mới'],
    ],
  ),

  // ================= 073 PID CONTROLLER =================
  ...family(
    { deviceId: 'pid-controller', brandId: 'omron', seriesName: 'E5CC', voltage: '100–240VAC / 24VDC', protocolOrSignal: 'K/J/Pt100 → Relay/SSR/4–20mA', ipRating: 'IP66', certifications: ['CE', 'UL'] },
    [
      ['E5CC-RX2ASM-800', '48×48mm · Relay Out · AC', 'Bộ điều khiển nhiệt độ PID chuẩn mực toàn cầu'],
      ['E5CC-QX2ASM-800', '48×48mm · Voltage SSR Out', 'Điều khiển xung PID qua SSR G3NA cực mịn'],
      ['E5CC-CX2ASM-800', '48×48mm · 4–20mA Out', 'Điều khiển van tuyến tính/bộ SCR nhiệt'],
    ],
  ),
  ...family(
    { deviceId: 'pid-controller', brandId: 'autonics', seriesName: 'TK4S / TCN4S', voltage: '100–240VAC', protocolOrSignal: 'Relay/SSR/4–20mA · RS485', ipRating: 'IP65', certifications: ['CE', 'KC'] },
    [
      ['TK4S-14SN', '48×48mm · High Speed 50ms', 'Lấy mẫu siêu nhanh, auto-tuning chuẩn xác'],
      ['TCN4S-24R', '48×48mm · Kinh tế · Relay/SSR', 'Phổ biến nhất máy ép nhựa/sấy nông sản VN'],
    ],
  ),
  ...family(
    { deviceId: 'pid-controller', brandId: 'azbil', seriesName: 'SDC35 / C35', voltage: '100–240VAC', protocolOrSignal: 'Universal In → 4–20mA/SSR', ipRating: 'IP65', certifications: ['JIS', 'CE', 'UL'] },
    [
      ['C35TV0UA1100', '48×48mm · Chống vọt lố RATIONA', 'Ổn định nhiệt độ lò nhiệt luyện/bán dẫn cực tốt'],
    ],
  ),
  ...family(
    { deviceId: 'pid-controller', brandId: 'fuji-electric', seriesName: 'PXR / PXG', voltage: '100–240VAC', protocolOrSignal: 'Universal → SSR/Relay/4–20mA', ipRating: 'IP66', certifications: ['JIS', 'CE', 'UL'] },
    [
      ['PXR4TAY1-1V000', '48×48mm · Fuzzy PID', 'Khử vọt lố tốt trong máy đóng gói màng co'],
    ],
  ),

  // ================= 074 SMART RELAY =================
  ...family(
    { deviceId: 'smart-relay', brandId: 'siemens', seriesName: 'LOGO! 8.4', voltage: '12/24VDC · 230VAC', protocolOrSignal: 'Ethernet / MQTT / Cloud', ipRating: 'IP20', certifications: ['CE', 'UL'] },
    [
      ['6ED1052-1MD08-0BA2', 'LOGO! 12/24RCE · 8DI/4DO RLY', 'Có màn hình LCD, Web server & MQTT AWS/Cloud'],
      ['6ED1052-1FB08-0BA2', 'LOGO! 230RCE · 8DI/4DO RLY', 'Lý tưởng cho tủ bơm luân phiên/chiếu sáng tự động'],
    ],
  ),
  ...family(
    { deviceId: 'smart-relay', brandId: 'schneider', seriesName: 'Zelio Logic SR2/SR3', voltage: '24VDC / 230VAC', protocolOrSignal: 'Modbus (opt)', ipRating: 'IP20', certifications: ['CE', 'UL'] },
    [
      ['SR2B121BD', '12 I/O · 24VDC · Relay', 'Lập trình kéo thả FBD/Ladder dễ học cho thợ điện'],
    ],
  ),
  ...family(
    { deviceId: 'smart-relay', brandId: 'eaton', seriesName: 'easyE4', voltage: '24VDC / 100–240VAC', protocolOrSignal: 'Ethernet / Modbus TCP', ipRating: 'IP20', certifications: ['CE', 'UL'] },
    [
      ['EASY-E4-DC-12TC1', '12 I/O · 24VDC · Transistor', 'Mở rộng tới 11 module, hỗ trợ ST & Ladder'],
    ],
  ),

  // ================= 075 IIOT GATEWAY =================
  ...family(
    { deviceId: 'iiot-gateway', brandId: 'siemens', seriesName: 'SIMATIC IOT2050', voltage: '12–24VDC', protocolOrSignal: 'MQTT / OPC UA / Node-RED', ipRating: 'IP20', certifications: ['CE', 'UL'], tier: 'IIoT' },
    [
      ['6ES7647-0BA00-1YA2', 'IOT2050 Advanced · ARM64', 'Cổng Edge Linux cài sẵn Node-RED thu dữ liệu OEE/Cloud'],
    ],
  ),
  ...family(
    { deviceId: 'iiot-gateway', brandId: 'red-lion', seriesName: 'FlexEdge DA50/DA70', voltage: '12–24VDC', protocolOrSignal: 'OPC UA / MQTT / Sparkplug B', ipRating: 'IP30', certifications: ['UL', 'CE', 'ATEX'], tier: 'IIoT' },
    [
      ['DA70D-0G7N', 'Modular Edge Controller', 'Kết nối 300+ driver PLC cũ đưa lên AWS/Azure'],
    ],
  ),
  ...family(
    { deviceId: 'iiot-gateway', brandId: 'weintek', seriesName: 'cMT-G01X / cMT-G02', voltage: '24VDC', protocolOrSignal: 'MQTT / OPC UA / SQL', ipRating: 'IP20', certifications: ['CE', 'UL'], tier: 'IIoT' },
    [
      ['cMT-G01X', 'Headless IIoT Gateway · 2×LAN', 'Không cần màn hình, làm cầu nối SCADA/MES giá tốt'],
    ],
  ),

  // ================= 076 E-STOP BUTTON =================
  ...family(
    { deviceId: 'estop-button', brandId: 'idec', seriesName: 'XN1E / XW1E', voltage: '250VAC / 24VDC', protocolOrSignal: '2NC Safe Break Action', ipRating: 'IP65', certifications: ['ISO 13850', 'UL', 'CE'], tier: 'Safety' },
    [
      ['XN1E-BV402MR', 'Ø40mm · 2NC · Vặn nhả', 'Thiết kế Safe Break Action tự mở mạch nếu rời tiếp điểm'],
      ['XW1E-LV412Q4MR', 'Ø40mm · LED Đỏ · 1NO+2NC', 'Có đèn báo vòng sáng dễ nhận diện nơi thiếu sáng'],
    ],
  ),
  ...family(
    { deviceId: 'estop-button', brandId: 'schneider', seriesName: 'Harmony XB4/XB5', voltage: '240VAC / 24VDC', protocolOrSignal: '1NO + 2NC', ipRating: 'IP66', certifications: ['ISO 13850', 'UL', 'CE'], tier: 'Safety' },
    [
      ['XB4BS8442', 'Kim loại Ø22 · Kéo/Vặn nhả · 1NC', 'Chuẩn tủ điện toàn cầu của Schneider'],
      ['XB5AS8444', 'Nhựa Ø22 · 2NC · Mũ nấm Ø40', 'Chống ăn mòn hóa chất, gắn hộp nút XALK178E'],
    ],
  ),
  ...family(
    { deviceId: 'estop-button', brandId: 'pilz', seriesName: 'PITestop', voltage: '24VDC', protocolOrSignal: '2NC Dual-channel', ipRating: 'IP65', certifications: ['ISO 13850', 'SIL 3', 'PL e'], tier: 'Safety' },
    [
      ['400401', 'PITestop active · LED tắt khi mất nguồn', 'Tự tắt sáng để tránh nhấn nhầm vào máy đang offline'],
    ],
  ),

  // ================= 077 SAFETY RELAY =================
  ...family(
    { deviceId: 'safety-relay', brandId: 'pilz', seriesName: 'PNOZsigma / PNOZ X', voltage: '24VDC / 24–240VAC', protocolOrSignal: '2-channel E-Stop / Guard', ipRating: 'IP20', certifications: ['PL e', 'SIL 3', 'CE', 'UL'], tier: 'Safety' },
    [
      ['PNOZ s3', '750103 · 2NO Safety · 17.5mm', 'Rơ-le an toàn mỏng nhất giám sát E-Stop & cửa bảo vệ'],
      ['PNOZ s4', '750104 · 3NO + 1NC · 22.5mm', 'Dòng bán chạy nhất thế giới cho tủ máy EU/VN'],
      ['PNOZ s5', '750105 · 2NO + 2NO trễ thời gian', 'Chuyên cho dừng an toàn Category 1 (động cơ cần hãm)'],
      ['PNOZ X2.8P', '777301 · 3NO + 1NC · Phổ thông', 'Tương thích rộng, dễ đấu nối kiểm tra'],
    ],
  ),
  ...family(
    { deviceId: 'safety-relay', brandId: 'siemens', seriesName: 'SIRIUS 3SK1', voltage: '24VDC', protocolOrSignal: '2-channel Dual OSSD/NC', ipRating: 'IP20', certifications: ['PL e', 'SIL 3', 'CE', 'UL'], tier: 'Safety' },
    [
      ['3SK1111-1AB30', '3SK1 Standard · 3NO + 1NC', 'Giám sát nút dừng khẩn, rèm quang, công tắc cửa'],
    ],
  ),
  ...family(
    { deviceId: 'safety-relay', brandId: 'omron', seriesName: 'G9SE', voltage: '24VDC', protocolOrSignal: '3NO/4NO Semiconductor/Relay', ipRating: 'IP20', certifications: ['PL e', 'SIL 3', 'JIS', 'CE'], tier: 'Safety' },
    [
      ['G9SE-201', '2NO · Siêu mỏng 17.5mm · 24VDC', 'Không cần chỉnh nhiều, LED chẩn đoán cực rõ'],
    ],
  ),
  ...family(
    { deviceId: 'safety-relay', brandId: 'rockwell', seriesName: 'Guardmaster 440R', voltage: '24VDC', protocolOrSignal: 'Single/Dual-channel', ipRating: 'IP20', certifications: ['PL e', 'SIL 3', 'UL'], tier: 'Safety' },
    [
      ['440R-N23132', 'Minotaur MSR127RP · 3NO+1NC', 'Rơ-le an toàn phổ biến nhất tủ Bắc Mỹ'],
    ],
  ),

  // ================= 078 SAFETY PLC =================
  ...family(
    { deviceId: 'safety-plc', brandId: 'pilz', seriesName: 'PNOZmulti 2', voltage: '24VDC', protocolOrSignal: 'PROFINET / EtherNet/IP / Modbus', ipRating: 'IP20', certifications: ['PL e', 'SIL 3', 'CE', 'UL'], tier: 'Safety' },
    [
      ['PNOZ m B0', '772100 · Base Unit · 20DI/4DO', 'Cấu hình kéo-thả cực nhanh cho máy nhiều vùng an toàn'],
      ['PNOZ m B1', '772101 · Expansion · Ethernet', 'Mở rộng tới 12 module cho dây chuyền tự động lớn'],
    ],
  ),
  ...family(
    { deviceId: 'safety-plc', brandId: 'siemens', seriesName: 'SIMATIC F-CPU', voltage: '24VDC', protocolOrSignal: 'PROFIsafe over PROFINET', ipRating: 'IP20', certifications: ['PL e', 'SIL 3', 'CE', 'UL'], tier: 'Safety' },
    [
      ['6ES7214-1AF40-0XB0', 'CPU 1214FC DC/DC/DC · Fail-safe', 'Tích hợp cả logic thường & Safety trong 1 CPU S7-1200'],
      ['6ES7515-2FN03-0AB0', 'CPU 1515F-2 PN · Fail-safe', 'Chủ lực dây chuyền robot & đóng gói hạng nặng'],
    ],
  ),
  ...family(
    { deviceId: 'safety-plc', brandId: 'sick', seriesName: 'Flexi Soft', voltage: '24VDC', protocolOrSignal: 'PROFINET / EtherNet/IP', ipRating: 'IP20', certifications: ['PL e', 'SIL 3', 'CE', 'UL'], tier: 'Safety' },
    [
      ['FX3-CPU000000', 'Main Module · Flexi Loop', 'Nối tiếp tới 32 thiết bị an toàn trên 1 cặp dây'],
    ],
  ),
  ...family(
    { deviceId: 'safety-plc', brandId: 'rockwell', seriesName: 'GuardLogix 5380', voltage: '24VDC', protocolOrSignal: 'CIP Safety / EtherNet/IP', ipRating: 'IP20', certifications: ['PL e', 'SIL 3', 'UL'], tier: 'Safety' },
    [
      ['5069-L320ERS2', 'Compact GuardLogix · SIL 3', 'Điều khiển máy đồng bộ + an toàn trên Studio 5000'],
    ],
  ),

  // ================= 079 SAFETY LIGHT CURTAIN =================
  ...family(
    { deviceId: 'safety-light-curtain', brandId: 'sick', seriesName: 'deTec4', voltage: '24VDC', protocolOrSignal: '2×OSSD PNP · IO-Link', ipRating: 'IP65/67', certifications: ['Type 4', 'PL e', 'SIL 3'], tier: 'Safety' },
    [
      ['C4P-SA06030A00', 'Bảo vệ tay 30mm · Cao 600mm', 'Không vùng mù (blind zone), tích hợp đèn căn tia'],
      ['C4P-SA09010A00', 'Bảo vệ ngón tay 14mm · Cao 900mm', 'Bảo vệ sát điểm nguy hiểm máy ép/dập'],
    ],
  ),
  ...family(
    { deviceId: 'safety-light-curtain', brandId: 'keyence', seriesName: 'GL-R', voltage: '24VDC', protocolOrSignal: '2×OSSD PNP/NPN', ipRating: 'IP67', certifications: ['Type 4', 'PL e', 'SIL 3'], tier: 'Safety' },
    [
      ['GL-R32H', 'Bảo vệ tay 25mm · Cao 620mm', 'Vỏ nhôm dày chống va đập từ xe đẩy/pallet'],
    ],
  ),
  ...family(
    { deviceId: 'safety-light-curtain', brandId: 'omron', seriesName: 'F3SG-SR', voltage: '24VDC', protocolOrSignal: 'OSSD + IO-Link', ipRating: 'IP67G', certifications: ['Type 4', 'PL e', 'SIL 3'], tier: 'Safety' },
    [
      ['F3SG-4SRA0640-30', 'Bảo vệ tay 30mm · Cao 640mm', 'Chống dầu cắt gọt IP67G, có đèn báo trạng thái dài'],
    ],
  ),
  ...family(
    { deviceId: 'safety-light-curtain', brandId: 'panasonic', seriesName: 'SF4D', voltage: '24VDC', protocolOrSignal: 'OSSD PNP/NPN', ipRating: 'IP67', certifications: ['Type 4', 'PL e', 'SIL 3'], tier: 'Safety' },
    [
      ['SF4D-H32', 'Bảo vệ tay 25mm · 32 tia', 'Chịu xoắn cơ khí cao, căn chỉnh tia siêu nhanh'],
    ],
  ),

  // ================= 080 SAFETY LASER SCANNER =================
  ...family(
    { deviceId: 'safety-laser-scanner', brandId: 'sick', seriesName: 'microScan3', voltage: '24VDC', protocolOrSignal: 'OSSD / PROFIsafe / CIP Safety', ipRating: 'IP65', certifications: ['Type 3', 'PL d', 'SIL 2'], tier: 'Safety' },
    [
      ['MICS3-ABAZ40IZ1P01', 'Quét 275° · Bảo vệ 4m · I/O', 'Bảo vệ vùng nguy hiểm xung quanh robot & AGV/AMR'],
      ['MICS3-CBAZ55PZ1P01', 'Quét 275° · 5.5m · PROFIsafe', 'Chống bụi & ánh sáng hàn nhờ công nghệ safeHDDM'],
    ],
  ),
  ...family(
    { deviceId: 'safety-laser-scanner', brandId: 'keyence', seriesName: 'SZ-V', voltage: '24VDC', protocolOrSignal: 'OSSD / EtherNet/IP', ipRating: 'IP65', certifications: ['Type 3', 'PL d', 'SIL 2'], tier: 'Safety' },
    [
      ['SZ-V32N', 'Quét 190° · 3.2m · Camera tích hợp', 'Tích hợp camera chụp lại nguyên nhân dừng an toàn'],
    ],
  ),
  ...family(
    { deviceId: 'safety-laser-scanner', brandId: 'pilz', seriesName: 'PSENscan', voltage: '24VDC', protocolOrSignal: 'OSSD / SafetyNET p', ipRating: 'IP65', certifications: ['Type 3', 'PL d', 'SIL 2'], tier: 'Safety' },
    [
      ['6D000010', 'Quét 275° · 5.5m', 'Giám sát song song 3 vùng độc lập cùng lúc'],
    ],
  ),

  // ================= 081 SAFETY DOOR INTERLOCK =================
  ...family(
    { deviceId: 'safety-door-interlock', brandId: 'pilz', seriesName: 'PSENmlock / PSENcode', voltage: '24VDC', protocolOrSignal: '2×OSSD RFID', ipRating: 'IP67', certifications: ['PL e', 'SIL 3', 'ISO 14119'], tier: 'Safety' },
    [
      ['PSEN ml b 1.1', 'Khóa lực giữ 7500N · RFID', 'Ngăn mở cửa khi máy/robot chưa dừng hẳn'],
      ['PSEN cs1.1p', 'Không tiếp xúc · Mã hóa RFID', 'Chống gian lận (chèn nam châm/chìa giả)'],
    ],
  ),
  ...family(
    { deviceId: 'safety-door-interlock', brandId: 'sick', seriesName: 'TR10 Lock', voltage: '24VDC', protocolOrSignal: '2×OSSD RFID', ipRating: 'IP67', certifications: ['PL e', 'SIL 3'], tier: 'Safety' },
    [
      ['TR10-SLU01', 'Khóa cửa RFID 1300N', 'Giám sát chốt & cửa tích hợp đèn LED chẩn đoán'],
    ],
  ),
  ...family(
    { deviceId: 'safety-door-interlock', brandId: 'omron', seriesName: 'D4SL-N', voltage: '24VDC', protocolOrSignal: '4NC / 2NC', ipRating: 'IP67', certifications: ['ISO 14119', 'CE', 'UL'], tier: 'Safety' },
    [
      ['D4SL-N2AFA-D', 'Khóa cửa cơ khí chìa rút · 1300N', 'Cực bền trong hàng rào cell robot công nghiệp'],
    ],
  ),

  // ================= 082 TWO-HAND CONTROL =================
  ...family(
    { deviceId: 'two-hand-control', brandId: 'pilz', seriesName: 'P2HZ / PITgatebox', voltage: '24VDC', protocolOrSignal: 'Đồng bộ ≤0.5s (EN 574)', ipRating: 'IP20', certifications: ['Type IIIC', 'PL e', 'SIL 3'], tier: 'Safety' },
    [
      ['P2HZ X1', '777340 · Rơ-le 2 tay · 0.5s', 'Buộc người vận hành nhấn CẢ 2 tay cùng lúc khi dập'],
    ],
  ),
  ...family(
    { deviceId: 'two-hand-control', brandId: 'banner', seriesName: 'STB + SC10', voltage: '24VDC', protocolOrSignal: 'Touch cảm ứng không mỏi tay', ipRating: 'IP66', certifications: ['Type IIIC', 'PL e'], tier: 'Safety' },
    [
      ['STBVP6', 'Nút cảm ứng quang học 2 tay', 'Tránh chấn thương cổ tay khi công nhân dập liên tục'],
    ],
  ),

  // ================= 083 IS BARRIER =================
  ...family(
    { deviceId: 'is-barrier', brandId: 'pepperl-fuchs', seriesName: 'K-System KFD2', voltage: '24VDC', protocolOrSignal: 'NAMUR / 4–20mA HART Ex ia', ipRating: 'IP20', certifications: ['ATEX', 'IECEx', 'SIL 2/3'], tier: 'Ex' },
    [
      ['KFD2-SR2-Ex2.W', '2 kênh · NAMUR → Relay', 'Cách ly công tắc mức/cảm biến tiệm cận vùng cháy nổ'],
      ['KFD2-STC5-Ex1', '1 kênh · 4–20mA HART Input', 'Cấp nguồn & cách ly transmitter áp suất/mức Zone 0/1'],
      ['KFD2-SCD2-Ex1.LK', '1 kênh · 4–20mA HART Output', 'Truyền lệnh an toàn bản chất ra van điều khiển Ex'],
    ],
  ),
  ...family(
    { deviceId: 'is-barrier', brandId: 'turck', seriesName: 'IMX12 Series', voltage: '24VDC', protocolOrSignal: 'NAMUR / 4–20mA HART', ipRating: 'IP20', certifications: ['ATEX', 'IECEx', 'SIL 2'], tier: 'Ex' },
    [
      ['IMX12-AI01-1I-1IU-H0', 'Mỏng 12.5mm · HART Transparent', 'Rào cách ly analog gọn nhất tiết kiệm diện tích tủ'],
    ],
  ),

  // ================= 084 EX CONTROL STATION =================
  ...family(
    { deviceId: 'ex-control-station', brandId: 'eaton', seriesName: 'Crouse-Hinds GHG41', voltage: '24VDC / 230VAC', protocolOrSignal: 'Start/Stop/E-Stop Ex de', ipRating: 'IP66', certifications: ['ATEX', 'IECEx', 'Zone 1/2'], tier: 'Ex' },
    [
      ['GHG4118101R0001', 'Hộp nút Ex de · 1 nút E-Stop', 'Chống tia lửa điện cho nhà máy xăng dầu, sơn, gas'],
      ['GHG4118201R0001', 'Hộp nút Start/Stop/Đèn báo Ex', 'Vỏ GRP chống ăn mòn muối biển & hóa chất'],
    ],
  ),
  ...family(
    { deviceId: 'ex-control-station', brandId: 'pepperl-fuchs', seriesName: 'GR / LRP Ex', voltage: '24VDC / 230VAC', protocolOrSignal: 'Ex db / Ex eb', ipRating: 'IP66', certifications: ['ATEX', 'IECEx'], tier: 'Ex' },
    [
      ['LCS1.PB.E', 'Hộp điều khiển tại chỗ Ex e', 'Tùy biến nút nhấn, chuyển mạch & đồng hồ dòng Ex'],
    ],
  ),

  // ================= 085 GAS DETECTOR =================
  ...family(
    { deviceId: 'gas-detector', brandId: 'drager', seriesName: 'Polytron 8000 / X-am', voltage: '10–30VDC / Pin', protocolOrSignal: '4–20mA HART / Relay', ipRating: 'IP66/67', certifications: ['ATEX', 'IECEx', 'SIL 2'], tier: 'Ex' },
    [
      ['Polytron 8100 EC', 'Điện hóa · O₂ / CO / H₂S / NH₃', 'Đầu dò khí độc cố định cho nhà máy hóa chất/lạnh'],
      ['Polytron 8200 CAT', 'Xúc tác · Khí cháy nổ LEL', 'Phát hiện rò rỉ LPG, Methane, dung môi sơn'],
      ['Polytron 8700 IR', 'Hồng ngoại · Chịu ngộ độc sensor', 'Độ bền cực cao cho giàn khoan & kho LNG'],
      ['X-am 2500', 'Cầm tay đo 4 khí O₂/LEL/CO/H₂S', 'Thiết bị bảo hộ cá nhân khi vào bồn kín (Confined space)'],
    ],
  ),
  ...family(
    { deviceId: 'gas-detector', brandId: 'honeywell', seriesName: 'Sensepoint XCD', voltage: '16–32VDC', protocolOrSignal: '4–20mA / Modbus / 3×Relay', ipRating: 'IP66', certifications: ['ATEX', 'CSA', 'SIL 2'], tier: 'Ex' },
    [
      ['SPXCDALMFX', 'Đo khí cháy nổ 0–100% LEL', 'Màn hình 3 màu (Xanh/Vàng/Đỏ) nhìn rõ từ xa'],
    ],
  ),

  // ================= 086 SAFETY MAT / BUMPER =================
  ...family(
    { deviceId: 'safety-mat-bumper', brandId: 'omron', seriesName: 'UM Safety Mat', voltage: '24VDC (qua Safety Relay)', protocolOrSignal: '4-wire NC/Short circuit', ipRating: 'IP65', certifications: ['ISO 13856', 'PL e', 'CE'], tier: 'Safety' },
    [
      ['UM4-1010', 'Thảm áp lực 1000×1000mm', 'Phát hiện người đứng trước cửa nạp phôi robot/máy ép'],
    ],
  ),
  ...family(
    { deviceId: 'safety-mat-bumper', brandId: 'pilz', seriesName: 'PSENmat', voltage: '24VDC', protocolOrSignal: 'OSSD / Dual', ipRating: 'IP67', certifications: ['PL e', 'SIL 3', 'CE'], tier: 'Safety' },
    [
      ['PSEN mat 1000x1000', 'Thảm an toàn định vị vùng', 'Nhận diện vị trí người đứng để tạm dừng/báo lỗi'],
    ],
  ),
];
