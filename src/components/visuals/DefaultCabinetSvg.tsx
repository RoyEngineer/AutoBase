export function DefaultCabinetSvg() {
  return (
    <svg
      viewBox="0 0 1000 640"
      className="w-full h-auto block select-none"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Sơ đồ tủ điện điều khiển động cơ và PLC tiêu chuẩn"
    >
      {/* Background */}
      <rect width="1000" height="640" fill="var(--bg-canvas)" />

      {/* Control Cabinet Enclosure (left 70%) */}
      <rect x="24" y="24" width="686" height="592" rx="10" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeWidth="2.5" />
      <rect x="38" y="38" width="658" height="564" rx="6" fill="var(--bg-inset)" stroke="var(--border-subtle)" strokeWidth="1.5" />
      {/* Cabinet Header Bar */}
      <rect x="38" y="38" width="658" height="32" rx="4" fill="var(--bg-elevated)" />
      <text x="54" y="59" fill="var(--text-primary)" fontSize="12" fontFamily="JetBrains Mono" fontWeight="600">
        TỦ ĐIỀU KHIỂN CHÍNH (+CAB01) — 380VAC 3P / 24VDC
      </text>
      <circle cx="670" cy="54" r="5" fill="#10b981" />
      <text x="656" y="58" textAnchor="end" fill="#10b981" fontSize="10" fontFamily="JetBrains Mono">
        RUN
      </text>

      {/* Top Slotted Wire Duct */}
      <rect x="56" y="80" width="622" height="16" rx="2" fill="var(--svg-body-dark)" stroke="var(--border-subtle)" />
      {Array.from({ length: 24 }).map((_, i) => (
        <line key={`td-${i}`} x1={70 + i * 25} y1="80" x2={70 + i * 25} y2="96" stroke="var(--border-strong)" strokeWidth="1" />
      ))}

      {/* === ROW 1: POWER & PROTECTION === */}
      {/* DIN Rail 1 */}
      <rect x="56" y="150" width="622" height="16" fill="var(--svg-body-dark)" stroke="var(--border-strong)" strokeWidth="1" />
      <text x="548" y="138" fill="var(--text-muted)" fontSize="10" fontFamily="JetBrains Mono">
        TẦNG 1: NGUỒN &amp; BẢO VỆ
      </text>

      {/* -Q1 MCB (center 112, 161 => 11.2%, 25.2%) */}
      <g>
        <rect x="78" y="110" width="68" height="102" rx="4" fill="var(--svg-body)" stroke="#f59e0b" strokeWidth="1.8" />
        <rect x="86" y="120" width="52" height="14" rx="2" fill="var(--svg-body-dark)" />
        <text x="112" y="131" textAnchor="middle" fill="#f59e0b" fontSize="9" fontFamily="JetBrains Mono" fontWeight="700">MCB C16</text>
        <rect x="86" y="160" width="52" height="14" rx="2" fill="#f59e0b" />
        <text x="112" y="198" textAnchor="middle" fill="var(--svg-label)" fontSize="11" fontFamily="JetBrains Mono" fontWeight="700">-Q1</text>
      </g>

      {/* -Q2 MPCB (center 223, 161 => 22.3%, 25.2%) */}
      <g>
        <rect x="184" y="108" width="78" height="106" rx="4" fill="var(--svg-body)" stroke="#f59e0b" strokeWidth="1.8" />
        <rect x="194" y="120" width="22" height="16" rx="2" fill="#10b981" />
        <rect x="222" y="120" width="22" height="16" rx="2" fill="#ef4444" />
        <circle cx="223" cy="162" r="14" fill="var(--svg-body-dark)" stroke="#f59e0b" strokeWidth="1.5" />
        <line x1="223" y1="162" x2="231" y2="154" stroke="#f59e0b" strokeWidth="2" />
        <text x="223" y="200" textAnchor="middle" fill="var(--svg-label)" fontSize="11" fontFamily="JetBrains Mono" fontWeight="700">-Q2</text>
      </g>

      {/* -T1 24VDC PSU (center 400, 160 => 40.0%, 25.0%) */}
      <g>
        <rect x="344" y="102" width="112" height="116" rx="4" fill="var(--svg-body)" stroke="#f59e0b" strokeWidth="1.8" />
        {[118, 128, 138, 148, 158].map((y) => (
          <rect key={y} x="356" y={y} width="54" height="4" rx="1" fill="var(--svg-body-dark)" />
        ))}
        <circle cx="434" cy="128" r="5" fill="#10b981" />
        <text x="400" y="182" textAnchor="middle" fill="#22d3ee" fontSize="11" fontFamily="JetBrains Mono" fontWeight="700">24VDC 10A</text>
        <text x="400" y="205" textAnchor="middle" fill="var(--svg-label)" fontSize="11" fontFamily="JetBrains Mono" fontWeight="700">-T1</text>
      </g>

      {/* Wire Duct 2 */}
      <rect x="56" y="234" width="622" height="22" rx="2" fill="var(--svg-body-dark)" stroke="var(--border-subtle)" />
      {Array.from({ length: 24 }).map((_, i) => (
        <line key={`md1-${i}`} x1={70 + i * 25} y1="234" x2={70 + i * 25} y2="256" stroke="var(--border-strong)" strokeWidth="1" />
      ))}

      {/* === ROW 2: CONTROL & NETWORK === */}
      {/* DIN Rail 2 */}
      <rect x="56" y="322" width="622" height="16" fill="var(--svg-body-dark)" stroke="var(--border-strong)" strokeWidth="1" />
      <text x="588" y="302" fill="var(--text-muted)" fontSize="10" fontFamily="JetBrains Mono">
        TẦNG 2:
      </text>
      <text x="588" y="316" fill="var(--text-muted)" fontSize="10" fontFamily="JetBrains Mono">
        ĐIỀU KHIỂN
      </text>

      {/* -PLC Modular (center 183, 331 => 18.3%, 51.7%) */}
      <g>
        <rect x="68" y="278" width="110" height="106" rx="4" fill="var(--svg-body)" stroke="#a78bfa" strokeWidth="2" />
        <text x="123" y="298" textAnchor="middle" fill="#a78bfa" fontSize="11" fontFamily="JetBrains Mono" fontWeight="700">CPU PLC</text>
        <circle cx="88" cy="312" r="4" fill="#10b981" />
        <circle cx="102" cy="312" r="4" fill="#22d3ee" />
        <rect x="92" y="348" width="62" height="18" rx="2" fill="var(--svg-body-dark)" stroke="#22d3ee" strokeWidth="1" />
        <text x="123" y="361" textAnchor="middle" fill="#22d3ee" fontSize="8" fontFamily="JetBrains Mono">PROFINET</text>
        {/* Expansion modules */}
        {[182, 222, 262].map((x, idx) => (
          <g key={x}>
            <rect x={x} y="278" width="36" height="106" rx="3" fill="var(--svg-body)" stroke="#a78bfa" strokeWidth="1.5" />
            <text x={x + 18} y="298" textAnchor="middle" fill={idx === 2 ? '#10b981' : '#22d3ee'} fontSize="8.5" fontFamily="JetBrains Mono" fontWeight="700">
              {idx === 0 ? 'DI16' : idx === 1 ? 'DO16' : 'AI4'}
            </text>
            {[0, 1, 2, 3].map((r) => (
              <circle key={r} cx={x + 18} cy={318 + r * 14} r="3" fill={r < 2 ? '#10b981' : 'var(--svg-body-dark)'} />
            ))}
          </g>
        ))}
        <text x="183" y="378" textAnchor="middle" fill="var(--svg-label)" fontSize="9.5" fontFamily="JetBrains Mono" fontWeight="700">-PLC</text>
      </g>

      {/* -SW1 Industrial Switch (center 387, 332 => 38.7%, 51.9%) */}
      <g>
        <rect x="348" y="280" width="78" height="104" rx="4" fill="var(--svg-body)" stroke="#38bdf8" strokeWidth="1.8" />
        <text x="387" y="298" textAnchor="middle" fill="#38bdf8" fontSize="9" fontFamily="JetBrains Mono" fontWeight="700">SWITCH</text>
        {[0, 1, 2].map((row) => (
          <g key={row}>
            <rect x="360" y={308 + row * 18} width="22" height="12" rx="1.5" fill="var(--svg-body-dark)" stroke="#38bdf8" strokeWidth="1" />
            <rect x="392" y={308 + row * 18} width="22" height="12" rx="1.5" fill="var(--svg-body-dark)" stroke="#38bdf8" strokeWidth="1" />
          </g>
        ))}
        <text x="387" y="376" textAnchor="middle" fill="var(--svg-label)" fontSize="10" fontFamily="JetBrains Mono" fontWeight="700">-SW1</text>
      </g>

      {/* -K1 Interface Relays (center 524, 332 => 52.4%, 51.9%) */}
      <g>
        <rect x="472" y="282" width="104" height="100" rx="4" fill="var(--svg-body-light)" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="4 2" />
        {[482, 505, 528, 551].map((x, idx) => (
          <g key={x}>
            <rect x={x} y="290" width="18" height="72" rx="2" fill="var(--svg-body)" stroke="#94a3b8" strokeWidth="1.2" />
            <circle cx={x + 9} cy="306" r="3" fill={idx < 2 ? '#10b981' : 'var(--svg-body-dark)'} />
          </g>
        ))}
        <text x="524" y="376" textAnchor="middle" fill="var(--svg-label)" fontSize="10" fontFamily="JetBrains Mono" fontWeight="700">-K1</text>
      </g>

      {/* Wire Duct 3 */}
      <rect x="56" y="400" width="622" height="22" rx="2" fill="var(--svg-body-dark)" stroke="var(--border-subtle)" />
      {Array.from({ length: 24 }).map((_, i) => (
        <line key={`md2-${i}`} x1={70 + i * 25} y1="400" x2={70 + i * 25} y2="422" stroke="var(--border-strong)" strokeWidth="1" />
      ))}

      {/* === ROW 3: POWER / MOTOR DRIVES === */}
      <text x="456" y="460" fill="var(--text-muted)" fontSize="10" fontFamily="JetBrains Mono">
        TẦNG 3: ĐỘNG LỰC &amp; BIẾN TẦN
      </text>

      {/* -KM1 Contactor (center 142, 494 => 14.2%, 77.2%) */}
      <g>
        <rect x="92" y="444" width="100" height="100" rx="5" fill="var(--svg-body)" stroke="#f43f5e" strokeWidth="1.8" />
        <rect x="112" y="464" width="60" height="36" rx="3" fill="var(--svg-body-dark)" stroke="#f43f5e" strokeWidth="1.2" />
        <text x="142" y="486" textAnchor="middle" fill="#f43f5e" fontSize="10" fontFamily="JetBrains Mono" fontWeight="700">CONTACTOR</text>
        <text x="142" y="532" textAnchor="middle" fill="var(--svg-label)" fontSize="11" fontFamily="JetBrains Mono" fontWeight="700">-KM1</text>
      </g>

      {/* -U1 VFD (center 339, 498 => 33.9%, 77.8%) */}
      <g>
        <rect x="266" y="434" width="146" height="128" rx="6" fill="var(--svg-body)" stroke="#f43f5e" strokeWidth="2" />
        <rect x="284" y="452" width="110" height="34" rx="4" fill="#09131c" stroke="#22d3ee" strokeWidth="1.4" />
        <text x="339" y="475" textAnchor="middle" fill="#22d3ee" fontSize="16" fontFamily="JetBrains Mono" fontWeight="700">50.0 Hz</text>
        <circle cx="306" cy="508" r="8" fill="#10b981" />
        <circle cx="339" cy="508" r="10" fill="var(--svg-body-dark)" stroke="#22d3ee" strokeWidth="1.4" />
        <circle cx="372" cy="508" r="8" fill="#ef4444" />
        <text x="339" y="548" textAnchor="middle" fill="var(--svg-label)" fontSize="11" fontFamily="JetBrains Mono" fontWeight="700">-U1 (VFD)</text>
      </g>

      {/* Decorative Terminal Strip -X1 */}
      <g>
        <rect x="452" y="486" width="204" height="44" rx="3" fill="var(--svg-body)" stroke="var(--border-strong)" strokeWidth="1.5" />
        {Array.from({ length: 14 }).map((_, i) => (
          <g key={`tb-${i}`}>
            <line x1={466 + i * 14} y1="486" x2={466 + i * 14} y2="530" stroke="var(--border-subtle)" strokeWidth="1" />
            <circle cx={459 + i * 14} cy="508" r="2.2" fill={i < 4 ? '#f59e0b' : i < 8 ? '#22d3ee' : '#94a3b8'} />
          </g>
        ))}
        <text x="554" y="548" textAnchor="middle" fill="var(--text-muted)" fontSize="10" fontFamily="JetBrains Mono">
          CẦU ĐẤU -X1 (TERMINAL STRIP)
        </text>
      </g>

      {/* Bottom Wire Duct */}
      <rect x="56" y="572" width="622" height="16" rx="2" fill="var(--svg-body-dark)" stroke="var(--border-subtle)" />

      {/* Decorative signal lines inside cabinet */}
      <path d="M146 160 H184" stroke="#f59e0b" strokeWidth="2.5" strokeDasharray="5 3" opacity="0.7" />
      <path d="M262 160 H344" stroke="#f59e0b" strokeWidth="2" strokeDasharray="5 3" opacity="0.5" />
      <path d="M400 218 V278" stroke="#fb7185" strokeWidth="2" opacity="0.65" />
      <path d="M298 331 H348" stroke="#38bdf8" strokeWidth="2.2" opacity="0.75" />
      <path d="M426 331 H472" stroke="#94a3b8" strokeWidth="2" strokeDasharray="4 3" opacity="0.7" />
      <path d="M192 494 H266" stroke="#f43f5e" strokeWidth="2.6" opacity="0.75" />

      {/* Cable boundary between Cabinet and Field */}
      <line x1="723" y1="24" x2="723" y2="616" stroke="var(--accent-primary)" strokeWidth="2" strokeDasharray="8 6" opacity="0.5" />

      {/* === FIELD EQUIPMENT ZONE (Right 28%) === */}
      <rect x="736" y="24" width="240" height="592" rx="10" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeWidth="2" strokeDasharray="6 4" />
      <rect x="750" y="38" width="212" height="32" rx="4" fill="var(--bg-elevated)" />
      <text x="856" y="59" textAnchor="middle" fill="var(--accent-primary)" fontSize="11.5" fontFamily="JetBrains Mono" fontWeight="600">
        HIỆN TRƯỜNG (FIELD)
      </text>

      {/* Field connection lines from cabinet */}
      <path d="M696 331 H736 V204 H786" stroke="#22d3ee" strokeWidth="2.2" strokeDasharray="5 4" opacity="0.75" />
      <path d="M696 508 H736 V430 H782" stroke="#10b981" strokeWidth="2.2" strokeDasharray="5 4" opacity="0.75" />

      {/* -B1 Inductive Sensor (center 856, 204 => 85.6%, 31.9%) */}
      <g>
        <rect x="762" y="130" width="188" height="148" rx="8" fill="var(--bg-inset)" stroke="#22d3ee" strokeWidth="1.6" />
        <text x="856" y="152" textAnchor="middle" fill="#22d3ee" fontSize="9.5" fontFamily="JetBrains Mono" fontWeight="600">CẢM BIẾN TRÊN BĂNG TẢI</text>
        {/* Conveyor target */}
        <rect x="784" y="176" width="14" height="56" rx="2" fill="var(--svg-body-light)" stroke="#22d3ee" strokeWidth="1.2" strokeDasharray="3 2" />
        {/* Sensor body */}
        <rect x="814" y="190" width="12" height="28" rx="2" fill="#0284c7" stroke="var(--svg-stroke)" />
        <rect x="826" y="188" width="76" height="32" rx="2" fill="var(--svg-body)" stroke="#22d3ee" strokeWidth="1.8" />
        <circle cx="912" cy="204" r="5" fill="#f59e0b" />
        <text x="856" y="256" textAnchor="middle" fill="var(--svg-label)" fontSize="11" fontFamily="JetBrains Mono" fontWeight="700">-B1 (PNP 3-wire)</text>
      </g>

      {/* -Y1 Pneumatic Solenoid Valve (center 856, 430 => 85.6%, 67.2%) */}
      <g>
        <rect x="762" y="356" width="188" height="148" rx="8" fill="var(--bg-inset)" stroke="#10b981" strokeWidth="1.6" />
        <text x="856" y="378" textAnchor="middle" fill="#10b981" fontSize="9.5" fontFamily="JetBrains Mono" fontWeight="600">VAN &amp; XI-LANH KHÍ NÉN</text>
        {/* Coil */}
        <rect x="784" y="408" width="32" height="44" rx="3" fill="var(--svg-body-dark)" stroke="#10b981" strokeWidth="1.5" />
        <circle cx="800" cy="422" r="4" fill="#10b981" />
        {/* Valve body */}
        <rect x="816" y="412" width="90" height="40" rx="4" fill="var(--svg-body)" stroke="#10b981" strokeWidth="1.8" />
        <text x="861" y="436" textAnchor="middle" fill="var(--svg-label)" fontSize="9.5" fontFamily="JetBrains Mono" fontWeight="700">5/2</text>
        {/* Spring */}
        <rect x="906" y="416" width="22" height="32" rx="2" fill="var(--svg-body-light)" stroke="var(--svg-stroke-muted)" />
        <text x="856" y="484" textAnchor="middle" fill="var(--svg-label)" fontSize="11" fontFamily="JetBrains Mono" fontWeight="700">-Y1 (24VDC)</text>
      </g>

      {/* Legend footer in Field Zone */}
      <g fontFamily="JetBrains Mono" fontSize="9.5" fill="var(--text-muted)">
        <rect x="762" y="530" width="188" height="62" rx="6" fill="var(--bg-elevated)" stroke="var(--border-subtle)" />
        <text x="776" y="550" fill="var(--text-primary)" fontWeight="600">Gợi ý tương tác:</text>
        <text x="776" y="568">• Bấm tag (-Q1, -U1...)</text>
        <text x="776" y="582">• Hoặc bật Sửa Hotspot</text>
      </g>
    </svg>
  );
}
