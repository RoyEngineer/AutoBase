import { useMemo, useState } from 'react';
import { Search, ShieldAlert } from 'lucide-react';

type SheetTab = 'motor' | 'ip' | 'colors' | 'atex';

const MOTOR_TABLE = [
  { kw: 0.37, hp: '0.5', inA: 1.0, cb: 'MPCB 1–1.6A', km: '9A (LC1D09)', start: 'DOL', cable: '1.5' },
  { kw: 0.75, hp: '1', inA: 1.9, cb: 'MPCB 1.6–2.5A', km: '9A (LC1D09)', start: 'DOL', cable: '1.5' },
  { kw: 1.5, hp: '2', inA: 3.5, cb: 'MPCB 2.5–4A', km: '9A (LC1D09)', start: 'DOL / VFD', cable: '1.5' },
  { kw: 2.2, hp: '3', inA: 5.0, cb: 'MPCB 4–6.3A', km: '9A (LC1D09)', start: 'DOL / VFD', cable: '1.5' },
  { kw: 4.0, hp: '5.5', inA: 8.5, cb: 'MPCB 6–10A', km: '12A (LC1D12)', start: 'DOL / VFD', cable: '2.5' },
  { kw: 5.5, hp: '7.5', inA: 11.3, cb: 'MPCB 9–14A', km: '16–18A (LC1D18)', start: 'DOL / Y-Δ / VFD', cable: '2.5' },
  { kw: 7.5, hp: '10', inA: 15.2, cb: 'MPCB 13–18A', km: '18–25A (LC1D25)', start: 'Y-Δ / VFD', cable: '4' },
  { kw: 11, hp: '15', inA: 21.7, cb: 'MPCB 20–25A', km: '25–32A (LC1D32)', start: 'Y-Δ / VFD', cable: '6' },
  { kw: 15, hp: '20', inA: 29.0, cb: 'MPCB 28–34A', km: '32–40A (LC1D40A)', start: 'Y-Δ / Soft / VFD', cable: '10' },
  { kw: 18.5, hp: '25', inA: 35.0, cb: 'MCCB 50A', km: '40–50A (LC1D50A)', start: 'Y-Δ / Soft / VFD', cable: '10' },
  { kw: 22, hp: '30', inA: 41.0, cb: 'MCCB 63A', km: '50A (LC1D50A)', start: 'Y-Δ / Soft / VFD', cable: '16' },
  { kw: 30, hp: '40', inA: 55.0, cb: 'MCCB 80A', km: '65A (LC1D65A)', start: 'Y-Δ / Soft / VFD', cable: '16–25' },
  { kw: 37, hp: '50', inA: 66.0, cb: 'MCCB 100A', km: '80A (LC1D80)', start: 'Y-Δ / Soft / VFD', cable: '25' },
  { kw: 45, hp: '60', inA: 80.0, cb: 'MCCB 125A', km: '95A (LC1D95)', start: 'Soft / VFD', cable: '35' },
  { kw: 55, hp: '75', inA: 97.0, cb: 'MCCB 160A', km: '115A (LC1D115)', start: 'Soft / VFD', cable: '50' },
  { kw: 75, hp: '100', inA: 132.0, cb: 'MCCB 200A', km: '150A (LC1D150)', start: 'Soft / VFD', cable: '70' },
  { kw: 90, hp: '125', inA: 158.0, cb: 'MCCB 250A', km: '185A (LC1F185)', start: 'Soft / VFD', cable: '95' },
  { kw: 110, hp: '150', inA: 195.0, cb: 'MCCB 315A', km: '225A (LC1F225)', start: 'Soft / VFD', cable: '120' },
  { kw: 132, hp: '175', inA: 230.0, cb: 'MCCB 400A', km: '265A (LC1F265)', start: 'Soft / VFD', cable: '150' },
  { kw: 160, hp: '215', inA: 278.0, cb: 'MCCB 400A', km: '330A (LC1F330)', start: 'Soft / VFD', cable: '185' },
  { kw: 200, hp: '270', inA: 346.0, cb: 'MCCB 630A', km: '400A (LC1F400)', start: 'Soft / VFD', cable: '2×120' },
  { kw: 250, hp: '335', inA: 430.0, cb: 'MCCB 630A', km: '500A (LC1F500)', start: 'Soft / VFD', cable: '2×150' },
];

const IP_TABLE = [
  { ip: 'IP20', solid: 'Vật >12.5mm (ngón tay)', liquid: 'Không chống nước', nema: 'NEMA 1', use: 'PLC, MCB, Contactor, VFD gắn trong tủ kín' },
  { ip: 'IP40', solid: 'Vật >1mm (dây nhỏ)', liquid: 'Không chống nước', nema: 'NEMA 1', use: 'Switch công nghiệp, nguồn DIN-rail trong tủ sạch' },
  { ip: 'IP54', solid: 'Chống bụi (không ảnh hưởng)', liquid: 'Tia nước bắn mọi hướng', nema: 'NEMA 12', use: 'Tủ điện xưởng khô, cánh tay robot 6 trục, cobot' },
  { ip: 'IP55', solid: 'Chống bụi', liquid: 'Tia nước áp lực thấp', nema: 'NEMA 12 / 3', use: 'Động cơ điện 3 pha, vỏ tủ lắp khu vực ẩm nhẹ' },
  { ip: 'IP65', solid: 'Kín bụi hoàn toàn', liquid: 'Vòi nước phun 6.3mm', nema: 'NEMA 4', use: 'Mặt trước HMI, hộp nút nhấn, đồng hồ lưu lượng' },
  { ip: 'IP66', solid: 'Kín bụi hoàn toàn', liquid: 'Sóng mạnh / tia áp lực cao', nema: 'NEMA 4X', use: 'Vỏ tủ ngoài trời, nhà máy xi măng & hóa chất' },
  { ip: 'IP67', solid: 'Kín bụi hoàn toàn', liquid: 'Ngâm nước tạm thời 1m / 30p', nema: 'NEMA 6', use: 'Cảm biến tiệm cận, quang, IO-Link field, Smart Camera' },
  { ip: 'IP68', solid: 'Kín bụi hoàn toàn', liquid: 'Ngâm nước liên tục >1m', nema: 'NEMA 6P', use: 'Đầu đo lưu lượng ngập hố, cobot rửa nguội CNC' },
  { ip: 'IP69K', solid: 'Kín bụi hoàn toàn', liquid: 'Rửa nước nóng 80°C áp cao', nema: 'NEMA 4X+', use: 'Ngành thực phẩm, đồ uống, dược phẩm (Washdown)' },
];

const WIRE_COLORS = [
  { group: 'Động lực 3P', name: 'Pha L1', iec: 'Nâu (Brown)', iecHex: '#7c2d12', ul: 'Đen (Black)', ulHex: '#111827' },
  { group: 'Động lực 3P', name: 'Pha L2', iec: 'Đen (Black)', iecHex: '#111827', ul: 'Đỏ (Red)', ulHex: '#dc2626' },
  { group: 'Động lực 3P', name: 'Pha L3', iec: 'Xám (Grey)', iecHex: '#6b7280', ul: 'Xanh dương (Blue)', ulHex: '#2563eb' },
  { group: 'Trung tính / Đất', name: 'Trung tính (N)', iec: 'Xanh nhạt (Light Blue)', iecHex: '#38bdf8', ul: 'Trắng / Xám', ulHex: '#e5e7eb' },
  { group: 'Trung tính / Đất', name: 'Tiếp địa (PE)', iec: 'Vàng–Xanh lá (Y/G)', iecHex: '#16a34a', ul: 'Xanh lá (Green)', ulHex: '#15803d' },
  { group: 'Điều khiển', name: 'Mạch điều khiển AC', iec: 'Đỏ (Red)', iecHex: '#dc2626', ul: 'Đỏ (Red)', ulHex: '#dc2626' },
  { group: 'Điều khiển', name: 'Mạch điều khiển DC (+24V)', iec: 'Xanh dương đậm', iecHex: '#1d4ed8', ul: 'Xanh dương đậm', ulHex: '#1d4ed8' },
  { group: 'Điều khiển', name: '0VDC (Common)', iec: 'Xanh dương sọc trắng', iecHex: '#60a5fa', ul: 'Xanh sọc trắng', ulHex: '#60a5fa' },
  { group: 'Đặc biệt', name: 'Liên động nguồn ngoài', iec: 'Cam (Orange)', iecHex: '#ea580c', ul: 'Vàng (Yellow)', ulHex: '#eab308' },
];

const M12_PINS = [
  { pin: 'Pin 1', color: 'Nâu (BN)', hex: '#7c2d12', fn: '+24VDC (Nguồn dương cấp cho cảm biến)' },
  { pin: 'Pin 2', color: 'Trắng (WH)', hex: '#e5e7eb', fn: 'Ngõ ra phụ NC (Q2) / Tín hiệu Analog / Teach' },
  { pin: 'Pin 3', color: 'Xanh dương (BU)', hex: '#2563eb', fn: '0VDC (Nguồn âm chung GND)' },
  { pin: 'Pin 4', color: 'Đen (BK)', hex: '#111827', fn: 'Ngõ ra chính NO (Q1) / Dữ liệu IO-Link C/Q' },
];

const ATEX_ZONES = [
  { zone: 'Zone 0 / 20', medium: 'Khí (0) · Bụi (20)', risk: 'Môi trường cháy nổ xuất hiện LIÊN TỤC hoặc lâu dài', cat: 'Cat 1 (Ga / Da)', method: 'Ex ia (An toàn nội tại kép)' },
  { zone: 'Zone 1 / 21', medium: 'Khí (1) · Bụi (21)', risk: 'Có thể xuất hiện trong vận hành bình thường', cat: 'Cat 2 (Gb / Db)', method: 'Ex d, Ex ia/ib, Ex e, Ex p' },
  { zone: 'Zone 2 / 22', medium: 'Khí (2) · Bụi (22)', risk: 'Ít xảy ra, chỉ tồn tại ngắn khi có sự cố', cat: 'Cat 3 (Gc / Dc)', method: 'Ex nA / Ex ec / Ex tc' },
];

const EX_METHODS = [
  { code: 'Ex d', name: 'Flameproof (Chống nổ vỏ dày)', desc: 'Vỏ kim loại siêu dày chịu nổ bên trong không để tia lửa lọt ra ngoài môi trường khí.' },
  { code: 'Ex i (ia/ib)', name: 'Intrinsic Safety (An toàn nội tại)', desc: 'Giới hạn năng lượng tia lửa & nhiệt qua Barrier (Zener/Galvanic) — bắt buộc dùng Zone 0.' },
  { code: 'Ex e', name: 'Increased Safety (Tăng cường an toàn)', desc: 'Tăng khoảng cách cách điện, chống phát sinh tia lửa hay quá nhiệt (hộp nối, motor).' },
  { code: 'Ex p', name: 'Pressurized (Áp suất dương)', desc: 'Thổi khí sạch/Nitơ tạo áp dương liên tục trong tủ PLC đặt tại khu vực nguy hiểm.' },
];

export function ReferenceCheatSheets() {
  const [tab, setTab] = useState<SheetTab>('motor');
  const [motorQuery, setMotorQuery] = useState('');

  const filteredMotors = useMemo(() => {
    const q = motorQuery.trim().toLowerCase();
    if (!q) return MOTOR_TABLE;
    return MOTOR_TABLE.filter(
      (r) =>
        String(r.kw).includes(q) ||
        r.hp.includes(q) ||
        String(r.inA).includes(q) ||
        r.cb.toLowerCase().includes(q) ||
        r.km.toLowerCase().includes(q),
    );
  }, [motorQuery]);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-1.5">
        {[
          { id: 'motor' as SheetTab, label: 'Motor 3P 380V' },
          { id: 'ip' as SheetTab, label: 'IP / IK / NEMA' },
          { id: 'colors' as SheetTab, label: 'Mã màu dây & M12' },
          { id: 'atex' as SheetTab, label: 'ATEX / IECEx' },
        ].map((t) => {
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className="px-3.5 py-1.5 rounded-full border text-xs font-medium cursor-pointer transition-colors"
              style={{
                backgroundColor: active ? 'var(--btn-primary-bg)' : 'var(--bg-surface)',
                borderColor: active ? 'var(--btn-primary-bg)' : 'var(--border-subtle)',
                color: active ? 'var(--btn-primary-text)' : 'var(--text-secondary)',
              }}
            >
              {t.label}
            </button>
          );
        })}
      </div>

      {tab === 'motor' && (
        <section className="rounded-xl border overflow-hidden" style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', boxShadow: 'var(--shadow-card)' }}>
          <div className="px-5 py-4 border-b flex flex-col sm:flex-row sm:items-center justify-between gap-3" style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}>
            <div>
              <h3 className="text-base font-semibold">Bảng tra nhanh Động cơ 3 pha 380–400VAC (IE3, 4 cực)</h3>
              <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
                Ước lượng tiêu chuẩn IEC (cosφ ≈ 0.85, cáp đồng XLPE/PVC đi trong máng ≤30m). Luôn kiểm tra nhãn động cơ thực tế.
              </p>
            </div>
            <div className="relative sm:w-56">
              <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: 'var(--text-muted)' }} />
              <input
                type="text"
                value={motorQuery}
                onChange={(e) => setMotorQuery(e.target.value)}
                placeholder="Lọc kW / dòng A (vd: 15)..."
                className="w-full h-9 pl-8 pr-3 rounded-lg border text-xs"
                style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse min-w-[680px]">
              <thead>
                <tr className="border-b" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-subtle)', color: 'var(--text-muted)' }}>
                  <th className="py-2.5 px-4 font-semibold">Công suất (kW / HP)</th>
                  <th className="py-2.5 px-4 font-semibold">Dòng In (A)</th>
                  <th className="py-2.5 px-4 font-semibold">MPCB / MCCB</th>
                  <th className="py-2.5 px-4 font-semibold">Contactor AC-3</th>
                  <th className="py-2.5 px-4 font-semibold">Khởi động</th>
                  <th className="py-2.5 px-4 font-semibold">Cáp đồng (mm²)</th>
                </tr>
              </thead>
              <tbody className="divide-y" style={{ borderColor: 'var(--border-subtle)' }}>
                {filteredMotors.map((r) => (
                  <tr key={r.kw} className="hover:bg-[var(--bg-hover)] transition-colors">
                    <td className="py-2.5 px-4 font-mono-tech font-semibold">{r.kw} kW <span className="font-normal" style={{ color: 'var(--text-muted)' }}>({r.hp} HP)</span></td>
                    <td className="py-2.5 px-4 font-mono-tech">{r.inA.toFixed(1)} A</td>
                    <td className="py-2.5 px-4 font-mono-tech">{r.cb}</td>
                    <td className="py-2.5 px-4 font-mono-tech">{r.km}</td>
                    <td className="py-2.5 px-4">{r.start}</td>
                    <td className="py-2.5 px-4 font-mono-tech font-medium">{r.cable} mm²</td>
                  </tr>
                ))}
                {filteredMotors.length === 0 && (
                  <tr>
                    <td colSpan={6} className="py-8 text-center" style={{ color: 'var(--text-muted)' }}>
                      Không có dòng khớp &ldquo;{motorQuery}&rdquo;.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {tab === 'ip' && (
        <section className="rounded-xl border overflow-hidden" style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', boxShadow: 'var(--shadow-card)' }}>
          <div className="px-5 py-4 border-b" style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}>
            <h3 className="text-base font-semibold">Cấp bảo vệ vỏ tủ &amp; thiết bị (IEC 60529 IP / NEMA / IK)</h3>
            <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
              <strong>IP XY:</strong> chữ số X (0–6) chống bụi/vật rắn · chữ số Y (0–9K) chống nước. Chuẩn <strong>IK07–IK10</strong> đo chống va đập cơ học (2J–20J).
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse min-w-[660px]">
              <thead>
                <tr className="border-b" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-subtle)', color: 'var(--text-muted)' }}>
                  <th className="py-2.5 px-4 font-semibold">Mã IP</th>
                  <th className="py-2.5 px-4 font-semibold">Chống vật rắn / Bụi</th>
                  <th className="py-2.5 px-4 font-semibold">Chống nước</th>
                  <th className="py-2.5 px-4 font-semibold">Tương đương NEMA</th>
                  <th className="py-2.5 px-4 font-semibold">Ứng dụng điển hình</th>
                </tr>
              </thead>
              <tbody className="divide-y" style={{ borderColor: 'var(--border-subtle)' }}>
                {IP_TABLE.map((r) => (
                  <tr key={r.ip} className="hover:bg-[var(--bg-hover)]">
                    <td className="py-2.5 px-4 font-mono-tech font-semibold">{r.ip}</td>
                    <td className="py-2.5 px-4" style={{ color: 'var(--text-secondary)' }}>{r.solid}</td>
                    <td className="py-2.5 px-4" style={{ color: 'var(--text-secondary)' }}>{r.liquid}</td>
                    <td className="py-2.5 px-4 font-mono-tech">{r.nema}</td>
                    <td className="py-2.5 px-4">{r.use}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {tab === 'colors' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <section className="lg:col-span-8 rounded-xl border overflow-hidden" style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', boxShadow: 'var(--shadow-card)' }}>
            <div className="px-5 py-4 border-b" style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}>
              <h3 className="text-base font-semibold">Mã màu dây điện tủ điều khiển (IEC 60446 vs UL/NEC)</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse min-w-[480px]">
                <thead>
                  <tr className="border-b" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-subtle)', color: 'var(--text-muted)' }}>
                    <th className="py-2.5 px-4 font-semibold">Chức năng</th>
                    <th className="py-2.5 px-4 font-semibold">Chuẩn IEC (Châu Âu / VN)</th>
                    <th className="py-2.5 px-4 font-semibold">Chuẩn UL / NEC (Mỹ)</th>
                  </tr>
                </thead>
                <tbody className="divide-y" style={{ borderColor: 'var(--border-subtle)' }}>
                  {WIRE_COLORS.map((w) => (
                    <tr key={w.name}>
                      <td className="py-2.5 px-4 font-medium">{w.name}</td>
                      <td className="py-2.5 px-4">
                        <span className="inline-flex items-center gap-2">
                          <span className="w-3.5 h-3.5 rounded-full border border-black/15 shrink-0" style={{ backgroundColor: w.iecHex }} />
                          <span>{w.iec}</span>
                        </span>
                      </td>
                      <td className="py-2.5 px-4">
                        <span className="inline-flex items-center gap-2">
                          <span className="w-3.5 h-3.5 rounded-full border border-black/15 shrink-0" style={{ backgroundColor: w.ulHex }} />
                          <span>{w.ul}</span>
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="lg:col-span-4 rounded-xl border p-5 space-y-4" style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', boxShadow: 'var(--shadow-card)' }}>
            <div>
              <h3 className="text-base font-semibold">Chân giắc M12 Cảm biến (A-Coded)</h3>
              <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>Chuẩn IEC 60947-5-2 dùng chung hầu hết cảm biến công nghiệp.</p>
            </div>
            <div className="space-y-2.5">
              {M12_PINS.map((p) => (
                <div key={p.pin} className="rounded-lg border p-3 flex items-center gap-3" style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}>
                  <span className="w-6 h-6 rounded-full border border-black/15 shrink-0" style={{ backgroundColor: p.hex }} />
                  <div className="min-w-0 text-xs">
                    <div className="font-mono-tech font-semibold">{p.pin} · {p.color}</div>
                    <div className="mt-0.5" style={{ color: 'var(--text-secondary)' }}>{p.fn}</div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {tab === 'atex' && (
        <div className="space-y-5">
          <section className="rounded-xl border overflow-hidden" style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', boxShadow: 'var(--shadow-card)' }}>
            <div className="px-5 py-4 border-b flex items-center gap-2.5" style={{ backgroundColor: 'var(--accent-amber-soft)', borderColor: 'rgba(180,83,9,0.2)' }}>
              <ShieldAlert className="w-4 h-4 shrink-0" style={{ color: 'var(--accent-amber)' }} />
              <div>
                <h3 className="text-base font-semibold">Phân vùng nguy hiểm cháy nổ ATEX / IECEx</h3>
                <p className="text-xs mt-0.5" style={{ color: 'var(--text-secondary)' }}>
                  Nhóm khí: <strong>IIA</strong> (Propane/Xăng) · <strong>IIB</strong> (Ethylene) · <strong>IIC</strong> (Hydro/Acetylen nguy hiểm nhất). Nhiệt độ: <strong>T1</strong> (450°C) → <strong>T6</strong> (85°C bề mặt tối đa).
                </p>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse min-w-[620px]">
                <thead>
                  <tr className="border-b" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-subtle)', color: 'var(--text-muted)' }}>
                    <th className="py-2.5 px-4 font-semibold">Zone (Khí / Bụi)</th>
                    <th className="py-2.5 px-4 font-semibold">Mức rủi ro</th>
                    <th className="py-2.5 px-4 font-semibold">Category</th>
                    <th className="py-2.5 px-4 font-semibold">Phương pháp bảo vệ</th>
                  </tr>
                </thead>
                <tbody className="divide-y" style={{ borderColor: 'var(--border-subtle)' }}>
                  {ATEX_ZONES.map((z) => (
                    <tr key={z.zone}>
                      <td className="py-2.5 px-4 font-mono-tech font-semibold">{z.zone}</td>
                      <td className="py-2.5 px-4">{z.risk}</td>
                      <td className="py-2.5 px-4 font-mono-tech">{z.cat}</td>
                      <td className="py-2.5 px-4 font-medium">{z.method}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {EX_METHODS.map((m) => (
              <div key={m.code} className="rounded-xl border p-4 space-y-1.5" style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}>
                <div className="font-mono-tech text-sm font-semibold">{m.code} <span className="font-sans font-normal text-xs" style={{ color: 'var(--text-muted)' }}>— {m.name}</span></div>
                <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{m.desc}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
