export function PidWaterStationSvg() {
  return (
    <svg
      viewBox="0 0 1000 640"
      className="w-full h-auto block select-none"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Sơ đồ công nghệ P&ID Trạm bơm và Xử lý nước (ISA-5.1)"
    >
      <rect width="1000" height="640" fill="var(--bg-canvas)" />

      {/* Outer P&ID Frame */}
      <rect x="20" y="20" width="960" height="600" rx="10" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeWidth="2" />
      <rect x="34" y="34" width="932" height="36" rx="5" fill="var(--bg-elevated)" />
      <text x="50" y="57" fill="var(--text-primary)" fontSize="13" fontFamily="JetBrains Mono" fontWeight="700">
        P&amp;ID TRẠM BƠM &amp; XỬ LÝ NƯỚC — CHUẨN ISA-5.1 (PID PRESSURE / FLOW LOOP)
      </text>
      <text x="950" y="57" textAnchor="end" fill="#0ea5e9" fontSize="10.5" fontFamily="JetBrains Mono" fontWeight="600">
        4–20mA / HART · MODBUS
      </text>

      {/* Process Tank T-101 */}
      <g>
        <rect x="115" y="160" width="185" height="310" rx="22" fill="var(--bg-inset)" stroke="var(--svg-stroke)" strokeWidth="2.8" />
        {/* Liquid level fill */}
        <path d="M117 295 Q160 285 208 295 T298 295 L298 448 A20 20 0 0 1 278 468 L137 468 A20 20 0 0 1 117 448 Z" fill="#38bdf8" fillOpacity="0.22" stroke="#0284c7" strokeWidth="1.4" />
        <text x="207" y="395" textAnchor="middle" fill="var(--svg-label)" fontSize="16" fontFamily="JetBrains Mono" fontWeight="700">TK-101</text>
        <text x="207" y="416" textAnchor="middle" fill="var(--text-muted)" fontSize="11" fontFamily="Inter, sans-serif">Bồn chứa nước / hóa chất</text>
      </g>

      {/* Inlet pipe */}
      <path d="M48 210 H115" stroke="#0284c7" strokeWidth="7" strokeLinecap="round" />
      <polygon points="96,200 114,210 96,220" fill="#0284c7" />
      <text x="52" y="198" fill="#0284c7" fontSize="10" fontFamily="JetBrains Mono" fontWeight="600">NƯỚC VÀO</text>

      {/* Top Radar mount LIT-101 (20%, 18%) */}
      <rect x="190" y="128" width="34" height="32" rx="4" fill="var(--svg-body)" stroke="#0284c7" strokeWidth="2" />
      <path d="M207 160 L207 288" stroke="#0284c7" strokeWidth="1.5" strokeDasharray="5 5" />

      {/* Fork switch mount LSHH-102 (34%, 29%) */}
      <line x1="300" y1="186" x2="340" y2="186" stroke="#be123c" strokeWidth="3" />
      <rect x="315" y="170" width="50" height="32" rx="16" fill="var(--bg-surface)" stroke="#be123c" strokeWidth="1.6" />

      {/* Float / conductive level mount LSL-103 (34%, 66%) */}
      <line x1="300" y1="422" x2="340" y2="422" stroke="#d97706" strokeWidth="3" />
      <rect x="315" y="406" width="50" height="32" rx="16" fill="var(--bg-surface)" stroke="#d97706" strokeWidth="1.6" />

      {/* Temperature sensor TT-101 (10%, 50%) */}
      <line x1="100" y1="320" x2="115" y2="320" stroke="#7c3aed" strokeWidth="3" />
      <circle cx="100" cy="320" r="18" fill="var(--bg-surface)" stroke="#7c3aed" strokeWidth="1.8" />

      {/* pH / Conductivity probe AIT-101 (20%, 78%) */}
      <line x1="200" y1="470" x2="200" y2="500" stroke="#059669" strokeWidth="3" />
      <circle cx="200" cy="500" r="22" fill="var(--bg-surface)" stroke="#059669" strokeWidth="1.8" />

      {/* Discharge suction pipe from tank to pump P-101 */}
      <path d="M300 435 H458" stroke="#0284c7" strokeWidth="9" />
      {/* Pump P-101 (50%, 68%) */}
      <g>
        <circle cx="500" cy="435" r="42" fill="var(--bg-surface)" stroke="var(--svg-stroke)" strokeWidth="3" />
        <polygon points="484,415 524,435 484,455" fill="#0ea5e9" fillOpacity="0.35" stroke="#0284c7" strokeWidth="2" />
        <line x1="500" y1="477" x2="500" y2="528" stroke="var(--svg-stroke-muted)" strokeWidth="2.5" strokeDasharray="4 3" />
      </g>

      {/* VFD box below pump (50%, 86%) */}
      <rect x="444" y="528" width="112" height="54" rx="8" fill="var(--bg-elevated)" stroke="#2563eb" strokeWidth="2" />
      <text x="500" y="553" textAnchor="middle" fill="var(--svg-label)" fontSize="11" fontFamily="JetBrains Mono" fontWeight="700">VFD-101</text>
      <text x="500" y="570" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5" fontFamily="JetBrains Mono">PID SPEED CTRL</text>

      {/* Main discharge line going up then right */}
      <path d="M542 435 H585 V352 H952" stroke="#0284c7" strokeWidth="9" strokeLinejoin="round" />
      <polygon points="932,342 954,352 932,362" fill="#0284c7" />
      <text x="900" y="330" textAnchor="end" fill="#0284c7" fontSize="10" fontFamily="JetBrains Mono" fontWeight="600">ĐẦU RA MẠNG NHÀ MÁY</text>

      {/* PIT-101 pressure transmitter branch (64%, 42%) */}
      <line x1="640" y1="352" x2="640" y2="270" stroke="#7c3aed" strokeWidth="2.5" />
      <circle cx="640" cy="268" r="22" fill="var(--bg-surface)" stroke="#7c3aed" strokeWidth="1.8" />

      {/* FIT-101 mag flowmeter inline (78%, 55%) */}
      <rect x="748" y="328" width="64" height="48" rx="8" fill="var(--bg-surface)" stroke="#059669" strokeWidth="2.5" />
      <path d="M758 340 L802 364 M802 340 L758 364" stroke="#059669" strokeWidth="1.5" opacity="0.5" />

      {/* FCV-101 control valve inline (90%, 55%) */}
      <g>
        <polygon points="870,332 900,352 870,372" fill="#fffbeb" stroke="#d97706" strokeWidth="2.2" />
        <polygon points="930,332 900,352 930,372" fill="#fffbeb" stroke="#d97706" strokeWidth="2.2" />
        <line x1="900" y1="352" x2="900" y2="306" stroke="#d97706" strokeWidth="2.2" />
        <path d="M876 306 A24 18 0 0 1 924 306 Z" fill="#fef3c7" stroke="#d97706" strokeWidth="2" />
      </g>

      {/* Signal loop dashed line: PIT/FIT -> VFD/FCV */}
      <path d="M640 246 V125 H780 V328" stroke="#64748b" strokeWidth="1.6" strokeDasharray="6 5" />
      <path d="M780 125 H900 V288" stroke="#64748b" strokeWidth="1.6" strokeDasharray="6 5" />
      <path d="M640 125 H400 V555 H444" stroke="#2563eb" strokeWidth="1.5" strokeDasharray="6 5" opacity="0.7" />
      <rect x="655" y="106" width="115" height="32" rx="6" fill="var(--bg-elevated)" stroke="#2563eb" strokeWidth="1.4" />
      <text x="712" y="126" textAnchor="middle" fill="#2563eb" fontSize="10" fontFamily="JetBrains Mono" fontWeight="700">PLC PID LOOP</text>

      {/* Legend bar */}
      <rect x="48" y="546" width="320" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--border-subtle)" />
      <text x="64" y="566" fill="var(--text-secondary)" fontSize="9.5" fontFamily="JetBrains Mono">
        ——— Đường ống công nghệ · - - - Tín hiệu 4–20mA
      </text>
      <text x="64" y="581" fill="var(--text-muted)" fontSize="9" fontFamily="Inter, sans-serif">
        Bấm vào từng thẻ tag (LIT, FIT, PIT, FCV, VFD...) để mở hồ sơ thiết bị
      </text>
    </svg>
  );
}
