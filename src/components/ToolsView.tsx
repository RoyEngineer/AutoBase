import { useMemo, useState } from 'react';
import { Plus, Trash2, ArrowUpRight, Check } from 'lucide-react';
import type { CatalogModel } from '../types/gallery';
import {
  PLC_RAW_MAX,
  calculateAnalogScale,
  calculateMotorSizing,
  calculatePsu24v,
} from '../utils/engineeringUtils';
import type {
  AnalogSignalType,
  DutyType,
  PlcRawPreset,
  PsuLoadRow,
  StartMethod,
  VoltageSystem,
} from '../utils/engineeringUtils';
import {
  SAMPLE_PART_NUMBERS,
  decodePartNumber,
} from '../utils/partNumberDecoder';
import { SystemWiringLibrary } from './tools/SystemWiringLibrary';
import { AdvancedCalculators } from './tools/AdvancedCalculators';
import { ReferenceCheatSheets } from './tools/ReferenceCheatSheets';
import { VfdFaultLookup } from './tools/VfdFaultLookup';
import { SelectionWizard } from './tools/SelectionWizard';

type ToolsSubTab = 'calculators' | 'wizard' | 'wiring' | 'cheatsheets' | 'faults' | 'decoder';

interface ToolsViewProps {
  catalogModels: CatalogModel[];
  bomModelIds: Set<string>;
  onAddToBom: (model: CatalogModel) => void;
  onOpenModel: (model: CatalogModel) => void;
}

const DEFAULT_PSU_LOADS: PsuLoadRow[] = [
  { id: 'l1', label: 'PLC CPU + I/O Module', qty: 1, currentA: 1.5 },
  { id: 'l2', label: 'Màn hình HMI 7"–10"', qty: 1, currentA: 0.6 },
  { id: 'l3', label: 'Cảm biến tiệm cận / quang', qty: 12, currentA: 0.05 },
  { id: 'l4', label: 'Van điện từ 5/2 (24VDC)', qty: 6, currentA: 0.25 },
  { id: 'l5', label: 'Rơ-le trung gian / Contactor coil', qty: 8, currentA: 0.08 },
];

export function ToolsView({
  catalogModels,
  bomModelIds,
  onAddToBom,
  onOpenModel,
}: ToolsViewProps) {
  const [subTab, setSubTab] = useState<ToolsSubTab>('calculators');

  // 1. Motor Sizing
  const [kw, setKw] = useState(5.5);
  const [voltageSystem, setVoltageSystem] = useState<VoltageSystem>('3p-400');
  const [duty, setDuty] = useState<DutyType>('nd');
  const [startMethod, setStartMethod] = useState<StartMethod>('vfd');
  const motorRes = useMemo(
    () => calculateMotorSizing({ kw, voltageSystem, duty, startMethod }),
    [kw, voltageSystem, duty, startMethod],
  );

  const suggestedMotorModels = useMemo(() => {
    if (startMethod === 'vfd') {
      return catalogModels
        .filter((m) => m.deviceId === 'vfd' && m.variantLabel.toLowerCase().includes(`${motorRes.vfdKw}kw`))
        .slice(0, 4);
    }
    return catalogModels
      .filter((m) => m.deviceId === 'contactor' && m.variantLabel.includes(`${motorRes.contactorAc3A}A`))
      .slice(0, 4);
  }, [catalogModels, startMethod, motorRes.vfdKw, motorRes.contactorAc3A]);

  // 2. Analog Scaler
  const [sigType, setSigType] = useState<AnalogSignalType>('4-20mA');
  const [sigVal, setSigVal] = useState(12);
  const [minEng, setMinEng] = useState(0);
  const [maxEng, setMaxEng] = useState(10);
  const [engUnit, setEngUnit] = useState('bar');
  const [plcScale, setPlcScale] = useState<PlcRawPreset>('siemens-27648');
  const analogRes = useMemo(
    () => calculateAnalogScale({ signalType: sigType, value: sigVal, minEng, maxEng, plcScale }),
    [sigType, sigVal, minEng, maxEng, plcScale],
  );

  // 3. 24VDC PSU Sizer
  const [psuLoads, setPsuLoads] = useState<PsuLoadRow[]>(DEFAULT_PSU_LOADS);
  const [psuMargin, setPsuMargin] = useState(30);
  const psuRes = useMemo(() => calculatePsu24v(psuLoads, psuMargin), [psuLoads, psuMargin]);
  const suggestedPsus = useMemo(
    () =>
      catalogModels
        .filter((m) => m.deviceId === 'psu-24v' && m.variantLabel.includes(`${psuRes.suggestedA}A`))
        .slice(0, 4),
    [catalogModels, psuRes.suggestedA],
  );

  // 4. Part Number Decoder
  const [partInput, setPartInput] = useState('LC1D25BD');
  const decodedPart = useMemo(() => decodePartNumber(partInput), [partInput]);
  const matchedCatalogModel = useMemo(
    () => catalogModels.find((m) => m.modelCode.toLowerCase() === partInput.trim().toLowerCase()) || null,
    [catalogModels, partInput],
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-4 border-b" style={{ borderColor: 'var(--border-subtle)' }}>
        <div className="min-w-0">
          <h2 className="text-2xl font-semibold tracking-tight">Công cụ Kỹ sư</h2>
          <p className="text-sm mt-1" style={{ color: 'var(--text-muted)' }}>
            6 máy tính · Chọn thiết bị 3 mức giá · 12 mạch đấu nối · 4 bảng tra · Mã lỗi VFD · Giải mã 31 dòng mã
          </p>
        </div>

        <div className="inline-flex max-w-full overflow-x-auto scrollbar-none p-1 rounded-lg border w-fit shrink-0" style={{ backgroundColor: 'var(--bg-inset)', borderColor: 'var(--border-subtle)' }}>
          {[
            { id: 'calculators' as ToolsSubTab, label: 'Máy tính' },
            { id: 'wizard' as ToolsSubTab, label: 'Chọn thiết bị' },
            { id: 'wiring' as ToolsSubTab, label: 'Mạch đấu nối' },
            { id: 'cheatsheets' as ToolsSubTab, label: 'Bảng tra' },
            { id: 'faults' as ToolsSubTab, label: 'Mã lỗi VFD' },
            { id: 'decoder' as ToolsSubTab, label: 'Giải mã mã' },
          ].map((t) => {
            const active = subTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setSubTab(t.id)}
                className="px-2.5 py-1.5 rounded-md text-xs font-medium cursor-pointer transition-all whitespace-nowrap shrink-0"
                style={{
                  backgroundColor: active ? 'var(--bg-surface)' : 'transparent',
                  color: active ? 'var(--text-primary)' : 'var(--text-muted)',
                  boxShadow: active ? 'var(--shadow-card)' : 'none',
                }}
              >
                {t.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* === TAB 1: ENGINEERING CALCULATORS === */}
      {subTab === 'calculators' && (
        <div className="space-y-6">
          {/* Calculator A: Motor Sizing */}
          <section className="rounded-xl border p-6 space-y-5" style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', boxShadow: 'var(--shadow-card)' }}>
            <div>
              <h3 className="text-base font-semibold">1. Tính chọn thiết bị động cơ (Motor Sizing)</h3>
              <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
                Ước lượng dòng định mức In (IEC), gợi ý MCB/MPCB, Contactor AC-3, VFD và tiết diện cáp đồng.
              </p>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
              <label className="space-y-1">
                <span style={{ color: 'var(--text-muted)' }}>Công suất (kW)</span>
                <input
                  type="number"
                  step="0.25"
                  min="0.1"
                  max="250"
                  value={kw}
                  onChange={(e) => setKw(Number(e.target.value) || 0.75)}
                  className="w-full h-10 px-3 rounded-lg border font-mono-tech text-sm font-semibold"
                  style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}
                />
              </label>

              <label className="space-y-1">
                <span style={{ color: 'var(--text-muted)' }}>Lưới điện</span>
                <select
                  value={voltageSystem}
                  onChange={(e) => setVoltageSystem(e.target.value as VoltageSystem)}
                  className="w-full h-10 px-3 rounded-lg border text-xs font-medium cursor-pointer"
                  style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}
                >
                  <option value="3p-400">3 pha 380–400VAC</option>
                  <option value="3p-220">3 pha 220VAC</option>
                  <option value="1p-220">1 pha 220VAC</option>
                </select>
              </label>

              <label className="space-y-1">
                <span style={{ color: 'var(--text-muted)' }}>Kiểu khởi động</span>
                <select
                  value={startMethod}
                  onChange={(e) => setStartMethod(e.target.value as StartMethod)}
                  className="w-full h-10 px-3 rounded-lg border text-xs font-medium cursor-pointer"
                  style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}
                >
                  <option value="vfd">Biến tần (VFD)</option>
                  <option value="dol">Trực tiếp (DOL)</option>
                  <option value="yd">Sao–Tam giác (Y/Δ)</option>
                  <option value="soft">Khởi động mềm</option>
                </select>
              </label>

              <label className="space-y-1">
                <span style={{ color: 'var(--text-muted)' }}>Tính chất tải</span>
                <select
                  value={duty}
                  onChange={(e) => setDuty(e.target.value as DutyType)}
                  className="w-full h-10 px-3 rounded-lg border text-xs font-medium cursor-pointer"
                  style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}
                >
                  <option value="nd">Tải thường (Bơm, Quạt)</option>
                  <option value="hd">Tải nặng (Nghiền, Cẩu)</option>
                </select>
              </label>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {[
                { k: 'Dòng định mức In', v: `${motorRes.ratedCurrentA} A` },
                { k: 'Dòng khởi động', v: motorRes.startCurrentRangeA },
                { k: 'MCB / MCCB ≥', v: `${motorRes.mcbRatingA} A` },
                { k: 'Contactor AC-3', v: `${motorRes.contactorAc3A} A` },
                { k: startMethod === 'vfd' ? 'VFD đề xuất' : 'Dải MPCB/Nhiệt', v: startMethod === 'vfd' ? `${motorRes.vfdKw} kW` : motorRes.overloadRangeLabel },
                { k: 'Cáp đồng gợi ý', v: `${motorRes.cableMm2} mm²` },
              ].map((item) => (
                <div key={item.k} className="p-3 rounded-lg border" style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}>
                  <span className="text-[11px] block" style={{ color: 'var(--text-muted)' }}>{item.k}</span>
                  <span className="font-mono-tech text-base font-semibold mt-0.5 block">{item.v}</span>
                </div>
              ))}
            </div>

            {motorRes.starDeltaContactorA && (
              <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                • Sao–Tam giác Y/Δ: Chọn <strong>-KM</strong> và <strong>-KD</strong> ≈ <span className="font-mono-tech font-semibold">{motorRes.starDeltaContactorA} A</span> (tương đương 0.58 × In).
              </p>
            )}
            {motorRes.notes.map((n) => (
              <p key={n} className="text-xs" style={{ color: 'var(--text-muted)' }}>• {n}</p>
            ))}

            {suggestedMotorModels.length > 0 && (
              <div className="pt-3 border-t space-y-2" style={{ borderColor: 'var(--border-subtle)' }}>
                <span className="text-xs font-semibold block" style={{ color: 'var(--text-muted)' }}>
                  Gợi ý mã có sẵn trong kho AutoBase ({startMethod === 'vfd' ? `VFD ${motorRes.vfdKw}kW` : `Contactor ${motorRes.contactorAc3A}A`})
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                  {suggestedMotorModels.map((m) => {
                    const inBom = bomModelIds.has(m.id);
                    return (
                      <div key={m.id} className="p-3 rounded-lg border flex flex-col gap-2" style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}>
                        <button type="button" onClick={() => onOpenModel(m)} className="text-left cursor-pointer">
                          <div className="font-mono-tech text-xs font-semibold hover:underline truncate">{m.modelCode}</div>
                          <div className="text-[11px] truncate" style={{ color: 'var(--text-muted)' }}>{m.brandName} · {m.variantLabel}</div>
                        </button>
                        <button
                          type="button"
                          onClick={() => onAddToBom(m)}
                          className="mt-auto px-2 py-1 rounded-md border text-[11px] font-medium inline-flex items-center justify-center gap-1 cursor-pointer"
                          style={{
                            backgroundColor: inBom ? 'var(--bg-inset)' : 'var(--bg-surface)',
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
            )}
          </section>

          {/* Calculator B: Analog Scaling */}
          <section className="rounded-xl border p-6 space-y-5" style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', boxShadow: 'var(--shadow-card)' }}>
            <div>
              <h3 className="text-base font-semibold">2. Quy đổi tín hiệu Analog (4–20mA / 0–10V ↔ PLC Raw)</h3>
              <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
                Tiện dụng khi chạy thử tủ điện, kiểm tra card AI và giả lập tín hiệu bằng Loop Calibrator.
              </p>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 text-xs">
              <label className="space-y-1">
                <span style={{ color: 'var(--text-muted)' }}>Loại tín hiệu</span>
                <select
                  value={sigType}
                  onChange={(e) => {
                    const next = e.target.value as AnalogSignalType;
                    setSigType(next);
                    setSigVal(next === '4-20mA' ? 12 : next === '0-20mA' ? 10 : 5);
                  }}
                  className="w-full h-10 px-3 rounded-lg border cursor-pointer"
                  style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}
                >
                  <option value="4-20mA">4–20 mA</option>
                  <option value="0-20mA">0–20 mA</option>
                  <option value="0-10V">0–10 V</option>
                </select>
              </label>

              <label className="space-y-1">
                <span style={{ color: 'var(--text-muted)' }}>Giá trị đo ({sigType === '0-10V' ? 'V' : 'mA'})</span>
                <input
                  type="number"
                  step="0.1"
                  value={sigVal}
                  onChange={(e) => setSigVal(Number(e.target.value))}
                  className="w-full h-10 px-3 rounded-lg border font-mono-tech text-sm font-semibold"
                  style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}
                />
              </label>

              <label className="space-y-1">
                <span style={{ color: 'var(--text-muted)' }}>Min ({engUnit})</span>
                <input type="number" value={minEng} onChange={(e) => setMinEng(Number(e.target.value))} className="w-full h-10 px-3 rounded-lg border font-mono-tech" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }} />
              </label>

              <label className="space-y-1">
                <span style={{ color: 'var(--text-muted)' }}>Max ({engUnit})</span>
                <div className="flex gap-1.5">
                  <input type="number" value={maxEng} onChange={(e) => setMaxEng(Number(e.target.value))} className="w-full h-10 px-2.5 rounded-lg border font-mono-tech" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }} />
                  <input value={engUnit} onChange={(e) => setEngUnit(e.target.value)} className="w-16 h-10 px-2 rounded-lg border text-center" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }} />
                </div>
              </label>

              <label className="space-y-1 col-span-2 lg:col-span-1">
                <span style={{ color: 'var(--text-muted)' }}>Chuẩn PLC Raw</span>
                <select value={plcScale} onChange={(e) => setPlcScale(e.target.value as PlcRawPreset)} className="w-full h-10 px-2.5 rounded-lg border cursor-pointer" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}>
                  {(Object.keys(PLC_RAW_MAX) as PlcRawPreset[]).map((k) => (
                    <option key={k} value={k}>{PLC_RAW_MAX[k].label}</option>
                  ))}
                </select>
              </label>
            </div>

            <input
              type="range"
              min={sigType === '0-10V' ? 0 : 0}
              max={sigType === '0-10V' ? 11 : 22}
              step="0.1"
              value={sigVal}
              onChange={(e) => setSigVal(Number(e.target.value))}
              className="w-full accent-[#111827] cursor-pointer"
            />

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-3.5 rounded-lg border" style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}>
                <span className="text-[11px] block" style={{ color: 'var(--text-muted)' }}>Phần trăm dải đo</span>
                <span className="font-mono-tech text-xl font-semibold">{analogRes.percent}%</span>
              </div>
              <div className="p-3.5 rounded-lg border" style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}>
                <span className="text-[11px] block" style={{ color: 'var(--text-muted)' }}>Giá trị vật lý</span>
                <span className="font-mono-tech text-xl font-semibold">{analogRes.engValue} {engUnit}</span>
              </div>
              <div className="p-3.5 rounded-lg border" style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}>
                <span className="text-[11px] block" style={{ color: 'var(--text-muted)' }}>Giá trị Raw trong PLC</span>
                <span className="font-mono-tech text-xl font-semibold">{analogRes.plcRaw}</span>
              </div>
            </div>

            <p
              className="text-xs font-medium"
              style={{
                color:
                  analogRes.status === 'wire-break' || analogRes.status === 'over-range'
                    ? 'var(--accent-rose)'
                    : analogRes.status === 'under-range'
                      ? 'var(--accent-amber)'
                      : 'var(--accent-emerald)',
              }}
            >
              ● {analogRes.statusText}
            </p>
          </section>

          {/* Calculator C: 24VDC PSU Sizer */}
          <section className="rounded-xl border p-6 space-y-4" style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', boxShadow: 'var(--shadow-card)' }}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-base font-semibold">3. Tính chọn nguồn tủ 24VDC (DIN-Rail PSU)</h3>
                <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
                  Cộng dòng tiêu thụ toàn bộ tải điều khiển kèm hệ số dự phòng.
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  setPsuLoads((prev) => [
                    ...prev,
                    { id: `l-${Date.now()}`, label: 'Tải phụ mới', qty: 1, currentA: 0.2 },
                  ])
                }
                className="px-3 py-1.5 rounded-lg border text-xs font-medium inline-flex items-center gap-1 cursor-pointer"
                style={{ borderColor: 'var(--border-strong)' }}
              >
                <Plus className="w-3.5 h-3.5" /> Thêm tải
              </button>
            </div>

            <div className="space-y-2">
              {psuLoads.map((row) => (
                <div key={row.id} className="grid grid-cols-[1fr_72px_92px_36px] gap-2 items-center text-xs">
                  <input
                    value={row.label}
                    onChange={(e) => setPsuLoads((prev) => prev.map((r) => (r.id === row.id ? { ...r, label: e.target.value } : r)))}
                    className="h-9 px-3 rounded-lg border"
                    style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}
                  />
                  <input
                    type="number"
                    min="0"
                    value={row.qty}
                    onChange={(e) => setPsuLoads((prev) => prev.map((r) => (r.id === row.id ? { ...r, qty: Number(e.target.value) || 0 } : r)))}
                    className="h-9 px-2 rounded-lg border font-mono-tech text-center"
                    style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}
                    title="Số lượng"
                  />
                  <input
                    type="number"
                    step="0.05"
                    min="0"
                    value={row.currentA}
                    onChange={(e) => setPsuLoads((prev) => prev.map((r) => (r.id === row.id ? { ...r, currentA: Number(e.target.value) || 0 } : r)))}
                    className="h-9 px-2 rounded-lg border font-mono-tech text-right"
                    style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}
                    title="Dòng (A) mỗi thiết bị"
                  />
                  <button
                    type="button"
                    onClick={() => setPsuLoads((prev) => prev.filter((r) => r.id !== row.id))}
                    className="h-9 flex items-center justify-center rounded-lg cursor-pointer"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t" style={{ borderColor: 'var(--border-subtle)' }}>
              <label className="text-xs inline-flex items-center gap-2" style={{ color: 'var(--text-muted)' }}>
                Dự phòng:
                <input
                  type="number"
                  min="0"
                  max="100"
                  value={psuMargin}
                  onChange={(e) => setPsuMargin(Number(e.target.value) || 0)}
                  className="w-16 h-8 px-2 rounded border font-mono-tech text-center"
                  style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}
                />
                %
              </label>

              <div className="flex flex-wrap gap-5 text-xs">
                <div><span style={{ color: 'var(--text-muted)' }}>Tổng tải: </span><strong className="font-mono-tech">{psuRes.totalCurrentA}A ({psuRes.totalWatts}W)</strong></div>
                <div><span style={{ color: 'var(--text-muted)' }}>Cần (gồm dự phòng): </span><strong className="font-mono-tech">{psuRes.recommendedA}A</strong></div>
                <div><span style={{ color: 'var(--text-muted)' }}>Nguồn chuẩn gợi ý: </span><strong className="font-mono-tech">{psuRes.suggestedA}A / {psuRes.suggestedW}W</strong></div>
              </div>
            </div>

            {suggestedPsus.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 pt-2">
                {suggestedPsus.map((m) => {
                  const inBom = bomModelIds.has(m.id);
                  return (
                    <div key={m.id} className="p-3 rounded-lg border flex flex-col gap-2" style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}>
                      <button type="button" onClick={() => onOpenModel(m)} className="text-left cursor-pointer">
                        <div className="font-mono-tech text-xs font-semibold hover:underline truncate">{m.modelCode}</div>
                        <div className="text-[11px] truncate" style={{ color: 'var(--text-muted)' }}>{m.brandName} · {m.variantLabel}</div>
                      </button>
                      <button
                        type="button"
                        onClick={() => onAddToBom(m)}
                        className="mt-auto px-2 py-1 rounded-md border text-[11px] font-medium inline-flex items-center justify-center gap-1 cursor-pointer"
                        style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', color: inBom ? 'var(--accent-emerald)' : 'var(--text-primary)' }}
                      >
                        {inBom ? <Check className="w-3 h-3" /> : <Plus className="w-3 h-3" />}
                        {inBom ? 'Đã thêm BOM' : 'Thêm BOM'}
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </section>

          <AdvancedCalculators
            catalogModels={catalogModels}
            bomModelIds={bomModelIds}
            onAddToBom={onAddToBom}
            onOpenModel={onOpenModel}
          />
        </div>
      )}

      {/* === TAB 1B: 3-TIER SELECTION WIZARD === */}
      {subTab === 'wizard' && (
        <SelectionWizard
          catalogModels={catalogModels}
          bomModelIds={bomModelIds}
          onAddToBom={onAddToBom}
          onOpenModel={onOpenModel}
        />
      )}

      {/* === TAB 2: SYSTEM WIRING LIBRARY === */}
      {subTab === 'wiring' && <SystemWiringLibrary />}

      {/* === TAB 2B: REFERENCE CHEAT SHEETS === */}
      {subTab === 'cheatsheets' && <ReferenceCheatSheets />}

      {/* === TAB 2C: VFD FAULT CODE LOOKUP === */}
      {subTab === 'faults' && <VfdFaultLookup />}

      {/* === TAB 3: PART NUMBER DECODER === */}
      {subTab === 'decoder' && (
        <section className="rounded-xl border p-6 space-y-5" style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', boxShadow: 'var(--shadow-card)' }}>
          <div>
            <h3 className="text-base font-semibold">Giải mã cấu trúc mã đặt hàng (Part Number Decoder)</h3>
            <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
              Tách từng cụm ký tự của mã sản phẩm thật (Schneider, Siemens, ABB, Mitsubishi, Omron, SMC, AirTAC, Mean Well, UR, INVT, Inovance, Xinje, Leadshine, Hikrobot, Estun, Dobot, Delixi, Mornsun, Supmea, 3onedata).
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              value={partInput}
              onChange={(e) => setPartInput(e.target.value.toUpperCase())}
              placeholder="Nhập mã đặt hàng (vd: LC1D25BD, A9F74316...)"
              className="sm:w-72 h-11 px-4 rounded-lg border font-mono-tech text-base font-semibold uppercase"
              style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-strong)', color: 'var(--text-primary)' }}
            />
            {matchedCatalogModel && (
              <button
                type="button"
                onClick={() => onOpenModel(matchedCatalogModel)}
                className="px-4 h-11 rounded-lg text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer w-fit"
                style={{ backgroundColor: 'var(--btn-primary-bg)', color: 'var(--btn-primary-text)' }}
              >
                Mở trong kho mẫu mã <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap gap-1.5">
            {SAMPLE_PART_NUMBERS.map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setPartInput(code)}
                className="font-mono-tech text-xs px-2.5 py-1 rounded-md border cursor-pointer"
                style={{
                  backgroundColor: partInput.trim().toUpperCase() === code ? 'var(--btn-primary-bg)' : 'var(--bg-surface)',
                  borderColor: partInput.trim().toUpperCase() === code ? 'var(--btn-primary-bg)' : 'var(--border-subtle)',
                  color: partInput.trim().toUpperCase() === code ? 'var(--btn-primary-text)' : 'var(--text-secondary)',
                }}
              >
                {code}
              </button>
            ))}
          </div>

          {decodedPart ? (
            <div className="space-y-4 pt-2">
              <div className="text-xs" style={{ color: 'var(--text-muted)' }}>
                {decodedPart.brandHint} · <strong>{decodedPart.family}</strong>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
                {decodedPart.segments.map((seg, i) => (
                  <div key={`${seg.token}-${i}`} className="p-3.5 rounded-xl border" style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}>
                    <div className="font-mono-tech text-lg font-semibold">{seg.token}</div>
                    <div className="text-[11px] font-semibold mt-1" style={{ color: 'var(--text-muted)' }}>{seg.label}</div>
                    <div className="text-xs mt-1 leading-snug" style={{ color: 'var(--text-secondary)' }}>{seg.meaning}</div>
                  </div>
                ))}
              </div>
              <p className="text-sm pt-1" style={{ color: 'var(--text-primary)' }}>
                <strong>Tóm tắt:</strong> {decodedPart.summary}
              </p>
            </div>
          ) : (
            <div className="p-6 rounded-xl border text-sm" style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)', color: 'var(--text-muted)' }}>
              Chưa có quy tắc tách tự động cho mã này. Hãy thử một trong các dòng hỗ trợ bên trên (Acti9 `A9F`, TeSys `LC1D`/`GV2`, Altivar `ATV`, Siemens `6ES7`/`3RT2`, Mitsubishi `FX5U`, ABB `S20x`, Omron `E2E`/`MY`, SMC `SY`, AirTAC `4V`, Mean Well `NDR`/`SDR`/`HDR`, `UR`).
            </div>
          )}
        </section>
      )}
    </div>
  );
}
