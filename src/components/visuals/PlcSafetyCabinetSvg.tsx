export function PlcSafetyCabinetSvg() {
  return (
    <svg
      viewBox="0 0 1000 640"
      className="w-full h-auto block select-none"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Sơ đồ tủ PLC, Safety và Mạng công nghiệp (+PLC01)"
    >
      <rect width="1000" height="640" fill="var(--bg-canvas)" />

      {/* Main Enclosure */}
      <rect x="24" y="24" width="686" height="592" rx="10" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeWidth="2.5" />
      <rect x="38" y="38" width="658" height="564" rx="6" fill="var(--bg-inset)" stroke="var(--border-subtle)" strokeWidth="1.5" />
      <rect x="38" y="38" width="658" height="32" rx="4" fill="var(--bg-elevated)" />
      <text x="54" y="59" fill="var(--text-primary)" fontSize="12" fontFamily="JetBrains Mono" fontWeight="600">
        TỦ PLC, SAFETY &amp; MẠNG CN (+PLC01) — 24VDC / PROFINET / PL e
      </text>
      <circle cx="670" cy="54" r="5" fill="#10b981" />
      <text x="656" y="58" textAnchor="end" fill="#10b981" fontSize="10" fontFamily="JetBrains Mono">
        SIL 3 OK
      </text>

      {/* Top Wire Duct */}
      <rect x="56" y="80" width="622" height="16" rx="2" fill="var(--svg-body-dark)" stroke="var(--border-subtle)" />
      {Array.from({ length: 24 }).map((_, i) => (
        <line key={`pt-${i}`} x1={70 + i * 25} y1="80" x2={70 + i * 25} y2="96" stroke="var(--border-strong)" strokeWidth="1" />
      ))}

      {/* === ROW 1: SURGE, MCB, PSU & DC-UPS === */}
      <rect x="56" y="152" width="622" height="14" fill="var(--svg-body-dark)" stroke="var(--border-strong)" strokeWidth="1" />
      <text x="668" y="138" textAnchor="end" fill="var(--text-muted)" fontSize="10" fontFamily="JetBrains Mono">
        TẦNG 1: NGUỒN SẠCH 24VDC
      </text>

      {/* -F1 SPD (center 120, 160 => 12.0%, 25.0%) */}
      <g>
        <rect x="82" y="108" width="76" height="104" rx="4" fill="var(--svg-body)" stroke="#d97706" strokeWidth="1.8" />
        <rect x="94" y="124" width="14" height="44" rx="2" fill="#22c55e" fillOpacity="0.25" stroke="#16a34a" strokeWidth="1" />
        <rect x="113" y="124" width="14" height="44" rx="2" fill="#22c55e" fillOpacity="0.25" stroke="#16a34a" strokeWidth="1" />
        <rect x="132" y="124" width="14" height="44" rx="2" fill="#22c55e" fillOpacity="0.25" stroke="#16a34a" strokeWidth="1" />
        <text x="120" y="198" textAnchor="middle" fill="var(--svg-label)" fontSize="10.5" fontFamily="JetBrains Mono" fontWeight="700">-F1 SPD</text>
      </g>

      {/* -Q1 MCB (center 245, 160 => 24.5%, 25.0%) */}
      <g>
        <rect x="208" y="108" width="74" height="104" rx="4" fill="var(--svg-body)" stroke="#b45309" strokeWidth="1.8" />
        <rect x="220" y="124" width="50" height="14" rx="2" fill="var(--svg-body-dark)" />
        <rect x="222" y="152" width="46" height="16" rx="2" fill="#b45309" />
        <text x="245" y="198" textAnchor="middle" fill="var(--svg-label)" fontSize="10.5" fontFamily="JetBrains Mono" fontWeight="700">-Q1 MCB</text>
      </g>

      {/* -G1 PSU 24V (center 390, 160 => 39.0%, 25.0%) */}
      <g>
        <rect x="332" y="104" width="116" height="112" rx="5" fill="var(--svg-body)" stroke="#0284c7" strokeWidth="1.8" />
        {[118, 128, 138, 148].map((y) => (
          <rect key={y} x="346" y={y} width="58" height="4" rx="1" fill="var(--svg-body-dark)" />
        ))}
        <circle cx="426" cy="128" r="5" fill="#10b981" />
        <text x="390" y="178" textAnchor="middle" fill="#0284c7" fontSize="11" fontFamily="JetBrains Mono" fontWeight="700">24VDC 20A</text>
        <text x="390" y="202" textAnchor="middle" fill="var(--svg-label)" fontSize="10.5" fontFamily="JetBrains Mono" fontWeight="700">-G1 PSU</text>
      </g>

      {/* -G2 DC-UPS (center 540, 160 => 54.0%, 25.0%) */}
      <g>
        <rect x="490" y="106" width="100" height="108" rx="5" fill="var(--svg-body)" stroke="#047857" strokeWidth="1.8" />
        <rect x="514" y="124" width="52" height="34" rx="3" fill="#10b981" fillOpacity="0.18" stroke="#047857" strokeWidth="1.2" />
        <text x="540" y="146" textAnchor="middle" fill="#047857" fontSize="10" fontFamily="JetBrains Mono" fontWeight="700">UPS 24V</text>
        <text x="540" y="198" textAnchor="middle" fill="var(--svg-label)" fontSize="10.5" fontFamily="JetBrains Mono" fontWeight="700">-G2 UPS</text>
      </g>

      {/* Wire Duct 2 */}
      <rect x="56" y="232" width="622" height="20" rx="2" fill="var(--svg-body-dark)" stroke="var(--border-subtle)" />
      {Array.from({ length: 24 }).map((_, i) => (
        <line key={`pm-${i}`} x1={70 + i * 25} y1="232" x2={70 + i * 25} y2="252" stroke="var(--border-strong)" strokeWidth="1" />
      ))}

      {/* === ROW 2: PLC, SAFETY PLC & SAFETY RELAY === */}
      <rect x="56" y="322" width="622" height="14" fill="var(--svg-body-dark)" stroke="var(--border-strong)" strokeWidth="1" />
      <text x="668" y="308" textAnchor="end" fill="var(--text-muted)" fontSize="10" fontFamily="JetBrains Mono">
        TẦNG 2: PLC &amp; AN TOÀN
      </text>

      {/* -A1 Modular PLC (center 175, 330 => 17.5%, 51.5%) */}
      <g>
        <rect x="76" y="274" width="198" height="112" rx="5" fill="var(--svg-body)" stroke="#6d28d9" strokeWidth="2" />
        <rect x="86" y="284" width="52" height="92" rx="3" fill="#6d28d9" fillOpacity="0.14" stroke="#6d28d9" strokeWidth="1" />
        <text x="112" y="304" textAnchor="middle" fill="#6d28d9" fontSize="9.5" fontFamily="JetBrains Mono" fontWeight="700">CPU</text>
        <circle cx="98" cy="318" r="3" fill="#10b981" />
        <circle cx="112" cy="318" r="3" fill="#10b981" />
        <circle cx="126" cy="318" r="3" fill="#f59e0b" />
        {[144, 176, 208, 240].map((x) => (
          <rect key={x} x={x} y="284" width="26" height="92" rx="2" fill="var(--svg-body-dark)" stroke="#94a3b8" strokeWidth="0.9" />
        ))}
        <text x="175" y="370" textAnchor="middle" fill="var(--svg-label)" fontSize="10.5" fontFamily="JetBrains Mono" fontWeight="700">-A1 PLC</text>
      </g>

      {/* -SF1 Safety PLC (center 375, 330 => 37.5%, 51.5%) */}
      <g>
        <rect x="308" y="274" width="134" height="112" rx="5" fill="#fef08a" stroke="#a16207" strokeWidth="2" />
        <rect x="318" y="284" width="46" height="92" rx="3" fill="#facc15" stroke="#a16207" strokeWidth="1" />
        <text x="341" y="306" textAnchor="middle" fill="#713f12" fontSize="9" fontFamily="JetBrains Mono" fontWeight="700">F-CPU</text>
        <rect x="372" y="284" width="28" height="92" rx="2" fill="#fde047" stroke="#ca8a04" strokeWidth="1" />
        <rect x="404" y="284" width="28" height="92" rx="2" fill="#fde047" stroke="#ca8a04" strokeWidth="1" />
        <text x="375" y="370" textAnchor="middle" fill="#713f12" fontSize="10.5" fontFamily="JetBrains Mono" fontWeight="700">-SF1 F-PLC</text>
      </g>

      {/* -KF1 Safety Relay (center 545, 330 => 54.5%, 51.5%) */}
      <g>
        <rect x="498" y="276" width="94" height="108" rx="5" fill="#fef9c3" stroke="#ca8a04" strokeWidth="1.8" />
        <circle cx="520" cy="300" r="4" fill="#16a34a" />
        <circle cx="545" cy="300" r="4" fill="#eab308" />
        <circle cx="570" cy="300" r="4" fill="#ef4444" />
        <text x="545" y="334" textAnchor="middle" fill="#854d0e" fontSize="10" fontFamily="JetBrains Mono" fontWeight="700">SIL 3 / PL e</text>
        <text x="545" y="370" textAnchor="middle" fill="#713f12" fontSize="10.5" fontFamily="JetBrains Mono" fontWeight="700">-KF1 RELAY</text>
      </g>

      {/* Wire Duct 3 */}
      <rect x="56" y="408" width="622" height="20" rx="2" fill="var(--svg-body-dark)" stroke="var(--border-subtle)" />
      {Array.from({ length: 24 }).map((_, i) => (
        <line key={`pb-${i}`} x1={70 + i * 25} y1="408" x2={70 + i * 25} y2="428" stroke="var(--border-strong)" strokeWidth="1" />
      ))}

      {/* === ROW 3: NETWORK & RELAY OUTPUT === */}
      <rect x="56" y="492" width="622" height="14" fill="var(--svg-body-dark)" stroke="var(--border-strong)" strokeWidth="1" />
      <text x="668" y="476" textAnchor="end" fill="var(--text-muted)" fontSize="10" fontFamily="JetBrains Mono">
        TẦNG 3: MẠNG &amp; I/O ĐỆM
      </text>

      {/* -SW1 Managed Switch (center 175, 499 => 17.5%, 78.0%) */}
      <g>
        <rect x="108" y="446" width="134" height="114" rx="5" fill="var(--svg-body)" stroke="#1d4ed8" strokeWidth="1.8" />
        <g>
          {[122, 148, 174, 200].map((x) => (
            <rect key={x} x={x} y="472" width="18" height="18" rx="2" fill="#0f172a" stroke="#64748b" strokeWidth="1" />
          ))}
          {[122, 148, 174, 200].map((x) => (
            <rect key={`b-${x}`} x={x} y="498" width="18" height="18" rx="2" fill="#0f172a" stroke="#64748b" strokeWidth="1" />
          ))}
        </g>
        <text x="175" y="544" textAnchor="middle" fill="var(--svg-label)" fontSize="10.5" fontFamily="JetBrains Mono" fontWeight="700">-SW1 SWITCH</text>
      </g>

      {/* -IOL1 IO-Link Master (center 365, 499 => 36.5%, 78.0%) */}
      <g>
        <rect x="304" y="448" width="122" height="110" rx="5" fill="var(--svg-body)" stroke="#0e7490" strokeWidth="1.8" />
        {[324, 352, 380, 406].map((cx) => (
          <g key={cx}>
            <circle cx={cx} cy="482" r="7" fill="var(--svg-body-dark)" stroke="#0e7490" strokeWidth="1.4" />
            <circle cx={cx} cy="508" r="7" fill="var(--svg-body-dark)" stroke="#0e7490" strokeWidth="1.4" />
          </g>
        ))}
        <text x="365" y="544" textAnchor="middle" fill="var(--svg-label)" fontSize="10" fontFamily="JetBrains Mono" fontWeight="700">-IOL1 MASTER</text>
      </g>

      {/* -K1 Interface Relays (center 545, 499 => 54.5%, 78.0%) */}
      <g>
        <rect x="492" y="448" width="106" height="110" rx="5" fill="var(--svg-body)" stroke="#475569" strokeWidth="1.6" />
        {[504, 520, 536, 552, 568].map((x) => (
          <rect key={x} x={x} y="466" width="12" height="62" rx="2" fill="var(--svg-body-dark)" stroke="#64748b" strokeWidth="0.9" />
        ))}
        <text x="545" y="544" textAnchor="middle" fill="var(--svg-label)" fontSize="10.5" fontFamily="JetBrains Mono" fontWeight="700">-K1 RELAYS</text>
      </g>

      {/* Field safety wiring */}
      <path d="M592 330 H736 V198 H786" stroke="#ca8a04" strokeWidth="2" strokeDasharray="5 4" />
      <path d="M442 330 H736 V430 H786" stroke="#ca8a04" strokeWidth="2" strokeDasharray="5 4" />

      {/* === RIGHT FIELD SAFETY BAY === */}
      <rect x="742" y="24" width="234" height="592" rx="10" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeWidth="2" strokeDasharray="6 4" />
      <rect x="756" y="38" width="206" height="32" rx="4" fill="var(--bg-elevated)" />
      <text x="859" y="58" textAnchor="middle" fill="var(--text-primary)" fontSize="11" fontFamily="JetBrains Mono" fontWeight="600">
        AN TOÀN HIỆN TRƯỜNG
      </text>

      {/* -SB1 E-Stop (center 850, 198 => 85.0%, 31.0%) */}
      <g>
        <rect x="778" y="132" width="144" height="132" rx="10" fill="#fef9c3" stroke="#ca8a04" strokeWidth="1.6" />
        <circle cx="850" cy="188" r="32" fill="#dc2626" stroke="#7f1d1d" strokeWidth="2.5" />
        <circle cx="850" cy="188" r="18" fill="#ef4444" stroke="#fca5a5" strokeWidth="1.2" />
        <text x="850" y="246" textAnchor="middle" fill="#713f12" fontSize="11" fontFamily="JetBrains Mono" fontWeight="700">-SB1 E-STOP</text>
      </g>

      {/* -BG1 Light Curtain (center 850, 429 => 85.0%, 67.0%) */}
      <g>
        <rect x="778" y="352" width="144" height="154" rx="10" fill="var(--bg-elevated)" stroke="#ca8a04" strokeWidth="1.6" />
        <rect x="802" y="374" width="20" height="96" rx="4" fill="#facc15" stroke="#a16207" strokeWidth="1.5" />
        <rect x="878" y="374" width="20" height="96" rx="4" fill="#facc15" stroke="#a16207" strokeWidth="1.5" />
        {[388, 404, 420, 436, 452].map((y) => (
          <line key={y} x1="824" y1={y} x2="876" y2={y} stroke="#ef4444" strokeWidth="1.6" strokeDasharray="4 3" />
        ))}
        <text x="850" y="492" textAnchor="middle" fill="var(--text-primary)" fontSize="10.5" fontFamily="JetBrains Mono" fontWeight="700">-BG1 CURTAIN</text>
      </g>
    </svg>
  );
}
