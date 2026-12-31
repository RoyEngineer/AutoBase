export function MccCabinetSvg() {
  return (
    <svg
      viewBox="0 0 1000 640"
      className="w-full h-auto block select-none"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Sơ đồ tủ động lực và biến tần MCC (+MCC01)"
    >
      <rect width="1000" height="640" fill="var(--bg-canvas)" />

      {/* Main MCC Enclosure */}
      <rect x="24" y="24" width="686" height="592" rx="10" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeWidth="2.5" />
      <rect x="38" y="38" width="658" height="564" rx="6" fill="var(--bg-inset)" stroke="var(--border-subtle)" strokeWidth="1.5" />
      <rect x="38" y="38" width="658" height="32" rx="4" fill="var(--bg-elevated)" />
      <text x="54" y="59" fill="var(--text-primary)" fontSize="12" fontFamily="JetBrains Mono" fontWeight="600">
        TỦ ĐỘNG LỰC &amp; BIẾN TẦN (+MCC01) — 380/400VAC 3P 50Hz
      </text>
      <circle cx="670" cy="54" r="5" fill="#10b981" />
      <text x="656" y="58" textAnchor="end" fill="#10b981" fontSize="10" fontFamily="JetBrains Mono">
        POWER ON
      </text>

      {/* Top Wire Duct */}
      <rect x="56" y="80" width="622" height="16" rx="2" fill="var(--svg-body-dark)" stroke="var(--border-subtle)" />
      {Array.from({ length: 24 }).map((_, i) => (
        <line key={`mt-${i}`} x1={70 + i * 25} y1="80" x2={70 + i * 25} y2="96" stroke="var(--border-strong)" strokeWidth="1" />
      ))}

      {/* === ROW 1: INCOMING & METERING === */}
      <rect x="56" y="150" width="622" height="14" fill="var(--svg-body-dark)" stroke="var(--border-strong)" strokeWidth="1" />
      <text x="668" y="138" textAnchor="end" fill="var(--text-muted)" fontSize="10" fontFamily="JetBrains Mono">
        TẦNG 1: ĐẦU VÀO &amp; ĐO ĐẾM
      </text>

      {/* -QS1 Load Break Switch (center 115, 157 => 11.5%, 24.5%) */}
      <g>
        <rect x="76" y="106" width="78" height="102" rx="5" fill="var(--svg-body)" stroke="#dc2626" strokeWidth="1.8" />
        <rect x="90" y="122" width="50" height="50" rx="6" fill="#facc15" stroke="#a16207" strokeWidth="1.5" />
        <rect x="109" y="127" width="12" height="40" rx="3" fill="#dc2626" transform="rotate(30 115 147)" />
        <text x="115" y="196" textAnchor="middle" fill="var(--svg-label)" fontSize="11" fontFamily="JetBrains Mono" fontWeight="700">-QS1</text>
      </g>

      {/* -Q1 MCCB (center 245, 157 => 24.5%, 24.5%) */}
      <g>
        <rect x="200" y="104" width="90" height="106" rx="5" fill="var(--svg-body)" stroke="#b45309" strokeWidth="1.8" />
        <rect x="218" y="118" width="54" height="14" rx="2" fill="var(--svg-body-dark)" />
        <rect x="228" y="140" width="34" height="32" rx="3" fill="#1e293b" />
        <rect x="236" y="148" width="18" height="16" rx="2" fill="#f59e0b" />
        <text x="245" y="196" textAnchor="middle" fill="var(--svg-label)" fontSize="11" fontFamily="JetBrains Mono" fontWeight="700">-Q1 MCCB</text>
      </g>

      {/* -KV1 Phase Monitor Relay (center 375, 157 => 37.5%, 24.5%) */}
      <g>
        <rect x="342" y="108" width="66" height="98" rx="4" fill="var(--svg-body)" stroke="#64748b" strokeWidth="1.6" />
        <circle cx="358" cy="126" r="3.5" fill="#10b981" />
        <circle cx="375" cy="126" r="3.5" fill="#f59e0b" />
        <circle cx="392" cy="126" r="3.5" fill="#ef4444" />
        <circle cx="375" cy="150" r="8" fill="var(--svg-body-dark)" stroke="#475569" strokeWidth="1.2" />
        <circle cx="375" cy="172" r="8" fill="var(--svg-body-dark)" stroke="#475569" strokeWidth="1.2" />
        <text x="375" y="196" textAnchor="middle" fill="var(--svg-label)" fontSize="10" fontFamily="JetBrains Mono" fontWeight="700">-KV1</text>
      </g>

      {/* -P1 Power Meter (center 515, 157 => 51.5%, 24.5%) */}
      <g>
        <rect x="466" y="106" width="98" height="102" rx="5" fill="var(--svg-body)" stroke="#0369a1" strokeWidth="1.8" />
        <rect x="478" y="118" width="74" height="44" rx="3" fill="#0f172a" />
        <text x="515" y="138" textAnchor="middle" fill="#38bdf8" fontSize="10" fontFamily="JetBrains Mono" fontWeight="700">398.4 V</text>
        <text x="515" y="153" textAnchor="middle" fill="#4ade80" fontSize="8.5" fontFamily="JetBrains Mono">cosφ 0.96</text>
        <rect x="484" y="169" width="12" height="8" rx="1" fill="#475569" />
        <rect x="509" y="169" width="12" height="8" rx="1" fill="#475569" />
        <rect x="534" y="169" width="12" height="8" rx="1" fill="#475569" />
        <text x="515" y="196" textAnchor="middle" fill="var(--svg-label)" fontSize="10" fontFamily="JetBrains Mono" fontWeight="700">-P1 PM</text>
      </g>

      {/* Wire Duct 2 */}
      <rect x="56" y="232" width="622" height="20" rx="2" fill="var(--svg-body-dark)" stroke="var(--border-subtle)" />
      {Array.from({ length: 24 }).map((_, i) => (
        <line key={`mm-${i}`} x1={70 + i * 25} y1="232" x2={70 + i * 25} y2="252" stroke="var(--border-strong)" strokeWidth="1" />
      ))}

      {/* === ROW 2: MOTOR PROTECTION & SWITCHING === */}
      <rect x="56" y="322" width="622" height="14" fill="var(--svg-body-dark)" stroke="var(--border-strong)" strokeWidth="1" />
      <text x="668" y="310" textAnchor="end" fill="var(--text-muted)" fontSize="10" fontFamily="JetBrains Mono">
        TẦNG 2: BẢO VỆ &amp; ĐÓNG CẮT TẢI
      </text>

      {/* -Q2 MPCB (center 130, 330 => 13.0%, 51.5%) */}
      <g>
        <rect x="90" y="276" width="80" height="108" rx="4" fill="var(--svg-body)" stroke="#b45309" strokeWidth="1.8" />
        <rect x="102" y="290" width="22" height="14" rx="2" fill="#10b981" />
        <rect x="136" y="290" width="22" height="14" rx="2" fill="#ef4444" />
        <circle cx="130" cy="332" r="14" fill="var(--svg-body-dark)" stroke="#b45309" strokeWidth="1.5" />
        <line x1="130" y1="332" x2="138" y2="324" stroke="#b45309" strokeWidth="2" />
        <text x="130" y="370" textAnchor="middle" fill="var(--svg-label)" fontSize="11" fontFamily="JetBrains Mono" fontWeight="700">-Q2 MPCB</text>
      </g>

      {/* -KM1 Contactor (center 270, 330 => 27.0%, 51.5%) */}
      <g>
        <rect x="226" y="276" width="88" height="108" rx="4" fill="var(--svg-body)" stroke="#be123c" strokeWidth="1.8" />
        <rect x="238" y="290" width="64" height="36" rx="3" fill="var(--svg-body-dark)" />
        <rect x="248" y="336" width="44" height="18" rx="2" fill="#be123c" fillOpacity="0.2" stroke="#be123c" strokeWidth="1.2" />
        <text x="270" y="349" textAnchor="middle" fill="#be123c" fontSize="9" fontFamily="JetBrains Mono" fontWeight="700">AC-3</text>
        <text x="270" y="370" textAnchor="middle" fill="var(--svg-label)" fontSize="11" fontFamily="JetBrains Mono" fontWeight="700">-KM1</text>
      </g>

      {/* -FR1 Overload Relay (center 410, 330 => 41.0%, 51.5%) */}
      <g>
        <rect x="370" y="278" width="80" height="104" rx="4" fill="var(--svg-body)" stroke="#c2410c" strokeWidth="1.6" />
        <rect x="384" y="292" width="18" height="16" rx="2" fill="#3b82f6" />
        <rect x="418" y="292" width="18" height="16" rx="2" fill="#ef4444" />
        <circle cx="410" cy="332" r="13" fill="var(--svg-body-dark)" stroke="#c2410c" strokeWidth="1.4" />
        <text x="410" y="370" textAnchor="middle" fill="var(--svg-label)" fontSize="10.5" fontFamily="JetBrains Mono" fontWeight="700">-FR1 OLR</text>
      </g>

      {/* -Z1 EMC Filter (center 555, 330 => 55.5%, 51.5%) */}
      <g>
        <rect x="514" y="278" width="82" height="104" rx="4" fill="var(--svg-body)" stroke="#475569" strokeWidth="1.6" />
        <rect x="526" y="296" width="58" height="44" rx="3" fill="var(--svg-body-dark)" />
        <path d="M534 318 h8 l4-10 6 20 6-14 4 4 h8" stroke="#64748b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <text x="555" y="370" textAnchor="middle" fill="var(--svg-label)" fontSize="10.5" fontFamily="JetBrains Mono" fontWeight="700">-Z1 EMC</text>
      </g>

      {/* Wire Duct 3 */}
      <rect x="56" y="408" width="622" height="20" rx="2" fill="var(--svg-body-dark)" stroke="var(--border-subtle)" />
      {Array.from({ length: 24 }).map((_, i) => (
        <line key={`mb-${i}`} x1={70 + i * 25} y1="408" x2={70 + i * 25} y2="428" stroke="var(--border-strong)" strokeWidth="1" />
      ))}

      {/* === ROW 3: VFD & BRAKING RESISTOR === */}
      <text x="668" y="454" textAnchor="end" fill="var(--text-muted)" fontSize="10" fontFamily="JetBrains Mono">
        TẦNG 3: TRUYỀN ĐỘNG BIẾN TẦN
      </text>

      {/* -U1 VFD (center 220, 502 => 22.0%, 78.5%) */}
      <g>
        <rect x="148" y="446" width="144" height="132" rx="6" fill="var(--svg-body)" stroke="#be123c" strokeWidth="2" />
        <rect x="164" y="462" width="112" height="40" rx="4" fill="#0f172a" />
        <text x="220" y="487" textAnchor="middle" fill="#4ade80" fontSize="15" fontFamily="JetBrains Mono" fontWeight="700">50.0 Hz</text>
        {[514, 526, 538, 550].map((y) => (
          <line key={y} x1="168" y1={y} x2="272" y2={y} stroke="var(--border-strong)" strokeWidth="2" />
        ))}
        <text x="220" y="569" textAnchor="middle" fill="var(--svg-label)" fontSize="11" fontFamily="JetBrains Mono" fontWeight="700">-U1 VFD</text>
      </g>

      {/* -R1 Braking Resistor (center 470, 502 => 47.0%, 78.5%) */}
      <g>
        <rect x="394" y="456" width="152" height="112" rx="5" fill="var(--svg-body)" stroke="#64748b" strokeWidth="1.8" />
        {[472, 486, 500, 514, 528].map((y) => (
          <rect key={y} x="410" y={y} width="120" height="8" rx="2" fill="var(--svg-body-dark)" stroke="#94a3b8" strokeWidth="0.8" />
        ))}
        <text x="470" y="556" textAnchor="middle" fill="var(--svg-label)" fontSize="10.5" fontFamily="JetBrains Mono" fontWeight="700">-R1 BRAKING</text>
      </g>

      {/* Power Bus Line to Field Motor */}
      <path d="M292 512 H735 V340 H790" stroke="#be123c" strokeWidth="2" strokeDasharray="6 4" />
      <text x="720" y="498" textAnchor="end" fill="#be123c" fontSize="9.5" fontFamily="JetBrains Mono">U / V / W (Shielded)</text>

      {/* === RIGHT FIELD BAY: MOTOR LOAD === */}
      <rect x="742" y="24" width="234" height="592" rx="10" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeWidth="2" strokeDasharray="6 4" />
      <rect x="756" y="38" width="206" height="32" rx="4" fill="var(--bg-elevated)" />
      <text x="859" y="58" textAnchor="middle" fill="var(--text-primary)" fontSize="11" fontFamily="JetBrains Mono" fontWeight="600">
        HIỆN TRƯỜNG (TẢI ĐỘNG CƠ)
      </text>

      {/* -M1 AC Induction Motor (center 850, 333 => 85.0%, 52.0%) */}
      <g>
        <rect x="774" y="256" width="156" height="154" rx="10" fill="var(--bg-elevated)" stroke="#475569" strokeWidth="1.5" />
        {/* Terminal box */}
        <rect x="826" y="274" width="44" height="22" rx="3" fill="var(--svg-body)" stroke="#334155" strokeWidth="1.5" />
        {/* Stator body */}
        <rect x="798" y="296" width="102" height="70" rx="5" fill="#475569" stroke="#1e293b" strokeWidth="1.8" />
        {[308, 318, 328, 338, 348, 358].map((y) => (
          <line key={y} x1="802" y1={y} x2="896" y2={y} stroke="#1e293b" strokeWidth="2" />
        ))}
        {/* Shaft */}
        <rect x="900" y="324" width="20" height="14" rx="2" fill="#cbd5e1" stroke="#334155" strokeWidth="1.2" />
        {/* Feet */}
        <rect x="792" y="366" width="114" height="8" rx="2" fill="#334155" />
        <text x="852" y="397" textAnchor="middle" fill="var(--text-primary)" fontSize="11" fontFamily="JetBrains Mono" fontWeight="700">-M1 IE3 3~</text>
      </g>
    </svg>
  );
}
