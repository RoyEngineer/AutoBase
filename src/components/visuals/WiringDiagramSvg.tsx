import type { VisualPresetKey } from '../../types/gallery';

interface Props {
  preset: VisualPresetKey;
  className?: string;
}

const LABELS: Record<VisualPresetKey, string> = {
  mcb: 'BẢO VỆ NHÁNH NGUỒN (LINE → LOAD)',
  mccb: 'MÁY CẮT TỔNG 3 PHA (BUSBAR → TRIP UNIT)',
  mpcb: 'COMBO MPCB + CONTACTOR → MOTOR 3 PHA',
  'psu-24v': 'NGUỒN 100–240VAC → BUS 24VDC',
  contactor: 'MẠCH ĐỘNG LỰC 3P + CUỘN HÚT A1/A2',
  ssr: 'NGÕ RA PID → SSR ZERO-CROSS → HEATER',
  vfd: 'ĐỘNG LỰC L1/L2/L3 → U/V/W + ĐIỀU KHIỂN',
  'soft-starter': 'KHỞI ĐỘNG MỀM 3 PHA + BYPASS',
  servo: 'SERVO DRIVE → U/V/W + ENCODER 24-BIT + BRAKE',
  'inductive-sensor': '3-WIRE PNP (SOURCING) → PLC DI',
  'photo-sensor': 'PHẢN XẠ / KHUẾCH TÁN 3-WIRE → PLC DI',
  encoder: 'VI SAI LINE DRIVER (A/B/Z) → HSC PLC',
  'vision-camera': 'TRIGGER + PoE / PROFINET → PLC',
  pt100: '3-WIRE PT100 (BÙ ĐIỆN TRỞ DÂY) → MODULE RTD',
  'pressure-tx': '2-WIRE 4–20mA LOOP → PLC AI',
  flowmeter: 'LƯU LƯỢNG 4–20mA / HART + NỐI ĐẤT ỐNG',
  'radar-level': 'RADAR 2-WIRE 4–20mA / HART → DCS/PLC',
  'load-cell': 'CẦU WHEATSTONE 6 DÂY (mV/V) → BỘ ĐỌC CÂN',
  'solenoid-valve': 'VAN 5/2 COIL 24VDC + CỔNG KHÍ ISO',
  'control-valve': '4–20mA → SMART POSITIONER → KHÍ NÉN',
  'plc-modular': 'NGUỒN 24VDC + DI PNP + DO QUA RELAY',
  hmi: 'NGUỒN 24VDC + ETHERNET → PLC TAGS',
  'safety-relay': 'E-STOP 2NC → SAFETY RELAY → 2 CONTACTOR EDM',
  'safety-curtain': 'OSSD1 / OSSD2 → SAFETY RELAY (SIL 3 / PL e)',
  'is-barrier': 'VÙNG NỔ (Ex i XANH) ← BARRIER ← TỦ PLC',
  'industrial-switch': 'NGUỒN KÉP P1/P2 + CÁP ETHERNET STP',
  'interface-relay': 'DO PLC → COIL K1 → ĐÓNG TẢI 220VAC',
  'robot-arm': 'CONTROLLER → SERVO + SAFETY E-STOP + PROFINET',
  multimeter: 'ĐO ÁP SONG SONG · ĐO DÒNG mA NỐI TIẾP · ĐO Ω KHI CẮT ĐIỆN',
  'thermal-cam': 'QUÉT HỒNG NGOẠI ΔT TẠI ĐIỂM ĐẤU NỐI & VÒNG BI',
  'capacitor-bank': 'APFC RELAY → CONTACTOR TỤ → CUỘN KHÁNG → TỤ BÙ',
  generic: 'SƠ ĐỒ ĐẤU NỐI TỔNG QUÁT',
};

export function WiringDiagramSvg({ preset, className = 'w-full h-full' }: Props) {
  return (
    <svg
      viewBox="0 0 420 210"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={`Sơ đồ đấu dây nhanh cho ${preset}`}
    >
      <text x="16" y="20" fill="var(--svg-stroke-muted)" fontSize="9.2" fontFamily="JetBrains Mono" fontWeight="600">
        {LABELS[preset] || LABELS.generic}
      </text>

      {preset === 'inductive-sensor' && (
        <g fontFamily="JetBrains Mono" fontSize="10">
          <rect x="28" y="48" width="110" height="114" rx="8" fill="var(--svg-body)" stroke="var(--accent-primary)" strokeWidth="2" />
          <text x="83" y="100" textAnchor="middle" fill="var(--svg-label)" fontWeight="700">SENSOR</text>
          <line x1="138" y1="68" x2="290" y2="68" stroke="#b45309" strokeWidth="3" />
          <line x1="138" y1="106" x2="290" y2="106" stroke="#38bdf8" strokeWidth="3" />
          <line x1="138" y1="144" x2="290" y2="144" stroke="#e2e8f0" strokeWidth="3" />
          <text x="210" y="61" textAnchor="middle" fill="#f59e0b" fontSize="9">BN → +24VDC</text>
          <text x="210" y="99" textAnchor="middle" fill="#38bdf8" fontSize="9">BU → 0V (COM)</text>
          <text x="210" y="137" textAnchor="middle" fill="var(--svg-label)" fontSize="9">BK → Signal</text>
          <rect x="290" y="48" width="102" height="114" rx="8" fill="var(--svg-body)" stroke="var(--accent-violet)" strokeWidth="2" />
          <text x="341" y="72" textAnchor="middle" fill="var(--svg-wire-24v)" fontWeight="700">+24VDC</text>
          <text x="341" y="110" textAnchor="middle" fill="#38bdf8" fontWeight="700">0V / 1M</text>
          <text x="341" y="148" textAnchor="middle" fill="var(--accent-emerald)" fontWeight="700">PLC DI0</text>
        </g>
      )}

      {(preset === 'pressure-tx' || preset === 'flowmeter' || preset === 'radar-level' || preset === 'control-valve') && (
        <g fontFamily="JetBrains Mono" fontSize="10">
          <rect x="24" y="54" width="90" height="100" rx="6" fill="var(--svg-body)" stroke="var(--accent-amber)" strokeWidth="2" />
          <text x="69" y="102" textAnchor="middle" fill="var(--accent-amber)" fontWeight="700">24VDC</text>
          <circle cx="206" cy="70" r="30" fill="var(--svg-body)" stroke="var(--accent-primary)" strokeWidth="2" />
          <text x="206" y="74" textAnchor="middle" fill="var(--accent-primary)" fontWeight="700">
            {preset === 'pressure-tx' ? 'PT' : preset === 'flowmeter' ? 'FT' : preset === 'radar-level' ? 'LT' : 'POS'}
          </text>
          <rect x="302" y="54" width="94" height="100" rx="6" fill="var(--svg-body)" stroke="var(--accent-violet)" strokeWidth="2" />
          <text x="349" y="88" textAnchor="middle" fill="var(--accent-emerald)" fontWeight="700">{preset === 'control-valve' ? 'AO (+)' : 'AI (+)'}</text>
          <text x="349" y="138" textAnchor="middle" fill="#38bdf8" fontWeight="700">{preset === 'control-valve' ? 'AO (−)' : 'AI (−)'}</text>
          <line x1="114" y1="70" x2="176" y2="70" stroke="var(--svg-wire-24v)" strokeWidth="3" />
          <path d="M236 70 H272 V84 H302" stroke="var(--accent-primary)" strokeWidth="3" fill="none" />
          <text x="270" y="62" textAnchor="middle" fill="var(--accent-primary)" fontSize="8.5">4–20mA</text>
          <path d="M302 134 H114" stroke="#38bdf8" strokeWidth="3" fill="none" />
        </g>
      )}

      {preset === 'pt100' && (
        <g fontFamily="JetBrains Mono" fontSize="10">
          <rect x="30" y="48" width="110" height="114" rx="8" fill="var(--svg-body)" stroke="var(--accent-amber)" strokeWidth="2" />
          <text x="85" y="106" textAnchor="middle" fill="var(--accent-amber)" fontWeight="700">PT100</text>
          <line x1="140" y1="70" x2="288" y2="70" stroke="#f43f5e" strokeWidth="3" />
          <line x1="140" y1="104" x2="288" y2="104" stroke="#f43f5e" strokeWidth="3" />
          <line x1="140" y1="138" x2="288" y2="138" stroke="#e2e8f0" strokeWidth="3" />
          <text x="214" y="63" textAnchor="middle" fill="#f43f5e" fontSize="8.5">Đỏ (A)</text>
          <text x="214" y="97" textAnchor="middle" fill="#f43f5e" fontSize="8.5">Đỏ (A&apos; — Bù R dây)</text>
          <text x="214" y="131" textAnchor="middle" fill="var(--svg-label)" fontSize="8.5">Trắng (B)</text>
          <rect x="288" y="48" width="102" height="114" rx="8" fill="var(--svg-body)" stroke="var(--accent-violet)" strokeWidth="2" />
          <text x="339" y="108" textAnchor="middle" fill="var(--svg-label)" fontWeight="700">RTD IN</text>
        </g>
      )}

      {(preset === 'vfd' || preset === 'servo') && (
        <g fontFamily="JetBrains Mono" fontSize="9.5">
          <line x1="48" y1="58" x2="132" y2="58" stroke="var(--svg-wire-l1)" strokeWidth="2.8" />
          <line x1="48" y1="82" x2="132" y2="82" stroke="var(--svg-wire-l2)" strokeWidth="2.8" />
          <line x1="48" y1="106" x2="132" y2="106" stroke="var(--svg-wire-l3)" strokeWidth="2.8" />
          <rect x="132" y="40" width="128" height="134" rx="8" fill="var(--svg-body)" stroke="var(--accent-primary)" strokeWidth="2.2" />
          <text x="196" y="104" textAnchor="middle" fill="var(--accent-primary)" fontSize="13" fontWeight="700">{preset === 'servo' ? 'SERVO' : 'VFD'}</text>
          <line x1="260" y1="68" x2="322" y2="68" stroke="var(--accent-primary)" strokeWidth="2.8" />
          <line x1="260" y1="92" x2="322" y2="92" stroke="var(--accent-primary)" strokeWidth="2.8" />
          {preset === 'servo' && <line x1="260" y1="134" x2="332" y2="134" stroke="var(--accent-amber)" strokeWidth="2.4" strokeDasharray="5 3" />}
          {preset === 'servo' && <text x="296" y="126" textAnchor="middle" fill="var(--accent-amber)" fontSize="8">Encoder 24-bit</text>}
          <circle cx="354" cy="84" r="32" fill="var(--svg-body)" stroke="var(--accent-emerald)" strokeWidth="2.2" />
          <text x="354" y="88" textAnchor="middle" fill="var(--svg-label)" fontSize="12" fontWeight="700">M 3~</text>
        </g>
      )}

      {(preset === 'safety-relay' || preset === 'safety-curtain' || preset === 'is-barrier') && (
        <g fontFamily="JetBrains Mono" fontSize="9.5">
          <rect x="24" y="48" width="102" height="114" rx="6" fill="var(--svg-body)" stroke={preset === 'is-barrier' ? '#0284c7' : '#eab308'} strokeWidth="2" />
          <text x="75" y="104" textAnchor="middle" fill={preset === 'is-barrier' ? '#38bdf8' : '#facc15'} fontWeight="700">
            {preset === 'is-barrier' ? 'FIELD Ex i' : preset === 'safety-curtain' ? 'CURTAIN' : 'E-STOP 2NC'}
          </text>
          <line x1="126" y1="78" x2="178" y2="78" stroke={preset === 'is-barrier' ? '#0284c7' : '#eab308'} strokeWidth="3" />
          <line x1="126" y1="126" x2="178" y2="126" stroke={preset === 'is-barrier' ? '#0284c7' : '#eab308'} strokeWidth="3" />
          <text x="152" y="70" textAnchor="middle" fill="var(--svg-stroke-muted)" fontSize="8">CH1</text>
          <text x="152" y="118" textAnchor="middle" fill="var(--svg-stroke-muted)" fontSize="8">CH2</text>
          <rect x="178" y="48" width="108" height="114" rx="6" fill="var(--svg-body)" stroke={preset === 'is-barrier' ? '#0284c7' : '#eab308'} strokeWidth="2.2" />
          <text x="232" y="104" textAnchor="middle" fill="var(--svg-label)" fontWeight="700">
            {preset === 'is-barrier' ? 'IS BARRIER' : 'SIL3 RELAY'}
          </text>
          <line x1="286" y1="104" x2="326" y2="104" stroke="var(--accent-emerald)" strokeWidth="3" />
          <rect x="326" y="48" width="72" height="114" rx="6" fill="var(--svg-body)" stroke="var(--accent-emerald)" strokeWidth="2" />
          <text x="362" y="104" textAnchor="middle" fill="var(--accent-emerald)" fontWeight="700">
            {preset === 'is-barrier' ? 'PLC AI' : 'KM1+KM2'}
          </text>
        </g>
      )}

      {!['inductive-sensor', 'pressure-tx', 'flowmeter', 'radar-level', 'control-valve', 'pt100', 'vfd', 'servo', 'safety-relay', 'safety-curtain', 'is-barrier'].includes(preset) && (
        <g fontFamily="JetBrains Mono" fontSize="9.5">
          <rect x="26" y="48" width="102" height="114" rx="6" fill="var(--svg-body)" stroke="var(--accent-violet)" strokeWidth="2" />
          <text x="77" y="104" textAnchor="middle" fill="var(--accent-violet)" fontWeight="700">NGUỒN / PLC</text>
          <line x1="128" y1="84" x2="176" y2="84" stroke="var(--accent-amber)" strokeWidth="2.8" />
          <line x1="128" y1="126" x2="176" y2="126" stroke="#38bdf8" strokeWidth="2.8" />
          <rect x="176" y="48" width="104" height="114" rx="6" fill="var(--svg-body)" stroke="var(--accent-primary)" strokeWidth="2.2" />
          <text x="228" y="104" textAnchor="middle" fill="var(--accent-primary)" fontWeight="700">
            {preset.toUpperCase().slice(0, 8)}
          </text>
          <line x1="280" y1="104" x2="324" y2="104" stroke="var(--accent-emerald)" strokeWidth="2.8" />
          <rect x="324" y="48" width="72" height="114" rx="6" fill="var(--svg-body)" stroke="var(--accent-emerald)" strokeWidth="2" />
          <text x="360" y="104" textAnchor="middle" fill="var(--accent-emerald)" fontWeight="700">TẢI / BUS</text>
        </g>
      )}
    </svg>
  );
}
