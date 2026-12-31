import { useEffect, useState, type ReactNode } from 'react';
import { AlertTriangle, CheckCircle2, Maximize2, Minus, Plus, X } from 'lucide-react';

interface CircuitDef {
  id: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  standard: string;
  legend: Array<{ terminal: string; desc: string }>;
  checklist: string[];
  trap: string;
  renderSvg: () => ReactNode;
}

const CIRCUITS: CircuitDef[] = [
  {
    id: 'dol',
    title: 'Khởi động trực tiếp (DOL)',
    shortTitle: 'DOL',
    subtitle: 'MPCB → Contactor → Động cơ 3 pha + Mạch tự giữ Start/Stop',
    standard: 'IEC 60947-4-1',
    legend: [
      { terminal: '-Q1 (1/3/5 → 2/4/6)', desc: 'MPCB bảo vệ ngắn mạch & quá tải động cơ' },
      { terminal: '-KM1 (1/3/5 → 2/4/6)', desc: 'Contactor động lực đóng cắt tải AC-3' },
      { terminal: '-KM1 (13–14)', desc: 'Tiếp điểm phụ thường mở tự giữ nút Start' },
      { terminal: '-Q1 (NO phụ)', desc: 'Tiếp điểm phụ báo nhảy MPCB về đèn Fault / PLC' },
      { terminal: 'A1 / A2', desc: 'Cuộn hút Contactor (kiểm tra kỹ 24VDC hay 220VAC)' },
    ],
    checklist: [
      'Chỉnh dòng cắt nhiệt trên MPCB đúng bằng dòng định mức In trên nhãn động cơ.',
      'Nút Stop (-S0) luôn dùng tiếp điểm thường đóng NC để an toàn khi đứt dây.',
      'Lắp diode/RC snubber dập xung song song A1–A2 để bảo vệ tiếp điểm rơ-le PLC.',
    ],
    trap: 'Nhầm cuộn hút 24VDC (BD) thành 220VAC (M7) sẽ làm cháy cuộn contactor ngay lúc cấp điện.',
    renderSvg: () => (
      <svg viewBox="0 0 760 270" className="w-full h-auto" fill="none">
        {/* Power rails */}
        <line x1="60" y1="30" x2="260" y2="30" stroke="#dc2626" strokeWidth="2.5" />
        <line x1="60" y1="42" x2="260" y2="42" stroke="#d97706" strokeWidth="2.5" />
        <line x1="60" y1="54" x2="260" y2="54" stroke="#2563eb" strokeWidth="2.5" />
        <text x="20" y="34" fontSize="11" fontWeight="600" fill="#dc2626">L1</text>
        <text x="20" y="46" fontSize="11" fontWeight="600" fill="#d97706">L2</text>
        <text x="20" y="58" fontSize="11" fontWeight="600" fill="#2563eb">L3</text>

        {/* 3 vertical power lines */}
        {[120, 160, 200].map((x, i) => (
          <line key={x} x1={x} y1={30 + i * 12} x2={x} y2="205" stroke={i === 0 ? '#dc2626' : i === 1 ? '#d97706' : '#2563eb'} strokeWidth="2" />
        ))}
        {/* MPCB -Q1 */}
        <rect x="96" y="78" width="128" height="36" rx="6" fill="#ffffff" stroke="#111827" strokeWidth="2" />
        <text x="160" y="100" textAnchor="middle" fontSize="11" fontWeight="700" fill="#111827">-Q1 MPCB</text>
        {/* Contactor -KM1 */}
        <rect x="96" y="138" width="128" height="36" rx="6" fill="#ffffff" stroke="#111827" strokeWidth="2" />
        <text x="160" y="160" textAnchor="middle" fontSize="11" fontWeight="700" fill="#111827">-KM1 (AC-3)</text>
        {/* Motor */}
        <circle cx="160" cy="222" r="28" fill="#f3f4f6" stroke="#111827" strokeWidth="2" />
        <text x="160" y="220" textAnchor="middle" fontSize="13" fontWeight="700" fill="#111827">M</text>
        <text x="160" y="235" textAnchor="middle" fontSize="10" fill="#4b5563">3~</text>
        <text x="160" y="64" textAnchor="middle" fontSize="10" fill="#6b7280">MẠCH ĐỘNG LỰC</text>

        {/* Divider */}
        <line x1="300" y1="20" x2="300" y2="250" stroke="#e5e7eb" strokeDasharray="5 5" />

        {/* Control Circuit */}
        <text x="530" y="26" textAnchor="middle" fontSize="10" fill="#6b7280">MẠCH ĐIỀU KHIỂN (24VDC / 220VAC)</text>
        <line x1="340" y1="45" x2="720" y2="45" stroke="#111827" strokeWidth="2" />
        <text x="320" y="49" fontSize="10" fontWeight="600" fill="#111827">L+</text>
        <line x1="340" y1="230" x2="720" y2="230" stroke="#4b5563" strokeWidth="2" />
        <text x="320" y="234" fontSize="10" fontWeight="600" fill="#4b5563">0V/N</text>

        {/* Stop -S0 (NC) */}
        <line x1="420" y1="45" x2="420" y2="85" stroke="#111827" strokeWidth="1.8" />
        <rect x="378" y="85" width="84" height="28" rx="5" fill="#fff1f2" stroke="#be123c" strokeWidth="1.8" />
        <text x="420" y="103" textAnchor="middle" fontSize="10" fontWeight="600" fill="#be123c">-S0 STOP (NC)</text>
        <line x1="420" y1="113" x2="420" y2="140" stroke="#111827" strokeWidth="1.8" />

        {/* Start -S1 (NO) || KM1 13-14 */}
        <line x1="380" y1="140" x2="490" y2="140" stroke="#111827" strokeWidth="1.8" />
        <rect x="342" y="146" width="76" height="28" rx="5" fill="#ecfdf5" stroke="#047857" strokeWidth="1.8" />
        <text x="380" y="164" textAnchor="middle" fontSize="10" fontWeight="600" fill="#047857">-S1 START</text>
        <rect x="448" y="146" width="84" height="28" rx="5" fill="#f3f4f6" stroke="#111827" strokeWidth="1.8" />
        <text x="490" y="164" textAnchor="middle" fontSize="10" fontWeight="600" fill="#111827">-KM1 (13–14)</text>
        <line x1="380" y1="174" x2="380" y2="184" stroke="#111827" strokeWidth="1.8" />
        <line x1="490" y1="174" x2="490" y2="184" stroke="#111827" strokeWidth="1.8" />
        <line x1="380" y1="184" x2="490" y2="184" stroke="#111827" strokeWidth="1.8" />
        <line x1="420" y1="184" x2="420" y2="194" stroke="#111827" strokeWidth="1.8" />

        {/* Coil KM1 */}
        <rect x="384" y="194" width="72" height="26" rx="4" fill="#ffffff" stroke="#111827" strokeWidth="2" />
        <text x="420" y="211" textAnchor="middle" fontSize="10" fontWeight="700" fill="#111827">KM1 A1/A2</text>
        <line x1="420" y1="220" x2="420" y2="230" stroke="#111827" strokeWidth="1.8" />

        {/* Run Lamp */}
        <line x1="600" y1="45" x2="600" y2="140" stroke="#111827" strokeWidth="1.8" />
        <rect x="562" y="140" width="76" height="26" rx="4" fill="#f3f4f6" stroke="#111827" strokeWidth="1.5" />
        <text x="600" y="157" textAnchor="middle" fontSize="10" fill="#111827">KM1 NO</text>
        <line x1="600" y1="166" x2="600" y2="190" stroke="#111827" strokeWidth="1.8" />
        <circle cx="600" cy="204" r="14" fill="#dcfce7" stroke="#047857" strokeWidth="2" />
        <text x="600" y="208" textAnchor="middle" fontSize="9" fontWeight="700" fill="#047857">RUN</text>
        <line x1="600" y1="218" x2="600" y2="230" stroke="#111827" strokeWidth="1.8" />

        {/* Fault Lamp */}
        <line x1="690" y1="45" x2="690" y2="140" stroke="#111827" strokeWidth="1.8" />
        <rect x="652" y="140" width="76" height="26" rx="4" fill="#fffbeb" stroke="#b45309" strokeWidth="1.5" />
        <text x="690" y="157" textAnchor="middle" fontSize="10" fill="#b45309">-Q1 TRIP</text>
        <line x1="690" y1="166" x2="690" y2="190" stroke="#111827" strokeWidth="1.8" />
        <circle cx="690" cy="204" r="14" fill="#fee2e2" stroke="#be123c" strokeWidth="2" />
        <text x="690" y="208" textAnchor="middle" fontSize="9" fontWeight="700" fill="#be123c">ERR</text>
        <line x1="690" y1="218" x2="690" y2="230" stroke="#111827" strokeWidth="1.8" />
      </svg>
    ),
  },
  {
    id: 'star-delta',
    title: 'Khởi động Sao–Tam giác (Y / Δ)',
    shortTitle: 'Sao–Tam giác',
    subtitle: '3 Contactor (-KM Main, -KY Sao, -KD Tam giác) + Timer + Khóa chéo',
    standard: 'IEC 60947-4-1',
    legend: [
      { terminal: '-KM (Main)', desc: 'Cấp nguồn 3 pha vào đầu U1 / V1 / W1 động cơ' },
      { terminal: '-KY (Star)', desc: 'Chập ngắn U2–V2–W2 trong thời gian khởi động (5–10s)' },
      { terminal: '-KD (Delta)', desc: 'Đấu U1-W2, V1-U2, W1-V2 khi chạy ổn định' },
      { terminal: 'NC -KY ↔ NC -KD', desc: 'Khóa chéo điện & cơ khí bắt buộc để không ngắn mạch pha' },
      { terminal: '-KT Timer', desc: 'Đặt 5–10s, nên có dead-time 30–50ms giữa Y → Δ' },
    ],
    checklist: [
      'Động cơ phải ghi nhãn Δ/Y = 380/660V (cuộn dây chịu được 380V khi đấu Tam giác).',
      'Bắt buộc lắp khóa chéo cơ khí + khóa chéo điện NC giữa -KY và -KD.',
      'Nếu đặt rơ-le nhiệt dưới -KM (pha động cơ), chỉnh dòng ≈ 0.58 × In.',
    ],
    trap: 'Chuyển Sao → Tam giác quá nhanh không có khoảng trễ dập hồ quang gây nổ ngắn mạch liên pha trên thanh chập.',
    renderSvg: () => (
      <svg viewBox="0 0 760 250" className="w-full h-auto" fill="none">
        <line x1="60" y1="32" x2="700" y2="32" stroke="#111827" strokeWidth="2" />
        <text x="20" y="36" fontSize="11" fontWeight="600" fill="#111827">L1/L2/L3</text>
        <rect x="90" y="54" width="120" height="38" rx="6" fill="#ffffff" stroke="#111827" strokeWidth="2" />
        <text x="150" y="77" textAnchor="middle" fontSize="11" fontWeight="700" fill="#111827">-KM MAIN (In×0.58)</text>
        <rect x="250" y="54" width="120" height="38" rx="6" fill="#f0fdf4" stroke="#047857" strokeWidth="2" />
        <text x="310" y="77" textAnchor="middle" fontSize="11" fontWeight="700" fill="#047857">-KD DELTA (In×0.58)</text>
        <rect x="410" y="54" width="120" height="38" rx="6" fill="#fffbeb" stroke="#b45309" strokeWidth="2" />
        <text x="470" y="77" textAnchor="middle" fontSize="11" fontWeight="700" fill="#b45309">-KY STAR (Chập đầu)</text>
        <rect x="570" y="54" width="120" height="38" rx="6" fill="#f3f4f6" stroke="#111827" strokeWidth="2" />
        <text x="630" y="77" textAnchor="middle" fontSize="11" fontWeight="700" fill="#111827">-KT TIMER (5–10s)</text>

        <line x1="150" y1="32" x2="150" y2="54" stroke="#111827" strokeWidth="2" />
        <line x1="310" y1="32" x2="310" y2="54" stroke="#111827" strokeWidth="2" />
        <line x1="150" y1="92" x2="150" y2="158" stroke="#111827" strokeWidth="2" />
        <line x1="310" y1="92" x2="310" y2="158" stroke="#047857" strokeWidth="2" />
        <line x1="470" y1="92" x2="470" y2="158" stroke="#b45309" strokeWidth="2" />

        {/* Interlock arrow */}
        <path d="M370 73 H410" stroke="#be123c" strokeWidth="2.5" strokeDasharray="4 3" />
        <text x="390" y="66" textAnchor="middle" fontSize="9" fontWeight="700" fill="#be123c">KHÓA CHÉO</text>

        {/* Motor terminal block */}
        <rect x="110" y="158" width="400" height="58" rx="10" fill="#f9fafb" stroke="#111827" strokeWidth="2" />
        <text x="310" y="180" textAnchor="middle" fontSize="12" fontWeight="700" fill="#111827">HỘP ĐẤU DÂY ĐỘNG CƠ 6 ĐẦU (Δ 380V)</text>
        <text x="160" y="202" textAnchor="middle" fontSize="11" fontFamily="monospace" fill="#111827">U1 · V1 · W1 ← (-KM)</text>
        <text x="390" y="202" textAnchor="middle" fontSize="11" fontFamily="monospace" fill="#b45309">W2 · U2 · V2 ← (-KD / -KY)</text>

        {/* Timer sequence hint */}
        <rect x="550" y="158" width="160" height="58" rx="8" fill="#ffffff" stroke="#d1d5db" strokeWidth="1.5" />
        <text x="630" y="179" textAnchor="middle" fontSize="10" fontWeight="600" fill="#111827">TRÌNH TỰ CHUYỂN</text>
        <text x="630" y="196" textAnchor="middle" fontSize="10" fontFamily="monospace" fill="#4b5563">Y (6s) → OFF 40ms → Δ</text>
      </svg>
    ),
  },
  {
    id: 'vfd-plc',
    title: 'Đấu nối Biến tần VFD ↔ PLC',
    shortTitle: 'VFD ↔ PLC',
    subtitle: 'Lệnh chạy DI, tốc độ Analog 4–20mA/0–10V, phản hồi lỗi & chân STO an toàn',
    standard: 'IEC 61800-5-2',
    legend: [
      { terminal: 'R/S/T → U/V/W', desc: 'Nguồn 3P vào / Ra động cơ (dùng cáp bọc giáp)' },
      { terminal: 'DI1 / DI2 / COM', desc: 'Lệnh chạy Thuận / Nghịch / Reset lỗi từ DO PLC' },
      { terminal: 'AI1+ / GND (4–20mA)', desc: 'Đặt tần số tham chiếu từ AO PLC (cáp xoắn đôi có giáp)' },
      { terminal: 'TA / TB / TC (Relay)', desc: 'Tiếp điểm báo lỗi VFD Fault đưa về DI PLC' },
      { terminal: 'STO1 / STO2', desc: 'Cắt mô-men an toàn nối từ Safety Relay / E-Stop' },
    ],
    checklist: [
      'Giáp chống nhiễu (Shield) cáp analog chỉ tiếp địa 1 đầu phía tủ PLC để tránh ground loop.',
      'Đi tách máng cáp động lực motor (U/V/W) và cáp tín hiệu (DI/AI) tối thiểu 20cm.',
      'Kiểm tra jumper/công tắc PNP–NPN trên board điều khiển VFD cho khớp PLC.',
    ],
    trap: 'Bỏ trống cầu nối chân STO1/STO2 mặc định sẽ khiến biến tần báo lỗi "STO" và không chịu chạy dù đã kích Run.',
    renderSvg: () => (
      <svg viewBox="0 0 760 260" className="w-full h-auto" fill="none">
        {/* PLC box */}
        <rect x="40" y="45" width="180" height="175" rx="10" fill="#f9fafb" stroke="#111827" strokeWidth="2" />
        <text x="130" y="72" textAnchor="middle" fontSize="13" fontWeight="700" fill="#111827">PLC (S7 / FX / NX)</text>
        <text x="130" y="102" textAnchor="middle" fontSize="11" fontFamily="monospace" fill="#047857">DO (Run FWD/REV)</text>
        <text x="130" y="138" textAnchor="middle" fontSize="11" fontFamily="monospace" fill="#2563eb">AO (4–20mA / 0–10V)</text>
        <text x="130" y="174" textAnchor="middle" fontSize="11" fontFamily="monospace" fill="#b45309">DI (VFD Fault)</text>
        <text x="130" y="204" textAnchor="middle" fontSize="10" fill="#6b7280">GND / 0V chung</text>

        {/* VFD box */}
        <rect x="330" y="28" width="230" height="205" rx="10" fill="#ffffff" stroke="#111827" strokeWidth="2" />
        <text x="445" y="54" textAnchor="middle" fontSize="13" fontWeight="700" fill="#111827">BIẾN TẦN (VFD)</text>
        <text x="348" y="102" fontSize="11" fontFamily="monospace" fill="#047857">DI1 / DI2 / COM</text>
        <text x="348" y="138" fontSize="11" fontFamily="monospace" fill="#2563eb">AI1+ / GND (Shield)</text>
        <text x="348" y="174" fontSize="11" fontFamily="monospace" fill="#b45309">Relay TA/TC</text>
        <rect x="350" y="190" width="190" height="28" rx="5" fill="#fff1f2" stroke="#be123c" strokeWidth="1.5" />
        <text x="445" y="208" textAnchor="middle" fontSize="10" fontWeight="700" fill="#be123c">STO1 / STO2 ← Safety Relay</text>

        {/* Connections */}
        <line x1="220" y1="98" x2="330" y2="98" stroke="#047857" strokeWidth="2" />
        <line x1="220" y1="134" x2="330" y2="134" stroke="#2563eb" strokeWidth="2.5" />
        <line x1="220" y1="170" x2="330" y2="170" stroke="#b45309" strokeWidth="2" />
        <text x="275" y="126" textAnchor="middle" fontSize="9" fill="#2563eb">Cáp giáp xoắn</text>

        {/* Motor */}
        <line x1="560" y1="100" x2="625" y2="100" stroke="#111827" strokeWidth="2.2" />
        <line x1="560" y1="120" x2="625" y2="120" stroke="#111827" strokeWidth="2.2" />
        <line x1="560" y1="140" x2="625" y2="140" stroke="#111827" strokeWidth="2.2" />
        <circle cx="670" cy="120" r="38" fill="#f3f4f6" stroke="#111827" strokeWidth="2" />
        <text x="670" y="118" textAnchor="middle" fontSize="14" fontWeight="700" fill="#111827">M</text>
        <text x="670" y="134" textAnchor="middle" fontSize="10" fill="#4b5563">3~ U/V/W</text>
        <text x="670" y="182" textAnchor="middle" fontSize="10" fill="#047857">PE nối vỏ tủ + motor</text>
      </svg>
    ),
  },
  {
    id: 'loop-420',
    title: 'Vòng dòng Analog 4–20mA (2 dây vs 4 dây)',
    shortTitle: 'Loop 4–20mA',
    subtitle: 'Kết nối Transmitter áp suất/nhiệt độ/lưu lượng vào AI PLC qua Signal Isolator',
    standard: 'NAMUR NE 43',
    legend: [
      { terminal: '+24VDC → TX (+)', desc: 'Cấp nguồn nối tiếp cho cảm biến 2 dây (Loop-powered)' },
      { terminal: 'TX (−) → AI (+)', desc: 'Dòng tín hiệu 4–20mA chạy vào cực dương card AI' },
      { terminal: 'AI (−) → 0VDC', desc: 'Khép kín vòng dòng về cực âm bộ nguồn 24VDC' },
      { terminal: 'Signal Isolator', desc: 'Cách ly chống nhiễu ground loop & chập nguồn hiện trường' },
    ],
    checklist: [
      'Đo dòng vòng bằng đồng hồ nối tiếp hoặc kẹp mA (Fluke 773) — tuyệt đối không chập thẳng que đo áp vào nguồn.',
      'Nếu đọc 0 mA: đứt dây hoặc mất nguồn; đọc < 3.6 mA: lỗi cảm biến theo chuẩn NAMUR NE 43.',
      'Cảm biến 4 dây (như Mag Flowmeter) tự cấp nguồn 220VAC riêng → AI PLC ở chế độ Passive.',
    ],
    trap: 'Đấu nhầm nguồn 24VDC vào ngõ ra ACTIVE của cảm biến 4 dây sẽ làm cháy card AI hoặc hỏng board transmitter.',
    renderSvg: () => (
      <svg viewBox="0 0 760 220" className="w-full h-auto" fill="none">
        {/* 24V PSU */}
        <rect x="40" y="65" width="120" height="90" rx="8" fill="#ffffff" stroke="#111827" strokeWidth="2" />
        <text x="100" y="102" textAnchor="middle" fontSize="12" fontWeight="700" fill="#111827">PSU 24VDC</text>
        <text x="100" y="124" textAnchor="middle" fontSize="10" fontFamily="monospace" fill="#4b5563">+24V  /  0V</text>

        {/* Field TX 2-wire */}
        <circle cx="320" cy="110" r="46" fill="#f0f9ff" stroke="#0369a1" strokeWidth="2" />
        <text x="320" y="104" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0369a1">PT / TT</text>
        <text x="320" y="122" textAnchor="middle" fontSize="10" fill="#0369a1">2-Wire TX</text>

        {/* Isolator */}
        <rect x="460" y="65" width="100" height="90" rx="8" fill="#f9fafb" stroke="#111827" strokeWidth="1.8" />
        <text x="510" y="104" textAnchor="middle" fontSize="11" fontWeight="700" fill="#111827">ISOLATOR</text>
        <text x="510" y="122" textAnchor="middle" fontSize="9" fill="#6b7280">Cách ly 2.5kV</text>

        {/* PLC AI */}
        <rect x="615" y="65" width="110" height="90" rx="8" fill="#ffffff" stroke="#111827" strokeWidth="2" />
        <text x="670" y="104" textAnchor="middle" fontSize="12" fontWeight="700" fill="#111827">PLC AI</text>
        <text x="670" y="124" textAnchor="middle" fontSize="10" fontFamily="monospace" fill="#4b5563">AI+ / AI−</text>

        {/* Current Loop */}
        <path d="M160 88 H279" stroke="#be123c" strokeWidth="2.4" />
        <path d="M361 88 H460" stroke="#2563eb" strokeWidth="2.4" />
        <path d="M560 88 H615" stroke="#2563eb" strokeWidth="2.4" />
        <path d="M615 134 H560" stroke="#4b5563" strokeWidth="2" />
        <path d="M460 134 H160" stroke="#4b5563" strokeWidth="2" />

        <text x="220" y="80" textAnchor="middle" fontSize="10" fontWeight="600" fill="#be123c">+24V →</text>
        <text x="410" y="80" textAnchor="middle" fontSize="10" fontWeight="600" fill="#2563eb">4–20mA →</text>
        <text x="310" y="190" textAnchor="middle" fontSize="11" fill="#4b5563">Chuẩn vòng dòng khép kín: 12mA = 50% dải đo · &lt;3.6mA = đứt dây</text>
      </svg>
    ),
  },
  {
    id: 'safety-sto',
    title: 'Mạch An toàn máy (SIL 3 / PL e)',
    shortTitle: 'Safety PL e',
    subtitle: 'E-Stop 2 kênh + Rèm quang OSSD → Safety Relay → 2 Contactor nối tiếp + EDM',
    standard: 'ISO 13849-1 / IEC 62061',
    legend: [
      { terminal: 'S11–S12 / S21–S22', desc: 'Hai kênh E-Stop NC độc lập chống kẹt/chập dây' },
      { terminal: 'S33–S34 (EDM)', desc: 'Vòng hồi tiếp tiếp điểm NC của 2 contactor KM1/KM2' },
      { terminal: '13–14 / 23–24', desc: 'Tiếp điểm an toàn đóng cuộn hút KM1 & KM2 song song' },
      { terminal: 'KM1 + KM2 nối tiếp', desc: 'Dự phòng kép: 1 contactor hàn dính vẫn còn cái thứ 2 cắt tải' },
    ],
    checklist: [
      'Không bao giờ lấy tín hiệu PLC thường làm lệnh dừng khẩn duy nhất (phải qua phần cứng Safety).',
      'Bắt buộc dùng nút Reset có giám sát cạnh lên (Manual monitored reset) cho máy nguy hiểm.',
      'Kiểm tra vòng EDM: khi giả lập kẹt 1 contactor, Safety Relay không được phép reset lại.',
    ],
    trap: 'Dùng chung 1 tiếp điểm thường đóng E-Stop cho cả PLC lẫn relay an toàn sẽ mất khả năng phát hiện chạm chập kênh.',
    renderSvg: () => (
      <svg viewBox="0 0 760 240" className="w-full h-auto" fill="none">
        {/* E-Stop Dual */}
        <rect x="40" y="60" width="145" height="90" rx="8" fill="#fff1f2" stroke="#be123c" strokeWidth="2" />
        <text x="112" y="96" textAnchor="middle" fontSize="11" fontWeight="700" fill="#be123c">E-STOP / OSSD</text>
        <text x="112" y="116" textAnchor="middle" fontSize="10" fontFamily="monospace" fill="#be123c">CH1 (NC) · CH2 (NC)</text>
        <text x="112" y="136" textAnchor="middle" fontSize="9" fill="#6b7280">2 kênh độc lập</text>

        {/* Safety Relay */}
        <rect x="260" y="42" width="180" height="150" rx="10" fill="#fefce8" stroke="#ca8a04" strokeWidth="2.2" />
        <text x="350" y="70" textAnchor="middle" fontSize="12" fontWeight="700" fill="#854d0e">SAFETY RELAY</text>
        <text x="350" y="88" textAnchor="middle" fontSize="9" fill="#a16207">PNOZ s4 / 3SK1 · PL e</text>
        <text x="276" y="122" fontSize="10" fontFamily="monospace" fill="#111827">S12 / S22 (In)</text>
        <text x="276" y="150" fontSize="10" fontFamily="monospace" fill="#111827">S34 (EDM + Reset)</text>
        <text x="366" y="176" fontSize="10" fontFamily="monospace" fill="#047857">13-14 · 23-24</text>

        {/* Dual Contactors */}
        <rect x="520" y="55" width="190" height="54" rx="8" fill="#ffffff" stroke="#111827" strokeWidth="2" />
        <text x="615" y="78" textAnchor="middle" fontSize="11" fontWeight="700" fill="#111827">KM1 + KM2 (Nối tiếp tải)</text>
        <text x="615" y="96" textAnchor="middle" fontSize="9" fill="#4b5563">Cắt nguồn 3 pha dự phòng kép</text>

        {/* EDM Loop */}
        <rect x="520" y="138" width="190" height="44" rx="8" fill="#f3f4f6" stroke="#4b5563" strokeWidth="1.6" />
        <text x="615" y="164" textAnchor="middle" fontSize="10" fontFamily="monospace" fill="#111827">NC KM1 → NC KM2 → Reset</text>

        <line x1="185" y1="90" x2="260" y2="90" stroke="#be123c" strokeWidth="2.2" />
        <line x1="185" y1="120" x2="260" y2="120" stroke="#be123c" strokeWidth="2.2" />
        <line x1="440" y1="82" x2="520" y2="82" stroke="#047857" strokeWidth="2.2" />
        <path d="M520 160 H440" stroke="#4b5563" strokeWidth="1.8" strokeDasharray="4 3" />
      </svg>
    ),
  },
  {
    id: 'pnp-npn',
    title: 'Cảm biến 3 dây PNP (Source) vs NPN (Sink)',
    shortTitle: 'PNP / NPN',
    subtitle: 'Phân biệt màu dây chuẩn IEC & cách đấu chân COM (1M) trên DI PLC',
    standard: 'IEC 60947-5-2',
    legend: [
      { terminal: 'Nâu (BN)', desc: 'Dương nguồn +24VDC' },
      { terminal: 'Xanh dương (BU)', desc: 'Âm nguồn 0VDC' },
      { terminal: 'Đen (BK)', desc: 'Dây tín hiệu ngõ ra (Signal Out) vào chân DI PLC' },
      { terminal: 'PNP → COM = 0V', desc: 'Khi tác động, dây Đen xuất +24VDC (chuẩn châu Âu)' },
      { terminal: 'NPN → COM = +24V', desc: 'Khi tác động, dây Đen kéo về 0VDC (chuẩn Nhật)' },
    ],
    checklist: [
      'Luôn kiểm tra nhãn cảm biến: BN=+24V, BU=0V, BK=Signal (chỉ thay thế đúng PNP/NPN).',
      'Trộn lẫn cảm biến PNP và NPN trên cùng 1 nhóm chân DI chung COM sẽ không bao giờ nhận đúng.',
      'Nếu bất đắc dĩ phải dùng lẫn loại, chèn 1 rơ-le trung gian 24VDC để đảo cực.',
    ],
    trap: 'Lỗi kinh điển nhất khi thay cảm biến: lấy cảm biến NPN (E2E-X5ME1) lắp thay cho PNP (E2E-X5F1) khiến đèn cảm biến sáng nhưng PLC không lên bit!',
    renderSvg: () => (
      <svg viewBox="0 0 760 220" className="w-full h-auto" fill="none">
        {/* PNP Half */}
        <rect x="30" y="25" width="330" height="170" rx="10" fill="#f9fafb" stroke="#e5e7eb" strokeWidth="1.5" />
        <text x="195" y="48" textAnchor="middle" fontSize="12" fontWeight="700" fill="#111827">PNP (Source — Chuẩn EU)</text>
        <rect x="58" y="75" width="110" height="82" rx="6" fill="#ffffff" stroke="#111827" strokeWidth="1.8" />
        <text x="113" y="114" textAnchor="middle" fontSize="10" fontWeight="700" fill="#111827">CB PNP</text>
        <text x="113" y="132" textAnchor="middle" fontSize="9" fill="#047857">Out = +24V</text>
        <line x1="168" y1="88" x2="235" y2="88" stroke="#92400e" strokeWidth="2.2" />
        <line x1="168" y1="116" x2="235" y2="116" stroke="#111827" strokeWidth="2.2" />
        <line x1="168" y1="144" x2="235" y2="144" stroke="#2563eb" strokeWidth="2.2" />
        <rect x="235" y="75" width="98" height="82" rx="6" fill="#ffffff" stroke="#111827" strokeWidth="1.8" />
        <text x="284" y="112" textAnchor="middle" fontSize="10" fontWeight="700" fill="#111827">PLC DI</text>
        <text x="284" y="132" textAnchor="middle" fontSize="10" fontFamily="monospace" fill="#2563eb">COM = 0V</text>

        {/* NPN Half */}
        <rect x="400" y="25" width="330" height="170" rx="10" fill="#f9fafb" stroke="#e5e7eb" strokeWidth="1.5" />
        <text x="565" y="48" textAnchor="middle" fontSize="12" fontWeight="700" fill="#111827">NPN (Sink — Chuẩn Nhật)</text>
        <rect x="428" y="75" width="110" height="82" rx="6" fill="#ffffff" stroke="#111827" strokeWidth="1.8" />
        <text x="483" y="114" textAnchor="middle" fontSize="10" fontWeight="700" fill="#111827">CB NPN</text>
        <text x="483" y="132" textAnchor="middle" fontSize="9" fill="#b45309">Out = 0V</text>
        <line x1="538" y1="88" x2="605" y2="88" stroke="#92400e" strokeWidth="2.2" />
        <line x1="538" y1="116" x2="605" y2="116" stroke="#111827" strokeWidth="2.2" />
        <line x1="538" y1="144" x2="605" y2="144" stroke="#2563eb" strokeWidth="2.2" />
        <rect x="605" y="75" width="98" height="82" rx="6" fill="#ffffff" stroke="#111827" strokeWidth="1.8" />
        <text x="654" y="112" textAnchor="middle" fontSize="10" fontWeight="700" fill="#111827">PLC DI</text>
        <text x="654" y="132" textAnchor="middle" fontSize="10" fontFamily="monospace" fill="#be123c">COM = +24V</text>
      </svg>
    ),
  },
  {
    id: 'reversing-motor',
    title: 'Đảo chiều động cơ 3 pha (Khóa chéo kép)',
    shortTitle: 'Đảo chiều 3 pha',
    subtitle: 'Đảo thứ tự 2 pha L1 ↔ L3 qua 2 contactor -KM1 / -KM2 kèm khóa chéo cơ & điện',
    standard: 'IEC 60947-4-1',
    legend: [
      { terminal: '-KM1 (FWD)', desc: 'Cấp thuận pha L1→U, L2→V, L3→W' },
      { terminal: '-KM2 (REV)', desc: 'Đảo pha L1↔L3 (giữ nguyên L2→V) để quay ngược' },
      { terminal: 'NC -KM1 ↔ NC -KM2', desc: 'Khóa chéo điện: contactor này hút thì ngắt mạch cuộn contactor kia' },
      { terminal: 'Khóa cơ (Mechanical)', desc: 'Chốt cơ khí gắn giữa thân KM1 và KM2 chống đóng đồng thời do rung/lỗi tay' },
      { terminal: 'Thời gian trễ', desc: 'Chờ động cơ dừng hoặc 100–300ms khi đổi chiều để dập hồ quang & tránh sốc cơ' },
    ],
    checklist: [
      'Luôn đấu khóa chéo kép: cả chốt cơ khí lẫn tiếp điểm thường đóng NC.',
      'Đảo đúng 1 cặp pha duy nhất (thường L1 ↔ L3) — đảo cả 3 pha sẽ không đổi chiều.',
      'Nếu dùng nút nhấn kép FWD/REV, đấu tiếp điểm NC của FWD nối tiếp REV để đổi trực tiếp an toàn.',
    ],
    trap: 'Bỏ khóa chéo điện hoặc cơ khí khiến -KM1 và -KM2 cùng hút gây ngắn mạch liên pha L1–L3 nổ tủ ngay lập tức.',
    renderSvg: () => (
      <svg viewBox="0 0 760 260" className="w-full h-auto" fill="none">
        {/* 3-phase bus */}
        <line x1="40" y1="28" x2="340" y2="28" stroke="#dc2626" strokeWidth="2.5" />
        <line x1="40" y1="40" x2="340" y2="40" stroke="#d97706" strokeWidth="2.5" />
        <line x1="40" y1="52" x2="340" y2="52" stroke="#2563eb" strokeWidth="2.5" />
        <text x="16" y="32" fontSize="10" fontWeight="700" fill="#dc2626">L1</text>
        <text x="16" y="44" fontSize="10" fontWeight="700" fill="#d97706">L2</text>
        <text x="16" y="56" fontSize="10" fontWeight="700" fill="#2563eb">L3</text>

        {/* MPCB */}
        <rect x="115" y="66" width="140" height="30" rx="6" fill="#ffffff" stroke="#111827" strokeWidth="1.8" />
        <text x="185" y="85" textAnchor="middle" fontSize="11" fontWeight="700" fill="#111827">-Q1 MPCB</text>

        {/* KM1 & KM2 */}
        <rect x="52" y="122" width="110" height="36" rx="6" fill="#ecfdf5" stroke="#047857" strokeWidth="2" />
        <text x="107" y="139" textAnchor="middle" fontSize="10" fontWeight="700" fill="#047857">-KM1 (THUẬN)</text>
        <text x="107" y="152" textAnchor="middle" fontSize="8.5" fontFamily="monospace" fill="#065f46">L1 · L2 · L3</text>

        <rect x="208" y="122" width="110" height="36" rx="6" fill="#fffbeb" stroke="#b45309" strokeWidth="2" />
        <text x="263" y="139" textAnchor="middle" fontSize="10" fontWeight="700" fill="#b45309">-KM2 (NGHỊCH)</text>
        <text x="263" y="152" textAnchor="middle" fontSize="8.5" fontFamily="monospace" fill="#92400e">L3 · L2 · L1</text>

        {/* Mech interlock */}
        <path d="M162 140 H208" stroke="#be123c" strokeWidth="2" strokeDasharray="4 3" />
        <text x="185" y="133" textAnchor="middle" fontSize="8" fontWeight="700" fill="#be123c">CƠ</text>

        {/* Links */}
        <line x1="150" y1="96" x2="107" y2="122" stroke="#111827" strokeWidth="1.6" />
        <line x1="220" y1="96" x2="263" y2="122" stroke="#111827" strokeWidth="1.6" />
        <line x1="107" y1="158" x2="165" y2="196" stroke="#047857" strokeWidth="1.8" />
        <line x1="263" y1="158" x2="205" y2="196" stroke="#b45309" strokeWidth="1.8" />

        {/* Motor */}
        <circle cx="185" cy="216" r="28" fill="#f3f4f6" stroke="#111827" strokeWidth="2" />
        <text x="185" y="214" textAnchor="middle" fontSize="13" fontWeight="700" fill="#111827">M</text>
        <text x="185" y="229" textAnchor="middle" fontSize="9.5" fill="#4b5563">3~ U/V/W</text>

        {/* Divider */}
        <line x1="360" y1="20" x2="360" y2="245" stroke="#e5e7eb" strokeDasharray="5 5" />

        {/* Control Circuit */}
        <text x="555" y="28" textAnchor="middle" fontSize="10" fill="#6b7280">MẠCH ĐIỀU KHIỂN KHÓA CHÉO ĐIỆN</text>
        <line x1="395" y1="45" x2="720" y2="45" stroke="#111827" strokeWidth="2" />
        <line x1="395" y1="230" x2="720" y2="230" stroke="#4b5563" strokeWidth="2" />
        <text x="378" y="49" fontSize="10" fontWeight="600" fill="#111827">L+</text>
        <text x="374" y="234" fontSize="10" fontWeight="600" fill="#4b5563">0V/N</text>

        {/* Stop S0 */}
        <line x1="555" y1="45" x2="555" y2="62" stroke="#111827" strokeWidth="1.8" />
        <rect x="505" y="62" width="100" height="24" rx="5" fill="#fff1f2" stroke="#be123c" strokeWidth="1.6" />
        <text x="555" y="78" textAnchor="middle" fontSize="10" fontWeight="600" fill="#be123c">-S0 STOP (NC)</text>
        <line x1="470" y1="98" x2="640" y2="98" stroke="#111827" strokeWidth="1.6" />
        <line x1="555" y1="86" x2="555" y2="98" stroke="#111827" strokeWidth="1.6" />

        {/* Branch 1: FWD */}
        <line x1="470" y1="98" x2="470" y2="112" stroke="#111827" strokeWidth="1.6" />
        <rect x="420" y="112" width="100" height="26" rx="5" fill="#ecfdf5" stroke="#047857" strokeWidth="1.6" />
        <text x="470" y="129" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#047857">-S1 FWD || KM1</text>
        <line x1="470" y1="138" x2="470" y2="152" stroke="#111827" strokeWidth="1.6" />
        <rect x="420" y="152" width="100" height="24" rx="5" fill="#fff1f2" stroke="#be123c" strokeWidth="1.6" />
        <text x="470" y="168" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#be123c">NC -KM2 (Chéo)</text>
        <line x1="470" y1="176" x2="470" y2="192" stroke="#111827" strokeWidth="1.6" />
        <rect x="430" y="192" width="80" height="26" rx="4" fill="#ffffff" stroke="#111827" strokeWidth="2" />
        <text x="470" y="209" textAnchor="middle" fontSize="10" fontWeight="700" fill="#111827">KM1 A1/A2</text>
        <line x1="470" y1="218" x2="470" y2="230" stroke="#111827" strokeWidth="1.6" />

        {/* Branch 2: REV */}
        <line x1="640" y1="98" x2="640" y2="112" stroke="#111827" strokeWidth="1.6" />
        <rect x="590" y="112" width="100" height="26" rx="5" fill="#fffbeb" stroke="#b45309" strokeWidth="1.6" />
        <text x="640" y="129" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#b45309">-S2 REV || KM2</text>
        <line x1="640" y1="138" x2="640" y2="152" stroke="#111827" strokeWidth="1.6" />
        <rect x="590" y="152" width="100" height="24" rx="5" fill="#fff1f2" stroke="#be123c" strokeWidth="1.6" />
        <text x="640" y="168" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#be123c">NC -KM1 (Chéo)</text>
        <line x1="640" y1="176" x2="640" y2="192" stroke="#111827" strokeWidth="1.6" />
        <rect x="600" y="192" width="80" height="26" rx="4" fill="#ffffff" stroke="#111827" strokeWidth="2" />
        <text x="640" y="209" textAnchor="middle" fontSize="10" fontWeight="700" fill="#111827">KM2 A1/A2</text>
        <line x1="640" y1="218" x2="640" y2="230" stroke="#111827" strokeWidth="1.6" />
      </svg>
    ),
  },
  {
    id: 'ats-grid-gen',
    title: 'Chuyển nguồn tự động ATS (Lưới ↔ Máy phát)',
    shortTitle: 'ATS Lưới/MPĐ',
    subtitle: 'Giám sát 2 nguồn 3P+N, khóa chéo chuyển đổi 4P & tín hiệu gọi máy phát',
    standard: 'IEC 60947-6-1',
    legend: [
      { terminal: 'Nguồn 1 (Grid)', desc: 'Điện lưới EVN vào cực chính A (có MCCB/ACB bảo vệ)' },
      { terminal: 'Nguồn 2 (Gen)', desc: 'Máy phát dự phòng vào cực chính B (đấu cùng thứ tự pha)' },
      { terminal: 'ATS Controller', desc: 'Đo áp/tần số 2 nguồn, đặt trễ chuyển & trễ làm mát máy phát' },
      { terminal: 'Remote Start (NO)', desc: 'Tiếp điểm khô gửi lệnh đề máy phát khi mất điện lưới >5s' },
      { terminal: 'Fire Trip (24VDC)', desc: 'Tín hiệu báo cháy ép ATS về vị trí OFF (0) cắt nguồn toàn khu' },
    ],
    checklist: [
      'Đo kiểm thứ tự pha L1–L2–L3 của Lưới và Máy phát phải trùng nhau trước khi chạy tải động cơ.',
      'Dùng ATS 4P (cắt cả trung tính N) khi máy phát nối đất riêng kiểu TN-S / TT.',
      'Cài đặt trễ hồi lưới 30–120 giây để tránh đóng cắt liên tục khi điện lưới chập chờn.',
    ],
    trap: 'Nối nhầm dây điều khiển lấy từ 1 nguồn duy nhất khiến khi nguồn đó mất, ATS không tự chuyển sang nguồn còn lại.',
    renderSvg: () => (
      <svg viewBox="0 0 760 250" className="w-full h-auto" fill="none">
        {/* Source 1 */}
        <rect x="45" y="28" width="175" height="58" rx="8" fill="#eff6ff" stroke="#2563eb" strokeWidth="2" />
        <text x="132" y="53" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#1d4ed8">NGUỒN 1 · LƯỚI EVN</text>
        <text x="132" y="71" textAnchor="middle" fontSize="9.5" fontFamily="monospace" fill="#1e40af">3P+N · 380VAC · MCCB1</text>

        {/* Source 2 */}
        <rect x="45" y="156" width="175" height="58" rx="8" fill="#fffbeb" stroke="#b45309" strokeWidth="2" />
        <text x="132" y="181" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#b45309">NGUỒN 2 · MÁY PHÁT</text>
        <text x="132" y="199" textAnchor="middle" fontSize="9.5" fontFamily="monospace" fill="#92400e">3P+N · 380VAC · MCCB2</text>

        {/* ATS Switch */}
        <rect x="295" y="55" width="180" height="132" rx="10" fill="#ffffff" stroke="#111827" strokeWidth="2.2" />
        <text x="385" y="82" textAnchor="middle" fontSize="12" fontWeight="700" fill="#111827">BỘ CHUYỂN NGUỒN</text>
        <text x="385" y="99" textAnchor="middle" fontSize="11" fontWeight="700" fill="#111827">ATS 4P (I — 0 — II)</text>
        <rect x="315" y="112" width="140" height="28" rx="5" fill="#f3f4f6" stroke="#6b7280" strokeWidth="1.4" />
        <text x="385" y="130" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#111827">Khóa chéo cơ + điện</text>
        <rect x="315" y="148" width="140" height="26" rx="5" fill="#fff1f2" stroke="#be123c" strokeWidth="1.4" />
        <text x="385" y="165" textAnchor="middle" fontSize="9" fontWeight="600" fill="#be123c">Fire Trip → Vị trí 0 (OFF)</text>

        {/* Load Bus */}
        <rect x="555" y="88" width="160" height="66" rx="8" fill="#ecfdf5" stroke="#047857" strokeWidth="2" />
        <text x="635" y="117" textAnchor="middle" fontSize="12" fontWeight="700" fill="#047857">TỦ TẢI ƯU TIÊN</text>
        <text x="635" y="136" textAnchor="middle" fontSize="9.5" fontFamily="monospace" fill="#065f46">MSB / Bơm PCCC / PLC</text>

        {/* Lines */}
        <path d="M220 57 H260 V95 H295" stroke="#2563eb" strokeWidth="2.5" />
        <path d="M220 185 H260 V148 H295" stroke="#b45309" strokeWidth="2.5" />
        <line x1="475" y1="121" x2="555" y2="121" stroke="#047857" strokeWidth="2.8" />
        {/* Remote start feedback */}
        <path d="M385 187 V228 H132 V214" stroke="#4b5563" strokeWidth="1.8" strokeDasharray="5 3" />
        <text x="260" y="222" textAnchor="middle" fontSize="9" fontWeight="600" fill="#374151">Lệnh đề / dừng MPĐ (Dry Contact)</text>
      </svg>
    ),
  },
  {
    id: 'pt100-rtd',
    title: 'Đấu nối cảm biến nhiệt độ PT100 (2 / 3 / 4 dây)',
    shortTitle: 'PT100 (2/3/4W)',
    subtitle: 'Cách bù điện trở dây dẫn khi đo RTD PT100 & lưu ý dây bù cặp nhiệt điện TC',
    standard: 'IEC 60751',
    legend: [
      { terminal: 'PT100 2 dây', desc: 'Rẻ, dễ đấu nhưng cộng trực tiếp điện trở dây dẫn (0.385Ω ≈ 1°C)' },
      { terminal: 'PT100 3 dây', desc: 'Chuẩn công nghiệp phổ biến nhất — dùng dây thứ 3 (2 đỏ + 1 trắng) bù R_wire' },
      { terminal: 'PT100 4 dây', desc: 'Đo Kelvin tách dòng kích & áp đo, sai số gần 0 (phòng lab / dược phẩm)' },
      { terminal: 'Thermocouple (TC)', desc: 'Phát điện áp mV — bắt buộc dùng dây bù đúng loại (K/J/S), đúng cực (+)/(-)' },
    ],
    checklist: [
      'Với PT100 3 dây, 3 lõi dây nối về module PLC/PID phải cùng chiều dài và cùng tiết diện.',
      'Đầu vào PLC phải cấu hình đúng loại cảm biến (PT100 / PT1000 / Type K) và thang đo °C.',
      'Nếu kéo xa >50m qua khu vực nhiều biến tần, gắn Transmitter đầu dò chuyển sang 4–20mA.',
    ],
    trap: 'Nối dài dây cặp nhiệt điện (Type K) bằng dây đồng thường sẽ tạo mối nối lạnh giả gây lệch nhiệt độ 10–40°C.',
    renderSvg: () => (
      <svg viewBox="0 0 760 230" className="w-full h-auto" fill="none">
        {/* 2-wire */}
        <rect x="24" y="24" width="222" height="175" rx="10" fill="#f9fafb" stroke="#e5e7eb" strokeWidth="1.5" />
        <text x="135" y="48" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#111827">PT100 · 2 DÂY</text>
        <text x="135" y="64" textAnchor="middle" fontSize="9" fill="#be123c">Sai số dây: +2×R_wire</text>
        <rect x="44" y="88" width="52" height="62" rx="6" fill="#ffffff" stroke="#111827" strokeWidth="1.6" />
        <text x="70" y="123" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#111827">RTD</text>
        <line x1="96" y1="102" x2="164" y2="102" stroke="#dc2626" strokeWidth="2.2" />
        <line x1="96" y1="136" x2="164" y2="136" stroke="#64748b" strokeWidth="2.2" />
        <rect x="164" y="88" width="64" height="62" rx="6" fill="#ffffff" stroke="#111827" strokeWidth="1.6" />
        <text x="196" y="123" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#111827">PLC/PID</text>
        <text x="135" y="180" textAnchor="middle" fontSize="9" fill="#6b7280">Chỉ dùng dây ngắn (&lt;5m)</text>

        {/* 3-wire */}
        <rect x="269" y="24" width="222" height="175" rx="10" fill="#ecfdf5" stroke="#047857" strokeWidth="1.6" />
        <text x="380" y="48" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#047857">PT100 · 3 DÂY (CHUẨN CN)</text>
        <text x="380" y="64" textAnchor="middle" fontSize="9" fill="#065f46">Bù điện trở dây dẫn</text>
        <rect x="289" y="88" width="52" height="62" rx="6" fill="#ffffff" stroke="#111827" strokeWidth="1.6" />
        <text x="315" y="123" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#111827">RTD</text>
        <line x1="341" y1="98" x2="409" y2="98" stroke="#dc2626" strokeWidth="2.2" />
        <line x1="341" y1="118" x2="409" y2="118" stroke="#dc2626" strokeWidth="2.2" />
        <line x1="341" y1="140" x2="409" y2="140" stroke="#64748b" strokeWidth="2.2" />
        <text x="375" y="93" textAnchor="middle" fontSize="8" fill="#dc2626">Đỏ 1</text>
        <text x="375" y="113" textAnchor="middle" fontSize="8" fill="#dc2626">Đỏ 2</text>
        <text x="375" y="153" textAnchor="middle" fontSize="8" fill="#475569">Trắng</text>
        <rect x="409" y="88" width="64" height="62" rx="6" fill="#ffffff" stroke="#111827" strokeWidth="1.6" />
        <text x="441" y="123" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#111827">PLC/PID</text>
        <text x="380" y="180" textAnchor="middle" fontSize="9" fill="#065f46">Khuyến nghị mặc định</text>

        {/* 4-wire */}
        <rect x="514" y="24" width="222" height="175" rx="10" fill="#f9fafb" stroke="#2563eb" strokeWidth="1.5" />
        <text x="625" y="48" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#1d4ed8">PT100 · 4 DÂY (KELVIN)</text>
        <text x="625" y="64" textAnchor="middle" fontSize="9" fill="#1e40af">Độ chính xác cao nhất</text>
        <rect x="534" y="88" width="52" height="62" rx="6" fill="#ffffff" stroke="#111827" strokeWidth="1.6" />
        <text x="560" y="123" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#111827">RTD</text>
        <line x1="586" y1="96" x2="654" y2="96" stroke="#dc2626" strokeWidth="2" />
        <line x1="586" y1="112" x2="654" y2="112" stroke="#dc2626" strokeWidth="2" />
        <line x1="586" y1="128" x2="654" y2="128" stroke="#64748b" strokeWidth="2" />
        <line x1="586" y1="144" x2="654" y2="144" stroke="#64748b" strokeWidth="2" />
        <rect x="654" y="88" width="64" height="62" rx="6" fill="#ffffff" stroke="#111827" strokeWidth="1.6" />
        <text x="686" y="123" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#111827">Transmitter</text>
        <text x="625" y="180" textAnchor="middle" fontSize="9" fill="#1e40af">Tách dòng kích &amp; áp đo</text>
      </svg>
    ),
  },
  {
    id: 'rs485-modbus',
    title: 'Mạng RS485 Modbus RTU (Daisy-Chain)',
    shortTitle: 'RS485 Modbus',
    subtitle: 'Đấu nối chuỗi nối tiếp, điện trở đầu cuối 120Ω & tiếp địa giáp chống nhiễu',
    standard: 'TIA/EIA-485-A',
    legend: [
      { terminal: 'A (D+) / B (D-)', desc: 'Cặp dây xoắn đôi chống nhiễu (STP), giữ đúng cực suốt toàn tuyến' },
      { terminal: 'SGND (Common)', desc: 'Dây tham chiếu 0V chung giữa các trạm để giảm lệch áp common-mode' },
      { terminal: 'R = 120Ω (×2)', desc: 'Chỉ lắp điện trở đầu cuối ở đúng 2 thiết bị xa nhất (Master & Slave cuối)' },
      { terminal: 'Shield (Giáp)', desc: 'Nối đất duy nhất 1 đầu tại tủ Master để tránh vòng lặp dòng đất' },
    ],
    checklist: [
      'Cài đặt đồng bộ Baudrate (9600/19200), Parity (Even/None), Stop bit trên tất cả Slave.',
      'Mỗi Slave phải có địa chỉ Slave ID duy nhất (1–247), không trùng nhau.',
      'Đấu đúng kiểu chuỗi nối tiếp (Daisy-Chain), chiều dài stub rẽ nhánh <0.5m.',
    ],
    trap: 'Mắc mạng RS485 kiểu hình sao (Star) hoặc gắn dư điện trở 120Ω ở các trạm giữa gây phản xạ tín hiệu và rớt gói ngẫu nhiên.',
    renderSvg: () => (
      <svg viewBox="0 0 760 220" className="w-full h-auto" fill="none">
        {/* Bus lines */}
        <line x1="70" y1="88" x2="690" y2="88" stroke="#2563eb" strokeWidth="2.5" />
        <line x1="70" y1="104" x2="690" y2="104" stroke="#d97706" strokeWidth="2.5" />
        <line x1="70" y1="120" x2="690" y2="120" stroke="#475569" strokeWidth="1.8" strokeDasharray="4 3" />
        <text x="36" y="92" fontSize="9.5" fontWeight="700" fill="#2563eb">A (+)</text>
        <text x="36" y="108" fontSize="9.5" fontWeight="700" fill="#d97706">B (-)</text>
        <text x="28" y="124" fontSize="9" fontWeight="600" fill="#475569">SGND</text>

        {/* Left 120 Ohm */}
        <rect x="64" y="64" width="24" height="60" rx="4" fill="#fff1f2" stroke="#be123c" strokeWidth="1.8" />
        <text x="76" y="54" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#be123c">120Ω</text>

        {/* Right 120 Ohm */}
        <rect x="672" y="64" width="24" height="60" rx="4" fill="#fff1f2" stroke="#be123c" strokeWidth="1.8" />
        <text x="684" y="54" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#be123c">120Ω</text>

        {/* Master + Slaves */}
        {[
          { x: 105, title: 'MASTER (PLC)', sub: 'CB1241 / RS485', color: '#111827', bg: '#f3f4f6' },
          { x: 265, title: 'SLAVE #1', sub: 'VFD (ID: 1)', color: '#047857', bg: '#ecfdf5' },
          { x: 415, title: 'SLAVE #2', sub: 'Power Meter (ID: 2)', color: '#1d4ed8', bg: '#eff6ff' },
          { x: 565, title: 'SLAVE #N', sub: 'PID Temp (ID: N)', color: '#b45309', bg: '#fffbeb' },
        ].map((n) => (
          <g key={n.title}>
            <line x1={n.x + 50} y1="88" x2={n.x + 50} y2="146" stroke="#111827" strokeWidth="1.6" />
            <rect x={n.x} y="146" width="102" height="48" rx="8" fill={n.bg} stroke={n.color} strokeWidth="1.8" />
            <text x={n.x + 51} y="167" textAnchor="middle" fontSize="10" fontWeight="700" fill={n.color}>{n.title}</text>
            <text x={n.x + 51} y="182" textAnchor="middle" fontSize="8.5" fill="#4b5563">{n.sub}</text>
          </g>
        ))}

        {/* Shield ground */}
        <line x1="156" y1="120" x2="156" y2="138" stroke="#16a34a" strokeWidth="2" />
        <text x="195" y="138" fontSize="8.5" fontWeight="600" fill="#16a34a">Shield → PE (1 đầu)</text>
        <text x="380" y="32" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#374151">CẤU TRÚC DAISY-CHAIN — TỐI ĐA 1200m / 32 TRẠM (KHÔNG NỐI HÌNH SAO)</text>
      </svg>
    ),
  },
  {
    id: 'encoder-wiring',
    title: 'Đấu nối Encoder (Line Driver vs Open Collector)',
    shortTitle: 'Encoder HSC',
    subtitle: 'Chọn đúng chuẩn ngõ ra tốc độ cao vào chân đếm HSC của PLC / Servo',
    standard: 'RS-422 / IEC 60947-5-2',
    legend: [
      { terminal: 'Line Driver (5V)', desc: 'Xuất vi sai A/Ā, B/B̄, Z/Z̄ — chống nhiễu cực tốt, kéo xa tới 50m' },
      { terminal: 'Open Collector', desc: 'Ngõ ra 1 dây (A, B, Z) dạng NPN/PNP — chỉ dùng cho dây ngắn <10m' },
      { terminal: 'Pha A / B (Lệch 90°)', desc: 'Đọc đồng thời A & B để nhận biết cả tốc độ lẫn chiều quay (Quadrature)' },
      { terminal: 'Pha Z (Index)', desc: 'Xuất đúng 1 xung / vòng phục vụ về gốc (Homing) chính xác' },
    ],
    checklist: [
      'Kiểm tra tần số xung tối đa: f(Hz) = (RPM × PPR) / 60 phải nhỏ hơn giới hạn cổng HSC PLC.',
      'Dùng cáp xoắn đôi bọc giáp (twisted pair shielded), tách xa cáp động lực biến tần.',
      'Không cấp nhầm 24VDC vào Encoder Line Driver 5VDC (sẽ cháy IC phát xung ngay).',
    ],
    trap: 'Nối Encoder Line Driver 5V vào cổng DI 24V của PLC mà không qua bộ chuyển mức khiến PLC không đọc được xung nào.',
    renderSvg: () => (
      <svg viewBox="0 0 760 220" className="w-full h-auto" fill="none">
        {/* Line Driver */}
        <rect x="28" y="24" width="340" height="172" rx="10" fill="#eff6ff" stroke="#2563eb" strokeWidth="1.6" />
        <text x="198" y="48" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#1d4ed8">LINE DRIVER (Vi sai 5V · RS-422)</text>
        <rect x="52" y="70" width="96" height="96" rx="8" fill="#ffffff" stroke="#111827" strokeWidth="1.8" />
        <text x="100" y="112" textAnchor="middle" fontSize="10" fontWeight="700" fill="#111827">ENCODER</text>
        <text x="100" y="128" textAnchor="middle" fontSize="8.5" fill="#2563eb">5VDC Diff</text>
        <rect x="242" y="70" width="102" height="96" rx="8" fill="#ffffff" stroke="#111827" strokeWidth="1.8" />
        <text x="293" y="112" textAnchor="middle" fontSize="10" fontWeight="700" fill="#111827">SERVO / HSC</text>
        <text x="293" y="128" textAnchor="middle" fontSize="8.5" fill="#2563eb">RS-422 Input</text>
        <line x1="148" y1="86" x2="242" y2="86" stroke="#2563eb" strokeWidth="2" />
        <line x1="148" y1="104" x2="242" y2="104" stroke="#60a5fa" strokeWidth="2" strokeDasharray="3 2" />
        <line x1="148" y1="124" x2="242" y2="124" stroke="#047857" strokeWidth="2" />
        <line x1="148" y1="142" x2="242" y2="142" stroke="#34d399" strokeWidth="2" strokeDasharray="3 2" />
        <text x="195" y="81" textAnchor="middle" fontSize="8" fontFamily="monospace" fill="#1e40af">A / Ā</text>
        <text x="195" y="119" textAnchor="middle" fontSize="8" fontFamily="monospace" fill="#065f46">B / B̄</text>
        <text x="198" y="184" textAnchor="middle" fontSize="9" fill="#1e40af">Chống nhiễu rất tốt · Kéo xa tới 50m</text>

        {/* Open Collector */}
        <rect x="392" y="24" width="340" height="172" rx="10" fill="#f9fafb" stroke="#6b7280" strokeWidth="1.6" />
        <text x="562" y="48" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#111827">OPEN COLLECTOR (24V · NPN / PNP)</text>
        <rect x="416" y="70" width="96" height="96" rx="8" fill="#ffffff" stroke="#111827" strokeWidth="1.8" />
        <text x="464" y="112" textAnchor="middle" fontSize="10" fontWeight="700" fill="#111827">ENCODER</text>
        <text x="464" y="128" textAnchor="middle" fontSize="8.5" fill="#4b5563">12–24VDC</text>
        <rect x="606" y="70" width="102" height="96" rx="8" fill="#ffffff" stroke="#111827" strokeWidth="1.8" />
        <text x="657" y="112" textAnchor="middle" fontSize="10" fontWeight="700" fill="#111827">PLC HSC</text>
        <text x="657" y="128" textAnchor="middle" fontSize="8.5" fill="#4b5563">DI 24VDC</text>
        <line x1="512" y1="92" x2="606" y2="92" stroke="#dc2626" strokeWidth="2" />
        <line x1="512" y1="118" x2="606" y2="118" stroke="#111827" strokeWidth="2" />
        <line x1="512" y1="144" x2="606" y2="144" stroke="#b45309" strokeWidth="2" />
        <text x="559" y="87" textAnchor="middle" fontSize="8" fontFamily="monospace" fill="#dc2626">Phase A</text>
        <text x="559" y="113" textAnchor="middle" fontSize="8" fontFamily="monospace" fill="#111827">Phase B</text>
        <text x="559" y="139" textAnchor="middle" fontSize="8" fontFamily="monospace" fill="#b45309">Phase Z</text>
        <text x="562" y="184" textAnchor="middle" fontSize="9" fill="#4b5563">Dùng dây ngắn (&lt;10m) · Đúng cực NPN/PNP</text>
      </svg>
    ),
  },
  {
    id: 'level-61f',
    title: 'Rơ-le mức nước điện cực 61F (Bơm cấp / Bơm xả)',
    shortTitle: 'Mực nước 61F',
    subtitle: 'Đấu 3 que dò E1 / E2 / E3 điều khiển tự động bơm đầy hoặc bơm thoát cạn',
    standard: 'Omron 61F / IEC',
    legend: [
      { terminal: 'S0 / S2', desc: 'Nguồn cấp 220VAC cho rơ-le 61F-G / 61F-GP-N' },
      { terminal: 'E1 (Que ngắn nhất)', desc: 'Mức CAO (High) — chạm nước ngắt bơm cấp / bật bơm xả' },
      { terminal: 'E2 (Que trung bình)', desc: 'Mức THẤP (Low) — rời nước bật bơm cấp / ngắt bơm xả' },
      { terminal: 'E3 (Que dài nhất)', desc: 'Que CHUNG (Common) đặt sâu nhất dưới đáy bồn' },
      { terminal: 'Tc–Ta / Tc–Tb', desc: 'Dùng Ta (NO) cho bơm xả cạn, Tb (NC) cho bơm cấp nước' },
    ],
    checklist: [
      'Với bồn NHỰA / COMPOSITE bắt buộc thả đủ 3 que E1, E2, E3 (bồn không dẫn điện).',
      'Không dùng nước cất / nước RO siêu tinh khiết vì độ dẫn điện quá thấp que không nhận.',
      'Dùng nguồn AC áp thấp từ chính rơ-le ra que dò để chống điện phân ăn mòn que inox.',
    ],
    trap: 'Đấu nhầm tiếp điểm Ta/Tb khiến bơm chạy liên tục khi cạn nước (cháy phớt bơm) hoặc tràn bồn khi đầy.',
    renderSvg: () => (
      <svg viewBox="0 0 760 230" className="w-full h-auto" fill="none">
        {/* Tank */}
        <rect x="70" y="55" width="220" height="145" rx="8" fill="#eff6ff" stroke="#1d4ed8" strokeWidth="2.2" />
        <rect x="72" y="128" width="216" height="70" rx="6" fill="#bfdbfe" opacity="0.6" />
        <text x="180" y="216" textAnchor="middle" fontSize="10" fontWeight="600" fill="#374151">BỒN NƯỚC (Bồn nhựa đủ 3 que)</text>

        {/* Electrodes */}
        <line x1="125" y1="36" x2="125" y2="95" stroke="#dc2626" strokeWidth="3.5" />
        <line x1="180" y1="36" x2="180" y2="145" stroke="#d97706" strokeWidth="3.5" />
        <line x1="235" y1="36" x2="235" y2="185" stroke="#111827" strokeWidth="3.5" />
        <text x="125" y="30" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#dc2626">E1 (Cao)</text>
        <text x="180" y="30" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#d97706">E2 (Thấp)</text>
        <text x="235" y="30" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#111827">E3 (Chung)</text>

        {/* Relay box */}
        <rect x="370" y="45" width="180" height="150" rx="10" fill="#ffffff" stroke="#111827" strokeWidth="2" />
        <text x="460" y="70" textAnchor="middle" fontSize="12" fontWeight="700" fill="#111827">RƠ-LE 61F-G</text>
        <text x="386" y="96" fontSize="10" fontFamily="monospace" fill="#dc2626">E1</text>
        <text x="386" y="122" fontSize="10" fontFamily="monospace" fill="#d97706">E2</text>
        <text x="386" y="148" fontSize="10" fontFamily="monospace" fill="#111827">E3</text>
        <text x="386" y="178" fontSize="9.5" fontFamily="monospace" fill="#4b5563">S0 / S2: 220VAC</text>

        <text x="534" y="102" textAnchor="end" fontSize="9.5" fontFamily="monospace" fill="#047857">Tb (NC) → Bơm cấp</text>
        <text x="534" y="138" textAnchor="end" fontSize="9.5" fontFamily="monospace" fill="#2563eb">Ta (NO) → Bơm xả</text>
        <text x="534" y="166" textAnchor="end" fontSize="9.5" fontFamily="monospace" fill="#4b5563">Tc (Common)</text>

        {/* Wiring */}
        <path d="M125 36 V18 H345 V92 H370" stroke="#dc2626" strokeWidth="1.6" />
        <path d="M180 36 V12 H353 V118 H370" stroke="#d97706" strokeWidth="1.6" />
        <path d="M235 36 V6 H361 V144 H370" stroke="#111827" strokeWidth="1.6" />

        {/* Pump Contactor */}
        <rect x="612" y="78" width="118" height="82" rx="8" fill="#ecfdf5" stroke="#047857" strokeWidth="2" />
        <text x="671" y="114" textAnchor="middle" fontSize="11" fontWeight="700" fill="#047857">COIL -KM1</text>
        <text x="671" y="132" textAnchor="middle" fontSize="9.5" fill="#065f46">Điều khiển bơm</text>
        <line x1="550" y1="118" x2="612" y2="118" stroke="#047857" strokeWidth="2.2" />
      </svg>
    ),
  },
];

export function SystemWiringLibrary() {
  const [activeId, setActiveId] = useState(CIRCUITS[0].id);
  const circuit = CIRCUITS.find((c) => c.id === activeId) || CIRCUITS[0];
  const [zoomOpen, setZoomOpen] = useState(false);
  const [zoomScale, setZoomScale] = useState(1);

  useEffect(() => {
    if (!zoomOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setZoomOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [zoomOpen]);

  const openZoom = () => {
    setZoomScale(1.2);
    setZoomOpen(true);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-1.5">
        {CIRCUITS.map((c) => {
          const active = c.id === circuit.id;
          return (
            <button
              key={c.id}
              type="button"
              onClick={() => setActiveId(c.id)}
              className="px-3.5 py-1.5 rounded-full border text-xs font-medium cursor-pointer transition-colors"
              style={{
                backgroundColor: active ? 'var(--btn-primary-bg)' : 'var(--bg-surface)',
                borderColor: active ? 'var(--btn-primary-bg)' : 'var(--border-subtle)',
                color: active ? 'var(--btn-primary-text)' : 'var(--text-secondary)',
              }}
            >
              {c.shortTitle}
            </button>
          );
        })}
      </div>

      <article
        className="rounded-xl border overflow-hidden"
        style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', boxShadow: 'var(--shadow-card)' }}
      >
        <div className="px-6 py-4 border-b flex flex-wrap items-start justify-between gap-2" style={{ borderColor: 'var(--border-subtle)' }}>
          <div>
            <h3 className="text-lg font-semibold">{circuit.title}</h3>
            <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>{circuit.subtitle}</p>
          </div>
          <span className="font-mono-tech text-[11px] px-2.5 py-1 rounded" style={{ backgroundColor: 'var(--bg-inset)', color: 'var(--text-secondary)' }}>
            {circuit.standard}
          </span>
        </div>

        <div className="p-6 space-y-6">
          <div
            onClick={openZoom}
            role="button"
            tabIndex={0}
            aria-label={`Phóng to sơ đồ ${circuit.title}`}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openZoom();
              }
            }}
            className="relative group rounded-xl p-4 border overflow-x-auto cursor-zoom-in"
            style={{ backgroundColor: '#ffffff', borderColor: 'var(--border-subtle)' }}
          >
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                openZoom();
              }}
              className="sticky left-full top-0 ml-auto -mb-7 z-10 px-2.5 py-1 rounded-lg border text-[11px] font-medium inline-flex items-center gap-1 cursor-pointer bg-white/95 text-gray-800 border-gray-200 shadow-sm hover:bg-gray-50"
            >
              <Maximize2 className="w-3 h-3" /> Phóng to
            </button>
            <div className="min-w-[660px] pt-2">{circuit.renderSvg()}</div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wide mb-2.5" style={{ color: 'var(--text-muted)' }}>
                Giải thích đầu đấu dây (Terminals)
              </h4>
              <div className="divide-y text-xs" style={{ borderColor: 'var(--border-subtle)' }}>
                {circuit.legend.map((l) => (
                  <div key={l.terminal} className="py-2 flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-4">
                    <span className="font-mono-tech font-semibold shrink-0">{l.terminal}</span>
                    <span className="sm:text-right" style={{ color: 'var(--text-secondary)' }}>{l.desc}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wide mb-2.5" style={{ color: 'var(--text-muted)' }}>
                  Checklist khi đấu &amp; chạy thử
                </h4>
                <ul className="space-y-2 text-xs" style={{ color: 'var(--text-secondary)' }}>
                  {circuit.checklist.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0 mt-0.5" style={{ color: 'var(--accent-emerald)' }} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-lg p-3.5 border text-xs flex items-start gap-2.5" style={{ backgroundColor: 'var(--accent-amber-soft)', borderColor: 'rgba(180,83,9,0.25)' }}>
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--accent-amber)' }} />
                <div>
                  <strong className="font-semibold block mb-0.5" style={{ color: 'var(--accent-amber)' }}>
                    Lỗi thực tế hay gặp nhất
                  </strong>
                  <span style={{ color: 'var(--text-primary)' }}>{circuit.trap}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </article>

      {zoomOpen && (
        <div
          className="fixed inset-0 z-[75] flex items-center justify-center p-4 bg-black/65 backdrop-blur-sm"
          onClick={() => setZoomOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`Sơ đồ ${circuit.title}`}
            className="w-full max-w-6xl max-h-[90vh] rounded-2xl border flex flex-col overflow-hidden animate-modal-in"
            style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-strong)', boxShadow: 'var(--shadow-modal)' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-3.5 border-b flex flex-wrap items-center justify-between gap-2" style={{ borderColor: 'var(--border-subtle)' }}>
              <div className="min-w-0">
                <h4 className="text-sm font-semibold truncate">{circuit.title}</h4>
                <p className="text-xs truncate" style={{ color: 'var(--text-muted)' }}>{circuit.standard} · {circuit.subtitle}</p>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => setZoomScale((z) => Math.max(1, Number((z - 0.25).toFixed(2))))}
                  className="p-1.5 rounded-lg border cursor-pointer hover:bg-[var(--bg-hover)]"
                  style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}
                  aria-label="Thu nhỏ"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setZoomScale(1)}
                  className="px-2 py-1 rounded-lg border font-mono-tech text-xs cursor-pointer hover:bg-[var(--bg-hover)]"
                  style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-secondary)' }}
                >
                  {Math.round(zoomScale * 100)}%
                </button>
                <button
                  type="button"
                  onClick={() => setZoomScale((z) => Math.min(2.2, Number((z + 0.25).toFixed(2))))}
                  className="p-1.5 rounded-lg border cursor-pointer hover:bg-[var(--bg-hover)]"
                  style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}
                  aria-label="Phóng to hơn"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setZoomOpen(false)}
                  className="ml-1 px-2.5 py-1.5 rounded-lg border text-xs font-medium inline-flex items-center gap-1 cursor-pointer hover:bg-[var(--bg-hover)]"
                  style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}
                >
                  <X className="w-3.5 h-3.5" /> Đóng
                </button>
              </div>
            </div>
            <div className="flex-1 overflow-auto p-6" style={{ backgroundColor: '#ffffff' }}>
              <div
                style={{
                  width: `${Math.round(zoomScale * 100)}%`,
                  minWidth: '720px',
                  transition: 'width 0.15s ease',
                }}
              >
                {circuit.renderSvg()}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
