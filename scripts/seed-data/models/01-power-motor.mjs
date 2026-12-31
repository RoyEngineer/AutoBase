import { family } from './helpers.mjs';

export const MODELS_POWER_MOTOR = [
  // ================= 001 MCB =================
  ...family(
    { deviceId: 'mcb', brandId: 'schneider', seriesName: 'Acti9 iC60N', voltage: '230/400VAC', protocolOrSignal: 'Đóng cắt cơ khí', ipRating: 'IP20', certifications: ['IEC 60898-1', 'CE', 'CB'] },
    [
      ['A9F74106', '1P · C6 · 6kA', 'MCB tép 1 cực, dòng định mức 6A, đường cong C, cắt ngắn mạch 6kA'],
      ['A9F74110', '1P · C10 · 6kA', 'MCB tép 1 cực 10A cho nhánh chiếu sáng & điều khiển PLC'],
      ['A9F74116', '1P · C16 · 6kA', 'MCB tép 1 cực 16A thông dụng nhất trong tủ điều khiển'],
      ['A9F74216', '2P · C16 · 6kA', 'MCB 2 cực 16A ngắt cả pha L và trung tính N'],
      ['A9F74225', '2P · C25 · 6kA', 'MCB 2 cực 25A cấp nguồn 1 pha cho biến tần/nguồn 24VDC'],
      ['A9F74316', '3P · C16 · 6kA', 'MCB 3 cực 16A nhánh động cơ/quạt 3 pha'],
      ['A9F74325', '3P · C25 · 6kA', 'MCB 3 cực 25A tủ phân phối nhỏ'],
      ['A9F74340', '3P · C40 · 6kA', 'MCB 3 cực 40A lộ tổng tủ điều khiển'],
      ['A9F74363', '3P · C63 · 6kA', 'MCB 3 cực 63A bảo vệ quá tải & ngắn mạch nhánh chính'],
    ],
  ),
  ...family(
    { deviceId: 'mcb', brandId: 'schneider', seriesName: 'Acti9 iC60H', voltage: '230/400VAC', protocolOrSignal: 'Đóng cắt cơ khí', ipRating: 'IP20', certifications: ['IEC 60947-2', 'CE', 'UL'], tier: 'Heavy Duty' },
    [
      ['A9F84110', '1P · C10 · 10kA', 'MCB dòng cắt cao 10kA, thích hợp tủ công nghiệp gần trạm'],
      ['A9F84320', '3P · C20 · 10kA', 'MCB 3P 20A khả năng cắt 10kA IEC 60947-2'],
      ['A9F84332', '3P · C32 · 10kA', 'MCB 3P 32A khả năng cắt 10kA, chỉ thị VisiTrip'],
      ['A9F84363', '3P · C63 · 10kA', 'MCB 3P 63A dòng cắt 10kA công nghiệp nặng'],
    ],
  ),
  ...family(
    { deviceId: 'mcb', brandId: 'siemens', seriesName: 'SENTRON 5SL6', voltage: '230/400VAC', protocolOrSignal: 'Đóng cắt cơ khí', ipRating: 'IP20', certifications: ['IEC 60898-1', 'CE', 'VDE'] },
    [
      ['5SL6106-7', '1P · C6 · 6kA', 'MCB Siemens 5SL6 1P 6A đường cong C'],
      ['5SL6110-7', '1P · C10 · 6kA', 'MCB Siemens 5SL6 1P 10A bảo vệ mạch điều khiển'],
      ['5SL6116-7', '1P · C16 · 6kA', 'MCB Siemens 5SL6 1P 16A tiêu chuẩn tủ IEC'],
      ['5SL6216-7', '2P · C16 · 6kA', 'MCB Siemens 5SL6 2P 16A'],
      ['5SL6320-7', '3P · C20 · 6kA', 'MCB Siemens 5SL6 3P 20A'],
      ['5SL6332-7', '3P · C32 · 6kA', 'MCB Siemens 5SL6 3P 32A'],
      ['5SL6363-7', '3P · C63 · 6kA', 'MCB Siemens 5SL6 3P 63A'],
    ],
  ),
  ...family(
    { deviceId: 'mcb', brandId: 'siemens', seriesName: 'SENTRON 5SY6', voltage: '230/400VAC', protocolOrSignal: 'Đóng cắt cơ khí', ipRating: 'IP20', certifications: ['IEC 60898-1', 'CE', 'UL'], tier: 'Heavy Duty' },
    [
      ['5SY6106-7', '1P · C6 · 6/10kA', 'MCB Siemens 5SY kẹp thanh busbar đôi'],
      ['5SY6316-7', '3P · C16 · 6/10kA', 'MCB 3P 16A chuyên dụng cho tủ chuẩn Đức'],
      ['5SY6332-8', '3P · D32 · 6/10kA', 'Đường cong D chịu dòng khởi động cao của biến áp/động cơ'],
    ],
  ),
  ...family(
    { deviceId: 'mcb', brandId: 'abb', seriesName: 'System pro M S200', voltage: '230/400VAC', protocolOrSignal: 'Đóng cắt cơ khí', ipRating: 'IP20', certifications: ['IEC 60898-1', 'CE', 'UL'] },
    [
      ['S201-C10', '1P · C10 · 6kA', 'ABB S201 1 cực 10A, đầu kẹp kép Failsafe'],
      ['S201-C16', '1P · C16 · 6kA', 'ABB S201 1 cực 16A phổ thông toàn cầu'],
      ['S202-C16', '2P · C16 · 6kA', 'ABB S202 2 cực 16A'],
      ['S203-C16', '3P · C16 · 6kA', 'ABB S203 3 cực 16A'],
      ['S203-C25', '3P · C25 · 6kA', 'ABB S203 3 cực 25A'],
      ['S203-C40', '3P · C40 · 6kA', 'ABB S203 3 cực 40A'],
      ['S203-D20', '3P · D20 · 6kA', 'ABB S203 đường cong D cho tải cảm kháng lớn'],
    ],
  ),
  ...family(
    { deviceId: 'mcb', brandId: 'eaton', seriesName: 'xEffect FAZ', voltage: '240/415VAC', protocolOrSignal: 'Đóng cắt cơ khí', ipRating: 'IP20', certifications: ['IEC 60947-2', 'UL 1077', 'CE'] },
    [
      ['FAZ-C6/1', '1P · C6 · 10kA', 'Eaton FAZ 1P 6A chuẩn cả IEC lẫn UL 1077'],
      ['FAZ-C16/1', '1P · C16 · 10kA', 'Eaton FAZ 1P 16A dòng cắt 10kA'],
      ['FAZ-C20/3', '3P · C20 · 10kA', 'Eaton FAZ 3P 20A tủ xuất khẩu Bắc Mỹ/EU'],
      ['FAZ-C32/3', '3P · C32 · 10kA', 'Eaton FAZ 3P 32A 10kA'],
    ],
  ),
  ...family(
    { deviceId: 'mcb', brandId: 'ls-electric', seriesName: 'BKN', voltage: '230/400VAC', protocolOrSignal: 'Đóng cắt cơ khí', ipRating: 'IP20', certifications: ['IEC 60898-1', 'KC', 'CE'] },
    [
      ['BKN-1P-C10', '1P · C10 · 6kA', 'LS Electric BKN 1P 10A kinh tế, độ bền cao'],
      ['BKN-1P-C16', '1P · C16 · 6kA', 'LS Electric BKN 1P 16A'],
      ['BKN-3P-C20', '3P · C20 · 6kA', 'LS Electric BKN 3P 20A'],
      ['BKN-3P-C40', '3P · C40 · 6kA', 'LS Electric BKN 3P 40A'],
    ],
  ),
  ...family(
    { deviceId: 'mcb', brandId: 'chint', seriesName: 'NXB-63', voltage: '230/400VAC', protocolOrSignal: 'Đóng cắt cơ khí', ipRating: 'IP20', certifications: ['IEC 60898-1', 'CE', 'KEMA'] },
    [
      ['NXB-63 1P C10', '1P · C10 · 6kA', 'CHINT NXB-63 1P 10A phổ biến trong tủ điện kinh tế'],
      ['NXB-63 1P C16', '1P · C16 · 6kA', 'CHINT NXB-63 1P 16A'],
      ['NXB-63 2P C25', '2P · C25 · 6kA', 'CHINT NXB-63 2P 25A'],
      ['NXB-63 3P C32', '3P · C32 · 6kA', 'CHINT NXB-63 3P 32A'],
      ['NXB-63 3P C63', '3P · C63 · 6kA', 'CHINT NXB-63 3P 63A'],
    ],
  ),

  // ================= 002 MCCB =================
  ...family(
    { deviceId: 'mccb', brandId: 'schneider', seriesName: 'ComPacT NSX', voltage: '415VAC', protocolOrSignal: 'Trip unit TM-D / MicroLogic', ipRating: 'IP40', certifications: ['IEC 60947-2', 'CE', 'UL'], tier: 'Heavy Duty' },
    [
      ['C10F3TM063', 'NSX100F · 3P · 63A · 36kA', 'Trip nhiệt-từ TM-D chỉnh 0.7–1×In'],
      ['C10F3TM100', 'NSX100F · 3P · 100A · 36kA', 'MCCB 100A nhánh phân phối phổ biến nhất'],
      ['C16F3TM160', 'NSX160F · 3P · 160A · 36kA', 'MCCB 160A tủ bơm/máy nén khí'],
      ['C25F3TM250', 'NSX250F · 3P · 250A · 36kA', 'MCCB 250A tổng tủ động lực'],
      ['C25N32D250', 'NSX250N · 3P · 250A · 50kA', 'MicroLogic 2.2 điện tử đo bảo vệ chính xác'],
      ['C40F32D400', 'NSX400F · 3P · 400A · 36kA', 'MCCB khung 400A, trip điện tử MicroLogic 2.3'],
      ['C63N32D630', 'NSX630N · 3P · 630A · 50kA', 'MCCB tổng 630A tủ MSB phân xưởng'],
    ],
  ),
  ...family(
    { deviceId: 'mccb', brandId: 'siemens', seriesName: 'SENTRON 3VA1 / 3VA2', voltage: '415VAC', protocolOrSignal: 'ETU / TM240', ipRating: 'IP40', certifications: ['IEC 60947-2', 'CE', 'CCC'], tier: 'Heavy Duty' },
    [
      ['3VA1110-4EF32-0AA0', '3VA1 160 · 3P · 100A · 36kA', 'Trip nhiệt-từ TM240 chỉnh Ir/Ii'],
      ['3VA1116-4EF32-0AA0', '3VA1 160 · 3P · 160A · 36kA', 'Khung 160A nhỏ gọn cho tủ động lực IEC'],
      ['3VA1225-5EF32-0AA0', '3VA1 250 · 3P · 250A · 55kA', 'Dòng cắt cao 55kA, lắp nhiều phụ kiện mô-đun'],
      ['3VA2340-5HL32-0AA0', '3VA2 400 · 3P · 400A · 55kA', 'Trip điện tử ETU320 LI bảo vệ chọn lọc'],
      ['3VA2463-6HL32-0AA0', '3VA2 630 · 3P · 630A · 85kA', 'MCCB 630A dòng cắt siêu cao 85kA'],
    ],
  ),
  ...family(
    { deviceId: 'mccb', brandId: 'abb', seriesName: 'Tmax XT', voltage: '415VAC', protocolOrSignal: 'TMD / Ekip Dip', ipRating: 'IP40', certifications: ['IEC 60947-2', 'CE', 'UL'], tier: 'Heavy Duty' },
    [
      ['XT1N 160 TMD 100-1000', 'XT1N · 3P · 100A · 36kA', 'Tmax XT1 nhỏ gọn, chiều sâu 70mm'],
      ['XT2N 160 Ekip LS/I 160', 'XT2N · 3P · 160A · 36kA', 'Tích hợp trip điện tử Ekip Dip LS/I'],
      ['XT4N 250 TMD 250-2500', 'XT4N · 3P · 250A · 36kA', 'MCCB 250A cho tủ máy công nghiệp'],
      ['XT5N 400 Ekip Dip 400', 'XT5N · 3P · 400A · 50kA', 'MCCB 400A thế hệ mới ABB, đo lường tùy chọn'],
    ],
  ),
  ...family(
    { deviceId: 'mccb', brandId: 'mitsubishi', seriesName: 'NF-CS / NF-SV', voltage: '415VAC', protocolOrSignal: 'Nhiệt-từ', ipRating: 'IP20', certifications: ['JIS', 'IEC 60947-2', 'CE'] },
    [
      ['NF125-CV 3P 100A', '3P · 100A · 10kA', 'MCCB kinh tế Mitsubishi dùng rộng rãi tại nhà máy Nhật/VN'],
      ['NF125-SV 3P 125A', '3P · 125A · 30kA', 'Dòng cắt tiêu chuẩn 30kA cho tủ tổng máy'],
      ['NF250-SV 3P 250A', '3P · 250A · 36kA', 'MCCB 250A bảo vệ nhánh phân phối'],
      ['NF400-SW 3P 400A', '3P · 400A · 50kA', 'MCCB 400A dòng cắt 50kA'],
    ],
  ),
  ...family(
    { deviceId: 'mccb', brandId: 'ls-electric', seriesName: 'Susol TD / TS', voltage: '415VAC', protocolOrSignal: 'FTU / FMU / ETS', ipRating: 'IP40', certifications: ['IEC 60947-2', 'KC', 'CE'] },
    [
      ['TD100N-3P-100A', '3P · 100A · 36kA', 'Susol TD100N trip chỉnh được dòng'],
      ['TS250N-3P-250A', '3P · 250A · 50kA', 'Susol TS250N cho tủ MSB'],
      ['TS400N-3P-400A', '3P · 400A · 50kA', 'Susol TS400N dòng cắt 50kA'],
    ],
  ),
  ...family(
    { deviceId: 'mccb', brandId: 'chint', seriesName: 'NXM', voltage: '415VAC', protocolOrSignal: 'Nhiệt-từ', ipRating: 'IP20', certifications: ['IEC 60947-2', 'CE', 'KEMA'] },
    [
      ['NXM-125S/3300 100A', '3P · 100A · 36kA', 'CHINT NXM thế hệ mới nhỏ gọn, kinh tế'],
      ['NXM-250S/3300 250A', '3P · 250A · 36kA', 'MCCB 250A tủ phân phối'],
      ['NXM-400S/3300 400A', '3P · 400A · 50kA', 'MCCB 400A công nghiệp'],
    ],
  ),
  ...family(
    { deviceId: 'mccb', brandId: 'fuji-electric', seriesName: 'BW Series', voltage: '415VAC', protocolOrSignal: 'Nhiệt-từ', ipRating: 'IP20', certifications: ['JIS', 'IEC 60947-2', 'CE'] },
    [
      ['BW125JAG-3P100', '3P · 100A · 30kA', 'Fuji BW125 tủ máy chuẩn Nhật'],
      ['BW250JAG-3P250', '3P · 250A · 36kA', 'Fuji BW250 kích thước gọn G-Twin'],
    ],
  ),

  // ================= 003 ACB =================
  ...family(
    { deviceId: 'acb', brandId: 'schneider', seriesName: 'MasterPact MTZ', voltage: '415/690VAC', protocolOrSignal: 'Modbus / Ethernet MicroLogic X', ipRating: 'IP30', certifications: ['IEC 60947-2', 'CE', 'UL'], tier: 'Heavy Duty' },
    [
      ['MTZ1-12H1-3P', '1250A · 3P · 66kA · Rút kéo', 'ACB khung gọn MTZ1, hỗ trợ Bluetooth/NFC bảo trì'],
      ['MTZ2-16H1-3P', '1600A · 3P · 66kA · Rút kéo', 'ACB chủ lực trạm 1000kVA–1250kVA'],
      ['MTZ2-25H1-3P', '2500A · 3P · 66kA · Rút kéo', 'ACB lộ tổng trạm 1600kVA'],
      ['MTZ2-40H2-4P', '4000A · 4P · 100kA · Rút kéo', 'ACB dòng cắt cực cao 100kA có trung tính'],
    ],
  ),
  ...family(
    { deviceId: 'acb', brandId: 'abb', seriesName: 'Emax 2', voltage: '415/690VAC', protocolOrSignal: 'Modbus TCP / PROFINET', ipRating: 'IP30', certifications: ['IEC 60947-2', 'CE', 'UL'], tier: 'Heavy Duty' },
    [
      ['E1.2N 1600 Ekip Dip', '1600A · 3P · 50kA', 'ABB Emax 2 khung nhỏ E1.2, tối ưu không gian'],
      ['E2.2N 2500 Ekip Touch', '2500A · 3P · 66kA', 'Màn hình cảm ứng Ekip Touch quản lý năng lượng'],
      ['E4.2H 4000 Ekip Hi-Touch', '4000A · 3P · 100kA', 'ACB công suất lớn cho nhà máy thép/xi măng'],
    ],
  ),
  ...family(
    { deviceId: 'acb', brandId: 'siemens', seriesName: 'SENTRON 3WA1', voltage: '415/690VAC', protocolOrSignal: 'PROFINET / Modbus TCP', ipRating: 'IP30', certifications: ['IEC 60947-2', 'CE', 'UL'], tier: 'Heavy Duty' },
    [
      ['3WA1116-3AE04-0AA0', '1600A · 3P · 55kA', 'Thế hệ thay thế 3WL, trip ETU600 kỹ thuật số'],
      ['3WA1225-4AE04-0AA0', '2500A · 3P · 66kA', 'Tích hợp đo lường điện năng Class 1'],
      ['3WA1340-5AE04-0AA0', '4000A · 3P · 85kA', 'ACB trạm tổng 2500kVA–3200kVA'],
    ],
  ),
  ...family(
    { deviceId: 'acb', brandId: 'chint', seriesName: 'NA8G', voltage: '415VAC', protocolOrSignal: 'Modbus RTU', ipRating: 'IP30', certifications: ['IEC 60947-2', 'CE', 'KEMA'] },
    [
      ['NA8G-1600/3P-D', '1600A · 3P · 65kA · Rút kéo', 'ACB kinh tế cho tủ phân phối tổng MSB'],
      ['NA8G-3200/3P-D', '3200A · 3P · 85kA · Rút kéo', 'ACB 3200A trạm biến áp công nghiệp'],
    ],
  ),

  // ================= 004 MPCB =================
  ...family(
    { deviceId: 'mpcb', brandId: 'schneider', seriesName: 'TeSys Deca GV2 / GV3', voltage: '400/690VAC', protocolOrSignal: 'Nhiệt-từ chỉnh tay', ipRating: 'IP20', certifications: ['IEC 60947-4-1', 'UL', 'CE'] },
    [
      ['GV2ME07', '1.6–2.5A · Nút nhấn', 'MPCB bảo vệ động cơ ~0.75kW (380V)'],
      ['GV2ME08', '2.5–4A · Nút nhấn', 'MPCB bảo vệ động cơ ~1.5kW (380V)'],
      ['GV2ME10', '4–6.3A · Nút nhấn', 'MPCB bảo vệ động cơ ~2.2kW (380V)'],
      ['GV2ME14', '6–10A · Nút nhấn', 'MPCB bảo vệ động cơ ~4kW (380V)'],
      ['GV2ME16', '9–14A · Nút nhấn', 'MPCB bảo vệ động cơ ~5.5kW (380V)'],
      ['GV2ME20', '13–18A · Nút nhấn', 'MPCB bảo vệ động cơ ~7.5kW (380V)'],
      ['GV2P14', '6–10A · Núm xoay · 100kA', 'Dòng cắt cực cao 100kA ở 400V'],
      ['GV3P40', '30–40A · Núm xoay · 50kA', 'Bảo vệ động cơ 18.5kW, kẹp EverLink'],
      ['GV3P65', '48–65A · Núm xoay · 50kA', 'Bảo vệ động cơ 30kW (380V)'],
    ],
  ),
  ...family(
    { deviceId: 'mpcb', brandId: 'siemens', seriesName: 'SIRIUS 3RV2', voltage: '400/690VAC', protocolOrSignal: 'Nhiệt-từ chỉnh tay', ipRating: 'IP20', certifications: ['IEC 60947-4-1', 'UL', 'CE'] },
    [
      ['3RV2011-1CA10', '1.8–2.5A · S00', 'MPCB Siemens 3RV2 cho motor 0.75kW'],
      ['3RV2011-1FA10', '3.5–5A · S00', 'MPCB Siemens 3RV2 cho motor 1.5–2.2kW'],
      ['3RV2011-1JA10', '7–10A · S00', 'MPCB Siemens 3RV2 cho motor 4kW'],
      ['3RV2011-1KA10', '9–12.5A · S00', 'MPCB Siemens 3RV2 cho motor 5.5kW'],
      ['3RV2021-4BA10', '13–20A · S0', 'MPCB khung S0 cho motor 7.5kW'],
      ['3RV2021-4EA10', '27–32A · S0', 'MPCB khung S0 cho motor 15kW'],
    ],
  ),
  ...family(
    { deviceId: 'mpcb', brandId: 'abb', seriesName: 'MS116 / MS132', voltage: '400/690VAC', protocolOrSignal: 'Nhiệt-từ chỉnh tay', ipRating: 'IP20', certifications: ['IEC 60947-4-1', 'UL', 'CE'] },
    [
      ['MS116-2.5', '1.6–2.5A · 50kA', 'MPCB ABB kinh tế cho tủ bơm/quạt'],
      ['MS116-10', '6.3–10A · 50kA', 'MPCB ABB bảo vệ motor 4kW'],
      ['MS132-16', '10–16A · 100kA', 'Dòng cắt cao 100kA, chỉ thị ngắn mạch riêng'],
      ['MS132-32', '25–32A · 50kA', 'Bảo vệ motor 15kW nhỏ gọn'],
    ],
  ),
  ...family(
    { deviceId: 'mpcb', brandId: 'eaton', seriesName: 'PKZM0', voltage: '400/690VAC', protocolOrSignal: 'Nhiệt-từ chỉnh tay', ipRating: 'IP20', certifications: ['IEC 60947-4-1', 'UL 508', 'CE'] },
    [
      ['PKZM0-4', '2.5–4A · 150kA', 'Eaton PKZM0 độ bền huyền thoại châu Âu'],
      ['PKZM0-10', '6.3–10A · 150kA', 'Bảo vệ motor 4kW, ghép thẳng contactor DILM'],
      ['PKZM0-25', '20–25A · 50kA', 'Bảo vệ motor 11kW'],
    ],
  ),
  ...family(
    { deviceId: 'mpcb', brandId: 'ls-electric', seriesName: 'MMS-32S', voltage: '400/690VAC', protocolOrSignal: 'Nhiệt-từ chỉnh tay', ipRating: 'IP20', certifications: ['IEC 60947-4-1', 'KC', 'CE'] },
    [
      ['MMS-32S 4A', '2.5–4A · 100kA', 'LS MMS-32S nhỏ gọn ghép contactor MC'],
      ['MMS-32S 10A', '6–10A · 100kA', 'Bảo vệ động cơ 4kW'],
      ['MMS-32S 22A', '17–22A · 50kA', 'Bảo vệ động cơ 11kW'],
    ],
  ),

  // ================= 005 RCCB / RCBO =================
  ...family(
    { deviceId: 'rccb-rcbo', brandId: 'schneider', seriesName: 'Acti9 iID / iDPN N Vigi', voltage: '230/400VAC', protocolOrSignal: 'Dòng rò Type AC/A/B', ipRating: 'IP20', certifications: ['IEC 61008', 'CE', 'CB'] },
    [
      ['A9R11225', 'RCCB 2P · 25A · 30mA · AC', 'Chống giật bảo vệ người cho ổ cắm/tủ bảo trì'],
      ['A9R11240', 'RCCB 2P · 40A · 30mA · AC', 'RCCB 2P 40A dòng rò 30mA'],
      ['A9R11440', 'RCCB 4P · 40A · 30mA · AC', 'RCCB 4P 40A bảo vệ mạch 3 pha'],
      ['A9R61440', 'RCCB 4P · 40A · 30mA · Type A', 'Bắt cả dòng rò DC xung (tải biến tần/UPS nhỏ)'],
      ['A9D31616', 'RCBO 1P+N · C16 · 30mA · 6kA', 'Kết hợp MCB + RCCB trong 1 tép 18mm'],
    ],
  ),
  ...family(
    { deviceId: 'rccb-rcbo', brandId: 'siemens', seriesName: 'SENTRON 5SV3', voltage: '230/400VAC', protocolOrSignal: 'Type A / Type B', ipRating: 'IP20', certifications: ['IEC 61008', 'CE', 'VDE'] },
    [
      ['5SV3312-6', 'RCCB 2P · 25A · 30mA · Type A', 'Bắt dòng rò AC & DC đập mạch'],
      ['5SV3344-6', 'RCCB 4P · 40A · 30mA · Type A', 'Bảo vệ chống giật 3 pha cho tủ máy'],
      ['5SV3346-4', 'RCCB 4P · 63A · 300mA · Type B', 'Chống cháy & tương thích biến tần 3 pha', { tier: 'Safety' }],
    ],
  ),
  ...family(
    { deviceId: 'rccb-rcbo', brandId: 'abb', seriesName: 'F200 / DS201', voltage: '230/400VAC', protocolOrSignal: 'Type A / AC', ipRating: 'IP20', certifications: ['IEC 61008', 'CE'] },
    [
      ['F202A-40/0.03', 'RCCB 2P · 40A · 30mA · Type A', 'RCCB ABB phổ thông toàn cầu'],
      ['DS201-C16-AC30', 'RCBO 1P+N · C16 · 30mA', 'RCBO chống giật + quá tải 1 tép đôi'],
    ],
  ),

  // ================= 006 SPD =================
  ...family(
    { deviceId: 'spd', brandId: 'phoenix-contact', seriesName: 'VALVETRAB VAL-MS', voltage: '230/400VAC', protocolOrSignal: 'Cảnh báo tiếp điểm khô FM', ipRating: 'IP20', certifications: ['IEC 61643-11', 'UL', 'CE'] },
    [
      ['VAL-MS 230/3+1 FM', 'Type 2 · 3P+N · 40kA', 'Chống sét lan truyền nguồn tổng tủ điều khiển, có tiếp điểm báo lỗi'],
      ['VAL-MS 320/3+0 FM', 'Type 2 · 3P · 40kA', 'Cho mạng TN-C 3 dây không trung tính riêng'],
      ['PLT-SEC-T3-24-FM-UT', 'Type 3 · 24VDC · 6kV', 'Chống sét tinh bảo vệ trực tiếp nguồn PLC 24VDC'],
    ],
  ),
  ...family(
    { deviceId: 'spd', brandId: 'schneider', seriesName: 'Acti9 iPRD', voltage: '230/400VAC', protocolOrSignal: 'Cờ báo + tiếp điểm r', ipRating: 'IP20', certifications: ['IEC 61643-11', 'CE'] },
    [
      ['A9L20600', 'iPRD20r · 3P+N · 20kA', 'SPD Type 2 rút lõi thay thế nhanh'],
      ['A9L40600', 'iPRD40r · 3P+N · 40kA', 'SPD Type 2 tủ phân phối chính'],
      ['A9L65601', 'iPRD65r · 3P+N · 65kA', 'Chống sét lan truyền cường độ cao'],
    ],
  ),
  ...family(
    { deviceId: 'spd', brandId: 'weidmuller', seriesName: 'VARITECTOR VPU', voltage: '230/400VAC', protocolOrSignal: 'Tiếp điểm báo lỗi', ipRating: 'IP20', certifications: ['IEC 61643-11', 'CE'] },
    [
      ['VPU AC II 3+1 R 300/50', 'Type 2 · 3P+N · 50kA', 'Chống sét nguồn tổng tủ PLC Weidmüller'],
      ['VSPC 2CL 24VDC', 'Type 3 · Tín hiệu 4–20mA', 'Chống sét đường tín hiệu analog hiện trường'],
    ],
  ),

  // ================= 007 INDUSTRIAL FUSE =================
  ...family(
    { deviceId: 'industrial-fuse', brandId: 'siemens', seriesName: 'SENTRON 3NA / 3NW', voltage: '400/500VAC', protocolOrSignal: 'Ngắt chảy gG / aM / gR', ipRating: 'IP20', certifications: ['IEC 60269', 'CE', 'VDE'] },
    [
      ['3NW6002-1', '10×38 · 2A · gG · 500V', 'Cầu chì ống bảo vệ biến áp điều khiển/đồng hồ'],
      ['3NW6005-1', '10×38 · 6A · gG · 500V', 'Cầu chì ống 6A gắn đế DIN 3NW7'],
      ['3NW6007-1', '10×38 · 20A · gG · 500V', 'Cầu chì ống bảo vệ nhánh nguồn 1 pha'],
      ['3NA3824', 'NH00 · 80A · gG · 500V', 'Cầu chì dao công nghiệp bảo vệ ngắn mạch lớn 120kA'],
      ['3NA3136', 'NH1 · 160A · gG · 500V', 'Cầu chì dao NH1 tủ phân phối động lực'],
    ],
  ),
  ...family(
    { deviceId: 'industrial-fuse', brandId: 'eaton', seriesName: 'Bussmann gG / aR', voltage: '500/690VAC', protocolOrSignal: 'Ngắt siêu nhanh bán dẫn', ipRating: 'IP20', certifications: ['IEC 60269', 'UL', 'CE'] },
    [
      ['FWH-100B', '100A · 500VAC · aR', 'Cầu chì siêu nhanh bảo vệ IGBT biến tần/soft starter'],
      ['170M3819', '400A · 690VAC · aR', 'Cầu chì vuông DIN bảo vệ bộ chỉnh lưu công suất lớn'],
      ['C10G10', '10×38 · 10A · gG', 'Cầu chì trụ tiêu chuẩn 500VAC'],
    ],
  ),
  ...family(
    { deviceId: 'industrial-fuse', brandId: 'abb', seriesName: 'OFA / E90', voltage: '400/500VAC', protocolOrSignal: 'Ngắt chảy gG / aM', ipRating: 'IP20', certifications: ['IEC 60269', 'CE'] },
    [
      ['E91/32', 'Đế chì 1P · 10×38 · 32A', 'Đế cầu chì DIN-rail ABB có đèn báo đứt'],
      ['OFAA00GG100', 'NH00 · 100A · gG', 'Cầu chì dao NH00 100A 120kA'],
    ],
  ),

  // ================= 008 PSU 24VDC =================
  ...family(
    { deviceId: 'psu-24v', brandId: 'meanwell', seriesName: 'NDR / SDR / HDR DIN-Rail', voltage: '90–264VAC → 24VDC', protocolOrSignal: 'DC OK (SDR)', ipRating: 'IP20', certifications: ['UL 508', 'CE', 'IEC 62368'] },
    [
      ['HDR-60-24', '24VDC · 2.5A · 60W · Mỏng', 'Vỏ nhựa siêu mỏng 52.5mm chuẩn tủ dân dụng/bơm nhỏ'],
      ['NDR-120-24', '24VDC · 5A · 120W · Kim loại', 'Nguồn tổ ong DIN-rail phổ biến nhất cho tủ PLC'],
      ['NDR-240-24', '24VDC · 10A · 240W · PFC', 'Tủ điều khiển vừa có nhiều van solenoid & rơ-le'],
      ['NDR-480-24', '24VDC · 20A · 480W', 'Nguồn công suất lớn 20A hiệu suất 92.5%'],
      ['SDR-240-24', '24VDC · 10A · 240W · 150% Peak', 'Bơm dòng đỉnh 150% trong 3 giây, có rơ-le DC OK'],
      ['TDR-960-24', '3×400VAC → 24VDC · 40A · 960W', 'Nguồn 3 pha công suất lớn cho hệ thống van & robot'],
    ],
  ),
  ...family(
    { deviceId: 'psu-24v', brandId: 'siemens', seriesName: 'SITOP PSU6200 / PSU8200', voltage: '120–240VAC → 24VDC', protocolOrSignal: 'DC OK LED / Contact', ipRating: 'IP20', certifications: ['CE', 'UL 508', 'ATEX'] },
    [
      ['6EP3333-7SB00-0AX0', '24VDC · 5A · 120W', 'SITOP PSU6200 thế hệ mới kèm chẩn đoán tải'],
      ['6EP3334-7SB00-0AX0', '24VDC · 10A · 240W', 'Chuẩn tủ PLC S7-1200 / S7-1500'],
      ['6EP3436-8SB00-0AY0', '3×400VAC → 24VDC · 20A · 480W', 'SITOP PSU8200 chịu quá tải 150% công nghiệp nặng'],
    ],
  ),
  ...family(
    { deviceId: 'psu-24v', brandId: 'phoenix-contact', seriesName: 'QUINT4 / TRIO3', voltage: '100–240VAC → 24VDC', protocolOrSignal: 'SFB / NFC / IO-Link', ipRating: 'IP20', certifications: ['UL 508', 'CE', 'ATEX'], tier: 'Heavy Duty' },
    [
      ['QUINT4-PS/1AC/24DC/5', '24VDC · 5A · 120W · SFB', 'Công nghệ SFB (6×In/15ms) ngắt nhanh MCB lỗi nhánh'],
      ['QUINT4-PS/1AC/24DC/10', '24VDC · 10A · 240W · SFB', 'Cài ngưỡng cảnh báo qua NFC, độ bền cực cao'],
      ['QUINT4-PS/3AC/24DC/20', '3×400VAC → 24VDC · 20A', 'Nguồn cao cấp nhất cho nhà máy điện & dầu khí'],
      ['TRIO-PS-2G/1AC/24DC/10', '24VDC · 10A · 240W · Push-in', 'Kinh tế hơn QUINT, đấu dây lò xo nhanh'],
    ],
  ),
  ...family(
    { deviceId: 'psu-24v', brandId: 'murrelektronik', seriesName: 'Emparro', voltage: '100–240VAC → 24VDC', protocolOrSignal: 'DC OK', ipRating: 'IP20', certifications: ['UL', 'CE', 'GL'], tier: 'Heavy Duty' },
    [
      ['85432', 'Emparro 10A · 24VDC · 95%', 'Hiệu suất tới 95%, Power Boost 150% trong 4 giây'],
      ['85435', 'Emparro 20A · 3×400VAC · 24VDC', 'Nguồn 3 pha tuổi thọ tụ cực dài MTBF cao'],
    ],
  ),
  ...family(
    { deviceId: 'psu-24v', brandId: 'idec', seriesName: 'PS5R-V', voltage: '100–240VAC → 24VDC', protocolOrSignal: 'LED OK', ipRating: 'IP20', certifications: ['UL 508', 'CE', 'SEMI F47'] },
    [
      ['PS5R-VF24', '24VDC · 5A · 120W', 'Chuẩn SEMI F47 chịu sụt áp cho máy bán dẫn'],
      ['PS5R-VG24', '24VDC · 10A · 240W', 'Thiết kế lò xo bắt cáp nhanh Nhật Bản'],
    ],
  ),
  ...family(
    { deviceId: 'psu-24v', brandId: 'finder', seriesName: '78 Series', voltage: '110–240VAC → 24VDC', protocolOrSignal: 'LED OK', ipRating: 'IP20', certifications: ['CE', 'UL'] },
    [
      ['78.1D.1.230.2400', '24VDC · 5A · 120W', 'Nguồn DIN-rail gọn nhẹ Ý, hiệu suất cao'],
      ['78.2E.1.230.2400', '24VDC · 10A · 240W', 'Bảo vệ quá nhiệt, ngắn mạch tự hồi phục'],
    ],
  ),

  // ================= 009 DC UPS =================
  ...family(
    { deviceId: 'dc-ups', brandId: 'siemens', seriesName: 'SITOP UPS1600', voltage: '24VDC', protocolOrSignal: 'PROFINET / OPC UA / USB', ipRating: 'IP20', certifications: ['CE', 'UL', 'ATEX'] },
    [
      ['6EP4134-3AB00-2AY0', '24VDC · 10A · PROFINET', 'Module UPS DC thông minh quản lý pin trên TIA Portal'],
      ['6EP4136-3AB00-2AY0', '24VDC · 20A · PROFINET', 'Lưu nguồn PLC & HMI khi mất điện lưới'],
    ],
  ),
  ...family(
    { deviceId: 'dc-ups', brandId: 'phoenix-contact', seriesName: 'QUINT4-UPS', voltage: '24VDC', protocolOrSignal: 'PROFINET / EtherNet/IP / Modbus', ipRating: 'IP20', certifications: ['UL', 'CE', 'GL'] },
    [
      ['QUINT4-UPS/24DC/24DC/10', '24VDC · 10A · IQ Tech', 'Tự giám sát tuổi thọ ắc-quy LiFePO4/Lead-Acid'],
      ['QUINT4-UPS/24DC/24DC/20', '24VDC · 20A · IQ Tech', 'Hỗ trợ shutdown an toàn IPC công nghiệp'],
    ],
  ),
  ...family(
    { deviceId: 'dc-ups', brandId: 'meanwell', seriesName: 'DUPS', voltage: '24VDC', protocolOrSignal: 'Tiếp điểm báo xả pin', ipRating: 'IP20', certifications: ['CE', 'UL'] },
    [
      ['DUPS20', '24VDC · 20A · Module', 'Ghép song song nguồn NDR-480 + ắc quy 24V kinh tế'],
      ['DUPS40', '24VDC · 40A · Module', 'Dùng cho tủ điều khiển công suất lớn'],
    ],
  ),

  // ================= 010 CONTROL TRANSFORMER =================
  ...family(
    { deviceId: 'control-transformer', brandId: 'siemens', seriesName: '4AM', voltage: '400V → 230/24VAC', protocolOrSignal: 'Cách ly từ trường', ipRating: 'IP00', certifications: ['IEC 61558', 'CE', 'UL'] },
    [
      ['4AM3842-8DD40-0FA0', '160VA · 400V/230V', 'Biến áp điều khiển cách ly chuẩn tủ châu Âu'],
      ['4AM4642-8DD40-0FA0', '400VA · 400V/230V', 'Cấp cuộn hút Contactor & rơ-le cách ly an toàn'],
      ['4AM5542-8DD40-0FA0', '1000VA · 400V/230V', 'Biến áp tủ máy công cụ CNC lớn'],
    ],
  ),
  ...family(
    { deviceId: 'control-transformer', brandId: 'schneider', seriesName: 'Phaseo ABT7', voltage: '230–400V → 24/230VAC', protocolOrSignal: 'Cách ly từ trường', ipRating: 'IP20', certifications: ['IEC 61558', 'UL', 'CE'] },
    [
      ['ABT7ESM016B', '160VA · 230/400V → 24V', 'Cấp nguồn đèn báo/van AC 24V'],
      ['ABT7PDU040G', '400VA · 230/400V → 230V', 'Có cầu đấu chống chạm ngón tay IP20'],
    ],
  ),

  // ================= 011 POWER METER =================
  ...family(
    { deviceId: 'power-meter', brandId: 'schneider', seriesName: 'PowerLogic PM5000 / PM2000', voltage: '3×400VAC (CT /5A)', protocolOrSignal: 'Modbus RTU / TCP', ipRating: 'IP52', certifications: ['IEC 62053-22', 'CE', 'MID'] },
    [
      ['METSEPM2230', 'PM2230 · Class 0.5S · RS485', 'Đồng hồ đa năng mặt tủ đo kW, kWh, PF, THD'],
      ['METSEPM5110', 'PM5110 · Class 0.5S · RS485', 'Đo sóng hài bậc 15, dùng phổ biến trong SCADA năng lượng'],
      ['METSEPM5560', 'PM5560 · Class 0.2S · Dual LAN', '2 cổng Ethernet Modbus TCP, đo sóng hài bậc 63'],
    ],
  ),
  ...family(
    { deviceId: 'power-meter', brandId: 'siemens', seriesName: 'SENTRON PAC', voltage: '3×400VAC (CT /5A)', protocolOrSignal: 'Modbus TCP / PROFINET', ipRating: 'IP65', certifications: ['IEC 61557-12', 'CE', 'UL'] },
    [
      ['7KM2200-2EA40-1EA1', 'PAC2200 · Class 0.5S · LAN', 'Đồng hồ năng lượng mặt tủ chuẩn Siemens'],
      ['7KM3220-0BA01-1DA0', 'PAC3220 · Class 0.5S · TFT', 'Màn hình màu, mở rộng module PROFINET/RS485'],
      ['7KM4212-0BA00-3AA0', 'PAC4200 · Class 0.2S · PQ', 'Phân tích chất lượng điện & ghi sự kiện sóng hài'],
    ],
  ),
  ...family(
    { deviceId: 'power-meter', brandId: 'abb', seriesName: 'M4M', voltage: '3×400VAC', protocolOrSignal: 'Modbus RTU/TCP · BACnet', ipRating: 'IP54', certifications: ['IEC 61557-12', 'CE'] },
    [
      ['M4M 20 MODBUS', 'Class 0.5S · RS485', 'Đo kW, kWh, mất cân bằng pha, Bluetooth app'],
      ['M4M 30 ETHERNET', 'Class 0.5S · TCP/IP', 'Bộ phân tích chất lượng điện cho nhà máy thông minh'],
    ],
  ),
  ...family(
    { deviceId: 'power-meter', brandId: 'weidmuller', seriesName: 'Energy Meter EM', voltage: '3×400VAC', protocolOrSignal: 'Modbus RTU/TCP', ipRating: 'IP51', certifications: ['IEC 62053', 'CE'] },
    [
      ['EM520-RTU-MID', 'DIN-rail · Class 0.5S', 'Đồng hồ năng lượng gắn thanh ray tủ gọn nhẹ'],
    ],
  ),

  // ================= 012 APFC CAPACITOR BANK =================
  ...family(
    { deviceId: 'apfc-capacitor-bank', brandId: 'schneider', seriesName: 'VarPlus Can / VarLogic', voltage: '440VAC', protocolOrSignal: 'Modbus RTU (NRC)', ipRating: 'IP20', certifications: ['IEC 60831', 'CE'] },
    [
      ['BLRCH250A300B44', 'Tụ bù 25kVAR · 440VAC', 'Tụ khô tự phục hồi cho tủ bù hạ thế'],
      ['BLRCH500A000B44', 'Tụ bù 50kVAR · 440VAC', 'Chịu quá áp 440V chống cộng hưởng nhẹ'],
      ['METSEVARLOGIC12', 'Bộ điều khiển 12 cấp', 'Tự động đóng cắt tụ giữ cosφ ≥ 0.95'],
    ],
  ),
  ...family(
    { deviceId: 'apfc-capacitor-bank', brandId: 'abb', seriesName: 'CLMD / RVC', voltage: '440VAC', protocolOrSignal: 'Relay steps', ipRating: 'IP20', certifications: ['IEC 60831', 'CE'] },
    [
      ['CLMD43 25kVAR 440V', 'Tụ khô 25kVAR · Heavy Duty', 'Thiết kế 3 pha chịu sóng hài cao'],
      ['RVC-12', 'Bộ điều khiển APFC 12 cấp', 'Đo cosφ thông minh, tự nhận diện cực CT'],
    ],
  ),

  // ================= 013 CT / VT INSTRUMENT =================
  ...family(
    { deviceId: 'ct-vt-instrument', brandId: 'schneider', seriesName: 'PowerLogic CT', voltage: '720VAC Max', protocolOrSignal: 'Thứ cấp /5A', ipRating: 'IP20', certifications: ['IEC 61869-2', 'CE'] },
    [
      ['METSECT5CC025', 'CT 250/5A · Class 0.5', 'Biến dòng đo lường thanh cái 32×10mm'],
      ['METSECT5MC040', 'CT 400/5A · Class 0.5', 'Biến dòng cho tủ tổng MSB 400A'],
      ['METSECT5DA080', 'CT 800/5A · Class 0.5', 'Biến dòng cửa sổ lớn cho thanh cái đôi'],
    ],
  ),
  ...family(
    { deviceId: 'ct-vt-instrument', brandId: 'abb', seriesName: 'CT-E / Split-Core', voltage: '720VAC Max', protocolOrSignal: 'Thứ cấp /5A hoặc /1A', ipRating: 'IP20', certifications: ['IEC 61869-2', 'CE'] },
    [
      ['CT-E 100/5A', '100/5A · Lõi đặc · Cl 1', 'Dùng cho đồng hồ ampe/power meter nhỏ'],
      ['CT-SC 600/5A', '600/5A · Lõi mở (Split)', 'Lắp retrofit không cần tháo thanh cái/ngắt điện'],
    ],
  ),

  // ================= 014 ATS SWITCH =================
  ...family(
    { deviceId: 'ats-switch', brandId: 'abb', seriesName: 'OTM_C Motorized', voltage: '415VAC', protocolOrSignal: 'I-O-II + OMD', ipRating: 'IP20', certifications: ['IEC 60947-6-1', 'CE'], tier: 'Heavy Duty' },
    [
      ['OTM160E4CM230C', '4P · 160A · Motor 230V', 'Cầu dao đảo chiều tự động lưới/máy phát'],
      ['OTM400E4CM230C', '4P · 400A · Motor 230V', 'ATS 400A tủ tổng dự phòng nhà máy'],
      ['OTM800E4CM230C', '4P · 800A · Motor 230V', 'ATS 800A kèm bộ điều khiển OMD300'],
    ],
  ),
  ...family(
    { deviceId: 'ats-switch', brandId: 'schneider', seriesName: 'TransferPacT', voltage: '415VAC', protocolOrSignal: 'Modbus RTU', ipRating: 'IP20', certifications: ['IEC 60947-6-1', 'CE'] },
    [
      ['TA16D4L1604TPE', '4P · 160A · Chuyển nhanh', 'Thời gian chuyển mạch <500ms, tích hợp bộ điều khiển'],
      ['TA40D4L4004TPE', '4P · 400A · Auto', 'Chuyên dụng cho hệ thống điện liên tục bệnh viện/data center'],
    ],
  ),

  // ================= 015 CONTACTOR =================
  ...family(
    { deviceId: 'contactor', brandId: 'schneider', seriesName: 'TeSys Deca LC1D', voltage: 'Cuộn hút 24VDC / 220VAC', protocolOrSignal: '1NO + 1NC tích hợp', ipRating: 'IP20', certifications: ['IEC 60947-4-1', 'UL', 'CE'] },
    [
      ['LC1D09BD', '9A (4kW) · Coil 24VDC', 'Contactor 3P nhỏ nhất điều khiển trực tiếp từ rơ-le PLC'],
      ['LC1D09M7', '9A (4kW) · Coil 220VAC', 'Phiên bản cuộn AC 220V phổ thông'],
      ['LC1D12BD', '12A (5.5kW) · Coil 24VDC', 'Contactor 3P 12A cuộn 24VDC có diode dập xung'],
      ['LC1D18M7', '18A (7.5kW) · Coil 220VAC', 'Contactor 3P 18A cho bơm/quạt 7.5kW'],
      ['LC1D25BD', '25A (11kW) · Coil 24VDC', 'Mã bán chạy nhất cho động cơ 11kW'],
      ['LC1D32M7', '32A (15kW) · Coil 220VAC', 'Contactor 3P 32A cho động cơ 15kW'],
      ['LC1D40A', '40A (18.5kW) · EverLink', 'Khung 40A–80A dùng kẹp EverLink chống lỏng cáp'],
      ['LC1D65AM7', '65A (30kW) · Coil 220VAC', 'Contactor 3P 65A cho tủ sao-tam giác'],
      ['LC1D95M7', '95A (45kW) · Coil 220VAC', 'Contactor 3P 95A công suất lớn'],
    ],
  ),
  ...family(
    { deviceId: 'contactor', brandId: 'siemens', seriesName: 'SIRIUS 3RT2', voltage: 'Cuộn hút 24VDC / 230VAC', protocolOrSignal: '1NO + 1NC', ipRating: 'IP20', certifications: ['IEC 60947-4-1', 'UL', 'CE'] },
    [
      ['3RT2015-1BB41', '7A (3kW) · S00 · 24VDC', 'Contactor siêu nhỏ chuẩn tủ châu Âu'],
      ['3RT2017-1BB41', '12A (5.5kW) · S00 · 24VDC', 'Ghép liền mạch với MPCB 3RV2011'],
      ['3RT2024-1BB40', '12A–16A · S0 · 24VDC', 'Khung S0 mở rộng nhiều tiếp điểm phụ'],
      ['3RT2026-1AL20', '25A (11kW) · S0 · 230VAC', 'Contactor 25A phổ thông của Siemens'],
      ['3RT2035-1AL20', '40A (18.5kW) · S2 · 230VAC', 'Khung S2 cho động cơ trung bình'],
      ['3RT2038-1AL20', '80A (37kW) · S2 · 230VAC', 'Dòng cao gọn nhẹ trên thanh DIN'],
    ],
  ),
  ...family(
    { deviceId: 'contactor', brandId: 'abb', seriesName: 'AF Series', voltage: 'Cuộn điện tử 24–60VDC / 100–250VAC', protocolOrSignal: '1NO hoặc 1NC', ipRating: 'IP20', certifications: ['IEC 60947-4-1', 'UL', 'CE'] },
    [
      ['AF09-30-10-13', '9A (4kW) · Wide Coil', 'Cuộn điện tử dải rộng 100–250V AC/DC chống sụt áp'],
      ['AF16-30-10-11', '16A (7.5kW) · 24–60VDC', 'Tích hợp sẵn dập xung coil'],
      ['AF26-30-00-13', '26A (11kW) · Wide Coil', 'Không rung kêu khi lưới sụt áp'],
      ['AF52-30-00-13', '52A (22kW) · Wide Coil', 'Giảm tới 80% điện năng giữ coil'],
      ['AF96-30-00-13', '96A (45kW) · Wide Coil', 'Contactor 96A công nghiệp nặng'],
    ],
  ),
  ...family(
    { deviceId: 'contactor', brandId: 'mitsubishi', seriesName: 'S-T Series', voltage: 'Coil 24VDC / 220VAC', protocolOrSignal: '1NO + 1NC / 2NO+2NC', ipRating: 'IP20', certifications: ['JIS', 'IEC 60947-4-1', 'CE'] },
    [
      ['S-T10', '9A (4kW) · 1NO/1NC', 'Contactor thế hệ mới thay S-N10'],
      ['S-T21', '21A (11kW) · 2NO+2NC', 'Có nắp che chống bụi an toàn'],
      ['S-T50', '50A (22kW) · 2NO+2NC', 'Tuổi thọ đóng cắt cao'],
    ],
  ),
  ...family(
    { deviceId: 'contactor', brandId: 'fuji-electric', seriesName: 'SC-E Series', voltage: 'Coil 24VDC / 220VAC', protocolOrSignal: '1NO+1NC / 2NO+2NC', ipRating: 'IP20', certifications: ['JIS', 'IEC 60947-4-1', 'UL', 'CE'] },
    [
      ['SC-E02', '9A (4kW) · Compact', 'Contactor Fuji độ bền cao trong máy Nhật'],
      ['SC-E1', '25A (11kW)', 'Phổ biến trong tủ cẩu trục & HVAC'],
      ['SC-E3', '65A (30kW)', 'Dòng cắt cao, dễ thay tiếp điểm'],
    ],
  ),
  ...family(
    { deviceId: 'contactor', brandId: 'chint', seriesName: 'NXC Series', voltage: 'Coil 24VDC / 220VAC', protocolOrSignal: '1NO+1NC', ipRating: 'IP20', certifications: ['IEC 60947-4-1', 'CE'] },
    [
      ['NXC-09', '9A (4kW)', 'CHINT NXC giá rất tối ưu cho tủ bơm dân dụng/CN'],
      ['NXC-25', '25A (11kW)', 'Thay thế tương đương LC1D25'],
      ['NXC-50', '50A (22kW)', 'Khởi động động cơ trung bình'],
    ],
  ),
  ...family(
    { deviceId: 'contactor', brandId: 'ls-electric', seriesName: 'Metasol MC', voltage: 'Coil 24VDC / 220VAC', protocolOrSignal: '1NO+1NC', ipRating: 'IP20', certifications: ['IEC 60947-4-1', 'KC', 'UL', 'CE'] },
    [
      ['MC-9b', '9A (4kW)', 'LS Metasol MC phổ biến tại các nhà máy Hàn Quốc'],
      ['MC-22b', '22A (11kW)', 'Tương thích trực tiếp rơ-le nhiệt MT-32'],
      ['MC-40a', '40A (18.5kW)', 'Dễ lắp phụ kiện liên động cơ khí'],
    ],
  ),

  // ================= 016 OVERLOAD RELAY =================
  ...family(
    { deviceId: 'overload-relay', brandId: 'schneider', seriesName: 'TeSys LRD', voltage: '690VAC', protocolOrSignal: '1NO + 1NC Trip', ipRating: 'IP20', certifications: ['IEC 60947-4-1', 'UL', 'CE'] },
    [
      ['LRD08', '2.5–4A · Class 10A', 'Gắn trực tiếp dưới contactor LC1D09–LC1D38'],
      ['LRD14', '7–10A · Class 10A', 'Bảo vệ quá tải & mất pha động cơ ~4kW'],
      ['LRD21', '12–18A · Class 10A', 'Bảo vệ quá tải động cơ ~7.5kW'],
      ['LRD32', '23–32A · Class 10A', 'Bảo vệ quá tải động cơ ~15kW'],
      ['LRD350', '37–50A · EverLink', 'Rơ-le nhiệt cho LC1D40A–D65A'],
    ],
  ),
  ...family(
    { deviceId: 'overload-relay', brandId: 'siemens', seriesName: 'SIRIUS 3RU2 / 3RB3', voltage: '690VAC', protocolOrSignal: '1NO + 1NC', ipRating: 'IP20', certifications: ['IEC 60947-4-1', 'UL', 'CE'] },
    [
      ['3RU2116-1HB0', '5.5–8A · Nhiệt S00', 'Rơ-le lưỡng kim bù nhiệt môi trường'],
      ['3RU2126-4BB0', '14–20A · Nhiệt S0', 'Tự động/thủ công reset linh hoạt'],
      ['3RB3026-1VB0', '10–40A · Điện tử S0', 'Rơ-le điện tử dải chỉnh rộng 1:4 chính xác cao'],
    ],
  ),
  ...family(
    { deviceId: 'overload-relay', brandId: 'mitsubishi', seriesName: 'TH-T', voltage: '690VAC', protocolOrSignal: '1NO + 1NC', ipRating: 'IP20', certifications: ['JIS', 'CE'] },
    [
      ['TH-T18 9A', '7–11A · 2 phần tử', 'Ghép trực tiếp Contactor S-T10/T20'],
      ['TH-T25 22A', '18–26A', 'Bảo vệ quá tải động cơ 11kW'],
    ],
  ),

  // ================= 017 SSR =================
  ...family(
    { deviceId: 'ssr', brandId: 'omron', seriesName: 'G3NA / G3PE', voltage: 'Ngõ ra 24–240VAC / 480VAC', protocolOrSignal: 'Điều khiển 5–24VDC', ipRating: 'IP20', certifications: ['UL', 'CSA', 'CE'] },
    [
      ['G3NA-210B-UTU', '10A · 24–240VAC · Zero-cross', 'SSR bán dẫn vỏ mỏng, cực bền cho gia nhiệt'],
      ['G3NA-225B-UTU', '25A · 24–240VAC · Zero-cross', 'Tải điện trở nhiệt máy ép nhựa/đóng gói'],
      ['G3NA-240B-UTU', '40A · 24–240VAC · Zero-cross', 'Cần gắn đế tản nhiệt nhôm kèm keo tản nhiệt'],
      ['G3PE-525B-3N', '3 pha · 25A · 200–480VAC', 'Tích hợp sẵn bộ tản nhiệt gắn thanh DIN'],
    ],
  ),
  ...family(
    { deviceId: 'ssr', brandId: 'autonics', seriesName: 'SR1 / SRS1', voltage: '24–480VAC', protocolOrSignal: '4–30VDC / 90–240VAC', ipRating: 'IP20', certifications: ['CE', 'UL'] },
    [
      ['SR1-1415', '15A · 24–480VAC · Zero-cross', 'SSR 1 pha phổ biến nhất máy đóng gói VN'],
      ['SR1-1440', '40A · 24–480VAC · Zero-cross', 'Chịu điện áp ngược cao, có đèn LED chỉ thị'],
      ['SR3-1430', '3 pha · 30A · 24–480VAC', 'Điều khiển thanh nhiệt 3 pha không phát sinh hồ quang'],
    ],
  ),
  ...family(
    { deviceId: 'ssr', brandId: 'finder', seriesName: '77 Series', voltage: '60–400VAC', protocolOrSignal: '3–32VDC', ipRating: 'IP20', certifications: ['CE', 'UL'] },
    [
      ['77.01.9.024.8050', '5A · 24–277VAC · Mỏng 17.5mm', 'SSR gắn thanh DIN sẵn tản nhiệt cho van/heater nhỏ'],
      ['77.31.9.024.8050', '30A · 48–480VAC · DIN', 'Dòng lớn không ồn, đóng cắt PID tần suất cao'],
    ],
  ),

  // ================= 018 VFD =================
  ...family(
    { deviceId: 'vfd', brandId: 'siemens', seriesName: 'SINAMICS V20 / G120C / G120', voltage: '3×380–480VAC', protocolOrSignal: 'PROFINET / Modbus RTU', ipRating: 'IP20', certifications: ['CE', 'UL', 'IEC 61800'] },
    [
      ['6SL3210-5BE17-5UV0', 'V20 · 0.75kW · Basic', 'Biến tần kinh tế cho băng tải/quạt nhỏ', { protocolOrSignal: 'USS / Modbus RTU', tier: 'Compact' }],
      ['6SL3210-5BE22-2UV0', 'V20 · 2.2kW · 3 pha', 'Cài đặt nhanh bằng BOP tích hợp hoặc Smart Access WiFi', { protocolOrSignal: 'USS / Modbus RTU', tier: 'Compact' }],
      ['6SL3210-1KE15-8AF2', 'G120C · 2.2kW · PROFINET', 'Tích hợp STO an toàn SIL 2 & lọc EMC', { protocolOrSignal: 'PROFINET' }],
      ['6SL3210-1KE21-3AF1', 'G120C · 5.5kW · PROFINET', 'Cực phổ biến với PLC S7-1200/1500 trên TIA Portal', { protocolOrSignal: 'PROFINET' }],
      ['6SL3210-1KE23-8AF1', 'G120C · 18.5kW · PROFINET', 'Hỗ trợ hãm tái sinh DC & vector không cảm biến', { protocolOrSignal: 'PROFINET' }],
      ['6SL3224-0BE33-7UA0', 'G120 PM240-2 · 37kW', 'Kiến trúc module CU250S-2/PM240-2 công nghiệp nặng', { tier: 'Heavy Duty' }],
    ],
  ),
  ...family(
    { deviceId: 'vfd', brandId: 'schneider', seriesName: 'Altivar ATV320 / ATV630 / ATV930', voltage: '3×380–500VAC', protocolOrSignal: 'Modbus / CANopen / EtherNet/IP', ipRating: 'IP20', certifications: ['CE', 'UL', 'IEC 61800'] },
    [
      ['ATV320U07N4C', 'ATV320 · 0.75kW · Compact', 'Tích hợp sẵn STO SIL 3 & logic ATV bên trong', { tier: 'Compact' }],
      ['ATV320U22N4C', 'ATV320 · 2.2kW · Compact', 'Độ bền bo mạch chuẩn 3C3 môi trường bụi hóa chất'],
      ['ATV320U75N4C', 'ATV320 · 7.5kW · Compact', 'Phổ biến cho máy đóng gói, dệt, băng tải'],
      ['ATV630D15N4', 'ATV630 · 15kW · Pump/Fan', 'Chuyên dụng bơm nước/HVAC, nhúng Web server'],
      ['ATV630D45N4', 'ATV630 · 45kW · Pump/Fan', 'Quản lý cụm đa bơm, tiết kiệm năng lượng IE'],
      ['ATV930D30N4', 'ATV930 · 30kW · Heavy Duty', 'Tải nặng cẩu trục, máy nghiền, hỗ trợ mạng vòng', { tier: 'Heavy Duty' }],
    ],
  ),
  ...family(
    { deviceId: 'vfd', brandId: 'abb', seriesName: 'ACS380 / ACS580 / ACS880', voltage: '3×380–480VAC', protocolOrSignal: 'Modbus / PROFINET / EtherNet/IP', ipRating: 'IP20', certifications: ['CE', 'UL', 'ATEX (opt)'] },
    [
      ['ACS380-040S-05A6-4', 'ACS380 · 2.2kW · Machine', 'Biến tần chế tạo máy có STO SIL 3 sẵn', { tier: 'Compact' }],
      ['ACS580-01-012A-4', 'ACS580 · 5.5kW · General', 'Đa năng, tích hợp cuộn kháng DC & lọc EMC'],
      ['ACS580-01-038A-4', 'ACS580 · 18.5kW · General', 'Chủ lực cho bơm, quạt, máy nén khí'],
      ['ACS580-01-096A-4', 'ACS580 · 45kW · General', 'Màn hình bàn phím Bluetooth hỗ trợ app Drivetune'],
      ['ACS880-01-061A-3', 'ACS880 · 30kW · DTC', 'Điều khiển mô-men trực tiếp DTC cực chính xác', { tier: 'Heavy Duty' }],
      ['ACS880-01-206A-3', 'ACS880 · 110kW · DTC', 'Tải nặng ngành giấy, thép, cẩu cảng', { tier: 'Heavy Duty' }],
    ],
  ),
  ...family(
    { deviceId: 'vfd', brandId: 'rockwell', seriesName: 'PowerFlex 525 / 755', voltage: '3×400–480VAC', protocolOrSignal: 'EtherNet/IP · Dual Port', ipRating: 'IP20', certifications: ['UL', 'CSA', 'CE', 'SIL 3'] },
    [
      ['25B-D6P0N104', 'PF525 · 2.2kW · EtherNet/IP', 'Tích hợp sẵn cổng EtherNet/IP & STO PL e'],
      ['25B-D017N104', 'PF525 · 7.5kW · EtherNet/IP', 'Lập trình trực tiếp qua Studio 5000 (ADC)'],
      ['20G11ND040AA0NNNNN', 'PF755 · 18.5kW · Heavy Duty', 'Kiến trúc cao cấp slot mở rộng CIP Safety', { tier: 'Heavy Duty' }],
    ],
  ),
  ...family(
    { deviceId: 'vfd', brandId: 'mitsubishi', seriesName: 'FR-D700 / FR-E800 / FR-A800', voltage: '3×380–480VAC', protocolOrSignal: 'CC-Link IE / Modbus / EtherNet/IP', ipRating: 'IP20', certifications: ['JIS', 'CE', 'UL'] },
    [
      ['FR-D740-0.75K-CHT', 'FR-D700 · 0.75kW · Compact', 'Bền bỉ, cực phổ biến trong băng tải nhà máy VN', { tier: 'Compact' }],
      ['FR-E840-0060-4-60', 'FR-E800 · 2.2kW · Multi-proto', 'Tích hợp AI dự đoán lỗi & đa giao thức Ethernet'],
      ['FR-E840-0170-4-60', 'FR-E800 · 7.5kW · Safe STO', 'Chạy động cơ IM lẫn PM tiết kiệm điện'],
      ['FR-A840-00470-2-60', 'FR-A800 · 18.5kW · Vector', 'Hiệu năng cao nhất cho máy cuộn, cẩu trục', { tier: 'Heavy Duty' }],
      ['FR-A840-01160-2-60', 'FR-A800 · 55kW · Heavy', 'Khả năng quá tải 200%/3s', { tier: 'Heavy Duty' }],
    ],
  ),
  ...family(
    { deviceId: 'vfd', brandId: 'yaskawa', seriesName: 'GA500 / GA700', voltage: '3×380–480VAC', protocolOrSignal: 'Modbus / EtherCAT / PROFINET', ipRating: 'IP20', certifications: ['JIS', 'CE', 'UL', 'SIL 3'] },
    [
      ['CIPR-GA50T4005ABAA', 'GA500 · 1.5kW · Compact', 'Chạy cả motor IM, PM & SynRM không cần auto-tune'],
      ['CIPR-GA70T4012ABAA', 'GA700 · 5.5kW · Vector', 'Biến tần flagship bền bỉ hàng đầu Nhật Bản'],
      ['CIPR-GA70T4038ABAA', 'GA700 · 18.5kW · Heavy', 'Cài đặt qua điện thoại NFC/Bluetooth DriveWizard', { tier: 'Heavy Duty' }],
    ],
  ),
  ...family(
    { deviceId: 'vfd', brandId: 'danfoss', seriesName: 'VLT FC51 / FC102 / FC302', voltage: '3×380–480VAC', protocolOrSignal: 'Modbus / BACnet / PROFINET', ipRating: 'IP20', certifications: ['CE', 'UL', 'IEC 61800'] },
    [
      ['132F0020', 'FC51 · 1.5kW · Micro Drive', 'Nhỏ gọn tiết kiệm không gian tủ máy', { tier: 'Compact' }],
      ['FC-102P11KT4E20H2', 'FC102 · 11kW · HVAC Drive', 'Huyền thoại trong hệ thống AHU, Chiller, bơm nước'],
      ['FC-302P18KT4E20H2', 'FC302 · 18.5kW · Automation', 'Độ chính xác cao cho băng tải & thực phẩm'],
    ],
  ),
  ...family(
    { deviceId: 'vfd', brandId: 'delta', seriesName: 'MS300 / C2000+', voltage: '3×380–480VAC', protocolOrSignal: 'Modbus / EtherNet/IP / EtherCAT', ipRating: 'IP20', certifications: ['CE', 'UL'] },
    [
      ['VFD4A2MS43ANSAA', 'MS300 · 1.5kW · Compact', 'Hiệu năng/giá tốt nhất, tích hợp PLC mini bên trong', { tier: 'Compact' }],
      ['VFD13AMS43ANSAA', 'MS300 · 5.5kW · Compact', 'Chạy motor IM & PM, STO SIL 2'],
      ['VFD185C43A-21', 'C2000+ · 18.5kW · Heavy', 'FOC Vector nâng cao, hãm phanh & card encoder', { tier: 'Heavy Duty' }],
    ],
  ),
  ...family(
    { deviceId: 'vfd', brandId: 'ls-electric', seriesName: 'S100 / G100', voltage: '3×380–480VAC', protocolOrSignal: 'Modbus / PROFINET (opt)', ipRating: 'IP20', certifications: ['KC', 'CE', 'UL'] },
    [
      ['LSLV0022G100-4EOFNS', 'G100 · 2.2kW · General', 'Thế hệ thay thế iG5A huyền thoại tại Việt Nam'],
      ['LSLV0075S100-4EOFNS', 'S100 · 7.5kW · Standard', 'Dual rating tải nặng/tải nhẹ, lọc EMC sẵn'],
    ],
  ),
  ...family(
    { deviceId: 'vfd', brandId: 'inovance', seriesName: 'MD200 / MD500', voltage: '3×380–480VAC', protocolOrSignal: 'Modbus / CANopen / PROFINET', ipRating: 'IP20', certifications: ['CE', 'UL'] },
    [
      ['MD200T1.5B', 'MD200 · 1.5kW · Compact', 'Biến tần kinh tế cho băng tải & quạt nhỏ', { tier: 'Compact' }],
      ['MD500T7.5GB', 'MD500 · 7.5kW · Heavy', 'Đa năng, đáp ứng nhanh cho máy nhựa/dệt'],
      ['MD500T22GB', 'MD500 · 22kW · Heavy', 'Cạnh tranh trực tiếp dòng biến tần Nhật/EU', { tier: 'Heavy Duty' }],
    ],
  ),
  ...family(
    { deviceId: 'vfd', brandId: 'fuji-electric', seriesName: 'FRENIC-Mini / Ace', voltage: '3×380–480VAC', protocolOrSignal: 'Modbus RTU', ipRating: 'IP20', certifications: ['JIS', 'CE', 'UL'] },
    [
      ['FRN0006C2S-4A', 'FRENIC-Mini · 1.5kW', 'Siêu bền, lắp cho máy chế biến thực phẩm/đóng gói'],
      ['FRN0022E2S-4GB', 'FRENIC-Ace · 7.5kW', 'Chuyên cho bơm, quạt và tải cơ khí đa năng'],
    ],
  ),
  ...family(
    { deviceId: 'vfd', brandId: 'lenze', seriesName: 'i550', voltage: '3×380–480VAC', protocolOrSignal: 'EtherCAT / PROFINET / IO-Link', ipRating: 'IP20', certifications: ['CE', 'UL', 'CSA'] },
    [
      ['I55AE222F10V10000S', 'i550 · 2.2kW · Protec/Cab', 'Thiết kế siêu mỏng 60mm, tùy chọn module WiFi/NFC'],
      ['I55AE275F10V10000S', 'i550 · 7.5kW · Cabinet', 'Tích hợp sẵn mô-đun truyền thông linh hoạt'],
    ],
  ),
  ...family(
    { deviceId: 'vfd', brandId: 'nidec', seriesName: 'Commander C200 / Unidrive M700', voltage: '3×380–480VAC', protocolOrSignal: 'Modbus / EtherCAT / PROFINET', ipRating: 'IP20', certifications: ['CE', 'UL'] },
    [
      ['C200-03400073', 'Commander C200 · 3kW', 'Dễ cài đặt 4 thông số cơ bản, bảo hành 5 năm'],
      ['M700-05400270', 'Unidrive M700 · 11kW', 'Điều khiển cả motor IM, PM và Servo với Ethernet sẵn', { tier: 'Heavy Duty' }],
    ],
  ),

  // ================= 019 SOFT STARTER =================
  ...family(
    { deviceId: 'soft-starter', brandId: 'siemens', seriesName: 'SIRIUS 3RW52 / 3RW55', voltage: '3×200–480VAC', protocolOrSignal: 'PROFINET / Modbus (opt)', ipRating: 'IP20', certifications: ['IEC 60947-4-2', 'CE', 'UL'] },
    [
      ['3RW5217-1AC14', '3RW52 · 47A (22kW)', 'Bypass tích hợp sẵn, giảm tổn hao nhiệt trong tủ'],
      ['3RW5235-6AC14', '3RW52 · 143A (75kW)', 'Khởi động mềm cho bơm/máy nén công suất lớn'],
      ['3RW5524-1HA14', '3RW55 · 47A (22kW) · Smart', 'Tự thích ứng mô-men, chống búa nước khi dừng bơm'],
    ],
  ),
  ...family(
    { deviceId: 'soft-starter', brandId: 'schneider', seriesName: 'Altistart ATS480', voltage: '3×208–690VAC', protocolOrSignal: 'Modbus RTU / TCP', ipRating: 'IP20', certifications: ['IEC 60947-4-2', 'CE', 'UL'], tier: 'Heavy Duty' },
    [
      ['ATS480D75Y', '75A (~37kW) · TCS', 'Điều khiển mô-men TCS độc quyền khởi động êm'],
      ['ATS480C17Y', '170A (~90kW) · TCS', 'Chịu tải nặng máy nghiền đá, băng tải dài'],
    ],
  ),
  ...family(
    { deviceId: 'soft-starter', brandId: 'abb', seriesName: 'PSR / PSE / PSTX', voltage: '3×208–600VAC', protocolOrSignal: 'Modbus / Anybus', ipRating: 'IP20', certifications: ['IEC 60947-4-2', 'CE', 'UL'] },
    [
      ['PSR45-600-70', 'PSR · 45A (22kW) · Compact', 'Khởi động mềm nhỏ gọn thay thế sao-tam giác'],
      ['PSTX105-600-70', 'PSTX · 105A (55kW)', 'Tích hợp bảo vệ quá tải, mất pha & cleaning pump'],
      ['PSTX250-600-70', 'PSTX · 250A (132kW)', 'Màn hình rời tháo lắp lên cửa tủ IP66'],
    ],
  ),
  ...family(
    { deviceId: 'soft-starter', brandId: 'danfoss', seriesName: 'VLT MCD 600', voltage: '3×200–525VAC', protocolOrSignal: 'Modbus / PROFINET', ipRating: 'IP20', certifications: ['CE', 'UL'] },
    [
      ['MCD6-0115B', '115A (~55kW)', 'Hỗ trợ dừng êm cho hệ thống bơm cấp nước lớn'],
    ],
  ),

  // ================= 020 SERVO DRIVE =================
  ...family(
    { deviceId: 'servo-drive', brandId: 'mitsubishi', seriesName: 'MELSERVO MR-J4 / MR-J5', voltage: '200VAC / 400VAC', protocolOrSignal: 'CC-Link IE TSN / Pulse', ipRating: 'IP20', certifications: ['JIS', 'CE', 'UL'] },
    [
      ['MR-J4-40B', '400W · SSCNET III/H', 'Dòng Servo chủ lực máy lắp ráp & đóng gói'],
      ['MR-J5-40G', '400W · CC-Link IE TSN', 'Băng thông đáp ứng 3.5kHz, AI bảo trì dự đoán'],
      ['MR-J5-100G', '1kW · CC-Link IE TSN', 'Encoder không pin 26-bit (67 triệu xung/vòng)'],
      ['MR-J5-200G4', '2kW · 400VAC · TSN', 'Tải động cao cho máy cắt bay & palletizer'],
    ],
  ),
  ...family(
    { deviceId: 'servo-drive', brandId: 'yaskawa', seriesName: 'Sigma-7 / Sigma-X', voltage: '200VAC / 400VAC', protocolOrSignal: 'EtherCAT / MECHATROLINK-4', ipRating: 'IP20', certifications: ['JIS', 'CE', 'UL', 'SIL 3'] },
    [
      ['SGD7S-2R8A00A', 'Sigma-7 · 400W · Pulse/Analog', 'Triệt rung tự động, chạy mượt tốc độ thấp'],
      ['SGD7S-7R6A20A', 'Sigma-7 · 1kW · EtherCAT', 'Tương thích Beckhoff/Omron/PLC EtherCAT'],
      ['SGDXS-5R5A00A', 'Sigma-X · 750W · Next-Gen', 'Thế hệ mới băng thông 3.5kHz, cảm biến mô-men'],
    ],
  ),
  ...family(
    { deviceId: 'servo-drive', brandId: 'siemens', seriesName: 'SINAMICS V90 / S210', voltage: '200VAC / 400VAC', protocolOrSignal: 'PROFINET IRT', ipRating: 'IP20', certifications: ['CE', 'UL', 'SIL 3'] },
    [
      ['6SL3210-5FB10-4UF1', 'V90 · 400W · PROFINET', 'Ghép trực tiếp SIMOTICS S-1FL6 kinh tế'],
      ['6SL3210-5FE11-0UF0', 'V90 · 1kW · 400V · PN', 'Điều khiển vị trí/tốc độ trên S7-1200/1500'],
      ['6SL5310-1BE11-5DF0', 'S210 · 1.5kW · One-Cable', 'Cáp đơn OCC hiện đại, tích hợp Safety nâng cao'],
    ],
  ),
  ...family(
    { deviceId: 'servo-drive', brandId: 'panasonic', seriesName: 'MINAS A6', voltage: '200VAC', protocolOrSignal: 'Pulse / EtherCAT / RTEX', ipRating: 'IP20', certifications: ['JIS', 'CE', 'UL'] },
    [
      ['MADLN15SE', '400W · Pulse/Analog', 'Tần số đáp ứng 3.2kHz, cực chuộng trong máy SMT'],
      ['MBDLN25SG', '750W · Multi-proto', 'Nhỏ gọn, Encoder 23-bit chính xác cao'],
      ['MCDLN35BE', '1kW · EtherCAT', 'Đồng bộ đa trục máy đóng gói tốc độ cao'],
    ],
  ),
  ...family(
    { deviceId: 'servo-drive', brandId: 'delta', seriesName: 'ASDA-B3', voltage: '220VAC', protocolOrSignal: 'Pulse / EtherCAT / CANopen', ipRating: 'IP20', certifications: ['CE', 'UL'] },
    [
      ['ASD-B3-0421-L', '400W · Pulse/Analog', 'Encoder 24-bit, chi phí cực tốt cho chế tạo máy VN'],
      ['ASD-B3-0721-E', '750W · EtherCAT', 'Đồng bộ chuyển động đa trục tốc độ cao'],
      ['ASD-B3-1521-B', '1.5kW · Pulse/RS485', 'Tự triệt dao động cơ khí low-frequency'],
    ],
  ),
  ...family(
    { deviceId: 'servo-drive', brandId: 'bosch-rexroth', seriesName: 'ctrlX DRIVE', voltage: '400VAC', protocolOrSignal: 'EtherCAT / PROFINET', ipRating: 'IP20', certifications: ['CE', 'UL', 'SIL 3'], tier: 'Heavy Duty' },
    [
      ['XCS2-W0023ARN', 'ctrlX · Single Axis · 23A', 'Thế hệ kế thừa IndraDrive, siêu gọn & bảo mật OT'],
      ['XCD2-W002323ARN', 'ctrlX · Dual Axis', 'Điều khiển 2 trục servo trong cùng 1 khung mô-đun'],
    ],
  ),
  ...family(
    { deviceId: 'servo-drive', brandId: 'rockwell', seriesName: 'Kinetix 5500 / 5700', voltage: '400–480VAC', protocolOrSignal: 'EtherNet/IP CIP Motion', ipRating: 'IP20', certifications: ['UL', 'CE', 'SIL 3'] },
    [
      ['2198-H008-ERS', 'Kinetix 5500 · 4A · STO', 'Cáp đơn kết hợp nguồn + hồi tiếp DSL'],
      ['2198-D012-ERS3', 'Kinetix 5700 · Dual Axis', 'Hệ servo đa trục DC bus chung cho máy đóng gói lớn'],
    ],
  ),
  ...family(
    { deviceId: 'servo-drive', brandId: 'inovance', seriesName: 'SV660N', voltage: '220VAC / 380VAC', protocolOrSignal: 'EtherCAT', ipRating: 'IP20', certifications: ['CE', 'UL'] },
    [
      ['SV660NS2R8I', '400W · 220V · EtherCAT', 'Rất phổ biến máy tự động pin lithium/điện tử'],
      ['SV660NS7R6I', '1kW · 220V · EtherCAT', 'Encoder 23-bit tuyệt đối, STO SIL 3'],
    ],
  ),
  ...family(
    { deviceId: 'servo-drive', brandId: 'beckhoff', seriesName: 'AX5000 / AX8000', voltage: '400VAC', protocolOrSignal: 'EtherCAT FSoE', ipRating: 'IP20', certifications: ['CE', 'UL', 'SIL 3'] },
    [
      ['AX5203-0000-0200', '2×3A · Dual Axis EtherCAT', 'Đáp ứng cực nhanh trên hệ điều khiển TwinCAT 3'],
      ['AX8206-0000-0000', '2×6A · Multi-Axis', 'Thế hệ siêu nhỏ gọn tích hợp One-Cable OCT'],
    ],
  ),
  ...family(
    { deviceId: 'servo-drive', brandId: 'lenze', seriesName: 'i950', voltage: '400VAC', protocolOrSignal: 'EtherCAT / PROFINET', ipRating: 'IP20', certifications: ['CE', 'UL'] },
    [
      ['I95AE240F10V10000S', 'i950 · 4kW · Servo Inverter', 'Tích hợp sẵn motion module cho cắt bay & đồng bộ'],
    ],
  ),

  // ================= 021 STEPPER DRIVE =================
  ...family(
    { deviceId: 'stepper-drive', brandId: 'oriental-motor', seriesName: 'AlphaStep AZ / AR', voltage: '24VDC / 200VAC', protocolOrSignal: 'EtherCAT / Modbus / Pulse', ipRating: 'IP20', certifications: ['JIS', 'CE', 'UL'] },
    [
      ['AZD-KD', '24–48VDC · Vòng kín · ABZO', 'Động cơ bước vòng kín không mất bước, encoder cơ không pin'],
      ['AZD-KR2D', '24VDC · RS485 Modbus', 'Chạy 256 điểm vị trí lập trình nội tại'],
      ['AZD-KED', '24–48VDC · EtherCAT', 'Đồng bộ vị trí tốc độ cao với PLC EtherCAT'],
      ['ARD-KD', '24–48VDC · Low-Vib', 'Chạy cực êm, giữ mô-men lớn ở tốc độ thấp'],
    ],
  ),
  ...family(
    { deviceId: 'stepper-drive', brandId: 'beckhoff', seriesName: 'EL7041 / EL7047', voltage: '24–48VDC', protocolOrSignal: 'EtherCAT Terminal', ipRating: 'IP20', certifications: ['CE', 'UL'] },
    [
      ['EL7041-0052', '5A · 48VDC · 1 kênh', 'Module điều khiển bước trực tiếp gắn trên ray PLC Beckhoff'],
    ],
  ),

  // ================= 022 BRAKING RESISTOR =================
  ...family(
    { deviceId: 'braking-resistor', brandId: 'siemens', seriesName: 'SINAMICS Braking Resistor', voltage: 'DC Link 600–800VDC', protocolOrSignal: 'Thuần trở + cảm biến nhiệt', ipRating: 'IP20', certifications: ['CE', 'UL'] },
    [
      ['6SL3201-0BE14-3AA0', '56Ω · 100W · G120/V20', 'Điện trở xả cho biến tần 1.5–4kW'],
      ['6SL3201-0BE21-8AA0', '28Ω · 400W · G120', 'Hấp thụ năng lượng hãm dừng nhanh tải quán tính'],
    ],
  ),
  ...family(
    { deviceId: 'braking-resistor', brandId: 'schneider', seriesName: 'VW3A77 Braking', voltage: 'DC Link', protocolOrSignal: 'Thuần trở', ipRating: 'IP20', certifications: ['CE', 'UL'] },
    [
      ['VW3A7730', '100Ω · 100W · ATV320', 'Gắn hông biến tần Altivar 0.75–2.2kW'],
      ['VW3A7732', '28Ω · 300W · ATV320/340', 'Chuyên tải quán tính băng tải/ly tâm'],
    ],
  ),

  // ================= 023 EMC FILTER =================
  ...family(
    { deviceId: 'emc-filter', brandId: 'siemens', seriesName: '6SL3203 Line Filter', voltage: '3×380–480VAC', protocolOrSignal: 'Lọc nhiễu Class A/B', ipRating: 'IP20', certifications: ['CE', 'EN 61800-3'] },
    [
      ['6SL3203-0BE17-7BA0', 'Class A · 7.7A · 3 pha', 'Lọc EMC footprint gắn sau biến tần V20'],
      ['6SL3203-0BE21-8BA0', 'Class A · 18A · 3 pha', 'Giảm nhiễu dẫn về lưới điện nhà máy'],
    ],
  ),
  ...family(
    { deviceId: 'emc-filter', brandId: 'schneider', seriesName: 'VW3A44 EMC Filter', voltage: '3×380–500VAC', protocolOrSignal: 'Category C1/C2', ipRating: 'IP20', certifications: ['CE', 'EN 61800-3'] },
    [
      ['VW3A4420', 'Cat C2 · 9A · ATV320', 'Cho cáp động cơ dài tới 50m đạt chuẩn CE'],
      ['VW3A4422', 'Cat C2 · 25A · ATV320', 'Bảo vệ nhiễu cho các tín hiệu cảm biến analog lân cận'],
    ],
  ),

  // ================= 024 GEARED MOTOR =================
  ...family(
    { deviceId: 'geared-motor', brandId: 'sew', seriesName: 'DRN.. / R.. / K.. / F..', voltage: '3×230/400VAC', protocolOrSignal: 'IE3 / IE4 · Phanh BE', ipRating: 'IP55', certifications: ['CE', 'UL', 'IE3'] },
    [
      ['R47 DRN80M4', '0.75kW · Trục thẳng Helical', 'Động cơ giảm tốc SEW phổ biến nhất cho băng tải'],
      ['K47 DRN90L4', '1.5kW · Vuông góc Bevel', 'Hiệu suất cao >94%, chịu tải dọc trục lớn'],
      ['F57 DRN100LS4/BE5', '2.2kW · Song song + Phanh BE5', 'Tích hợp phanh điện từ cho ứng dụng nâng hạ'],
      ['MOVIMOT MM15D', '1.5kW · Biến tần gắn thân', 'Phi tập trung IP65, giảm dây động lực trong tủ'],
    ],
  ),
  ...family(
    { deviceId: 'geared-motor', brandId: 'lenze', seriesName: 'g500 Geared Motors', voltage: '3×230/400VAC', protocolOrSignal: 'IE3', ipRating: 'IP55', certifications: ['CE', 'UL'] },
    [
      ['g500-H210 / MHOMA', '1.1kW · Helical IE3', 'Hiệu suất cao cho máy thực phẩm & intralogistics'],
      ['g500-B240 / MHOMA', '2.2kW · Bevel góc vuông', 'Thiết kế gọn nhẹ, mô-men xoắn lớn'],
    ],
  ),

  // ================= 025 ELECTRIC ACTUATOR =================
  ...family(
    { deviceId: 'electric-actuator', brandId: 'festo', seriesName: 'ELGC / EPCO', voltage: '24VDC / 48VDC', protocolOrSignal: 'IO-Link / PROFINET / EtherCAT', ipRating: 'IP40', certifications: ['CE', 'UL'] },
    [
      ['ELGC-BS-45-300', 'Vít me bi · Hành trình 300mm', 'Trục tuyến tính chính xác cao thay thế khí nén'],
      ['ELGC-TB-60-800', 'Dây đai răng · 800mm', 'Chuyển động gắp đặt nhanh (Pick & Place)'],
      ['EPCO-25-100', 'Xy lanh điện 24VDC · 100mm', 'Điều khiển đa vị trí mượt qua bộ CMMT-ST'],
    ],
  ),
  ...family(
    { deviceId: 'electric-actuator', brandId: 'smc', seriesName: 'LEY / LEF Series', voltage: '24VDC', protocolOrSignal: 'IO-Link / EtherNet/IP', ipRating: 'IP20', certifications: ['CE', 'JIS'] },
    [
      ['LEY16B-100', 'Xy lanh điện thân thanh · 100mm', 'Chỉnh lực ép & vị trí chính xác cho lắp ráp điện tử'],
      ['LEFS25A-400', 'Trượt vít me · 400mm', 'Độ lặp lại ±0.02mm, tải ngang tới 30kg'],
    ],
  ),
  ...family(
    { deviceId: 'electric-actuator', brandId: 'bosch-rexroth', seriesName: 'EMC Series', voltage: '400VAC Servo', protocolOrSignal: 'EtherCAT / PROFINET', ipRating: 'IP54', certifications: ['CE', 'UL'], tier: 'Heavy Duty' },
    [
      ['EMC-063-NN-1', 'Lực đẩy tới 15kN · Heavy', 'Thay thế xy lanh thủy lực trong máy ép servo'],
    ],
  ),

  // ================= 026 BLDC DRIVE =================
  ...family(
    { deviceId: 'bldc-drive', brandId: 'oriental-motor', seriesName: 'BLH / BLE2', voltage: '24VDC / 200VAC', protocolOrSignal: 'RS485 Modbus / Analog', ipRating: 'IP65', certifications: ['JIS', 'CE', 'UL'] },
    [
      ['BLHM230K-A', '24VDC · 30W · Nhỏ gọn', 'Dải điều tốc rộng 100–3000 RPM cho băng tải mini'],
      ['BLE2D120-A', '200VAC · 120W · IP65', 'Chống bụi nước, mô-men ổn định không cần bảo trì chổi than'],
      ['BLE2D200-A', '200VAC · 200W · Hộp số', 'Tiết kiệm điện IE4 so với motor AC thường'],
    ],
  ),
  ...family(
    { deviceId: 'bldc-drive', brandId: 'nidec', seriesName: 'Digitax HD', voltage: '24–72VDC / 400VAC', protocolOrSignal: 'EtherCAT / PROFINET', ipRating: 'IP20', certifications: ['CE', 'UL'] },
    [
      ['M750-04200016', 'Dynamic BLDC/Servo Drive', 'Tối ưu cho máy in công nghiệp & dán nhãn'],
    ],
  ),
];
