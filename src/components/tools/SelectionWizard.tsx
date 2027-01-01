import { useMemo, useState } from 'react';
import { ArrowUpRight, Check, PackagePlus, Plus, Search, Sparkles } from 'lucide-react';
import type { CatalogModel } from '../../types/gallery';
import {
  TIER_META,
  WIZARD_QUICK_DEVICES,
  WIZARD_SCENARIOS,
  buildThreeTierComparison,
  classifyBudgetTier,
  type BudgetTierKey,
} from '../../utils/selectionWizard';

interface SelectionWizardProps {
  catalogModels: CatalogModel[];
  bomModelIds: Set<string>;
  onAddToBom: (model: CatalogModel) => void;
  onOpenModel: (model: CatalogModel) => void;
}

const TIERS: BudgetTierKey[] = ['premium', 'balanced', 'economy'];

export function SelectionWizard({
  catalogModels,
  bomModelIds,
  onAddToBom,
  onOpenModel,
}: SelectionWizardProps) {
  const [mode, setMode] = useState<'scenario' | 'custom'>('scenario');
  const [scenarioId, setScenarioId] = useState(WIZARD_SCENARIOS[0].id);
  const [customDeviceId, setCustomDeviceId] = useState(WIZARD_QUICK_DEVICES[0].id);
  const [customSpec, setCustomSpec] = useState('15kW');

  const scenario = WIZARD_SCENARIOS.find((s) => s.id === scenarioId) || WIZARD_SCENARIOS[0];
  const activeQuickDev = WIZARD_QUICK_DEVICES.find((d) => d.id === customDeviceId);

  const scenarioPacks = useMemo(() => {
    return scenario.slots.map((slot) => {
      const tiers = buildThreeTierComparison(catalogModels, slot.deviceId, slot.keyword, 1);
      return { slot, tiers };
    });
  }, [catalogModels, scenario]);

  const customResult = useMemo(
    () => buildThreeTierComparison(catalogModels, customDeviceId, customSpec, 3),
    [catalogModels, customDeviceId, customSpec],
  );

  const tierStyle = (t: BudgetTierKey) => {
    if (t === 'economy') {
      return {
        bg: 'var(--accent-emerald-soft)',
        fg: 'var(--accent-emerald)',
        bd: 'rgba(4,120,87,0.24)',
      };
    }
    if (t === 'balanced') {
      return {
        bg: 'var(--accent-primary-soft)',
        fg: 'var(--accent-primary)',
        bd: 'rgba(37,99,235,0.24)',
      };
    }
    return {
      bg: 'var(--bg-inset)',
      fg: 'var(--text-primary)',
      bd: 'var(--border-strong)',
    };
  };

  return (
    <div className="space-y-5">
      {/* Mode Switcher Header */}
      <div
        className="rounded-xl border p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-subtle)',
          boxShadow: 'var(--shadow-card)',
        }}
      >
        <div>
          <h3 className="text-base font-semibold flex items-center gap-2">
            <Sparkles className="w-4 h-4" style={{ color: 'var(--accent-primary)' }} />
            Trợ lý Chọn thiết bị 3 phương án giá
          </h3>
          <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
            So sánh song song <strong>Cao cấp (EU/Nhật/Mỹ)</strong> · <strong>Cân bằng (Đài/Hàn)</strong> · <strong>Kinh tế (Trung Quốc)</strong> kèm nút thêm trọn gói vào BOM.
          </p>
        </div>

        <div
          className="inline-flex p-1 rounded-lg border w-fit shrink-0"
          style={{ backgroundColor: 'var(--bg-inset)', borderColor: 'var(--border-subtle)' }}
        >
          <button
            type="button"
            onClick={() => setMode('scenario')}
            className="px-3 py-1.5 rounded-md text-xs font-medium cursor-pointer transition-all whitespace-nowrap"
            style={{
              backgroundColor: mode === 'scenario' ? 'var(--bg-surface)' : 'transparent',
              color: mode === 'scenario' ? 'var(--text-primary)' : 'var(--text-muted)',
              boxShadow: mode === 'scenario' ? 'var(--shadow-card)' : 'none',
            }}
          >
            Bài toán thực tế (8)
          </button>
          <button
            type="button"
            onClick={() => setMode('custom')}
            className="px-3 py-1.5 rounded-md text-xs font-medium cursor-pointer transition-all whitespace-nowrap"
            style={{
              backgroundColor: mode === 'custom' ? 'var(--bg-surface)' : 'transparent',
              color: mode === 'custom' ? 'var(--text-primary)' : 'var(--text-muted)',
              boxShadow: mode === 'custom' ? 'var(--shadow-card)' : 'none',
            }}
          >
            Tự chọn theo thiết bị
          </button>
        </div>
      </div>

      {/* === MODE 1: 8 REAL FACTORY SCENARIOS === */}
      {mode === 'scenario' && (
        <div className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
            {WIZARD_SCENARIOS.map((sc) => {
              const active = sc.id === scenario.id;
              return (
                <button
                  key={sc.id}
                  type="button"
                  onClick={() => setScenarioId(sc.id)}
                  className="text-left rounded-xl border p-3.5 cursor-pointer transition-all hover:border-[var(--border-strong)]"
                  style={{
                    backgroundColor: active ? 'var(--btn-primary-bg)' : 'var(--bg-surface)',
                    borderColor: active ? 'var(--btn-primary-bg)' : 'var(--border-subtle)',
                    color: active ? 'var(--btn-primary-text)' : 'var(--text-primary)',
                  }}
                >
                  <div className="text-[10px] font-semibold uppercase tracking-wide opacity-70">
                    {sc.badge}
                  </div>
                  <div className="text-xs font-semibold mt-1 leading-snug">{sc.title}</div>
                  <div className="text-[11px] mt-1 opacity-75 line-clamp-2">{sc.subtitle}</div>
                </button>
              );
            })}
          </div>

          {/* 3-Column Comparison Packages */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-stretch">
            {TIERS.map((tier) => {
              const meta = TIER_META[tier];
              const st = tierStyle(tier);
              const modelsInPack = scenarioPacks
                .map((p) => p.tiers[tier][0])
                .filter((m): m is CatalogModel => Boolean(m));
              const allInBom =
                modelsInPack.length > 0 && modelsInPack.every((m) => bomModelIds.has(m.id));

              return (
                <section
                  key={tier}
                  className="rounded-xl border flex flex-col overflow-hidden"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: 'var(--border-subtle)',
                    boxShadow: 'var(--shadow-card)',
                  }}
                >
                  <div
                    className="px-4 py-3.5 border-b flex items-center justify-between gap-2"
                    style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}
                  >
                    <div>
                      <div className="text-sm font-semibold">{meta.label}</div>
                      <div className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                        {meta.subtitle}
                      </div>
                    </div>
                    <span
                      className="font-mono-tech text-[10px] font-semibold px-2 py-0.5 rounded-full border shrink-0"
                      style={{ backgroundColor: st.bg, color: st.fg, borderColor: st.bd }}
                    >
                      {meta.badge}
                    </span>
                  </div>

                  <div className="flex-1 p-4 space-y-3">
                    {scenarioPacks.map(({ slot, tiers }) => {
                      const model = tiers[tier][0];
                      if (!model) return null;
                      const inBom = bomModelIds.has(model.id);
                      const actualTier = classifyBudgetTier(model);
                      const isFallback = actualTier !== tier;

                      return (
                        <div
                          key={`${tier}-${slot.roleLabel}`}
                          className="rounded-lg border p-3 space-y-2"
                          style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-subtle)' }}
                        >
                          <div className="flex items-center justify-between gap-2 text-[10px] font-medium" style={{ color: 'var(--text-muted)' }}>
                            <span className="truncate">{slot.roleLabel}</span>
                            {isFallback && (
                              <span className="px-1.5 py-0.5 rounded shrink-0" style={{ backgroundColor: 'var(--bg-inset)' }}>
                                Tham khảo ({TIER_META[actualTier].badge})
                              </span>
                            )}
                          </div>

                          <div className="flex items-start justify-between gap-2">
                            <button
                              type="button"
                              onClick={() => onOpenModel(model)}
                              className="min-w-0 text-left cursor-pointer group"
                            >
                              <div className="font-mono-tech text-xs font-semibold truncate group-hover:underline" style={{ color: 'var(--text-primary)' }}>
                                {model.modelCode}
                              </div>
                              <div className="text-[11px] truncate" style={{ color: 'var(--text-secondary)' }}>
                                {model.brandName} · {model.country}
                              </div>
                            </button>

                            <button
                              type="button"
                              onClick={() => onAddToBom(model)}
                              className="px-2 py-1 rounded-md border text-[10px] font-medium inline-flex items-center gap-0.5 cursor-pointer shrink-0"
                              style={{
                                backgroundColor: inBom ? 'var(--accent-emerald-soft)' : 'var(--bg-surface)',
                                borderColor: inBom ? 'rgba(4,120,87,0.28)' : 'var(--border-strong)',
                                color: inBom ? 'var(--accent-emerald)' : 'var(--text-primary)',
                              }}
                            >
                              {inBom ? <Check className="w-3 h-3" /> : <Plus className="w-3 h-3" />}
                              BOM
                            </button>
                          </div>

                          <div className="text-[11px] truncate" style={{ color: 'var(--text-muted)' }}>
                            {model.variantLabel}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div className="px-4 py-3 border-t" style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--bg-elevated)' }}>
                    <button
                      type="button"
                      onClick={() => {
                        modelsInPack.forEach((m) => {
                          if (!bomModelIds.has(m.id)) onAddToBom(m);
                        });
                      }}
                      disabled={allInBom}
                      className="w-full py-2 px-3 rounded-lg text-xs font-medium inline-flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-60 disabled:cursor-default transition-opacity hover:opacity-90"
                      style={{
                        backgroundColor: allInBom ? 'var(--accent-emerald-soft)' : 'var(--btn-primary-bg)',
                        color: allInBom ? 'var(--accent-emerald)' : 'var(--btn-primary-text)',
                      }}
                    >
                      {allInBom ? <Check className="w-3.5 h-3.5" /> : <PackagePlus className="w-3.5 h-3.5" />}
                      {allInBom
                        ? `Đã có đủ ${modelsInPack.length} món trong BOM`
                        : `Thêm trọn gói (${modelsInPack.length} món) vào BOM`}
                    </button>
                  </div>
                </section>
              );
            })}
          </div>
        </div>
      )}

      {/* === MODE 2: CUSTOM DEVICE + SPEC KEYWORD === */}
      {mode === 'custom' && (
        <div className="space-y-5">
          <div
            className="rounded-xl border p-4 grid grid-cols-1 md:grid-cols-[260px_1fr] gap-3"
            style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
          >
            <label className="space-y-1 text-xs">
              <span className="font-medium" style={{ color: 'var(--text-muted)' }}>Loại thiết bị</span>
              <select
                value={customDeviceId}
                onChange={(e) => {
                  setCustomDeviceId(e.target.value);
                  setCustomSpec('');
                }}
                className="w-full h-10 px-3 rounded-lg border text-sm font-medium cursor-pointer"
                style={{
                  backgroundColor: 'var(--bg-canvas)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--text-primary)',
                }}
              >
                {WIZARD_QUICK_DEVICES.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.label}
                  </option>
                ))}
              </select>
            </label>

            <label className="space-y-1 text-xs">
              <span className="font-medium" style={{ color: 'var(--text-muted)' }}>
                Thông số ưu tiên {activeQuickDev ? `(gợi ý: ${activeQuickDev.hint})` : ''}
              </span>
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: 'var(--text-muted)' }} />
                <input
                  type="text"
                  value={customSpec}
                  onChange={(e) => setCustomSpec(e.target.value)}
                  placeholder="vd: 15kW, 240W, 750W, EtherCAT, DN50, PNP..."
                  className="w-full h-10 pl-9 pr-3 rounded-lg border text-sm"
                  style={{
                    backgroundColor: 'var(--bg-canvas)',
                    borderColor: 'var(--border-subtle)',
                    color: 'var(--text-primary)',
                  }}
                />
              </div>
            </label>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-stretch">
            {TIERS.map((tier) => {
              const meta = TIER_META[tier];
              const st = tierStyle(tier);
              const list = customResult[tier];
              return (
                <section
                  key={tier}
                  className="rounded-xl border flex flex-col overflow-hidden"
                  style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', boxShadow: 'var(--shadow-card)' }}
                >
                  <div className="px-4 py-3 border-b flex items-center justify-between gap-2" style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}>
                    <div>
                      <div className="text-sm font-semibold">{meta.label}</div>
                      <div className="text-[11px]" style={{ color: 'var(--text-muted)' }}>{meta.subtitle}</div>
                    </div>
                    <span className="font-mono-tech text-[10px] font-semibold px-2 py-0.5 rounded-full border" style={{ backgroundColor: st.bg, color: st.fg, borderColor: st.bd }}>
                      {meta.badge}
                    </span>
                  </div>

                  <div className="p-4 space-y-2.5 flex-1">
                    {list.map((model) => {
                      const inBom = bomModelIds.has(model.id);
                      const actualTier = classifyBudgetTier(model);
                      return (
                        <div
                          key={model.id}
                          className="rounded-lg border p-3 space-y-2"
                          style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-subtle)' }}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <div className="font-mono-tech text-xs font-semibold truncate">{model.modelCode}</div>
                              <div className="text-[11px] truncate" style={{ color: 'var(--text-secondary)' }}>
                                {model.brandName} · {model.country}
                                {actualTier !== tier ? ` (${TIER_META[actualTier].badge})` : ''}
                              </div>
                            </div>
                          </div>
                          <div className="text-[11px] leading-snug" style={{ color: 'var(--text-muted)' }}>
                            {model.variantLabel}
                          </div>
                          <div className="flex items-center justify-end gap-1.5 pt-1">
                            <button
                              type="button"
                              onClick={() => onOpenModel(model)}
                              className="px-2 py-1 rounded-md border text-[11px] font-medium inline-flex items-center gap-0.5 cursor-pointer hover:bg-[var(--bg-hover)]"
                              style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}
                            >
                              Xem <ArrowUpRight className="w-3 h-3" />
                            </button>
                            <button
                              type="button"
                              onClick={() => onAddToBom(model)}
                              className="px-2 py-1 rounded-md border text-[11px] font-medium inline-flex items-center gap-0.5 cursor-pointer"
                              style={{
                                backgroundColor: inBom ? 'var(--accent-emerald-soft)' : 'var(--btn-primary-bg)',
                                borderColor: inBom ? 'rgba(4,120,87,0.28)' : 'var(--btn-primary-bg)',
                                color: inBom ? 'var(--accent-emerald)' : 'var(--btn-primary-text)',
                              }}
                            >
                              {inBom ? <Check className="w-3 h-3" /> : <Plus className="w-3 h-3" />}
                              {inBom ? 'Trong BOM' : 'BOM'}
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </section>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
