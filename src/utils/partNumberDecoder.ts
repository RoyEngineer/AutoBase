export interface DecodedSegment {
  token: string;
  label: string;
  meaning: string;
}

export interface DecodedPartNumber {
  code: string;
  family: string;
  brandHint: string;
  summary: string;
  segments: DecodedSegment[];
}

export const SAMPLE_PART_NUMBERS = [
  'A9F74316',
  'LC1D25BD',
  'AF09-30-10-13',
  'ATV320U22N4C',
  'GD200A-015G/018P-4',
  'SV660NS2R8I',
  'MV-CS050-10GM',
  'ER20-1780',
  'LIF240-10B24R2',
  'SUP-LDG-DN50',
  '6ES7214-1AG40-0XB0',
  '3RT2026-1AL20',
  'FX5U-32MT/ES',
  'E2E-X5ME1',
  'SY5120-5LZD-01',
  '4V210-08',
  'NDR-240-24',
];

const SCHNEIDER_COILS: Record<string, string> = {
  B7: 'Cuộn hút 24VAC',
  BD: 'Cuộn hút 24VDC (tích hợp diode)',
  BL: 'Cuộn hút 24VDC dòng thấp (PLC)',
  E7: 'Cuộn hút 48VAC',
  F7: 'Cuộn hút 110VAC',
  M7: 'Cuộn hút 220/230VAC',
  Q7: 'Cuộn hút 380VAC',
};

const SIEMENS_COILS: Record<string, string> = {
  '1BB41': '24VDC · 1NO+1NC',
  '1BB40': '24VDC · Không tiếp điểm phụ gắn sẵn',
  '1AL20': '230VAC · 50/60Hz',
  '1AP00': '230VAC · 50Hz',
  '1AK60': '110VAC · 50Hz',
  '1AF00': '110VAC',
};

export function decodePartNumber(rawCode: string): DecodedPartNumber | null {
  const code = String(rawCode || '').trim().toUpperCase();
  if (!code) return null;

  // 1. Schneider Acti9 iC60N/iC60H MCB (e.g. A9F74316, A9F84110)
  let m = /^(A9F)([78])(\d)(\d)(\d{2})$/.exec(code);
  if (m) {
    const [, prefix, breaking, curveDigit, poles, amps] = m;
    const cap = breaking === '7' ? '6kA (iC60N)' : '10kA (iC60H)';
    const curve = curveDigit === '3' ? 'Curve B' : curveDigit === '4' ? 'Curve C' : curveDigit === '5' ? 'Curve D' : `Mã đường cong ${curveDigit}`;
    return {
      code,
      family: 'Acti9 iC60 MCB',
      brandHint: 'Schneider Electric',
      summary: `MCB tép ${poles}P, dòng ${Number(amps)}A, ${curve}, dòng cắt ${cap}.`,
      segments: [
        { token: prefix, label: 'Dòng SP', meaning: 'Acti9 Aptomat tép (MCB)' },
        { token: breaking, label: 'Dòng cắt', meaning: cap },
        { token: curveDigit, label: 'Đặc tuyến', meaning: curve },
        { token: poles, label: 'Số cực', meaning: `${poles} cực (${poles}P)` },
        { token: amps, label: 'Dòng In', meaning: `${Number(amps)} A định mức` },
      ],
    };
  }

  // 2. Schneider TeSys Deca Contactor (e.g. LC1D25BD, LC1D09M7, LC1D65AM7)
  m = /^(LC1D)(\d{2,3})(A)?(B7|BD|BL|E7|F7|M7|Q7)?$/.exec(code);
  if (m) {
    const [, prefix, amps, everlink, coil] = m;
    const coilText = coil ? SCHNEIDER_COILS[coil] || coil : 'Tùy chọn mã cuộn hút';
    return {
      code,
      family: 'TeSys Deca Contactor',
      brandHint: 'Schneider Electric',
      summary: `Contactor 3P dòng ${Number(amps)}A (AC-3)${everlink ? ', kẹp EverLink' : ''}, ${coilText}.`,
      segments: [
        { token: prefix, label: 'Dòng SP', meaning: 'Contactor 3 pha TeSys D' },
        { token: amps, label: 'Dòng AC-3', meaning: `${Number(amps)} A định mức` },
        ...(everlink ? [{ token: everlink, label: 'Thế hệ', meaning: 'Khung EverLink chống lỏng cáp' }] : []),
        ...(coil ? [{ token: coil, label: 'Cuộn hút', meaning: coilText }] : []),
      ],
    };
  }

  // 3. Schneider GV2/GV3 MPCB (e.g. GV2ME14, GV3P40)
  m = /^(GV[23])(ME|P)(\d{2})$/.exec(code);
  if (m) {
    const [, frame, act, rangeCode] = m;
    const ranges: Record<string, string> = {
      '07': '1.6–2.5A (~0.75kW)',
      '08': '2.5–4A (~1.5kW)',
      '10': '4–6.3A (~2.2kW)',
      '14': '6–10A (~4kW)',
      '16': '9–14A (~5.5kW)',
      '20': '13–18A (~7.5kW)',
      '40': '30–40A (~18.5kW)',
      '65': '48–65A (~30kW)',
    };
    return {
      code,
      family: 'TeSys GV MPCB',
      brandHint: 'Schneider Electric',
      summary: `MPCB bảo vệ động cơ khung ${frame}, thao tác ${act === 'ME' ? 'nút nhấn' : 'núm xoay'}, dải ${ranges[rangeCode] || `mã ${rangeCode}`}.`,
      segments: [
        { token: frame, label: 'Khung', meaning: frame === 'GV2' ? 'Khung nhỏ tới 32A' : 'Khung trung tới 65A' },
        { token: act, label: 'Thao tác', meaning: act === 'ME' ? 'Nút nhấn Start/Stop' : 'Núm xoay (dòng cắt cao)' },
        { token: rangeCode, label: 'Dải chỉnh', meaning: ranges[rangeCode] || `Mã dải ${rangeCode}` },
      ],
    };
  }

  // 4. Schneider Altivar VFD (e.g. ATV320U22N4C, ATV630D15N4, ATV930D30N4)
  m = /^(ATV\d{3})([UD])(\d{2,3})(N4|M2|M3)(C|B)?$/.exec(code);
  if (m) {
    const [, series, scale, pwr, volt, form] = m;
    const kw = scale === 'U' ? Number(pwr) / 10 : Number(pwr);
    const vText = volt === 'N4' ? '3×380–500VAC' : volt === 'M2' ? '1×200–240VAC' : '3×200–240VAC';
    return {
      code,
      family: `Altivar ${series}`,
      brandHint: 'Schneider Electric',
      summary: `Biến tần ${series} công suất ${kw}kW, nguồn ${vText}${form === 'C' ? ', vỏ Compact' : form === 'B' ? ', dạng sách Book' : ''}.`,
      segments: [
        { token: series, label: 'Dòng biến tần', meaning: series === 'ATV320' ? 'Máy chế tạo (Compact/Book)' : series === 'ATV630' ? 'Bơm & Quạt (Process)' : 'Tải nặng (Heavy Duty)' },
        { token: `${scale}${pwr}`, label: 'Công suất', meaning: `${kw} kW định mức` },
        { token: volt, label: 'Điện áp', meaning: vText },
        ...(form ? [{ token: form, label: 'Kiểu dáng', meaning: form === 'C' ? 'Compact tiêu chuẩn' : 'Book mỏng ghép sát' }] : []),
      ],
    };
  }

  // 5. Siemens S7-1200 / S7-1500 / ET200SP (e.g. 6ES7214-1AG40-0XB0, 6ES7515-2AN03-0AB0)
  m = /^(6ES7)(\d)(\d{2})-(\d[A-Z]{2}\d{2})-(\d[A-Z]{2}\d)$/.exec(code);
  if (m) {
    const [, root, fam, model, hw, suffix] = m;
    const famMap: Record<string, string> = {
      '2': 'SIMATIC S7-1200',
      '5': 'SIMATIC S7-1500',
      '1': 'SIMATIC ET 200SP / Distributed I/O',
      '3': 'SIMATIC S7-300',
    };
    const famName = famMap[fam] || `SIMATIC Family ${fam}`;
    return {
      code,
      family: famName,
      brandHint: 'Siemens',
      summary: `Mã đặt hàng ${famName}, phân nhánh ${model}, biến thể I/O-nguồn ${hw}.`,
      segments: [
        { token: root, label: 'Nhóm Siemens', meaning: 'SIMATIC Programmable Logic Controller' },
        { token: fam, label: 'Hệ PLC', meaning: famName },
        { token: model, label: 'Mã CPU/Module', meaning: `Biến thể ${fam}${model}` },
        { token: hw, label: 'Cấu hình HW', meaning: hw.includes('AG') ? 'DC/DC/DC' : hw.includes('HG') ? 'DC/DC/RLY' : hw.includes('AF') ? 'Fail-safe (F-CPU)' : `Cấu hình ${hw}` },
        { token: suffix, label: 'Đóng gói', meaning: suffix.startsWith('0X') ? 'CPU tích hợp chuẩn' : 'Module/Thế hệ tiêu chuẩn' },
      ],
    };
  }

  // 6. Siemens SIRIUS Contactor (e.g. 3RT2026-1AL20, 3RT2015-1BB41)
  m = /^(3RT2)(\d{3})-(\w+)$/.exec(code);
  if (m) {
    const [, prefix, size, tail] = m;
    const frameMap: Record<string, string> = {
      '015': 'Khung S00 · 7A (3kW)',
      '017': 'Khung S00 · 12A (5.5kW)',
      '024': 'Khung S0 · 12–16A',
      '026': 'Khung S0 · 25A (11kW)',
      '035': 'Khung S2 · 40A (18.5kW)',
      '038': 'Khung S2 · 80A (37kW)',
    };
    return {
      code,
      family: 'SIRIUS 3RT2 Contactor',
      brandHint: 'Siemens',
      summary: `Contactor Siemens ${frameMap[size] || size}, ${SIEMENS_COILS[tail] || `mã cuộn ${tail}`}.`,
      segments: [
        { token: prefix, label: 'Dòng SP', meaning: 'SIRIUS 3RT2 thế hệ mới' },
        { token: size, label: 'Khung & Dòng', meaning: frameMap[size] || `Mã dòng ${size}` },
        { token: tail, label: 'Cuộn & Phụ', meaning: SIEMENS_COILS[tail] || `Biến thể đấu nối/coil ${tail}` },
      ],
    };
  }

  // 7. Mitsubishi FX5U / FX5UC (e.g. FX5U-32MT/ES, FX5U-32MR/ES, FX5UC-32MT/D)
  m = /^(FX5UC?)-(\d{2,3})(M[TR])\/(ES|ESS|D|DS)$/.exec(code);
  if (m) {
    const [, series, io, out, pwr] = m;
    return {
      code,
      family: `MELSEC iQ-F ${series}`,
      brandHint: 'Mitsubishi Electric',
      summary: `PLC ${series} ${io} I/O, ngõ ra ${out === 'MT' ? 'Transistor' : 'Relay'}, ${pwr === 'ES' ? 'nguồn 100–240VAC, Sink' : pwr === 'ESS' ? 'nguồn AC, Source' : 'nguồn 24VDC'}.`,
      segments: [
        { token: series, label: 'Dòng PLC', meaning: series === 'FX5UC' ? 'FX5U siêu mỏng giắc MIL' : 'FX5U chuẩn đấu vít' },
        { token: io, label: 'Số I/O', meaning: `Tổng ${io} chân DI + DO` },
        { token: out, label: 'Ngõ ra', meaning: out === 'MT' ? 'Transistor (phát xung servo)' : 'Relay tiếp điểm khô' },
        { token: pwr, label: 'Nguồn / Kiểu', meaning: pwr === 'ES' ? '100–240VAC · Sink (NPN)' : pwr === 'ESS' ? '100–240VAC · Source (PNP)' : '24VDC' },
      ],
    };
  }

  // 8. ABB S200 MCB (e.g. S201-C16, S203-D20)
  m = /^(S20)([1234])-([BCD])(\d{1,2})$/.exec(code);
  if (m) {
    const [, series, poles, curve, amps] = m;
    return {
      code,
      family: 'System pro M S200',
      brandHint: 'ABB',
      summary: `MCB ABB ${poles}P, đường cong ${curve}, dòng ${amps}A.`,
      segments: [
        { token: series, label: 'Dòng SP', meaning: 'ABB System pro M S200 (6kA)' },
        { token: poles, label: 'Số cực', meaning: `${poles} cực (${poles}P)` },
        { token: curve, label: 'Đặc tuyến', meaning: curve === 'C' ? 'Tải hỗn hợp / động cơ nhẹ' : curve === 'D' ? 'Dòng khởi động lớn' : 'Tải thuần trở' },
        { token: amps, label: 'Dòng In', meaning: `${amps} A định mức` },
      ],
    };
  }

  // 9. Omron E2E inductive sensor (e.g. E2E-X5ME1, E2E-X10MF1)
  m = /^(E2E)-X(\d+)(M)?([EFD])(\d)$/.exec(code);
  if (m) {
    const [, series, dist, shield, outType, contact] = m;
    const outMap: Record<string, string> = {
      E: '3 dây NPN (Sink)',
      F: '3 dây PNP (Source)',
      D: '2 dây DC',
    };
    return {
      code,
      family: 'E2E Inductive Sensor',
      brandHint: 'Omron',
      summary: `Cảm biến tiệm cận Omron tầm ${dist}mm, ${outMap[outType] || outType}, tiếp điểm ${contact === '1' ? 'NO' : 'NC'}.`,
      segments: [
        { token: series, label: 'Dòng CB', meaning: 'Tiệm cận kim loại hình trụ Omron' },
        { token: `X${dist}`, label: 'Tầm đo', meaning: `Khoảng cách phát hiện ${dist} mm` },
        ...(shield ? [{ token: shield, label: 'Kiểu thân', meaning: 'Thân ren kim loại tiêu chuẩn' }] : []),
        { token: outType, label: 'Ngõ ra', meaning: outMap[outType] || outType },
        { token: contact, label: 'Trạng thái', meaning: contact === '1' ? 'Thường mở (NO)' : 'Thường đóng (NC)' },
      ],
    };
  }

  // 10. SMC SY5120 / SY5220 / SY5320 / SY7120 (e.g. SY5120-5LZD-01)
  m = /^(SY[357])([12345])(20)-(\d)([A-Z]+)(?:-([A-Z0-9]+))?$/.exec(code);
  if (m) {
    const [, size, act, base, volt, opt, port] = m;
    const actMap: Record<string, string> = {
      '1': '5/2 đơn (1 cuộn hút)',
      '2': '5/2 đôi (2 cuộn hút, nhớ trạng thái)',
      '3': '5/3 tâm đóng (Closed center)',
      '4': '5/3 tâm xả (Exhaust center)',
      '5': '5/3 tâm cấp áp (Pressure center)',
    };
    return {
      code,
      family: `SMC ${size}000 Series`,
      brandHint: 'SMC Corporation',
      summary: `Van khí nén ${actMap[act] || act}, ${volt === '5' ? '24VDC' : volt === '6' ? '12VDC' : `Mã áp ${volt}`}${port ? `, cổng ${port}` : ''}.`,
      segments: [
        { token: `${size}000`, label: 'Cỡ thân', meaning: size === '3' ? 'Nhỏ gọn (lưu lượng nhỏ)' : size === '5' ? 'Tiêu chuẩn phổ biến nhất' : 'Lưu lượng lớn' },
        { token: act, label: 'Chức năng', meaning: actMap[act] || act },
        { token: base, label: 'Gắn đế', meaning: 'Đế thân rời (Body ported)' },
        { token: volt, label: 'Điện áp coil', meaning: volt === '5' ? '24VDC' : volt === '6' ? '12VDC' : `Mã ${volt}` },
        { token: opt, label: 'Đèn & Giắc', meaning: opt.includes('L') ? 'Có đèn LED + dập xung + giắc cắm' : opt },
        ...(port ? [{ token: port, label: 'Cỡ ren/ống', meaning: port === '01' ? 'Ren 1/8" (PT/G)' : port === '02' ? 'Ren 1/4"' : `Đầu nối nhanh ${port}` }] : []),
      ],
    };
  }

  // 11. AirTAC 4V210-08 / 4V220-08 / 4V230C-08 / 4V310-10
  m = /^(4V)([234])([123])0([CE])?-(\d{2})/.exec(code);
  if (m) {
    const [, series, size, pos, center, port] = m;
    const portText = port === '08' ? 'Ren 1/4"' : port === '10' ? 'Ren 3/8"' : port === '06' ? 'Ren 1/8"' : port;
    return {
      code,
      family: 'AirTAC 4V Valve',
      brandHint: 'AirTAC',
      summary: `Van khí nén 5 cửa ${pos === '1' ? '2 vị trí đơn' : pos === '2' ? '2 vị trí đôi' : '3 vị trí'}, ${portText}.`,
      segments: [
        { token: series, label: 'Dòng van', meaning: 'Van điện từ 5 cửa thông dụng' },
        { token: size, label: 'Cỡ khung', meaning: `Khung 4V${size}00` },
        { token: `${pos}0`, label: 'Cơ cấu', meaning: pos === '1' ? '1 cuộn hút (tự hồi lò xo)' : pos === '2' ? '2 cuộn hút (nhớ trạng thái)' : '5/3 hai cuộn hút' },
        ...(center ? [{ token: center, label: 'Tâm van', meaning: center === 'C' ? 'Tâm đóng (Closed)' : 'Tâm xả (Exhaust)' }] : []),
        { token: port, label: 'Cỡ ren', meaning: portText },
      ],
    };
  }

  // 12. Mean Well DIN-Rail PSU (e.g. NDR-240-24, HDR-60-24, SDR-240-24, TDR-960-24)
  m = /^(HDR|NDR|SDR|TDR)-(\d+)-(\d+)$/.exec(code);
  if (m) {
    const [, series, watts, volts] = m;
    const amps = (Number(watts) / Number(volts)).toFixed(1).replace(/\.0$/, '');
    const tierMap: Record<string, string> = {
      HDR: 'Vỏ nhựa siêu mỏng (Step shape)',
      NDR: 'Vỏ kim loại kinh tế tiêu chuẩn',
      SDR: 'Cao cấp (150% Peak + DC OK)',
      TDR: 'Nguồn 3 pha công suất lớn',
    };
    return {
      code,
      family: `Mean Well ${series}`,
      brandHint: 'Mean Well',
      summary: `Nguồn DIN-rail ${watts}W, ngõ ra ${volts}VDC / ${amps}A (${tierMap[series]}).`,
      segments: [
        { token: series, label: 'Dòng nguồn', meaning: tierMap[series] },
        { token: watts, label: 'Công suất', meaning: `${watts} W` },
        { token: volts, label: 'Ngõ ra', meaning: `${volts} VDC (~${amps} A)` },
      ],
    };
  }

  // 13. Universal Robots (UR3e..UR30)
  m = /^(UR)(\d{1,2})(E)?$/.exec(code);
  if (m) {
    const [, prefix, kg, eGen] = m;
    return {
      code,
      family: 'Universal Robots Cobot',
      brandHint: 'Universal Robots',
      summary: `Robot cộng tác tải trọng ~${kg}kg${eGen ? ', thế hệ e-Series có cảm biến lực cổ tay' : ''}.`,
      segments: [
        { token: prefix, label: 'Dòng', meaning: 'Universal Robots (Đan Mạch)' },
        { token: kg, label: 'Tải trọng', meaning: `Payload ~${kg} kg` },
        ...(eGen ? [{ token: eGen, label: 'Thế hệ', meaning: 'e-Series (Force/Torque tích hợp)' }] : []),
      ],
    };
  }

  // 14. Generic Omron MY relay (MY2N-GS, MY4N-GS)
  m = /^(MY)([24])(N)(?:-([A-Z]+))?/.exec(code);
  if (m) {
    const [, series, poles, led, opt] = m;
    return {
      code,
      family: 'Omron MY Relay',
      brandHint: 'Omron',
      summary: `Rơ-le kiếng ${poles} cặp tiếp điểm (${poles === '2' ? '8 chân' : '14 chân'}), có đèn LED chỉ thị.`,
      segments: [
        { token: series, label: 'Dòng SP', meaning: 'Rơ-le trung gian cắm đế phổ thông' },
        { token: poles, label: 'Số tiếp điểm', meaning: `${poles}CO (${poles === '2' ? 'DPDT · 8 chân' : '4PDT · 14 chân'})` },
        { token: led, label: 'Đèn báo', meaning: 'Có đèn LED chỉ thị cuộn hút' },
        ...(opt ? [{ token: opt, label: 'Tiêu chuẩn', meaning: opt === 'GS' ? 'Thế hệ mới toàn cầu' : opt }] : []),
      ],
    };
  }

  // 15. ABB AF Contactor (e.g. AF09-30-10-13, AF16-30-10-11, AF26-30-00-13)
  m = /^(AF)(\d{2,3})-(\d{2})-(\d{2})-(\d{2})$/.exec(code);
  if (m) {
    const [, prefix, amps, mainPoles, aux, coil] = m;
    const poleMap: Record<string, string> = {
      '30': '3 cực chính thường mở (3NO)',
      '40': '4 cực chính thường mở (4NO)',
      '22': '4 cực (2NO + 2NC)',
    };
    const auxMap: Record<string, string> = {
      '00': 'Không có tiếp điểm phụ gắn sẵn',
      '10': '1NO gắn sẵn',
      '01': '1NC gắn sẵn',
      '11': '1NO + 1NC gắn sẵn',
      '22': '2NO + 2NC gắn sẵn',
    };
    const coilMap: Record<string, string> = {
      '11': '24–60VAC / 20–60VDC',
      '12': '48–130VAC/DC',
      '13': '100–250VAC/DC (Wide Coil)',
      '14': '250–500VAC/DC',
    };
    const auxText = auxMap[aux] || `Mã tiếp điểm phụ ${aux}`;
    const coilText = coilMap[coil] || `Mã cuộn hút ${coil}`;
    return {
      code,
      family: 'ABB AF Contactor',
      brandHint: 'ABB',
      summary: `Contactor ABB dòng AF ${Number(amps)}A (AC-3), ${poleMap[mainPoles] || mainPoles}, ${auxText}, cuộn ${coilText}.`,
      segments: [
        { token: prefix, label: 'Dòng SP', meaning: 'Contactor ABB dòng AF (cuộn hút điện tử dải rộng)' },
        { token: amps, label: 'Dòng AC-3', meaning: `${Number(amps)} A định mức` },
        { token: mainPoles, label: 'Cực chính', meaning: poleMap[mainPoles] || `Cấu hình ${mainPoles}` },
        { token: aux, label: 'Tiếp điểm phụ', meaning: auxText },
        { token: coil, label: 'Cuộn hút', meaning: coilText },
      ],
    };
  }

  // 16. Mitsubishi MS-T Contactor (e.g. S-T10, S-T21, S-T50)
  m = /^(S-T)(\d{2,3})$/.exec(code);
  if (m) {
    const [, prefix, frame] = m;
    const frameMap: Record<string, string> = {
      '10': '9A (4kW)',
      '12': '12A (5.5kW)',
      '20': '20–21A (11kW)',
      '21': '20–21A (11kW)',
      '35': '35A (18.5kW)',
      '50': '50A (22kW)',
    };
    const frameText = frameMap[frame] || `Khung ${frame}`;
    return {
      code,
      family: 'Mitsubishi MS-T Contactor',
      brandHint: 'Mitsubishi Electric',
      summary: `Contactor Mitsubishi MS-T thế hệ mới, ${frameText}.`,
      segments: [
        { token: prefix, label: 'Dòng SP', meaning: 'Contactor Mitsubishi MS-T thế hệ mới' },
        { token: frame, label: 'Khung & Dòng', meaning: frameText },
      ],
    };
  }

  // 17. CHINT NXC Contactor (e.g. NXC-09, NXC-25, NXC-50)
  m = /^(NXC)-(\d{2,3})$/.exec(code);
  if (m) {
    const [, prefix, amps] = m;
    return {
      code,
      family: 'CHINT NXC Contactor',
      brandHint: 'CHINT Electric',
      summary: `Contactor 3 pha CHINT NXC dòng định mức ${Number(amps)}A (AC-3).`,
      segments: [
        { token: prefix, label: 'Dòng SP', meaning: 'Contactor 3 pha CHINT thế hệ mới' },
        { token: amps, label: 'Dòng AC-3', meaning: `${Number(amps)} A định mức` },
      ],
    };
  }

  // 18. LS Electric Metasol MC Contactor (e.g. MC-9b, MC-22b, MC-40a)
  m = /^(MC)-(\d{1,3})([AB])?$/.exec(code);
  if (m) {
    const [, prefix, amps, frame] = m;
    return {
      code,
      family: 'LS Metasol MC Contactor',
      brandHint: 'LS Electric',
      summary: `Contactor LS Electric Metasol dòng ${Number(amps)}A (AC-3)${frame ? `, khung ${frame}` : ''}.`,
      segments: [
        { token: prefix, label: 'Dòng SP', meaning: 'Contactor LS Electric Metasol' },
        { token: amps, label: 'Dòng AC-3', meaning: `${Number(amps)} A định mức` },
        ...(frame ? [{ token: frame, label: 'Khung', meaning: `Khung kích thước ${frame}` }] : []),
      ],
    };
  }

  // 19. INVT Goodrive VFD (e.g. GD20-0R7G-S2, GD200A-5R5G/7R5P-4, GD200A-015G/018P-4, GD350A-011G-4)
  m = /^(GD(?:20|200A|350A))-(\d+R\d+|\d+)G(?:\/(\d+R\d+|\d+)P)?-(S2|2|4)$/.exec(code);
  if (m) {
    const [, series, gRaw, pRaw, volt] = m;
    const parseKw = (raw: string) => {
      if (raw.includes('R')) {
        const val = Number(raw.replace('R', '.'));
        return val === 0.7 ? '0.75' : String(val);
      }
      return String(Number(raw));
    };
    const gKw = parseKw(gRaw);
    const pKw = pRaw ? parseKw(pRaw) : '';
    const vMap: Record<string, string> = {
      S2: '1 pha 220VAC',
      '2': '3 pha 220VAC',
      '4': '3 pha 380–440VAC',
    };
    return {
      code,
      family: `INVT ${series} VFD`,
      brandHint: 'INVT Electric',
      summary: `Biến tần INVT ${series} tải nặng ${gKw}kW (G)${pKw ? ` / tải bơm quạt ${pKw}kW (P)` : ''}, nguồn ${vMap[volt]}.`,
      segments: [
        { token: series, label: 'Dòng biến tần', meaning: series === 'GD20' ? 'Biến tần đa năng cỡ nhỏ (Vector hở)' : series === 'GD200A' ? 'Biến tần công nghiệp thông dụng' : 'Biến tần hiệu suất cao (IM/PM, STO)' },
        { token: `${gRaw}G`, label: 'Tải nặng (G)', meaning: `${gKw} kW mô-men không đổi` },
        ...(pRaw ? [{ token: `${pRaw}P`, label: 'Tải nhẹ (P)', meaning: `${pKw} kW bơm / quạt` }] : []),
        { token: volt, label: 'Cấp điện áp', meaning: vMap[volt] },
      ],
    };
  }

  // 20. Inovance MD VFD (e.g. MD200T1.5B, MD290T5.5G/7.5PB, MD310T1.5B, MD500T7.5GB, MD520T11GB)
  m = /^(MD(?:200|290|310|500|520))([ST])(\d+(?:\.\d+)?)(G)?(?:\/(\d+(?:\.\d+)?)P)?(B)?$/.exec(code);
  if (m) {
    const [, series, phase, kw, gFlag, pKw, brake] = m;
    const phaseText = phase === 'S' ? '1 pha 220VAC' : '3 pha 380–480VAC';
    return {
      code,
      family: `Inovance ${series} VFD`,
      brandHint: 'Inovance Technology',
      summary: `Biến tần Inovance ${series} ${kw}kW${gFlag ? ' tải nặng (G)' : ''}${pKw ? ` / ${pKw}kW bơm quạt (P)` : ''}, nguồn ${phaseText}${brake ? ', tích hợp bộ phanh B' : ''}.`,
      segments: [
        { token: series, label: 'Dòng biến tần', meaning: series === 'MD200' ? 'Compact kinh tế' : series === 'MD290' ? 'V/F đa năng công nghiệp' : series === 'MD310' ? 'Dạng sách siêu nhỏ gọn' : series === 'MD500' ? 'Vector cao cấp' : 'Thế hệ mới (STO kép, đa mạng)' },
        { token: phase, label: 'Pha nguồn', meaning: phaseText },
        { token: `${kw}${gFlag || ''}`, label: 'Công suất', meaning: `${kw} kW${gFlag ? ' tải nặng (G)' : ''}` },
        ...(pKw ? [{ token: `${pKw}P`, label: 'Tải bơm/quạt', meaning: `${pKw} kW (P-rating)` }] : []),
        ...(brake ? [{ token: brake, label: 'Phanh động năng', meaning: 'Tích hợp sẵn Braking Unit (nối điện trở xả)' }] : []),
      ],
    };
  }

  // 21. Inovance SV660 / SV630 Servo (e.g. SV660NS2R8I, SV660NT8R4I, SV630PS2R8I)
  m = /^(SV6[36]0)([NPFC])([ST])(\d+R\d+)([A-Z])?$/.exec(code);
  if (m) {
    const [, series, proto, volt, ampRaw, tail] = m;
    const amps = ampRaw.replace('R', '.');
    const protoMap: Record<string, string> = {
      N: 'EtherCAT (CoE)',
      P: 'Pulse / Step-Dir',
      F: 'PROFINET',
      C: 'CANopen',
    };
    const pwrHint = ampRaw === '1R6' ? '~200W' : ampRaw === '2R8' ? '~400W' : ampRaw === '5R5' ? '~750W' : ampRaw === '8R4' ? '~2.0kW' : `${amps}A`;
    return {
      code,
      family: `Inovance ${series} Servo`,
      brandHint: 'Inovance Technology',
      summary: `Servo Drive ${series} dòng ${amps}A (${pwrHint}), giao thức ${protoMap[proto]}, nguồn ${volt === 'S' ? '220VAC' : '380VAC'}.`,
      segments: [
        { token: series, label: 'Dòng Servo', meaning: series === 'SV660' ? 'Servo băng thông cao (3.1kHz, 23-bit)' : 'Servo phổ thông hiệu năng cao' },
        { token: proto, label: 'Giao thức', meaning: protoMap[proto] },
        { token: volt, label: 'Nguồn cấp', meaning: volt === 'S' ? '200–240VAC' : '3×380–480VAC' },
        { token: ampRaw, label: 'Dòng định mức', meaning: `${amps} A (${pwrHint})` },
        ...(tail ? [{ token: tail, label: 'Phiên bản', meaning: tail === 'I' ? 'Bản tiêu chuẩn quốc tế' : `Mã ${tail}` }] : []),
      ],
    };
  }

  // 22. Xinje XD / XL PLC (e.g. XD3-32T-E, XD5-32T4-E, XD5E-32T4-E, XDH-60T4-E, XL5E-32T)
  m = /^(XD[35H]E?|XL5E?)-(\d{2})(RT|T|R)(\d)?(?:-([EC]))?$/.exec(code);
  if (m) {
    const [, series, io, out, axes, pwr] = m;
    const outMap: Record<string, string> = {
      T: 'Transistor (phát xung)',
      R: 'Relay tiếp điểm khô',
      RT: 'Hỗn hợp Relay + Transistor',
    };
    return {
      code,
      family: `Xinje ${series} PLC`,
      brandHint: 'Xinje Electric',
      summary: `PLC Xinje ${series} ${io} I/O, ngõ ra ${outMap[out]}${axes ? `, ${axes} trục xung` : ''}${pwr ? `, nguồn ${pwr === 'E' ? '220VAC' : '24VDC'}` : ''}.`,
      segments: [
        { token: series, label: 'Dòng PLC', meaning: series.includes('H') ? 'Motion PLC hỗ trợ EtherCAT' : series.includes('E') ? 'Tích hợp sẵn cổng Ethernet' : series.startsWith('XL') ? 'Dạng thẻ mỏng (Slim)' : 'PLC nhỏ gọn đa năng' },
        { token: io, label: 'Số I/O', meaning: `Tổng ${io} chân DI + DO` },
        { token: out, label: 'Kiểu ngõ ra', meaning: outMap[out] },
        ...(axes ? [{ token: axes, label: 'Trục xung', meaning: `Hỗ trợ ${axes} trục phát xung độc lập` }] : []),
        ...(pwr ? [{ token: pwr, label: 'Nguồn cấp', meaning: pwr === 'E' ? '100–240VAC' : '24VDC' }] : []),
      ],
    };
  }

  // 23. Leadshine Stepper & EL7/EL8 Servo (e.g. DM542, DM860H, CL57T, HBS86H, EL7-EC400F, EL8-EC1500F)
  m = /^(DM|CL|HBS)(\d{2,3})([TH])?$/.exec(code);
  if (m) {
    const [, series, rating, suf] = m;
    const famDesc =
      series === 'DM'
        ? 'Driver động cơ bước vòng hở (Open-loop Digital)'
        : 'Driver bước vòng kín chống mất bước (Closed-loop Step-Servo)';
    return {
      code,
      family: `Leadshine ${series}`,
      brandHint: 'Leadshine Technology',
      summary: `${famDesc} mã ${rating}${suf ? ` (${suf})` : ''}.`,
      segments: [
        { token: series, label: 'Dòng Driver', meaning: famDesc },
        { token: rating, label: 'Cỡ / Áp / Dòng', meaning: series === 'DM' ? `Phân khúc điện áp & dòng ${rating}` : `Cỡ khung motor Nema ${rating === '57' ? '23/24' : '34'}` },
        ...(suf ? [{ token: suf, label: 'Biến thể', meaning: suf === 'H' ? 'Bản điện áp cao (AC/DC)' : 'Bản chuẩn công nghiệp' }] : []),
      ],
    };
  }
  m = /^(EL[78])-(EC)(\d{3,4})([A-Z])?$/.exec(code);
  if (m) {
    const [, series, proto, watts, suf] = m;
    return {
      code,
      family: `Leadshine ${series} Servo`,
      brandHint: 'Leadshine Technology',
      summary: `Servo AC Leadshine ${series} công suất ${watts}W, giao thức EtherCAT.`,
      segments: [
        { token: series, label: 'Dòng Servo', meaning: series === 'EL8' ? 'Flagship băng thông siêu cao' : 'Servo EtherCAT công nghiệp' },
        { token: proto, label: 'Giao thức', meaning: 'EtherCAT (CoE)' },
        { token: watts, label: 'Công suất', meaning: `${watts} W định mức` },
        ...(suf ? [{ token: suf, label: 'Tùy chọn', meaning: suf === 'F' ? 'Encoder tuyệt đối + STO' : `Biến thể ${suf}` }] : []),
      ],
    };
  }

  // 24. Hikrobot Vision Camera & Code Reader (e.g. MV-CS050-10GM, MV-CA016-10GM, MV-CU120-10GM, MV-SC2005M, MV-ID3016M)
  m = /^MV-(CS|CA|CU)(\d{3})-(\d{2})(GM|GC|UM|UC)$/.exec(code);
  if (m) {
    const [, series, resRaw, gen, iface] = m;
    const mp = (Number(resRaw) / 10).toFixed(1).replace(/\.0$/, '');
    const ifMap: Record<string, string> = {
      GM: 'GigE Vision · Đơn sắc (Mono)',
      GC: 'GigE Vision · Màu (Color)',
      UM: 'USB3 Vision · Đơn sắc (Mono)',
      UC: 'USB3 Vision · Màu (Color)',
    };
    return {
      code,
      family: `Hikrobot ${series} Camera`,
      brandHint: 'Hikrobot',
      summary: `Camera công nghiệp Hikrobot dòng ${series}, độ phân giải ${mp}MP, chuẩn ${ifMap[iface]}.`,
      segments: [
        { token: series, label: 'Dòng camera', meaning: series === 'CS' ? 'Second-Gen Area Scan (hiệu năng cao)' : series === 'CA' ? 'Area Scan tiêu chuẩn' : 'USB3 / High-Res Area Scan' },
        { token: resRaw, label: 'Độ phân giải', meaning: `${mp} Megapixel` },
        { token: gen, label: 'Phiên bản', meaning: `Cảm biến / Thế hệ ${gen}` },
        { token: iface, label: 'Giao tiếp & Cảm biến', meaning: ifMap[iface] },
      ],
    };
  }
  m = /^MV-(SC|ID)(\d{4})(M|C)$/.exec(code);
  if (m) {
    const [, series, modelNum, mono] = m;
    const familyName = series === 'SC' ? 'Smart Camera AI' : 'Code Reader (Barcode/DPM)';
    const resHint = modelNum === '3016' ? 'ID3000 · 1.6MP' : modelNum === '5050' ? 'ID5000 · 5.0MP' : `Mã ${modelNum}`;
    return {
      code,
      family: `Hikrobot ${series} ${familyName}`,
      brandHint: 'Hikrobot',
      summary: `${familyName} Hikrobot ${resHint}, cảm biến ${mono === 'M' ? 'Mono' : 'Color'}.`,
      segments: [
        { token: series, label: 'Loại thiết bị', meaning: series === 'SC' ? 'Smart Camera tích hợp AI' : 'Đầu đọc mã vạch / DPM công nghiệp' },
        { token: modelNum, label: 'Dòng & Phân giải', meaning: resHint },
        { token: mono, label: 'Cảm biến', meaning: mono === 'M' ? 'Đơn sắc (Mono)' : 'Màu (Color)' },
      ],
    };
  }

  // 25. Estun Industrial Robot (e.g. ER8-1450-HW, ER20-1780, ER50B-2100, ER3-400-SR, ER3-1100-PD)
  m = /^ER(\d{1,3})([A-Z])?-(\d{3,4})(?:-(HW|SR|PD))?$/.exec(code);
  if (m) {
    const [, kg, rev, reach, varCode] = m;
    const varMap: Record<string, string> = {
      HW: 'Hollow Wrist (cổ tay rỗng chuyên hàn hồ quang)',
      SR: 'Robot SCARA 4 trục tốc độ cao',
      PD: 'Robot Delta (nhện) song song',
    };
    const kind = varCode ? varMap[varCode] : 'Robot công nghiệp 6 trục (Articulated)';
    return {
      code,
      family: `Estun ${varCode === 'SR' ? 'SCARA' : varCode === 'PD' ? 'Delta' : '6-Axis'} Robot`,
      brandHint: 'Estun Automation',
      summary: `${kind} tải trọng ${kg}kg, tầm với ${reach}mm.`,
      segments: [
        { token: 'ER', label: 'Hãng / Dòng', meaning: 'Estun Industrial Robot' },
        { token: `${kg}${rev || ''}`, label: 'Tải trọng', meaning: `Payload ${kg} kg${rev ? ` (biến thể ${rev})` : ''}` },
        { token: reach, label: 'Tầm với', meaning: `${reach} mm` },
        ...(varCode ? [{ token: varCode, label: 'Cấu hình', meaning: varMap[varCode] }] : []),
      ],
    };
  }

  // 26. Dobot CR Cobot (e.g. CR3A, CR5A, CR10A, CR16A, CR20A)
  m = /^(CR)(\d{1,2})(A)?$/.exec(code);
  if (m) {
    const [, prefix, kg, gen] = m;
    return {
      code,
      family: 'Dobot CRA Cobot',
      brandHint: 'Dobot Robotics',
      summary: `Cobot 6 trục Dobot tải trọng ${kg}kg${gen ? ', thế hệ A (CRA hiệu suất cao)' : ''}.`,
      segments: [
        { token: prefix, label: 'Dòng SP', meaning: 'Dobot Collaborative Robot (ISO/TS 15066)' },
        { token: kg, label: 'Tải trọng', meaning: `Payload ${kg} kg` },
        ...(gen ? [{ token: gen, label: 'Thế hệ', meaning: 'CRA nâng cấp tốc độ & độ lặp ±0.02mm' }] : []),
      ],
    };
  }

  // 27. JAKA & AUBO Cobot (e.g. JAKA Zu 7, JAKA Pro 12, AUBO-i5, AUBO-i20, AUBO-E5)
  m = /^JAKA\s+(ZU|PRO)\s+(\d{1,2})$/.exec(code);
  if (m) {
    const [, series, kg] = m;
    return {
      code,
      family: `JAKA ${series === 'PRO' ? 'Pro' : 'Zu'} Cobot`,
      brandHint: 'JAKA Robotics',
      summary: `Cobot không dây JAKA ${series === 'PRO' ? 'Pro IP68' : 'Zu'}, tải trọng ${kg}kg.`,
      segments: [
        { token: series, label: 'Dòng Cobot', meaning: series === 'PRO' ? 'JAKA Pro kháng nước/bụi IP68' : 'JAKA Zu lập trình không dây tiêu chuẩn' },
        { token: kg, label: 'Tải trọng', meaning: `Payload ${kg} kg` },
      ],
    };
  }
  m = /^AUBO-([IES])(\d{1,2})$/.exec(code);
  if (m) {
    const [, series, kg] = m;
    const sMap: Record<string, string> = {
      I: 'i-Series chuẩn công nghiệp (SDK/ROS)',
      E: 'E-Series kinh tế cho SME & đào tạo',
      S: 'S-Series thế hệ mới tốc độ cao',
    };
    return {
      code,
      family: `AUBO ${series}-Series Cobot`,
      brandHint: 'AUBO Robotics',
      summary: `Cobot AUBO ${sMap[series]}, tải trọng ${kg}kg.`,
      segments: [
        { token: series, label: 'Dòng Cobot', meaning: sMap[series] },
        { token: kg, label: 'Tải trọng', meaning: `Payload ${kg} kg` },
      ],
    };
  }

  // 28. Delixi CJX2s Contactor & CDB6i MCB (e.g. CJX2s-1810, CJX2s-3210, CDB6i-63 3P C32)
  m = /^(CJX2S)-(\d{2,3})(\d{2})$/.exec(code);
  if (m) {
    const [, series, amps, aux] = m;
    const auxText = aux === '10' ? '1NO gắn sẵn' : aux === '01' ? '1NC gắn sẵn' : aux === '11' ? '1NO + 1NC' : `Mã phụ ${aux}`;
    return {
      code,
      family: 'Delixi CJX2s Contactor',
      brandHint: 'Delixi Electric',
      summary: `Contactor 3 pha Delixi dòng ${Number(amps)}A (AC-3), ${auxText}.`,
      segments: [
        { token: series, label: 'Dòng SP', meaning: 'Contactor Delixi thế hệ mới' },
        { token: amps, label: 'Dòng AC-3', meaning: `${Number(amps)} A định mức` },
        { token: aux, label: 'Tiếp điểm phụ', meaning: auxText },
      ],
    };
  }
  m = /^(CDB6I)-(\d+)\s+([1234]P)\s+([BCD])(\d+)$/.exec(code);
  if (m) {
    const [, series, frame, poles, curve, amps] = m;
    return {
      code,
      family: 'Delixi CDB6i MCB',
      brandHint: 'Delixi Electric',
      summary: `MCB tép Delixi ${poles}, đường cong ${curve}, dòng ${amps}A (khung ${frame}A).`,
      segments: [
        { token: series, label: 'Dòng SP', meaning: 'Aptomat tép (MCB 6kA)' },
        { token: frame, label: 'Dòng khung', meaning: `Khung ${frame} A` },
        { token: poles, label: 'Số cực', meaning: `${poles}` },
        { token: curve, label: 'Đặc tuyến', meaning: `Curve ${curve}` },
        { token: amps, label: 'Dòng In', meaning: `${amps} A` },
      ],
    };
  }

  // 29. Mornsun DIN-Rail PSU (e.g. LI60-20B24PR2, LI120-20B24PR2, LIF240-10B24R2, LIMF480-23B24, LITF960-26B24)
  m = /^(LITF|LIMF|LIF|LI)(\d+)-(\d{2}[A-Z])(\d{2})([A-Z0-9]*)$/.exec(code);
  if (m) {
    const [, series, watts, inputCode, volts, suf] = m;
    const amps = (Number(watts) / Number(volts)).toFixed(1).replace(/\.0$/, '');
    const sMap: Record<string, string> = {
      LI: 'Nguồn DIN-rail kinh tế tiêu chuẩn',
      LIF: 'Nguồn DIN-rail tích hợp Active PFC',
      LIMF: 'Nguồn công nghiệp nặng (Peak 150%)',
      LITF: 'Nguồn 3 pha công suất lớn',
    };
    return {
      code,
      family: `Mornsun ${series} PSU`,
      brandHint: 'Mornsun Power',
      summary: `${sMap[series]} ${watts}W, ngõ ra ${volts}VDC / ${amps}A.`,
      segments: [
        { token: series, label: 'Dòng nguồn', meaning: sMap[series] },
        { token: watts, label: 'Công suất', meaning: `${watts} W` },
        { token: inputCode, label: 'Ngõ vào', meaning: inputCode.startsWith('26') ? '3 pha 340–550VAC' : '1 pha dải rộng AC/DC' },
        { token: volts, label: 'Ngõ ra', meaning: `${volts} VDC (~${amps} A)` },
        ...(suf ? [{ token: suf, label: 'Tùy chọn', meaning: suf.includes('P') ? 'Vỏ nhựa/mỏng · R2 thế hệ 2' : `Biến thể ${suf}` }] : []),
      ],
    };
  }

  // 30. Supmea Process Instruments (e.g. SUP-LDG-DN50, SUP-LUGB-DN50, SUP-RD906, SUP-P300, SUP-3051DP, SUP-PH6.0)
  m = /^(SUP)-(LDG|LUGB|RD\d+|P300|3051DP|PH6\.0|EC8\.0)(?:-DN(\d+))?$/.exec(code);
  if (m) {
    const [, prefix, kind, dn] = m;
    const kMap: Record<string, string> = {
      LDG: 'Đồng hồ lưu lượng điện từ (Electromagnetic Flowmeter)',
      LUGB: 'Đồng hồ lưu lượng Vortex (Hơi / Khí / Lỏng)',
      RD906: 'Cảm biến đo mức Radar 80GHz FMCW',
      P300: 'Cảm biến áp suất 4–20mA (SS316L)',
      '3051DP': 'Bộ truyền chênh áp (Differential Pressure)',
      'PH6.0': 'Bộ phân tích pH / ORP Online',
      'EC8.0': 'Bộ phân tích độ dẫn điện (EC / TDS)',
    };
    return {
      code,
      family: `Supmea ${kind}`,
      brandHint: 'Supmea Automation',
      summary: `${kMap[kind] || kind}${dn ? `, đường kính ống DN${dn}` : ''}.`,
      segments: [
        { token: prefix, label: 'Hãng', meaning: 'Supmea Process Automation' },
        { token: kind, label: 'Thiết bị', meaning: kMap[kind] || kind },
        ...(dn ? [{ token: `DN${dn}`, label: 'Cỡ ống', meaning: `Đường kính danh nghĩa DN${dn} mm` }] : []),
      ],
    };
  }

  // 31. 3onedata Switch & Serial Gateway (e.g. IES2005, IES3010-2GS, IES2008P-4P, MIS5016G-4GF, NP301-RS485)
  m = /^(IES2|IES3|MIS5)(\d{3})([GP])?(?:-(\w+))?$/.exec(code);
  if (m) {
    const [, series, portsRaw, flag, tail] = m;
    const ports = Number(portsRaw);
    const sMap: Record<string, string> = {
      IES2: 'Switch công nghiệp Unmanaged',
      IES3: 'Switch công nghiệp Managed (SW-Ring)',
      MIS5: 'Switch trạm điện chuẩn IEC 61850-3',
    };
    return {
      code,
      family: `3onedata ${series} Switch`,
      brandHint: '3onedata',
      summary: `${sMap[series]} ${ports} cổng${flag === 'P' ? ' (PoE+)' : flag === 'G' ? ' (Gigabit)' : ''}${tail ? `, uplink ${tail}` : ''}.`,
      segments: [
        { token: series, label: 'Dòng Switch', meaning: sMap[series] },
        { token: portsRaw, label: 'Số cổng', meaning: `Tổng ${ports} cổng kết nối` },
        ...(flag ? [{ token: flag, label: 'Tính năng', meaning: flag === 'P' ? 'Cấp nguồn PoE+ (802.3at)' : 'Cổng Gigabit Ethernet' }] : []),
        ...(tail ? [{ token: tail, label: 'Cổng phụ', meaning: `Uplink quang / PoE: ${tail}` }] : []),
      ],
    };
  }
  m = /^(NP30)(\d)(T?)-(\w+)$/.exec(code);
  if (m) {
    const [, prefix, ports, temp, tail] = m;
    return {
      code,
      family: '3onedata NP300 Gateway',
      brandHint: '3onedata',
      summary: `Gateway Serial ↔ Ethernet ${ports} cổng (${tail})${temp ? ', nhiệt độ công nghiệp rộng' : ''}.`,
      segments: [
        { token: prefix, label: 'Dòng SP', meaning: '3onedata Serial Device Server / Modbus Gateway' },
        { token: ports, label: 'Số cổng', meaning: `${ports} cổng Serial (RS485/422/232)` },
        { token: tail, label: 'Chuẩn cổng', meaning: tail },
      ],
    };
  }

  return null;
}
