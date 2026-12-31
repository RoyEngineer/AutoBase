import { family } from './helpers.mjs';

export const MODELS_NETWORK_PANEL_ROBOT_TOOLS = [
  // ================= 087 UNMANAGED SWITCH =================
  ...family(
    { deviceId: 'unmanaged-switch', brandId: 'moxa', seriesName: 'EDS-200A / EDS-G205A', voltage: '12/24/48VDC', protocolOrSignal: '10/100Mbps · Gigabit', ipRating: 'IP30', certifications: ['UL', 'CE', 'IEC 61000'] },
    [
      ['EDS-205A', '5 cổng RJ45 · 10/100M', 'Switch DIN-rail công nghiệp phổ biến nhất toàn cầu'],
      ['EDS-208A', '8 cổng RJ45 · 10/100M', 'Vỏ kim loại, dải nhiệt -10..+60°C, nguồn dự phòng kép'],
      ['EDS-G205A-4POE', '5 cổng Gigabit · 4×PoE+', 'Cắm trực tiếp camera vision & access point'],
    ],
  ),
  ...family(
    { deviceId: 'unmanaged-switch', brandId: 'siemens', seriesName: 'SCALANCE XB000', voltage: '24VDC', protocolOrSignal: 'PROFINET RT · 10/100M', ipRating: 'IP20', certifications: ['CE', 'UL'] },
    [
      ['6GK5005-0BA00-1AB2', 'XB005 · 5 cổng RJ45', 'Tối ưu cho tủ nhỏ kết nối PLC S7-1200 + HMI + VFD'],
      ['6GK5008-0BA10-1AB2', 'XB008 · 8 cổng RJ45', 'Switch gọn nhẹ chuẩn tủ điều khiển Siemens'],
    ],
  ),
  ...family(
    { deviceId: 'unmanaged-switch', brandId: 'hirschmann', seriesName: 'SPIDER III', voltage: '12–24VDC', protocolOrSignal: '10/100/1000M', ipRating: 'IP30', certifications: ['UL', 'CE', 'EN 50155'] },
    [
      ['SPIDER-SL-20-05T1999999SY9', '5 cổng RJ45 · Standard', 'Độ tin cậy công nghiệp nặng của Đức'],
      ['SPIDER-SL-20-08T1999999SY9', '8 cổng RJ45 · Standard', 'Chống nhiễu EMC xuất sắc trong trạm biến áp'],
    ],
  ),
  ...family(
    { deviceId: 'unmanaged-switch', brandId: 'phoenix-contact', seriesName: 'FL SWITCH 1000', voltage: '24VDC', protocolOrSignal: '10/100/1000M', ipRating: 'IP30', certifications: ['UL', 'CE'] },
    [
      ['FL SWITCH 1005N', '5 cổng RJ45 · Siêu mỏng 22.5mm', 'Hỗ trợ QoS ưu tiên gói PROFINET/EtherNet/IP'],
      ['FL SWITCH 1008N', '8 cổng RJ45 · Siêu mỏng', 'Tiết kiệm không gian thanh DIN trong tủ PLC'],
    ],
  ),
  ...family(
    { deviceId: 'unmanaged-switch', brandId: 'harting', seriesName: 'Ha-VIS eCon', voltage: '24VDC', protocolOrSignal: '10/100/1000M', ipRating: 'IP30', certifications: ['CE', 'UL'] },
    [
      ['24034050030', 'eCon 3050B · 5 cổng RJ45', 'Thân phẳng lắp tủ điện cửa nông'],
    ],
  ),

  // ================= 088 MANAGED INDUSTRIAL SWITCH =================
  ...family(
    { deviceId: 'industrial-switch', brandId: 'moxa', seriesName: 'EDS-400 / EDS-510E', voltage: '24VDC', protocolOrSignal: 'Turbo Ring · PROFINET · MRP', ipRating: 'IP30/40', certifications: ['IEC 61850', 'UL', 'ATEX'] },
    [
      ['EDS-408A', '8 cổng · Managed · Turbo Ring', 'Tự phục hồi đứt cáp vòng ring dưới 20ms'],
      ['EDS-510E-3GTXSFP', '7×FE + 3×Combo SFP · GbE', 'Switch gom nhánh quang chính giữa các tủ xưởng'],
    ],
  ),
  ...family(
    { deviceId: 'industrial-switch', brandId: 'siemens', seriesName: 'SCALANCE XC200', voltage: '24VDC', protocolOrSignal: 'PROFINET · MRP · SNMP', ipRating: 'IP20', certifications: ['CE', 'UL', 'ATEX'] },
    [
      ['6GK5208-0BA00-2AC2', 'XC208 · 8 cổng · Managed', 'Chẩn đoán trực tiếp trạng thái cổng ngay trên TIA Portal'],
      ['6GK5216-0BA00-2AC2', 'XC216 · 16 cổng · Managed', 'Dùng cho tủ điều khiển trung tâm nhiều biến tần/servo'],
    ],
  ),
  ...family(
    { deviceId: 'industrial-switch', brandId: 'hirschmann', seriesName: 'BOBCAT BRS', voltage: '24VDC', protocolOrSignal: 'TSN · MRP · IEEE 1588', ipRating: 'IP30', certifications: ['IEC 61850', 'UL', 'CE'] },
    [
      ['BRS20-8TX', '8 cổng FE · Managed · TSN', 'Hỗ trợ truyền thông thời gian thực & bảo mật ACL'],
      ['BRS40-8TX-4SFP', '8×GbE + 4×SFP · Backbone', 'Lõi mạng xưởng công suất lớn'],
    ],
  ),
  ...family(
    { deviceId: 'industrial-switch', brandId: 'rockwell', seriesName: 'Stratix 5200 / 5700', voltage: '24VDC', protocolOrSignal: 'EtherNet/IP · DLR · Cisco IOS', ipRating: 'IP20', certifications: ['UL', 'CE'] },
    [
      ['1783-BMS10CGP', 'Stratix 5700 · 10 cổng · NAT', 'Dễ đổi IP máy OEM trùng dải vào mạng nhà máy'],
    ],
  ),
  ...family(
    { deviceId: 'industrial-switch', brandId: 'red-lion', seriesName: 'N-Tron NT24k', voltage: '10–49VDC', protocolOrSignal: 'N-Ring · Gigabit Managed', ipRating: 'IP30', certifications: ['UL', 'CE', 'ATEX'] },
    [
      ['NT24K-8TX', '8 cổng Gigabit · Rugged', 'Chịu nhiệt độ cực rộng -40..+85°C'],
    ],
  ),

  // ================= 089 POE SWITCH =================
  ...family(
    { deviceId: 'poe-switch', brandId: 'moxa', seriesName: 'EDS-P206A / P506E', voltage: '48VDC', protocolOrSignal: 'IEEE 802.3at PoE+ (30W/port)', ipRating: 'IP30', certifications: ['UL', 'CE'] },
    [
      ['EDS-P206A-4POE', '4×PoE+ + 2×RJ45 · Unmanaged', 'Cấp nguồn & dữ liệu camera Vision/CCTV nhà xưởng'],
      ['EDS-P506E-4POE-2GTXSFP', '4×PoE+ + 2×SFP · Managed', 'Giám sát & reset nguồn PoE từng camera từ xa'],
    ],
  ),
  ...family(
    { deviceId: 'poe-switch', brandId: 'siemens', seriesName: 'SCALANCE XP208PoE', voltage: '24–54VDC', protocolOrSignal: 'PoE+ · IP65', ipRating: 'IP65', certifications: ['CE', 'UL'] },
    [
      ['6GK5208-0HA00-2TS6', '8×M12 PoE+ · Gắn ngoài tủ', 'Cực tiện cho hệ camera kiểm tra trên dây chuyền'],
    ],
  ),

  // ================= 090 FIBER MEDIA CONVERTER =================
  ...family(
    { deviceId: 'fiber-media-converter', brandId: 'moxa', seriesName: 'IMC-21A / IMC-101', voltage: '12–48VDC', protocolOrSignal: 'RJ45 ↔ SC/ST Multimode/Singlemode', ipRating: 'IP30', certifications: ['UL', 'CE'] },
    [
      ['IMC-21A-M-SC', '10/100M ↔ Quang MM SC (2km)', 'Kéo mạng xuyên nhiễu biến tần hoặc giữa 2 xưởng'],
      ['IMC-21A-S-SC', '10/100M ↔ Quang SM SC (40km)', 'Truyền thông Ethernet trạm bơm/đập nước từ xa'],
    ],
  ),
  ...family(
    { deviceId: 'fiber-media-converter', brandId: 'phoenix-contact', seriesName: 'FL MC', voltage: '24VDC', protocolOrSignal: 'RJ45 ↔ Fiber SC', ipRating: 'IP20', certifications: ['UL', 'CE'] },
    [
      ['FL MC EF 1300 MM SC', '100Mbps · MM SC · 2km', 'Gắn ray DIN gọn gàng có LED báo đứt quang'],
    ],
  ),

  // ================= 091 RS485 GATEWAY =================
  ...family(
    { deviceId: 'rs485-gateway', brandId: 'moxa', seriesName: 'MGate MB / NPort', voltage: '12–48VDC', protocolOrSignal: 'Modbus RTU ↔ Modbus TCP', ipRating: 'IP30', certifications: ['UL', 'CE'] },
    [
      ['MGate MB3170', '1 cổng RS232/422/485 → TCP', 'Đưa đồng hồ điện PM5110/PID E5CC lên SCADA Ethernet'],
      ['MGate MB3280', '2 cổng RS485 → Modbus TCP', 'Tiết kiệm không gian cho tủ nhiều đồng hồ điện'],
      ['NPort 5150', 'Serial Device Server 1 cổng', 'Biến cổng RS485/232 thành COM ảo trên máy tính'],
      ['NPort 5450', 'Serial Device Server 4 cổng', 'Kết nối cân điện tử, máy in tem & thiết bị cũ'],
    ],
  ),
  ...family(
    { deviceId: 'rs485-gateway', brandId: 'phoenix-contact', seriesName: 'GW MODBUS TCP/RTU', voltage: '24VDC', protocolOrSignal: 'Modbus RTU ↔ TCP', ipRating: 'IP20', certifications: ['UL', 'CE'] },
    [
      ['GW MODBUS TCP/RTU 1E/1DB9', '1×LAN + 1×RS485/232', 'Cấu hình web nhanh gọn chuẩn tủ châu Âu'],
    ],
  ),

  // ================= 092 FIELDBUS CONVERTER =================
  ...family(
    { deviceId: 'fieldbus-converter', brandId: 'moxa', seriesName: 'MGate 5105 / 5103', voltage: '12–48VDC', protocolOrSignal: 'PROFINET ↔ Modbus / EtherNet/IP', ipRating: 'IP30', certifications: ['UL', 'CE'] },
    [
      ['MGate 5103', 'Modbus RTU/TCP ↔ PROFINET', 'Ghép thiết bị Modbus vào PLC Siemens S7-1200/1500'],
      ['MGate 5105-MB-EIP', 'Modbus ↔ EtherNet/IP', 'Ghép thiết bị châu Á vào PLC Rockwell/Omron'],
    ],
  ),
  ...family(
    { deviceId: 'fieldbus-converter', brandId: 'siemens', seriesName: 'IE/PB LINK HA', voltage: '24VDC', protocolOrSignal: 'PROFINET ↔ PROFIBUS DP', ipRating: 'IP20', certifications: ['CE', 'UL'] },
    [
      ['6GK1411-5AB10', 'Cầu nối nâng cấp hệ PROFIBUS cũ', 'Giữ lại cảm biến/VFD PROFIBUS khi nâng cấp lên S7-1500'],
    ],
  ),

  // ================= 093 IO-LINK MASTER =================
  ...family(
    { deviceId: 'io-link-master', brandId: 'ifm', seriesName: 'AL13xx Series', voltage: '24VDC', protocolOrSignal: 'IO-Link v1.1 + PROFINET/EIP/MQTT', ipRating: 'IP67', certifications: ['CE', 'UL'], tier: 'IIoT' },
    [
      ['AL1300', '4 cổng IO-Link · PROFINET', 'Cổng phụ IoT tách riêng đưa thẳng dữ liệu lên Cloud'],
      ['AL1322', '8 cổng IO-Link · EtherNet/IP', 'Đọc đồng thời lưu lượng, nhiệt độ, rung động IP67'],
      ['AL1340', '4 cổng IO-Link · Modbus TCP', 'Dễ tích hợp với bất kỳ PLC/PC/Node-RED nào'],
    ],
  ),
  ...family(
    { deviceId: 'io-link-master', brandId: 'balluff', seriesName: 'BNI IOL Master', voltage: '24VDC', protocolOrSignal: 'IO-Link + PROFINET/EIP', ipRating: 'IP67', certifications: ['CE', 'UL'] },
    [
      ['BNI PNT-508-105-Z015', '8 cổng IO-Link · PROFINET', 'Tự động thay thế thông số cảm biến khi đổi mới'],
    ],
  ),
  ...family(
    { deviceId: 'io-link-master', brandId: 'turck', seriesName: 'TBEN-L4-8IOL', voltage: '24VDC', protocolOrSignal: 'Multiprotocol (PN/EIP/Modbus)', ipRating: 'IP67/69K', certifications: ['CE', 'UL'] },
    [
      ['TBEN-L4-8IOL', '8 cổng IO-Link Class A/B', 'Chống rửa áp lực cao IP69K trong ngành thực phẩm'],
    ],
  ),
  ...family(
    { deviceId: 'io-link-master', brandId: 'murrelektronik', seriesName: 'Impact67 Pro', voltage: '24VDC', protocolOrSignal: 'IO-Link + PROFINET/OPC UA', ipRating: 'IP67', certifications: ['CE', 'UL'] },
    [
      ['54610', '8×M12 IO-Link Master · Multi', 'Truy cập REST API / OPC UA trực tiếp'],
    ],
  ),

  // ================= 094 OT FIREWALL / VPN =================
  ...family(
    { deviceId: 'ot-firewall-vpn', brandId: 'moxa', seriesName: 'EDR-810 / EDR-G9010', voltage: '24VDC', protocolOrSignal: 'VPN IPSec · DPI Modbus/DNP3', ipRating: 'IP30', certifications: ['IEC 62443', 'UL', 'CE'], tier: 'IIoT' },
    [
      ['EDR-810-VPN-2GSFP', '8×FE + 2×SFP · Router/Firewall', 'Bảo vệ mạng tủ PLC khỏi ransomware & truy cập trái phép'],
      ['EDR-G9010-VPN', '10 cổng Gigabit · Deep Packet', 'Kiểm soát sâu từng lệnh đọc/ghi Modbus/EtherNet/IP'],
    ],
  ),
  ...family(
    { deviceId: 'ot-firewall-vpn', brandId: 'siemens', seriesName: 'SCALANCE SC622-2C', voltage: '24VDC', protocolOrSignal: 'Firewall + OpenVPN / IPSec', ipRating: 'IP20', certifications: ['IEC 62443', 'CE', 'UL'], tier: 'IIoT' },
    [
      ['6GK5622-2GS00-2AC2', 'SC622-2C · 2×Combo GbE', 'Bảo mật chuẩn hóa kết nối giữa mạng máy OT và IT'],
    ],
  ),
  ...family(
    { deviceId: 'ot-firewall-vpn', brandId: 'phoenix-contact', seriesName: 'FL MGUARD 1102', voltage: '24VDC', protocolOrSignal: 'Stateful Firewall + NAT', ipRating: 'IP20', certifications: ['IEC 62443', 'UL', 'CE'], tier: 'IIoT' },
    [
      ['FL MGUARD 1102', 'Dual Gigabit · Tích hợp NAT', 'Cấu hình tường lửa nhanh không cần kỹ năng mạng IT sâu'],
    ],
  ),

  // ================= 095 INTERFACE RELAY =================
  ...family(
    { deviceId: 'interface-relay', brandId: 'omron', seriesName: 'MY / G2R', voltage: 'Coil 24VDC / 220VAC', protocolOrSignal: '2PDT / 4PDT (5–10A)', ipRating: 'IP20', certifications: ['UL', 'CSA', 'CE', 'JIS'] },
    [
      ['MY2N-GS 24VDC', '8 chân · 2CO · 5A · LED', 'Rơ-le kiếng huyền thoại phổ biến nhất Việt Nam'],
      ['MY4N-GS 24VDC', '14 chân · 4CO · 3A · LED', 'Nhân nhiều tiếp điểm phụ liên động trong tủ điện'],
      ['G2R-1-SN 24VDC', '5 chân · 1CO · 10A · Mỏng', 'Đóng cắt tải lớn hơn (coil van/đèn) gắn đế P2RF'],
      ['G2R-2-SN 24VDC', '8 chân · 2CO · 5A · LED', 'Đế PYF/P2RF nhỏ gọn chuyên tủ PLC'],
    ],
  ),
  ...family(
    { deviceId: 'interface-relay', brandId: 'finder', seriesName: 'Series 38 / 40 / 55', voltage: 'Coil 24VDC / 230VAC', protocolOrSignal: '1CO / 2CO / 4CO', ipRating: 'IP20', certifications: ['CE', 'UL', 'EAC'] },
    [
      ['38.51.7.024.0050', 'Mỏng 6.2mm · 1CO · 6A · 24VDC', 'Tiết kiệm tới 60% chiều ngang thanh DIN trong tủ PLC'],
      ['40.52.9.024.0000', '2CO · 8A · 24VDC', 'Rơ-le trung gian Ý cực bền cho tủ máy EU'],
      ['55.34.9.024.0040', '4CO · 7A · Nút test + LED', 'Tương thích đế dòng MY4, có cần gạt test cơ khí'],
    ],
  ),
  ...family(
    { deviceId: 'interface-relay', brandId: 'phoenix-contact', seriesName: 'PLC-RSC Slim', voltage: '24VDC', protocolOrSignal: '1CO 6A · Cầu lược nối nhanh', ipRating: 'IP20', certifications: ['UL', 'CE', 'ATEX (opt)'] },
    [
      ['PLC-RSC-24DC/21', 'Mỏng 6.2mm · 1CO · 6A', 'Chuẩn mực tủ PLC cao cấp châu Âu'],
    ],
  ),
  ...family(
    { deviceId: 'interface-relay', brandId: 'schneider', seriesName: 'Zelio RXM', voltage: '24VDC / 230VAC', protocolOrSignal: '2CO / 4CO', ipRating: 'IP20', certifications: ['CE', 'UL'] },
    [
      ['RXM2AB2BD', '2CO · 12A · 24VDC · LED', 'Cần test khóa cơ học, chịu tải đóng cắt tốt'],
      ['RXM4AB2BD', '4CO · 6A · 24VDC · LED', 'Rơ-le 14 chân phổ biến tủ Schneider'],
    ],
  ),
  ...family(
    { deviceId: 'interface-relay', brandId: 'idec', seriesName: 'RU2S / RJ2S', voltage: '24VDC / 220VAC', protocolOrSignal: '2CO / 4CO', ipRating: 'IP20', certifications: ['JIS', 'UL', 'CE'] },
    [
      ['RU4S-D24', '4CO · 6A · Không hàn dây bên trong', 'Độ tin cậy tiếp điểm vàng trong máy Nhật'],
    ],
  ),

  // ================= 096 TIMER RELAY =================
  ...family(
    { deviceId: 'timer-relay', brandId: 'omron', seriesName: 'H3CR-A / H3Y', voltage: '100–240VAC / 24VDC', protocolOrSignal: 'Multi-mode 0.05s–300h', ipRating: 'IP40', certifications: ['JIS', 'UL', 'CE'] },
    [
      ['H3CR-A8', '8 chân tròn · 4 chế độ · 2CO', 'Timer đa năng phổ biến nhất cho tủ sao-tam giác & bơm'],
      ['H3Y-2 24VDC 10S', 'Nhỏ cỡ MY2 · 2CO · On-delay', 'Gắn thẳng đế rơ-le kiếng PYF08A tiết kiệm diện tích'],
    ],
  ),
  ...family(
    { deviceId: 'timer-relay', brandId: 'finder', seriesName: 'Series 80 / 85', voltage: '12–240V AC/DC', protocolOrSignal: '6 chức năng · 0.1s–24h', ipRating: 'IP20', certifications: ['CE', 'UL'] },
    [
      ['80.01.0.240.0000', 'Đa điện áp · Đa chức năng · 16A', '1 mã thay thế được hàng chục loại timer khác nhau'],
    ],
  ),
  ...family(
    { deviceId: 'timer-relay', brandId: 'eaton', seriesName: 'ETR4', voltage: '24–240V AC/DC', protocolOrSignal: 'Multi-function', ipRating: 'IP20', certifications: ['CE', 'UL'] },
    [
      ['ETR4-69-A', '10 chế độ · 2CO · 0.05s–100h', 'Gắn DIN-rail 22.5mm chuẩn tủ động lực'],
    ],
  ),

  // ================= 097 SIGNAL ISOLATOR =================
  ...family(
    { deviceId: 'signal-isolator', brandId: 'phoenix-contact', seriesName: 'MINI MCR-2', voltage: '24VDC', protocolOrSignal: '4–20mA / 0–10V / Pt100 Cách ly', ipRating: 'IP20', certifications: ['UL', 'CE', 'SIL 2'], tier: 'Standard' },
    [
      ['MINI MCR-2-UI-UI', 'Đa năng UI↔UI · 6.2mm · 3-way', 'Triệt nhiễu ground loop cho tín hiệu analog PLC'],
      ['MINI MCR-2-RPSS-I-I', 'Cấp nguồn 24V loop + Cách ly', 'Ghép transmitter 2 dây 4–20mA HART'],
    ],
  ),
  ...family(
    { deviceId: 'signal-isolator', brandId: 'weidmuller', seriesName: 'ACT20P / ACT20M', voltage: '24VDC', protocolOrSignal: '4–20mA / 0–10V / RTD', ipRating: 'IP20', certifications: ['UL', 'CE', 'ATEX'] },
    [
      ['ACT20M-AI-AO-S', 'Mỏng 6.1mm · 3-way isolation', 'Cách ly 2.5kV chống nhiễu biến tần gần cáp tín hiệu'],
    ],
  ),
  ...family(
    { deviceId: 'signal-isolator', brandId: 'wago', seriesName: '857 Series', voltage: '24VDC', protocolOrSignal: '4–20mA / 0–10V / Pt100', ipRating: 'IP20', certifications: ['UL', 'CE', 'ATEX'] },
    [
      ['857-400', 'JUMPFLEX · Universal Isolator', 'Cấu hình DIP switch mặt hông hoặc app NFC'],
    ],
  ),

  // ================= 098 TERMINAL BLOCK =================
  ...family(
    { deviceId: 'terminal-block', brandId: 'phoenix-contact', seriesName: 'CLIPLINE PT / UT', voltage: '800V IEC', protocolOrSignal: 'Push-in / Bắt vít', ipRating: 'IP20', certifications: ['IEC 60947-7-1', 'UL', 'ATEX'] },
    [
      ['PT 2,5', 'Push-in · 2.5mm² · 24A', 'Cắm dây nhanh không cần tua-vít, chống rung cực tốt'],
      ['UT 4', 'Bắt vít · 4mm² · 32A', 'Cầu đấu truyền thống cho dây điều khiển & động lực nhỏ'],
      ['PT 2,5-PE', 'Cầu đấu tiếp địa · Vàng/Xanh', 'Kẹp mass trực tiếp xuống thanh DIN'],
    ],
  ),
  ...family(
    { deviceId: 'terminal-block', brandId: 'wago', seriesName: 'TOPJOB S 2002 / 221', voltage: '800V IEC', protocolOrSignal: 'CAGE CLAMP lò xo', ipRating: 'IP20', certifications: ['IEC 60947-7-1', 'UL', 'ATEX'] },
    [
      ['2002-1201', 'DIN-rail · 2.5mm² · 24A', 'Lò xo không bao giờ lỏng sau nhiều năm rung động'],
      ['221-413', 'Cút nối nhanh 3 dây · 4mm²', 'Huyền thoại đấu nối bảo trì & chiếu sáng an toàn'],
    ],
  ),
  ...family(
    { deviceId: 'terminal-block', brandId: 'weidmuller', seriesName: 'WDU / WPE', voltage: '800V IEC', protocolOrSignal: 'Bắt vít', ipRating: 'IP20', certifications: ['IEC', 'UL', 'ATEX'] },
    [
      ['WDU 2.5', '2.5mm² · 24A · Beige', 'Chuẩn mực cầu đấu tủ điện công nghiệp toàn cầu'],
      ['WDU 6', '6mm² · 41A · Động lực', 'Dùng cho nhánh động cơ 7.5–15kW'],
    ],
  ),
  ...family(
    { deviceId: 'terminal-block', brandId: 'harting', seriesName: 'Han Heavy Duty Connectors', voltage: '500V / 16A', protocolOrSignal: 'Giắc đa chân IP65', ipRating: 'IP65/67', certifications: ['IEC 61984', 'UL', 'CE'] },
    [
      ['Han 10B', '10 chân · 16A · Vỏ nhôm', 'Giắc tháo nhanh cho máy mô-đun vận chuyển dễ dàng'],
      ['Han 24B', '24 chân · 16A · Vỏ nhôm', 'Rút ngắn thời gian lắp đặt & test tủ ngoài hiện trường'],
    ],
  ),

  // ================= 099 PUSHBUTTONS & PILOTS =================
  ...family(
    { deviceId: 'pushbuttons-pilots', brandId: 'schneider', seriesName: 'Harmony XB4 / XB5', voltage: '24VDC / 220VAC', protocolOrSignal: '1NO / 1NC / LED', ipRating: 'IP66/69K', certifications: ['CE', 'UL', 'IEC 60947-5-1'] },
    [
      ['XB4BA31', 'Nút nhấn Xanh · Ø22 · Kim loại', 'Nút Start chuẩn công nghiệp độ bền 10 triệu lần'],
      ['XB4BA42', 'Nút nhấn Đỏ · Ø22 · 1NC', 'Nút Stop tiếp điểm thường đóng an toàn đứt dây'],
      ['XB4BD33', 'Chuyển mạch 3 vị trí · 2NO', 'Auto / Off / Man phổ biến nhất mặt tủ điện'],
      ['XB4BVM3', 'Đèn báo LED Xanh · 230VAC', 'Tuổi thọ LED 100.000 giờ'],
    ],
  ),
  ...family(
    { deviceId: 'pushbuttons-pilots', brandId: 'idec', seriesName: 'YW / HW Series', voltage: '24VDC / 220VAC', protocolOrSignal: '1NO/1NC · LED', ipRating: 'IP65', certifications: ['JIS', 'UL', 'CE'] },
    [
      ['YW1B-M1E10G', 'Nút nhấn Xanh · Ø22 · Nhựa', 'Cảm giác bấm chắc tay chuẩn Nhật'],
      ['YW1P-1UQ4R', 'Đèn báo Đỏ · 24VDC · LED', 'Ánh sáng đều chống chói trên mặt tủ'],
    ],
  ),
  ...family(
    { deviceId: 'pushbuttons-pilots', brandId: 'eaton', seriesName: 'RMQ-Titan M22', voltage: '24VDC / 230VAC', protocolOrSignal: '1NO/1NC', ipRating: 'IP67/69K', certifications: ['CE', 'UL'] },
    [
      ['M22-D-G', 'Nút nhấn Xanh · Laser khắc', 'Mặt khắc laser không bao giờ mờ chữ theo thời gian'],
    ],
  ),

  // ================= 100 STACK LIGHT =================
  ...family(
    { deviceId: 'stack-light', brandId: 'banner', seriesName: 'TL50 Pro', voltage: '18–30VDC', protocolOrSignal: 'PNP/NPN · IO-Link · Còi 94dB', ipRating: 'IP67', certifications: ['UL', 'CE'] },
    [
      ['TL50GYR', '3 tầng Xanh-Vàng-Đỏ · 24VDC', 'Đèn tháp LED siêu sáng nhìn rõ cả xưởng rộng'],
      ['TL50HGYRALSQ', '3 tầng + Còi báo · IO-Link', 'Hiển thị tiến độ chu kỳ & màu sắc tùy biến RGB'],
    ],
  ),
  ...family(
    { deviceId: 'stack-light', brandId: 'schneider', seriesName: 'Harmony XVB / XVG', voltage: '24VDC / 230VAC', protocolOrSignal: 'LED tầng + Còi', ipRating: 'IP65', certifications: ['CE', 'UL'] },
    [
      ['XVGU3SWV', '3 tầng Xanh-Vàng-Đỏ + Còi + USB', 'Tùy chỉnh nhạc cảnh báo bằng phần mềm'],
    ],
  ),

  // ================= 101 CABINET FAN & HEATER =================
  ...family(
    { deviceId: 'cabinet-fan-heater', brandId: 'rittal', seriesName: 'TopTherm SK', voltage: '230VAC / 24VDC', protocolOrSignal: 'Kèm thermostat cơ khí', ipRating: 'IP54', certifications: ['CE', 'UL'] },
    [
      ['SK 3238.100', 'Quạt lọc bụi 55 m³/h · 230VAC', 'Lắp hông tủ PLC nhỏ & vừa chống quá nhiệt'],
      ['SK 3240.100', 'Quạt lọc bụi 180 m³/h · 230VAC', 'Tản nhiệt cho tủ có nhiều biến tần/nguồn 24V'],
      ['SK 3105.330', 'Sấy tủ 50W · PTC chống đọng sương', 'Bắt buộc cho tủ đặt ngoài trời hoặc phòng lạnh'],
      ['SK 3110.000', 'Thermostat cơ khí 5–60°C', 'Tự bật quạt khi nóng hoặc bật sấy khi ẩm lạnh'],
    ],
  ),

  // ================= 102 ENCLOSURE AC =================
  ...family(
    { deviceId: 'enclosure-ac', brandId: 'rittal', seriesName: 'Blue e+ Cooling', voltage: '110–240VAC / 3×400VAC', protocolOrSignal: 'IoT Modbus / OPC UA', ipRating: 'IP54/55', certifications: ['CE', 'UL'], tier: 'Heavy Duty' },
    [
      ['SK 3185.830', 'Blue e+ · 1.6kW · Gắn cửa/hông', 'Tiết kiệm tới 75% điện nhờ kết hợp heat-pipe + inverter'],
      ['SK 3186.930', 'Blue e+ · 2.6kW · Heavy Duty', 'Giữ kín IP55 cho tủ biến tần xưởng bụi thép/nhựa'],
      ['SK 3188.940', 'Blue e+ · 4.2kW · 3×400VAC', 'Làm mát tủ điều khiển lớn ở nhiệt độ môi trường tới 60°C'],
    ],
  ),

  // ================= 103 CABLE GLAND / DUCT =================
  ...family(
    { deviceId: 'cable-gland-duct', brandId: 'weidmuller', seriesName: 'VG / Klippon', voltage: 'Cơ khí', protocolOrSignal: 'IP68 Strain Relief', ipRating: 'IP68', certifications: ['CE', 'UL', 'ATEX (opt)'] },
    [
      ['VG M20-1/K68', 'Ốc siết cáp nhựa M20 · Ø6–12mm', 'Chống bụi/nước vào đáy tủ điện qua lỗ khoét'],
      ['VG M32-MS68', 'Ốc siết cáp đồng mạ niken M32', 'Chống va đập & nhiễu EMC cho cáp động cơ biến tần'],
    ],
  ),
  ...family(
    { deviceId: 'cable-gland-duct', brandId: 'phoenix-contact', seriesName: 'CD-HF / NS 35', voltage: 'Cơ khí', protocolOrSignal: 'DIN Rail & Máng cáp', ipRating: 'IP20', certifications: ['UL', 'CE'] },
    [
      ['NS 35/7,5 PERF', 'Thanh DIN 35×7.5mm · Đục lỗ', 'Thanh ray chuẩn gắn toàn bộ thiết bị trong tủ điện'],
      ['CD-HF 40X60', 'Máng nhựa răng lược 40×60mm', 'Đi dây tủ PLC gọn gàng, nhựa chống cháy Halogen-free'],
    ],
  ),

  // ================= 104 PANEL POTENTIOMETER =================
  ...family(
    { deviceId: 'panel-potentiometer', brandId: 'schneider', seriesName: 'Harmony XB4BD9', voltage: 'Analog 0–10V / 0–10kΩ', protocolOrSignal: 'Biến trở xoay cơ khí', ipRating: 'IP66', certifications: ['CE', 'UL'] },
    [
      ['XB4BD912R10K', 'Ø22 · 10kΩ · Kim loại', 'Vặn chỉnh tốc độ biến tần trực tiếp trên mặt tủ'],
      ['XB4BD912R4K7', 'Ø22 · 4.7kΩ · Kim loại', 'Tương thích biến tần Schneider/ABB/Siemens'],
    ],
  ),
  ...family(
    { deviceId: 'panel-potentiometer', brandId: 'idec', seriesName: 'R1 / AR22', voltage: 'Analog', protocolOrSignal: '1–10kΩ', ipRating: 'IP65', certifications: ['JIS', 'CE'] },
    [
      ['YW1V-R10K', 'Ø22 · 10kΩ · Vỏ nhựa gọn', 'Kinh tế, có vạch chia phần trăm dễ đọc'],
    ],
  ),

  // ================= 105 ROBOT 6-AXIS =================
  ...family(
    { deviceId: 'robot-6axis', brandId: 'kuka', seriesName: 'KR AGILUS / CYBERTECH / QUANTEC', voltage: '3×400VAC (KRC5)', protocolOrSignal: 'PROFINET / EtherCAT', ipRating: 'IP65/67', certifications: ['CE', 'UL', 'ISO 10218'], tier: 'Heavy Duty' },
    [
      ['KR 6 R700-2', '6kg · Tầm 706mm · Tốc độ cao', 'Robot nhỏ nhanh nhất lắp ráp điện tử/đóng gói'],
      ['KR 10 R1100-2', '10kg · Tầm 1101mm', 'Gắp đặt linh kiện & cấp phôi máy CNC'],
      ['KR 210 R2700-2', '210kg · Tầm 2700mm · QUANTEC', 'Biểu tượng hàn điểm/nâng khung xe nhà máy ô tô'],
    ],
  ),
  ...family(
    { deviceId: 'robot-6axis', brandId: 'abb', seriesName: 'IRB 1200 / 2600 / 6700', voltage: '3×400VAC (OmniCore)', protocolOrSignal: 'PROFINET / EtherNet/IP', ipRating: 'IP67', certifications: ['CE', 'UL', 'ISO 10218'] },
    [
      ['IRB 1200-5/0.9', '5kg · Tầm 900mm', 'Nhỏ gọn dùng trong máy gia công/lắp ráp chính xác'],
      ['IRB 2600-20/1.65', '20kg · Tầm 1650mm', 'Hàn hồ quang, cấp phôi & xử lý vật liệu'],
      ['IRB 4600-60/2.05', '60kg · Tầm 2050mm', 'Palletizing & đóng kiện hạng trung'],
      ['IRB 6700-200/2.60', '200kg · Tầm 2600mm', 'Robot tải nặng giảm 15% điện năng tiêu thụ'],
    ],
  ),
  ...family(
    { deviceId: 'robot-6axis', brandId: 'fanuc', seriesName: 'LR Mate / R-2000iC', voltage: '3×200–480VAC', protocolOrSignal: 'EtherNet/IP / PROFINET', ipRating: 'IP67', certifications: ['JIS', 'CE', 'UL', 'ISO 10218'] },
    [
      ['LR Mate 200iD/7L', '7kg · Tầm 911mm', 'Cánh tay robot vàng nhỏ gọn bán chạy nhất thế giới'],
      ['M-10iD/12', '12kg · Tầm 1441mm', 'Cổ tay rỗng luồn cáp hàn/camera gọn gàng'],
      ['R-2000iC/165F', '165kg · Tầm 2655mm', 'Huyền thoại dây chuyền ô tô & xếp pallet nặng'],
    ],
  ),
  ...family(
    { deviceId: 'robot-6axis', brandId: 'yaskawa', seriesName: 'MOTOMAN GP / AR', voltage: '3×200–480VAC', protocolOrSignal: 'EtherNet/IP / PROFINET', ipRating: 'IP67', certifications: ['JIS', 'CE', 'UL'] },
    [
      ['GP8', '8kg · Tầm 727mm · High Speed', 'Chống bụi nước IP67 cho môi trường máy CNC'],
      ['AR1440', '12kg · Tầm 1440mm · Hàn MIG', 'Robot chuyên dụng hàn hồ quang phổ biến nhất'],
      ['GP25', '25kg · Tầm 1730mm', 'Tốc độ trục cực nhanh tối ưu chu kỳ máy'],
    ],
  ),
  ...family(
    { deviceId: 'robot-6axis', brandId: 'mitsubishi', seriesName: 'MELFA RV-FRL', voltage: '200VAC', protocolOrSignal: 'CC-Link IE / EtherNet/IP', ipRating: 'IP67', certifications: ['JIS', 'CE', 'UL'] },
    [
      ['RV-7FRL-D', '7kg · Tầm 904mm', 'Kết nối trực tiếp PLC MELSEC iQ-R cực mượt'],
    ],
  ),

  // ================= 106 ROBOT SCARA =================
  ...family(
    { deviceId: 'robot-scara', brandId: 'fanuc', seriesName: 'SR-6iA / SR-12iA', voltage: '200VAC', protocolOrSignal: 'EtherNet/IP / PROFINET', ipRating: 'IP20', certifications: ['JIS', 'CE', 'UL'] },
    [
      ['SR-6iA', '6kg · Tầm 650mm · ±0.01mm', 'Tốc độ gắp cực nhanh cho lắp ráp PCB/dược phẩm'],
    ],
  ),
  ...family(
    { deviceId: 'robot-scara', brandId: 'abb', seriesName: 'IRB 910SC / 920T', voltage: '230VAC', protocolOrSignal: 'PROFINET / EtherNet/IP', ipRating: 'IP20', certifications: ['CE', 'UL'] },
    [
      ['IRB 920T-6/0.65', '6kg · Tầm 650mm · Cycle 0.29s', 'Chuyên lắp ráp điện tử tốc độ cao'],
    ],
  ),
  ...family(
    { deviceId: 'robot-scara', brandId: 'omron', seriesName: 'i4L / i4H', voltage: '200–240VAC', protocolOrSignal: 'EtherCAT / EtherNet/IP', ipRating: 'IP20', certifications: ['CE', 'UL'] },
    [
      ['i4L-550', '5kg · Tầm 550mm · Compact', 'Tích hợp sẵn controller trên thân tiết kiệm diện tích tủ'],
    ],
  ),
  ...family(
    { deviceId: 'robot-scara', brandId: 'mitsubishi', seriesName: 'MELFA RH-FRH', voltage: '200VAC', protocolOrSignal: 'CC-Link IE', ipRating: 'IP20', certifications: ['JIS', 'CE'] },
    [
      ['RH-6FRH5520', '6kg · Tầm 550mm', 'Chu kỳ 0.29 giây, phổ biến nhà máy điện tử VN'],
    ],
  ),
  ...family(
    { deviceId: 'robot-scara', brandId: 'delta', seriesName: 'DRS60L', voltage: '220VAC', protocolOrSignal: 'EtherCAT / Modbus', ipRating: 'IP20', certifications: ['CE'] },
    [
      ['DRS60L6SS', '6kg · Tầm 600mm · Kinh tế', 'Lắp ráp vít, dán keo, test sản phẩm giá rất tối ưu'],
    ],
  ),
  ...family(
    { deviceId: 'robot-scara', brandId: 'inovance', seriesName: 'IR-S4', voltage: '220VAC', protocolOrSignal: 'EtherCAT', ipRating: 'IP20', certifications: ['CE'] },
    [
      ['IR-S4-40Z15', '4kg · Tầm 400mm · Pin/3C', 'Rất phổ biến trong dây chuyền lắp ráp 3C & pin EV'],
    ],
  ),

  // ================= 107 ROBOT DELTA =================
  ...family(
    { deviceId: 'robot-delta', brandId: 'abb', seriesName: 'IRB 360 FlexPicker', voltage: '3×400VAC', protocolOrSignal: 'PROFINET / Vision', ipRating: 'IP69K (Wash)', certifications: ['CE', 'USDA'], tier: 'Heavy Duty' },
    [
      ['IRB 360-3/1130', '3kg · Tầm 1130mm · Washdown', 'Biểu tượng gắp bánh kẹo/thực phẩm tốc độ 150 picks/phút'],
    ],
  ),
  ...family(
    { deviceId: 'robot-delta', brandId: 'omron', seriesName: 'Quattro s650H', voltage: '230VAC', protocolOrSignal: 'EtherCAT / Vision', ipRating: 'IP65', certifications: ['CE', 'USDA'] },
    [
      ['Quattro s650H', '4 tay đòn · 15kg · Siêu nhanh', 'Nhận diện bằng camera băng tải Pick & Place liên tục'],
    ],
  ),
  ...family(
    { deviceId: 'robot-delta', brandId: 'fanuc', seriesName: 'M-2iA', voltage: '200–480VAC', protocolOrSignal: 'EtherNet/IP', ipRating: 'IP69K', certifications: ['CE', 'UL'] },
    [
      ['M-2iA/3S', '3kg · Tầm 800mm · Rửa nước', 'Bền bỉ trong đóng gói thủy sản/dược phẩm'],
    ],
  ),

  // ================= 108 COBOT =================
  ...family(
    { deviceId: 'cobot', brandId: 'universal-robots', seriesName: 'e-Series / UR20 / UR30', voltage: '100–240VAC', protocolOrSignal: 'EtherNet/IP / PROFINET / Modbus', ipRating: 'IP54', certifications: ['ISO/TS 15066', 'PL d', 'CE', 'UL'], tier: 'Safety' },
    [
      ['UR3e', '3kg · Tầm 500mm · 11.2kg', 'Cobot để bàn cho bắt vít, hàn mạch & dán keo'],
      ['UR5e', '5kg · Tầm 850mm · Best-seller', 'Cobot phổ biến nhất thế giới cho cấp phôi & kiểm tra'],
      ['UR10e', '12.5kg · Tầm 1300mm', 'Đóng gói carton, dán nhãn & hàn cộng tác'],
      ['UR16e', '16kg · Tầm 900mm · Heavy', 'Nâng chi tiết máy CNC nặng & siết bu-lông lớn'],
      ['UR20', '20kg · Tầm 1750mm · Next-Gen', 'Thiết kế mới chuyên xếp pallet cao tốc không rào chắn'],
      ['UR30', '30kg · Tầm 1300mm · Heavy', 'Siết mô-men cao & nâng tải nặng cộng tác'],
    ],
  ),
  ...family(
    { deviceId: 'cobot', brandId: 'fanuc', seriesName: 'CRX Series', voltage: '100–240VAC', protocolOrSignal: 'EtherNet/IP / PROFINET', ipRating: 'IP67', certifications: ['ISO 10218', 'CE', 'UL'], tier: 'Safety' },
    [
      ['CRX-10iA/L', '10kg · Tầm 1418mm · 8 năm ko bảo trì', 'Lập trình kéo tay trên tablet, chịu bụi dầu IP67'],
      ['CRX-25iA', '30kg · Tầm 1889mm · Palletizing', 'Cobot tải lớn màu trắng/xanh đặc trưng của FANUC'],
    ],
  ),
  ...family(
    { deviceId: 'cobot', brandId: 'abb', seriesName: 'GoFa CRB 15000', voltage: '100–240VAC', protocolOrSignal: 'PROFINET / EtherNet/IP', ipRating: 'IP67', certifications: ['ISO/TS 15066', 'PL d'], tier: 'Safety' },
    [
      ['CRB 15000-5/0.95', '5kg · Tầm 950mm · 2.2m/s', 'Tốc độ di chuyển nhanh hàng đầu phân khúc Cobot'],
      ['CRB 15000-12/1.27', '12kg · Tầm 1270mm', 'Cảm biến mô-men trên cả 6 khớp dừng cực nhạy'],
    ],
  ),
  ...family(
    { deviceId: 'cobot', brandId: 'kuka', seriesName: 'LBR iiwa', voltage: '230VAC', protocolOrSignal: 'PROFINET / EtherCAT', ipRating: 'IP54', certifications: ['ISO/TS 15066', 'CE'], tier: 'Safety' },
    [
      ['LBR iiwa 7 R800', '7kg · 7 bậc tự do · Torque sensor', 'Lắp ráp tinh vi cần cảm nhận lực chạm như tay người'],
      ['LBR iiwa 14 R820', '14kg · 7 bậc tự do', 'Dùng nhiều trong nghiên cứu R&D và y tế/ô tô'],
    ],
  ),
  ...family(
    { deviceId: 'cobot', brandId: 'yaskawa', seriesName: 'MOTOMAN HC', voltage: '200–240VAC', protocolOrSignal: 'EtherNet/IP / PROFINET', ipRating: 'IP67', certifications: ['ISO/TS 15066', 'CE'], tier: 'Safety' },
    [
      ['HC10DTP', '10kg · Tầm 1200mm · IP67', 'Nút nhấn dạy điểm trực tiếp trên cổ tay robot'],
    ],
  ),
  ...family(
    { deviceId: 'cobot', brandId: 'omron', seriesName: 'TM Cobot', voltage: '100–240VAC', protocolOrSignal: 'Modbus / EtherNet/IP', ipRating: 'IP54', certifications: ['ISO/TS 15066', 'CE'], tier: 'Safety' },
    [
      ['TM12', '12kg · Tầm 1300mm · Camera sẵn', 'Tích hợp sẵn camera Vision & đèn vòng ngay trên đầu'],
    ],
  ),

  // ================= 109 AGV / AMR =================
  ...family(
    { deviceId: 'agv-amr', brandId: 'omron', seriesName: 'LD / HD AMR', voltage: 'Pin LiFePO4 48V', protocolOrSignal: 'WiFi Fleet Manager · VDA 5050', ipRating: 'IP40', certifications: ['ISO 3691-4', 'CE', 'UL'], tier: 'IIoT' },
    [
      ['LD-90', 'Tải 90kg · Tự né vật cản', 'Robot tự hành dẫn đường SLAM không cần băng từ'],
      ['LD-250', 'Tải 250kg · Vận chuyển pallet nhỏ', 'Tự quay về trạm sạc khi pin yếu'],
      ['HD-1500', 'Tải 1500kg · Heavy Duty', 'Chuyên kéo & nâng pallet nặng trong kho thông minh'],
    ],
  ),
  ...family(
    { deviceId: 'agv-amr', brandId: 'sew', seriesName: 'MAXOLUTION AGV', voltage: '48VDC / Sạc không dây', protocolOrSignal: 'WLAN / PROFINET', ipRating: 'IP54', certifications: ['ISO 3691-4', 'CE'] },
    [
      ['MAXOLUTION SmartCart', 'Sạc cảm ứng MOVITRANS', 'Dây chuyền lắp ráp ô tô chạy không cần ray sàn'],
    ],
  ),
  ...family(
    { deviceId: 'agv-amr', brandId: 'kuka', seriesName: 'KMR iiwa', voltage: 'Pin Li-ion 48V', protocolOrSignal: 'WLAN / Fleet', ipRating: 'IP54', certifications: ['CE', 'ISO 3691-4'] },
    [
      ['KMR iiwa', 'Nền di động + Cobot 7 trục', 'Di chuyển tự do giữa nhiều máy CNC làm nhiệm vụ cấp phôi'],
    ],
  ),

  // ================= 110 LINEAR SHUTTLE =================
  ...family(
    { deviceId: 'linear-shuttle', brandId: 'beckhoff', seriesName: 'XTS / XPlanar', voltage: '48VDC / 400VAC', protocolOrSignal: 'EtherCAT', ipRating: 'IP54', certifications: ['CE', 'UL'], tier: 'Heavy Duty' },
    [
      ['XTS Track System', 'Mover độc lập · 4 m/s', 'Ray tuyến tính thay thế băng tải cơ khí truyền thống'],
      ['XPlanar Tile', 'Đệm từ bay 2D · Không ma sát', 'Khay sản phẩm lơ lửng không chạm cho dược phẩm/mỹ phẩm'],
    ],
  ),
  ...family(
    { deviceId: 'linear-shuttle', brandId: 'br-automation', seriesName: 'ACOPOStrak / SuperTrak', voltage: '48VDC', protocolOrSignal: 'POWERLINK', ipRating: 'IP65', certifications: ['CE', 'UL'] },
    [
      ['ACOPOStrak', 'Rẽ nhánh tốc độ cao · 5 m/s', 'Sản xuất cá thể hóa hàng loạt (Batch size 1)'],
    ],
  ),

  // ================= 111 DIGITAL MULTIMETER =================
  ...family(
    { deviceId: 'digital-multimeter', brandId: 'fluke', seriesName: '87V / 179 / 117 / 289', voltage: '1000V AC/DC', protocolOrSignal: 'True-RMS · CAT III/IV', ipRating: 'IP67 (87V MAX)', certifications: ['CAT IV 600V', 'CAT III 1000V', 'UL'] },
    [
      ['FLUKE-87V', 'True-RMS · Lọc VFD Low-Pass', 'Đồng hồ chuẩn mực số 1 thế giới của kỹ sư tự động hóa'],
      ['FLUKE-87V-MAX', 'IP67 · Chống rơi 4m · -40°C', 'Phiên bản siêu bền cho dầu khí/nhà máy thép/ngoài trời'],
      ['FLUKE-179', 'True-RMS · Nhiệt độ · 0.09%', 'Cân bằng hoàn hảo cho kỹ sư bảo trì cơ điện'],
      ['FLUKE-117', 'Nhỏ gọn · VoltAlert không chạm', 'Dành cho kỹ sư điện tòa nhà & tủ phân phối'],
      ['FLUKE-289', 'Data Logging · 50.000 counts', 'Ghi lại xu hướng điện áp chập chờn qua nhiều ngày'],
    ],
  ),
  ...family(
    { deviceId: 'digital-multimeter', brandId: 'hioki', seriesName: 'DT4282 / DT4256', voltage: '1000V AC/DC', protocolOrSignal: 'True-RMS · 60.000 counts', ipRating: 'IP54', certifications: ['CAT IV 600V', 'JIS', 'CE'] },
    [
      ['DT4282', 'Sai số ±0.025% · Lọc VFD', 'Độ chính xác cao cấp nhất của Nhật Bản'],
      ['DT4256', 'True-RMS · Dễ dùng bảo trì', 'Chống rơi 1m, màn hình lớn sáng rõ'],
    ],
  ),
  ...family(
    { deviceId: 'digital-multimeter', brandId: 'flir', seriesName: 'DM286', voltage: '1000V AC/DC', protocolOrSignal: 'Multimeter + Camera nhiệt IGM', ipRating: 'IP54', certifications: ['CAT IV 600V', 'UL'] },
    [
      ['FLIR DM286', 'Tích hợp camera nhiệt 160×120', 'Quét thấy ngay MCB/cầu đấu nóng trước khi chọc que đo'],
    ],
  ),

  // ================= 112 CLAMP METER =================
  ...family(
    { deviceId: 'clamp-meter', brandId: 'fluke', seriesName: '376 FC / 378 FC / 325', voltage: '1000VAC/DC', protocolOrSignal: 'True-RMS · iFlex · Wireless', ipRating: 'IP40', certifications: ['CAT IV 600V', 'CAT III 1000V'] },
    [
      ['FLUKE-376 FC', '1000A AC/DC · Vòng iFlex 2500A', 'Đo cả dòng khởi động Inrush động cơ & xuất app Fluke Connect'],
      ['FLUKE-378 FC', 'FieldSense · Không cần chọc kim', 'Đo đồng thời cả áp & dòng chỉ qua ngàm kẹp an toàn'],
      ['FLUKE-325', '400A AC/DC · Nhỏ gọn', 'Ampe kìm quốc dân cho kỹ thuật viên bảo trì hàng ngày'],
    ],
  ),
  ...family(
    { deviceId: 'clamp-meter', brandId: 'hioki', seriesName: 'CM4375 / CM3289', voltage: '1000VAC/DC', protocolOrSignal: 'True-RMS · Bluetooth (opt)', ipRating: 'IP54', certifications: ['CAT IV 600V', 'JIS'] },
    [
      ['CM4375-50', '1000A AC/DC · Hàm kẹp siêu mỏng', 'Lọt dễ dàng vào bó cáp chật trong tủ điện dày đặc'],
      ['CM3289', '1000A AC · Mỏng nhẹ', 'Kinh tế, độ tin cậy cực cao của Hioki Nhật'],
    ],
  ),

  // ================= 113 INSULATION TESTER =================
  ...family(
    { deviceId: 'insulation-tester', brandId: 'fluke', seriesName: '1507 / 1587 FC', voltage: 'Thử 50V–1000VDC', protocolOrSignal: 'PI / DAR · Đo tới 10GΩ', ipRating: 'IP40', certifications: ['CAT IV 600V', 'UL', 'CE'] },
    [
      ['FLUKE-1507', '50–1000V · 10GΩ · Chuyên dụng', 'Kiểm tra cách điện cuộn dây motor & cáp động lực'],
      ['FLUKE-1587 FC', '2-in-1: Megohm + VOM True-RMS', 'Có lọc VFD, gọn nhẹ 1 máy cho đội bảo trì nhà máy'],
    ],
  ),
  ...family(
    { deviceId: 'insulation-tester', brandId: 'hioki', seriesName: 'IR4057-50', voltage: 'Thử 50V–1000VDC', protocolOrSignal: 'Bargraph LED · PASS/FAIL', ipRating: 'IP40', certifications: ['CAT III 600V', 'JIS'] },
    [
      ['IR4057-50', '5 dải thử · Tốc độ đọc 0.3s', 'So sánh OK/NG phát sáng cực nhanh khi test hàng loạt motor'],
    ],
  ),

  // ================= 114 LOOP CALIBRATOR =================
  ...family(
    { deviceId: 'loop-calibrator', brandId: 'fluke', seriesName: '789 / 773 / 754', voltage: 'Nguồn vòng 24VDC tích hợp', protocolOrSignal: '4–20mA · HART (754)', ipRating: 'IP40', certifications: ['CAT IV 600V', 'UL'] },
    [
      ['FLUKE-789', 'ProcessMeter: VOM + Loop 4–20mA', 'Giả lập & đo dòng 4–20mA kiểm tra AI/AO PLC cực nhanh'],
      ['FLUKE-773', 'Đo mA không cần cắt mạch', 'Kẹp trực tiếp sợi dây tín hiệu kiểm tra loop đang chạy'],
      ['FLUKE-754', 'Documenting + HART Communicator', 'Hiệu chuẩn transmitter thông minh & xuất biên bản tự động'],
    ],
  ),
  ...family(
    { deviceId: 'loop-calibrator', brandId: 'hioki', seriesName: 'SS7012', voltage: '24VDC Loop', protocolOrSignal: 'mA / V / TC / RTD Source', ipRating: 'IP40', certifications: ['JIS', 'CE'] },
    [
      ['SS7012', 'Phát chuẩn tín hiệu V/mA/Nhiệt', 'Kiểm tra bộ điều khiển PID & card AI tủ DCS'],
    ],
  ),

  // ================= 115 THERMAL CAMERA =================
  ...family(
    { deviceId: 'thermal-camera', brandId: 'flir', seriesName: 'E-Series / T540 / C5', voltage: 'Pin Li-ion', protocolOrSignal: 'MSX · WiFi Cloud Ignite', ipRating: 'IP54', certifications: ['CE', 'NFPA 70B', 'ISO 18434'] },
    [
      ['FLIR C5', 'Bỏ túi · 160×120 · MSX', 'Kiểm tra nhanh điểm nóng cầu đấu & rơ-le hàng ngày'],
      ['FLIR E5 Pro', '160×120 · -20..+400°C · WiFi', 'Báo cáo bảo trì định kỳ tủ MSB/MDB chuyên nghiệp'],
      ['FLIR E8 Pro', '320×240 · -20..+550°C · Sắc nét', 'Độ phân giải cao thấy rõ điểm tiếp xúc lỏng ở xa'],
      ['FLIR T540', '464×348 · Xoay ống kính 180°', 'Chuyên nghiệp cho kiểm toán năng lượng & trạm cao áp'],
    ],
  ),
  ...family(
    { deviceId: 'thermal-camera', brandId: 'fluke', seriesName: 'TiS55+ / Ti480 PRO', voltage: 'Pin Li-ion', protocolOrSignal: 'IR-Fusion · Asset Tagging', ipRating: 'IP54', certifications: ['CE', 'NFPA 70B'] },
    [
      ['FLUKE-TiS55+', '256×192 · -20..+550°C · Tag QR', 'Quét mã QR tủ điện tự gắn nhãn ảnh nhiệt'],
      ['FLUKE-Ti480 PRO', '640×480 · SuperResolution', 'Độ sắc nét đỉnh cao soi trạm biến áp & đường dây'],
    ],
  ),
];
