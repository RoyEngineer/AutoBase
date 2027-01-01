export function RobotPackagingCellSvg() {
  return (
    <svg
      viewBox="0 0 1000 640"
      className="w-full h-auto block select-none"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Sơ đồ bố trí Dây chuyền Đóng gói và Trạm Cobot + Vision"
    >
      <rect width="1000" height="640" fill="var(--bg-canvas)" />

      {/* Floor Frame */}
      <rect x="20" y="20" width="960" height="600" rx="10" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeWidth="2" />
      <rect x="34" y="34" width="932" height="36" rx="5" fill="var(--bg-elevated)" />
      <text x="50" y="57" fill="var(--text-primary)" fontSize="13" fontFamily="JetBrains Mono" fontWeight="700">
        DÂY CHUYỀN ĐÓNG GÓI &amp; TRẠM COBOT / VISION — ISO/TS 15066
      </text>
      <text x="950" y="57" textAnchor="end" fill="#10b981" fontSize="10.5" fontFamily="JetBrains Mono" fontWeight="600">
        CYCLE: 1.8s / PCS · PL e
      </text>

      {/* Safety Cell Dashed Boundary */}
      <rect x="465" y="110" width="355" height="450" rx="16" fill="#10b981" fillOpacity="0.04" stroke="#10b981" strokeWidth="2" strokeDasharray="10 6" />
      <text x="485" y="135" fill="#059669" fontSize="10.5" fontFamily="JetBrains Mono" fontWeight="700">
        VÙNG AN TOÀN COBOT (SAFE ZONE)
      </text>

      {/* Main Conveyor Belt */}
      <g>
        <rect x="65" y="295" width="585" height="86" rx="43" fill="var(--bg-inset)" stroke="var(--svg-stroke)" strokeWidth="2.8" />
        <circle cx="108" cy="338" r="24" fill="var(--svg-body)" stroke="var(--svg-stroke)" strokeWidth="2" />
        <circle cx="607" cy="338" r="24" fill="var(--svg-body)" stroke="var(--svg-stroke)" strokeWidth="2" />
        {/* Packages moving right */}
        {[175, 285, 415, 520].map((px) => (
          <rect key={px} x={px} y="308" width="46" height="60" rx="6" fill="#f59e0b" fillOpacity="0.28" stroke="#d97706" strokeWidth="1.8" />
        ))}
        <text x="180" y="405" fill="var(--text-muted)" fontSize="10" fontFamily="JetBrains Mono">BĂNG TẢI CẤP LIỆU → → →</text>
      </g>

      {/* Conveyor VFD drive box (13%, 78%) */}
      <rect x="78" y="468" width="104" height="64" rx="8" fill="var(--bg-elevated)" stroke="#2563eb" strokeWidth="2" />
      <line x1="130" y1="381" x2="130" y2="468" stroke="#2563eb" strokeWidth="1.8" strokeDasharray="4 4" />
      <text x="130" y="505" textAnchor="middle" fill="var(--svg-label)" fontSize="10.5" fontFamily="JetBrains Mono" fontWeight="700">VFD</text>

      {/* Rotary Cut / Indexing Servo Unit (36%, 72%) */}
      <rect x="308" y="425" width="104" height="72" rx="8" fill="var(--bg-elevated)" stroke="#7c3aed" strokeWidth="2" />
      <line x1="360" y1="381" x2="360" y2="425" stroke="#7c3aed" strokeWidth="2" />
      <text x="360" y="466" textAnchor="middle" fill="var(--svg-label)" fontSize="10.5" fontFamily="JetBrains Mono" fontWeight="700">SERVO</text>

      {/* Vision Gantry Bridge (54%, 30%) */}
      <rect x="505" y="160" width="70" height="58" rx="8" fill="var(--bg-elevated)" stroke="#0284c7" strokeWidth="2.2" />
      <path d="M518 218 L495 295 M562 218 L585 295" stroke="#0284c7" strokeWidth="1.6" strokeDasharray="4 4" />
      <polygon points="495,295 585,295 562,218 518,218" fill="#38bdf8" fillOpacity="0.14" />

      {/* Cobot Base & Arm (72%, 48%) */}
      <g>
        <circle cx="720" cy="308" r="64" fill="var(--bg-inset)" stroke="#0f766e" strokeWidth="2" strokeDasharray="6 4" />
        <rect x="692" y="280" width="56" height="56" rx="12" fill="var(--svg-body)" stroke="#0f766e" strokeWidth="2.5" />
        <path d="M720 280 L680 232 L630 295" stroke="#0f766e" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="720" cy="280" r="9" fill="#0f766e" />
        <circle cx="680" cy="232" r="8" fill="#0f766e" />
      </g>

      {/* Output Pallet Zone */}
      <rect x="664" y="406" width="112" height="72" rx="6" fill="var(--bg-inset)" stroke="var(--border-strong)" strokeWidth="1.8" />
      <text x="720" y="446" textAnchor="middle" fill="var(--text-muted)" fontSize="10" fontFamily="JetBrains Mono" fontWeight="600">PALLET / THÙNG</text>

      {/* Light Curtain Pair (72%, 84%) */}
      <rect x="635" y="520" width="14" height="36" rx="3" fill="#fef3c7" stroke="#d97706" strokeWidth="2" />
      <rect x="791" y="520" width="14" height="36" rx="3" fill="#fef3c7" stroke="#d97706" strokeWidth="2" />
      <line x1="649" y1="532" x2="791" y2="532" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="5 4" />
      <line x1="649" y1="544" x2="791" y2="544" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="5 4" />

      {/* Operator Control Column (right side x=840..940) */}
      <rect x="838" y="96" width="104" height="464" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="2" />
      <text x="890" y="116" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5" fontFamily="JetBrains Mono" fontWeight="700">TRẠM ĐIỀU KHIỂN</text>
      {/* Stack light */}
      <rect x="880" y="128" width="20" height="58" rx="6" fill="#1e293b" />
      <circle cx="890" cy="142" r="6" fill="#ef4444" />
      <circle cx="890" cy="157" r="6" fill="#f59e0b" />
      <circle cx="890" cy="172" r="6" fill="#22c55e" />
      {/* HMI slot */}
      <rect x="852" y="216" width="76" height="58" rx="6" fill="#0f172a" stroke="#64748b" strokeWidth="2" />
      <rect x="860" y="224" width="60" height="42" rx="3" fill="#1e3a8a" />
      {/* Safety relay slot */}
      <rect x="856" y="346" width="68" height="54" rx="6" fill="#fef3c7" stroke="#d97706" strokeWidth="1.8" />
      {/* E-stop */}
      <circle cx="890" cy="498" r="24" fill="#facc15" stroke="#a16207" strokeWidth="2" />
      <circle cx="890" cy="498" r="14" fill="#dc2626" />

      {/* Footer Note */}
      <text x="50" y="592" fill="var(--text-muted)" fontSize="10" fontFamily="Inter, sans-serif">
        Bấm vào từng điểm tag (CAM-01, ROB-01, LC-01, B-MARK, E-STOP...) để xem thiết bị &amp; tiêu chuẩn an toàn.
      </text>
    </svg>
  );
}
