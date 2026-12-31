import { useMemo, useState } from 'react';
import { ArrowUpRight, Check, Plus } from 'lucide-react';
import type { CatalogModel } from '../../types/gallery';
import {
  calculateCabinetThermal,
  calculateCableVoltageDrop,
  calculatePneumaticCylinder,
} from '../../utils/engineeringUtils';
import type { CabinetMounting, CableSystem } from '../../utils/engineeringUtils';

interface AdvancedCalculatorsProps {
  catalogModels: CatalogModel[];
  bomModelIds: Set<string>;
  onAddToBom: (model: CatalogModel) => void;
  onOpenModel: (model: CatalogModel) => void;
}

const INPUT_STYLE = {
  backgroundColor: 'var(--bg-canvas)',
  borderColor: 'var(--border-subtle)',
  color: 'var(--text-primary)',
};

const LABEL_STYLE = { color: 'var(--text-muted)' };

export function AdvancedCalculators({
  catalogModels,
  bomModelIds,
  onAddToBom,
  onOpenModel,
}: AdvancedCalculatorsProps) {
  // 1. Cable Voltage Drop
  const [cabSys, setCabSys] = useState<CableSystem>('3p-400');
  const [cabCurrent, setCabCurrent] = useState(16);
  const [cabLen, setCabLen] = useState(45);
  const [cabSec, setCabSec] = useState(2.5);
  const [cabCosPhi, setCabCosPhi] = useState(0.85);
  const [cabCond, setCabCond] = useState<'cu' | 'al'>('cu');

  const cableRes = useMemo(
    () =>
      calculateCableVoltageDrop({
        system: cabSys,
        currentA: cabCurrent,
        lengthM: cabLen,
        sectionMm2: cabSec,
        cosPhi: cabCosPhi,
        conductor: cabCond,
      }),
    [cabSys, cabCurrent, cabLen, cabSec, cabCosPhi, cabCond],
  );

  const suggestedCables = useMemo(
    () => catalogModels.filter((m) => m.deviceId === 'industrial-cables').slice(0, 4),
    [catalogModels],
  );

  // 2. Cabinet Thermal & Cooling
  const [widthMm, setWidthMm] = useState(800);
  const [heightMm, setHeightMm] = useState(1800);
  const [depthMm, setDepthMm] = useState(500);
  const [mounting, setMounting] = useState<CabinetMounting>('wall');
  const [ambientC, setAmbientC] = useState(35);
  const [targetC, setTargetC] = useState(42);
  const [heatLoadW, setHeatLoadW] = useState(450);

  const thermalRes = useMemo(
    () =>
      calculateCabinetThermal({
        widthMm,
        heightMm,
        depthMm,
        mounting,
        ambientC,
        targetInternalC: targetC,
        heatLoadW,
      }),
    [widthMm, heightMm, depthMm, mounting, ambientC, targetC, heatLoadW],
  );

  const suggestedCooling = useMemo(() => {
    const devId = thermalRes.recommendation === 'ac' ? 'enclosure-ac' : 'cabinet-fan-heater';
    return catalogModels.filter((m) => m.deviceId === devId).slice(0, 4);
  }, [catalogModels, thermalRes.recommendation]);

  // 3. Pneumatic Cylinder Force & Air Flow
  const [boreMm, setBoreMm] = useState(63);
  const [rodMm, setRodMm] = useState(20);
  const [pressureBar, setPressureBar] = useState(6);
  const [strokeMm, setStrokeMm] = useState(200);
  const [cpm, setCpm] = useState(20);
  const [loadFactor, setLoadFactor] = useState(0.65);

  const pneuRes = useMemo(
    () =>
      calculatePneumaticCylinder({
        boreMm,
        rodMm,
        pressureBar,
        strokeMm,
        cyclesPerMin: cpm,
        loadFactor,
      }),
    [boreMm, rodMm, pressureBar, strokeMm, cpm, loadFactor],
  );

  const suggestedCylinders = useMemo(
    () => catalogModels.filter((m) => m.deviceId === 'pneumatic-cylinder').slice(0, 4),
    [catalogModels],
  );

  const renderSuggestions = (models: CatalogModel[], heading: string) =>
    models.length > 0 ? (
      <div className="pt-3 border-t space-y-2" style={{ borderColor: 'var(--border-subtle)' }}>
        <div className="text-[11px] font-medium" style={LABEL_STYLE}>
          {heading}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
          {models.map((m) => {
            const inBom = bomModelIds.has(m.id);
            return (
              <div
                key={m.id}
                className="rounded-lg border p-2.5 flex flex-col gap-1.5"
                style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}
              >
                <button
                  type="button"
                  onClick={() => onOpenModel(m)}
                  className="text-left font-mono-tech text-[11px] font-semibold truncate hover:underline cursor-pointer flex items-center justify-between gap-1"
                >
                  <span className="truncate">{m.modelCode}</span>
                  <ArrowUpRight className="w-3 h-3 shrink-0" style={LABEL_STYLE} />
                </button>
                <div className="text-[10px] truncate" style={LABEL_STYLE}>
                  {m.brandName} · {m.variantLabel}
                </div>
                <button
                  type="button"
                  onClick={() => onAddToBom(m)}
                  className="mt-auto px-2 py-1 rounded-md border text-[11px] font-medium inline-flex items-center justify-center gap-1 cursor-pointer"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: 'var(--border-subtle)',
                    color: inBom ? 'var(--accent-emerald)' : 'var(--text-primary)',
                  }}
                >
                  {inBom ? <Check className="w-3 h-3" /> : <Plus className="w-3 h-3" />}
                  {inBom ? 'Đã thêm BOM' : 'Thêm BOM'}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    ) : null;

  return (
    <div className="space-y-6">
      {/* === 4. CABLE VOLTAGE DROP CALCULATOR === */}
      <section
        className="rounded-xl border p-6 space-y-4"
        style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', boxShadow: 'var(--shadow-card)' }}
      >
        <div>
          <h3 className="text-base font-semibold">4. Tính sụt áp &amp; chọn tiết diện cáp (IEC 60364)</h3>
          <p className="text-xs mt-0.5" style={LABEL_STYLE}>
            Kiểm tra sụt áp `ΔU%` cho cáp nguồn 3 pha, 1 pha hoặc đường nguồn 24VDC kéo dài ngoài hiện trường.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 text-xs">
          <label className="space-y-1">
            <span className="block font-medium" style={LABEL_STYLE}>Hệ điện áp</span>
            <select value={cabSys} onChange={(e) => setCabSys(e.target.value as CableSystem)} className="w-full h-9 px-2.5 rounded-lg border" style={INPUT_STYLE}>
              <option value="3p-400">3P 400VAC</option>
              <option value="1p-220">1P 220VAC</option>
              <option value="dc-24">24VDC</option>
            </select>
          </label>
          <label className="space-y-1">
            <span className="block font-medium" style={LABEL_STYLE}>Dòng tải (A)</span>
            <input type="number" min="0.1" step="0.5" value={cabCurrent} onChange={(e) => setCabCurrent(Number(e.target.value) || 0)} className="w-full h-9 px-2.5 rounded-lg border font-mono-tech" style={INPUT_STYLE} />
          </label>
          <label className="space-y-1">
            <span className="block font-medium" style={LABEL_STYLE}>Chiều dài 1 chiều (m)</span>
            <input type="number" min="1" step="5" value={cabLen} onChange={(e) => setCabLen(Number(e.target.value) || 0)} className="w-full h-9 px-2.5 rounded-lg border font-mono-tech" style={INPUT_STYLE} />
          </label>
          <label className="space-y-1">
            <span className="block font-medium" style={LABEL_STYLE}>Tiết diện (mm²)</span>
            <select value={cabSec} onChange={(e) => setCabSec(Number(e.target.value))} className="w-full h-9 px-2.5 rounded-lg border font-mono-tech" style={INPUT_STYLE}>
              {[0.5, 0.75, 1, 1.5, 2.5, 4, 6, 10, 16, 25, 35, 50, 70, 95, 120].map((s) => (
                <option key={s} value={s}>{s} mm²</option>
              ))}
            </select>
          </label>
          <label className="space-y-1">
            <span className="block font-medium" style={LABEL_STYLE}>Hệ số cosφ</span>
            <input type="number" min="0.5" max="1" step="0.01" disabled={cabSys === 'dc-24'} value={cabCosPhi} onChange={(e) => setCabCosPhi(Number(e.target.value) || 0.85)} className="w-full h-9 px-2.5 rounded-lg border font-mono-tech disabled:opacity-40" style={INPUT_STYLE} />
          </label>
          <label className="space-y-1">
            <span className="block font-medium" style={LABEL_STYLE}>Vật liệu lõi</span>
            <select value={cabCond} onChange={(e) => setCabCond(e.target.value as 'cu' | 'al')} className="w-full h-9 px-2.5 rounded-lg border" style={INPUT_STYLE}>
              <option value="cu">Đồng (Cu)</option>
              <option value="al">Nhôm (Al)</option>
            </select>
          </label>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { k: 'Sụt áp (V)', v: `${cableRes.dropV} V` },
            { k: 'Sụt áp (%)', v: `${cableRes.dropPct} %` },
            { k: 'Đề xuất (ΔU ≤ 3%)', v: `${cableRes.recommendedMm2_3pct} mm²` },
            { k: 'Đề xuất (ΔU ≤ 5%)', v: `${cableRes.recommendedMm2_5pct} mm²` },
          ].map((item) => (
            <div key={item.k} className="rounded-lg border p-3" style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}>
              <div className="text-[11px]" style={LABEL_STYLE}>{item.k}</div>
              <div className="font-mono-tech text-base font-semibold mt-0.5">{item.v}</div>
            </div>
          ))}
        </div>

        <div
          className="text-xs px-3.5 py-2.5 rounded-lg border"
          style={{
            backgroundColor: cableRes.status === 'ok-3' ? 'var(--accent-emerald-soft)' : cableRes.status === 'ok-5' ? 'var(--accent-amber-soft)' : 'var(--accent-rose-soft)',
            borderColor: 'var(--border-subtle)',
            color: cableRes.status === 'ok-3' ? 'var(--accent-emerald)' : cableRes.status === 'ok-5' ? 'var(--accent-amber)' : 'var(--accent-rose)',
          }}
        >
          {cableRes.statusText}
        </div>

        {renderSuggestions(suggestedCables, 'Gợi ý cáp công nghiệp trong kho dữ liệu:')}
      </section>

      {/* === 5. CABINET THERMAL & COOLING SIZER === */}
      <section
        className="rounded-xl border p-6 space-y-4"
        style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', boxShadow: 'var(--shadow-card)' }}
      >
        <div>
          <h3 className="text-base font-semibold">5. Tính tỏa nhiệt &amp; làm mát tủ điện (IEC 60890)</h3>
          <p className="text-xs mt-0.5" style={LABEL_STYLE}>
            Ước tính tản nhiệt qua vỏ tủ thép sơn tĩnh điện để quyết định để kín tự nhiên, lắp quạt lọc gió hay điều hòa tủ.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3 text-xs">
          <label className="space-y-1">
            <span className="block font-medium" style={LABEL_STYLE}>Rộng W (mm)</span>
            <input type="number" min="200" step="100" value={widthMm} onChange={(e) => setWidthMm(Number(e.target.value) || 0)} className="w-full h-9 px-2.5 rounded-lg border font-mono-tech" style={INPUT_STYLE} />
          </label>
          <label className="space-y-1">
            <span className="block font-medium" style={LABEL_STYLE}>Cao H (mm)</span>
            <input type="number" min="200" step="100" value={heightMm} onChange={(e) => setHeightMm(Number(e.target.value) || 0)} className="w-full h-9 px-2.5 rounded-lg border font-mono-tech" style={INPUT_STYLE} />
          </label>
          <label className="space-y-1">
            <span className="block font-medium" style={LABEL_STYLE}>Sâu D (mm)</span>
            <input type="number" min="150" step="50" value={depthMm} onChange={(e) => setDepthMm(Number(e.target.value) || 0)} className="w-full h-9 px-2.5 rounded-lg border font-mono-tech" style={INPUT_STYLE} />
          </label>
          <label className="space-y-1">
            <span className="block font-medium" style={LABEL_STYLE}>Vị trí đặt tủ</span>
            <select value={mounting} onChange={(e) => setMounting(e.target.value as CabinetMounting)} className="w-full h-9 px-2.5 rounded-lg border" style={INPUT_STYLE}>
              <option value="free">Độc lập 4 mặt</option>
              <option value="wall">Áp tường</option>
              <option value="bayed">Ghép dãy</option>
            </select>
          </label>
          <label className="space-y-1">
            <span className="block font-medium" style={LABEL_STYLE}>Nhiệt ngoài (°C)</span>
            <input type="number" value={ambientC} onChange={(e) => setAmbientC(Number(e.target.value) || 0)} className="w-full h-9 px-2.5 rounded-lg border font-mono-tech" style={INPUT_STYLE} />
          </label>
          <label className="space-y-1">
            <span className="block font-medium" style={LABEL_STYLE}>Mục tiêu trong (°C)</span>
            <input type="number" value={targetC} onChange={(e) => setTargetC(Number(e.target.value) || 0)} className="w-full h-9 px-2.5 rounded-lg border font-mono-tech" style={INPUT_STYLE} />
          </label>
          <label className="space-y-1">
            <span className="block font-medium" style={LABEL_STYLE}>Tổn hao nhiệt (W)</span>
            <input type="number" min="0" step="50" value={heatLoadW} onChange={(e) => setHeatLoadW(Number(e.target.value) || 0)} className="w-full h-9 px-2.5 rounded-lg border font-mono-tech" style={INPUT_STYLE} />
          </label>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { k: 'Diện tích tản nhiệt', v: `${thermalRes.surfaceAreaM2} m²` },
            { k: 'Tản tự nhiên vỏ tủ', v: `${thermalRes.passiveDissipationW} W` },
            { k: 'Nhiệt dư cần xử lý', v: `${thermalRes.netCoolingW} W` },
            {
              k: thermalRes.recommendation === 'ac' ? 'Công suất ĐH tủ' : 'Lưu lượng quạt lọc',
              v:
                thermalRes.recommendation === 'ac'
                  ? `${thermalRes.recommendedAcW} W`
                  : thermalRes.recommendation === 'fan'
                    ? `${thermalRes.fanFlowM3h} m³/h`
                    : 'Không cần',
            },
          ].map((item) => (
            <div key={item.k} className="rounded-lg border p-3" style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}>
              <div className="text-[11px]" style={LABEL_STYLE}>{item.k}</div>
              <div className="font-mono-tech text-base font-semibold mt-0.5">{item.v}</div>
            </div>
          ))}
        </div>

        <div className="text-xs px-3.5 py-2.5 rounded-lg border" style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-strong)', color: 'var(--text-primary)' }}>
          {thermalRes.summary}
        </div>

        {renderSuggestions(
          suggestedCooling,
          thermalRes.recommendation === 'ac'
            ? 'Gợi ý điều hòa làm mát tủ điện:'
            : 'Gợi ý quạt lọc gió / điện trở sấy:',
        )}
      </section>

      {/* === 6. PNEUMATIC CYLINDER FORCE & AIR FLOW === */}
      <section
        className="rounded-xl border p-6 space-y-4"
        style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', boxShadow: 'var(--shadow-card)' }}
      >
        <div>
          <h3 className="text-base font-semibold">6. Tính lực xi-lanh khí nén &amp; lưu lượng khí (NL/min)</h3>
          <p className="text-xs mt-0.5" style={LABEL_STYLE}>
            Tính lực đẩy/kéo lý thuyết, tải làm việc an toàn và lưu lượng khí tiêu thụ để chọn cỡ ống &amp; van điện từ 5/2.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 text-xs">
          <label className="space-y-1">
            <span className="block font-medium" style={LABEL_STYLE}>Đường kính nòng (mm)</span>
            <select value={boreMm} onChange={(e) => setBoreMm(Number(e.target.value))} className="w-full h-9 px-2.5 rounded-lg border font-mono-tech" style={INPUT_STYLE}>
              {[16, 20, 25, 32, 40, 50, 63, 80, 100, 125].map((b) => (
                <option key={b} value={b}>Ø{b} mm</option>
              ))}
            </select>
          </label>
          <label className="space-y-1">
            <span className="block font-medium" style={LABEL_STYLE}>Đường kính ty (mm)</span>
            <input type="number" min="4" max={boreMm - 2} value={rodMm} onChange={(e) => setRodMm(Number(e.target.value) || 12)} className="w-full h-9 px-2.5 rounded-lg border font-mono-tech" style={INPUT_STYLE} />
          </label>
          <label className="space-y-1">
            <span className="block font-medium" style={LABEL_STYLE}>Áp suất (bar)</span>
            <input type="number" min="1" max="10" step="0.5" value={pressureBar} onChange={(e) => setPressureBar(Number(e.target.value) || 6)} className="w-full h-9 px-2.5 rounded-lg border font-mono-tech" style={INPUT_STYLE} />
          </label>
          <label className="space-y-1">
            <span className="block font-medium" style={LABEL_STYLE}>Hành trình (mm)</span>
            <input type="number" min="10" step="25" value={strokeMm} onChange={(e) => setStrokeMm(Number(e.target.value) || 100)} className="w-full h-9 px-2.5 rounded-lg border font-mono-tech" style={INPUT_STYLE} />
          </label>
          <label className="space-y-1">
            <span className="block font-medium" style={LABEL_STYLE}>Tốc độ (chu kỳ/phút)</span>
            <input type="number" min="1" value={cpm} onChange={(e) => setCpm(Number(e.target.value) || 10)} className="w-full h-9 px-2.5 rounded-lg border font-mono-tech" style={INPUT_STYLE} />
          </label>
          <label className="space-y-1">
            <span className="block font-medium" style={LABEL_STYLE}>Hệ số tải (η)</span>
            <select value={loadFactor} onChange={(e) => setLoadFactor(Number(e.target.value))} className="w-full h-9 px-2.5 rounded-lg border font-mono-tech" style={INPUT_STYLE}>
              <option value={0.5}>0.5 (Tốc độ cao)</option>
              <option value={0.65}>0.65 (Chuẩn)</option>
              <option value={0.75}>0.75 (Kẹp/tĩnh)</option>
            </select>
          </label>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { k: 'Lực đẩy lý thuyết', v: `${pneuRes.pushForceN.toLocaleString('vi-VN')} N` },
            { k: 'Tải đẩy an toàn', v: `${pneuRes.safePushKgf} kgf` },
            { k: 'Lực kéo an toàn', v: `${pneuRes.safePullKgf} kgf` },
            { k: 'Lưu lượng khí tiêu thụ', v: `${pneuRes.airFlowNlMin} NL/min` },
          ].map((item) => (
            <div key={item.k} className="rounded-lg border p-3" style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}>
              <div className="text-[11px]" style={LABEL_STYLE}>{item.k}</div>
              <div className="font-mono-tech text-base font-semibold mt-0.5">{item.v}</div>
            </div>
          ))}
        </div>

        <div className="text-xs px-3.5 py-2.5 rounded-lg border" style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)', color: 'var(--text-secondary)' }}>
          Cỡ cổng ren &amp; ống khí khuyến nghị: <strong className="font-mono-tech" style={{ color: 'var(--text-primary)' }}>{pneuRes.recommendedPort}</strong>
        </div>

        {renderSuggestions(suggestedCylinders, 'Gợi ý xi-lanh khí nén trong kho mẫu mã:')}
      </section>
    </div>
  );
}
