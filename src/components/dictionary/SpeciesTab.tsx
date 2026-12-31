import { useEffect, useRef, useState } from 'react';
import {
  ArrowUp,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  FileText,
  GitCompareArrows,
  Link2,
  RotateCcw,
  Star,
} from 'lucide-react';
import type { Device, MasteryLevel } from '../../types/gallery';
import {
  CATEGORY_MAP,
  FUNCTIONAL_ROLE_MAP,
  ISA95_LEVEL_MAP,
  LOCATION_LABELS,
  MASTERY_META,
  classifyDevice,
} from '../../constants/taxonomy';
import { DeviceIllustration } from '../visuals/DeviceIllustration';
import { IecSymbolSvg } from '../visuals/IecSymbolSvg';
import { WiringDiagramSvg } from '../visuals/WiringDiagramSvg';
import { StudioImage } from '../StudioImage';
import { ImageLightbox } from '../ImageLightbox';
import type { DexVisualMode } from './helpers';
import { fmtDex } from './helpers';

interface SpeciesTabProps {
  devices: Device[];
  filteredDex: Device[];
  selectedDexIndex: number;
  selectedDexDevice: Device | null;
  deviceById: Map<string, Device>;
  modelCountByDeviceId: Map<string, number>;
  visualMode: DexVisualMode;
  onChangeVisualMode: (mode: DexVisualMode) => void;
  onSelectDexId: (deviceId: string) => void;
  onOpenDevice: (device: Device) => void;
  onChangeMastery: (deviceId: string, mastery: MasteryLevel) => void;
  onToggleBookmark: (deviceId: string) => void;
  onDrillToModels: (deviceId: string) => void;
  onCompareDevice?: (device: Device) => void;
  onResetFilters?: () => void;
  onNotify?: (msg: string, type?: 'success' | 'error' | 'info') => void;
}

export function SpeciesTab({
  devices,
  filteredDex,
  selectedDexIndex,
  selectedDexDevice,
  deviceById,
  modelCountByDeviceId,
  visualMode,
  onChangeVisualMode,
  onSelectDexId,
  onOpenDevice,
  onChangeMastery,
  onToggleBookmark,
  onDrillToModels,
  onCompareDevice,
  onResetFilters,
  onNotify,
}: SpeciesTabProps) {
  const activeItemRef = useRef<HTMLButtonElement | null>(null);
  const listRef = useRef<HTMLDivElement | null>(null);
  const inspectorRef = useRef<HTMLDivElement | null>(null);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const handlePickDevice = (deviceId: string) => {
    onSelectDexId(deviceId);
    if (window.innerWidth < 1024) {
      requestAnimationFrame(() => {
        inspectorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
  };

  useEffect(() => {
    setLightboxOpen(false);
  }, [selectedDexDevice?.id]);

  useEffect(() => {
    activeItemRef.current?.scrollIntoView({ block: 'nearest' });
  }, [selectedDexDevice?.id]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* LEFT: Clean List */}
      <div
        ref={listRef}
        className="lg:col-span-4 rounded-xl border overflow-hidden scroll-mt-20"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-subtle)',
          boxShadow: 'var(--shadow-card)',
        }}
      >
        <div
          className="px-4 py-2.5 border-b flex items-center justify-between text-[11px] font-medium"
          style={{
            backgroundColor: 'var(--bg-elevated)',
            borderColor: 'var(--border-subtle)',
            color: 'var(--text-muted)',
          }}
        >
          <span>
            {filteredDex.length} / {devices.length} thiết bị
          </span>
          <span>↑ ↓ chọn nhanh</span>
        </div>

        <div className="max-h-[72vh] overflow-y-auto divide-y" style={{ borderColor: 'var(--border-subtle)' }}>
          {filteredDex.length === 0 ? (
            <div className="p-10 text-center text-sm space-y-3" style={{ color: 'var(--text-muted)' }}>
              <p>Không có thiết bị khớp bộ lọc.</p>
              {onResetFilters && (
                <button
                  type="button"
                  onClick={onResetFilters}
                  className="px-3 py-1.5 rounded-lg border text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer hover:bg-[var(--bg-hover)]"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: 'var(--border-strong)',
                    color: 'var(--text-primary)',
                  }}
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Đặt lại bộ lọc &amp; từ khóa
                </button>
              )}
            </div>
          ) : (
            filteredDex.map((d, idx) => {
              const active = d.id === selectedDexDevice?.id;
              const count = modelCountByDeviceId.get(d.id) || 0;
              return (
                <button
                  key={d.id}
                  ref={active ? activeItemRef : null}
                  type="button"
                  onClick={() => handlePickDevice(d.id)}
                  className="w-full text-left px-3.5 py-2.5 flex items-center gap-3 cursor-pointer transition-colors border-l-2"
                  style={{
                    backgroundColor: active ? 'var(--bg-hover)' : 'transparent',
                    borderLeftColor: active ? 'var(--text-primary)' : 'transparent',
                    borderBottomColor: 'var(--border-subtle)',
                  }}
                >
                  <div
                    className="w-12 h-10 rounded-lg p-1 flex items-center justify-center shrink-0 overflow-hidden"
                    style={{ backgroundColor: 'var(--bg-canvas)' }}
                  >
                    {d.productImage ? (
                      <img
                        src={d.productImage}
                        alt={d.name}
                        loading="lazy"
                        className="max-h-full max-w-full object-contain"
                      />
                    ) : (
                      <DeviceIllustration preset={d.visualPreset} className="w-full h-full" />
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="text-[13px] font-medium truncate" style={{ color: 'var(--text-primary)' }}>
                      {d.name}
                    </div>
                    <div className="font-mono-tech text-[11px] truncate" style={{ color: 'var(--text-muted)' }}>
                      {fmtDex(d.dexNumber, idx)} · {d.englishName}
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    {d.bookmarked && (
                      <Star className="w-3.5 h-3.5" style={{ color: 'var(--text-primary)' }} fill="currentColor" />
                    )}
                    <span
                      className="font-mono-tech text-[10px] px-1.5 py-0.5 rounded"
                      style={{ backgroundColor: 'var(--bg-inset)', color: 'var(--text-secondary)' }}
                    >
                      {count}
                    </span>
                  </div>
                </button>
              );
            })
          )}
        </div>
      </div>

      {/* RIGHT: Clean Species Inspector */}
      <div ref={inspectorRef} className="lg:col-span-8 lg:sticky lg:top-20 scroll-mt-20">
        <button
          type="button"
          onClick={() => listRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
          className="lg:hidden mb-2.5 px-3 py-1.5 rounded-lg border text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer hover:bg-[var(--bg-hover)]"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-subtle)',
            color: 'var(--text-secondary)',
          }}
        >
          <ArrowUp className="w-3.5 h-3.5" /> Về danh sách
        </button>
        {selectedDexDevice
            ? (() => {
                const d = selectedDexDevice;
                const cat = CATEGORY_MAP[d.category];
                const cls = classifyDevice(d);
                const isa = ISA95_LEVEL_MAP[cls.isaLevel];
                const dexStr = fmtDex(d.dexNumber, selectedDexIndex);
                const modelCount = modelCountByDeviceId.get(d.id) || 0;
                const prevDev = selectedDexIndex > 0 ? filteredDex[selectedDexIndex - 1] : null;
                const nextDev = selectedDexIndex < filteredDex.length - 1 ? filteredDex[selectedDexIndex + 1] : null;

              return (
                <article
                  className="rounded-xl border overflow-hidden"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: 'var(--border-subtle)',
                    boxShadow: 'var(--shadow-card)',
                  }}
                >
                  <div
                    className="px-6 py-5 border-b flex flex-wrap items-start justify-between gap-4"
                    style={{ borderColor: 'var(--border-subtle)' }}
                  >
                    <div className="min-w-0 flex-1">
                      <div
                        className="flex flex-wrap items-center gap-2 text-xs mb-1.5"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        <span className="font-mono-tech font-medium">{dexStr}</span>
                        <span>·</span>
                        <span>{cat.label}</span>
                        <span>·</span>
                        <span className="font-mono-tech">
                          {d.code}
                          {d.nfpaCode ? ` / ${d.nfpaCode}` : ''}
                        </span>
                      </div>
                      <h3 className="text-2xl font-semibold tracking-tight leading-tight">{d.name}</h3>
                      <p className="text-sm mt-0.5" style={{ color: 'var(--text-muted)' }}>
                        {d.englishName}
                      </p>
                      <div className="flex flex-wrap items-center gap-1.5 mt-2.5 text-[11px]">
                        <span
                          className="px-2 py-0.5 rounded-md border"
                          style={{
                            backgroundColor: 'var(--bg-elevated)',
                            borderColor: 'var(--border-subtle)',
                            color: 'var(--text-secondary)',
                          }}
                          title="Nhóm con (Level 2)"
                        >
                          {cls.subCategoryLabel}
                        </span>
                        {cls.functionalRoles.map((rid) => (
                          <span
                            key={rid}
                            className="px-2 py-0.5 rounded-md"
                            style={{
                              backgroundColor: 'var(--bg-inset)',
                              color: 'var(--text-secondary)',
                            }}
                            title={`Vai trò chức năng: ${FUNCTIONAL_ROLE_MAP[rid].description}`}
                          >
                            {FUNCTIONAL_ROLE_MAP[rid].shortLabel}
                          </span>
                        ))}
                        <span
                          className="px-2 py-0.5 rounded-md font-mono-tech"
                          style={{
                            backgroundColor: 'var(--bg-inset)',
                            color: 'var(--text-muted)',
                          }}
                          title={isa.description}
                        >
                          {isa.shortLabel}
                        </span>
                        <span
                          className="px-2 py-0.5 rounded-md"
                          style={{
                            backgroundColor: 'var(--bg-inset)',
                            color: 'var(--text-muted)',
                          }}
                        >
                          {LOCATION_LABELS[d.location]}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={async () => {
                          try {
                            await navigator.clipboard.writeText(window.location.href);
                            onNotify?.('Đã sao chép đường dẫn trực tiếp tới thiết bị');
                          } catch {
                            onNotify?.('Không thể copy liên kết', 'error');
                          }
                        }}
                        className="p-2 rounded-lg border cursor-pointer hover:bg-[var(--bg-hover)]"
                        style={{
                          backgroundColor: 'var(--bg-surface)',
                          borderColor: 'var(--border-subtle)',
                          color: 'var(--text-muted)',
                        }}
                        title="Sao chép link chia sẻ"
                        aria-label="Sao chép link"
                      >
                        <Link2 className="w-4 h-4" />
                      </button>
                      {onCompareDevice && (
                        <button
                          type="button"
                          onClick={() => onCompareDevice(d)}
                          className="p-2 rounded-lg border cursor-pointer hover:bg-[var(--bg-hover)]"
                          style={{
                            backgroundColor: 'var(--bg-surface)',
                            borderColor: 'var(--border-subtle)',
                            color: 'var(--text-secondary)',
                          }}
                          title="So sánh với thiết bị liên quan"
                          aria-label="So sánh thiết bị"
                        >
                          <GitCompareArrows className="w-4 h-4" />
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => onToggleBookmark(d.id)}
                        className="p-2 rounded-lg border cursor-pointer"
                        style={{
                          backgroundColor: 'var(--bg-surface)',
                          borderColor: 'var(--border-subtle)',
                          color: d.bookmarked ? 'var(--text-primary)' : 'var(--text-muted)',
                        }}
                        title={d.bookmarked ? 'Bỏ ghim' : 'Ghim thiết bị'}
                      >
                        <Star className="w-4 h-4" fill={d.bookmarked ? 'currentColor' : 'none'} />
                      </button>
                      <button
                        type="button"
                        disabled={!prevDev}
                        onClick={() => prevDev && onSelectDexId(prevDev.id)}
                        className="p-2 rounded-lg border cursor-pointer disabled:opacity-30"
                        style={{
                          backgroundColor: 'var(--bg-surface)',
                          borderColor: 'var(--border-subtle)',
                          color: 'var(--text-secondary)',
                        }}
                        title="Mục trước"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        disabled={!nextDev}
                        onClick={() => nextDev && onSelectDexId(nextDev.id)}
                        className="p-2 rounded-lg border cursor-pointer disabled:opacity-30"
                        style={{
                          backgroundColor: 'var(--bg-surface)',
                          borderColor: 'var(--border-subtle)',
                          color: 'var(--text-secondary)',
                        }}
                        title="Mục tiếp"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onOpenDevice(d)}
                        className="px-3.5 py-2 rounded-lg text-xs font-medium cursor-pointer inline-flex items-center gap-1 ml-1"
                        style={{
                          backgroundColor: 'var(--btn-primary-bg)',
                          color: 'var(--btn-primary-text)',
                        }}
                      >
                        Chi tiết <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <div className="p-6 space-y-6">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <div
                          className="inline-flex p-0.5 rounded-lg border"
                          style={{
                            backgroundColor: 'var(--bg-inset)',
                            borderColor: 'var(--border-subtle)',
                          }}
                        >
                          {[
                            { id: 'photo' as DexVisualMode, label: 'Ảnh thật', disabled: !d.productImage },
                            { id: 'svg' as DexVisualMode, label: 'SVG', disabled: false },
                            { id: 'iec' as DexVisualMode, label: 'Ký hiệu IEC', disabled: false },
                            { id: 'wiring' as DexVisualMode, label: 'Đấu dây', disabled: false },
                          ].map((m) => {
                            const active = visualMode === m.id;
                            return (
                              <button
                                key={m.id}
                                type="button"
                                disabled={m.disabled}
                                onClick={() => onChangeVisualMode(m.id)}
                                className="px-3 py-1 rounded-md text-xs font-medium cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed transition-all"
                                style={{
                                  backgroundColor: active ? 'var(--bg-surface)' : 'transparent',
                                  color: active ? 'var(--text-primary)' : 'var(--text-muted)',
                                  boxShadow: active ? 'var(--shadow-card)' : 'none',
                                }}
                              >
                                {m.label}
                              </button>
                            );
                          })}
                        </div>

                        {visualMode === 'photo' && d.productImage && (
                          <div className="flex items-center gap-2 text-[11px]" style={{ color: 'var(--text-muted)' }}>
                            {d.imageAttribution && <span className="truncate max-w-[260px]">{d.imageAttribution}</span>}
                            {d.imageSourceUrl && (
                              <a
                                href={d.imageSourceUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="hover:underline inline-flex items-center gap-1 shrink-0"
                              >
                                Wikimedia <ExternalLink className="w-3 h-3" />
                              </a>
                            )}
                          </div>
                        )}
                      </div>

                      <div
                        className="h-60 rounded-xl p-5 flex items-center justify-center overflow-hidden"
                        style={{ backgroundColor: 'var(--bg-canvas)' }}
                      >
                        {visualMode === 'photo' && d.productImage && (
                          <StudioImage
                            src={d.productImage}
                            alt={d.name}
                            fallbackPreset={d.visualPreset}
                            zoomable
                            onZoom={() => setLightboxOpen(true)}
                            className="w-full h-full"
                          />
                        )}
                        {(visualMode === 'svg' || (visualMode === 'photo' && !d.productImage)) && (
                          <div
                            onClick={() => setLightboxOpen(true)}
                            className="w-full h-full flex items-center justify-center cursor-zoom-in"
                          >
                            <DeviceIllustration preset={d.visualPreset} className="w-full h-full max-w-[270px]" />
                          </div>
                        )}
                        {visualMode === 'iec' && (
                          <div
                            onClick={() => setLightboxOpen(true)}
                            className="w-full h-full flex items-center justify-center cursor-zoom-in"
                          >
                            {d.iecSymbolImage ? (
                              <img src={d.iecSymbolImage} alt="IEC" className="max-h-full max-w-full object-contain" />
                            ) : (
                              <IecSymbolSvg preset={d.visualPreset} className="w-full h-full max-w-[240px]" />
                            )}
                          </div>
                        )}
                        {visualMode === 'wiring' && (
                          <div
                            onClick={() => setLightboxOpen(true)}
                            className="w-full h-full flex items-center justify-center cursor-zoom-in"
                          >
                            {d.wiringImage ? (
                              <img src={d.wiringImage} alt="Wiring" className="max-h-full max-w-full object-contain" />
                            ) : (
                              <WiringDiagramSvg preset={d.visualPreset} className="w-full h-full max-w-[400px]" />
                            )}
                          </div>
                        )}
                      </div>
                    </div>

                    <p className="text-[14px] leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                      {d.summary}
                    </p>

                    <div
                      className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-4 border-y text-xs"
                      style={{ borderColor: 'var(--border-subtle)' }}
                    >
                      <div>
                        <span className="block mb-1" style={{ color: 'var(--text-muted)' }}>Điện áp</span>
                        <span className="font-mono-tech font-medium" style={{ color: 'var(--text-primary)' }}>
                          {d.voltages[0] || '—'}
                        </span>
                      </div>
                      <div>
                        <span className="block mb-1" style={{ color: 'var(--text-muted)' }}>Cấp bảo vệ</span>
                        <span className="font-mono-tech font-medium" style={{ color: 'var(--text-primary)' }}>
                          {d.ipRating || '—'}
                        </span>
                      </div>
                      <div>
                        <span className="block mb-1" style={{ color: 'var(--text-muted)' }}>Vị trí</span>
                        <span className="font-medium" style={{ color: 'var(--text-primary)' }}>
                          {LOCATION_LABELS[d.location]}
                        </span>
                      </div>
                      <div>
                        <span className="block mb-1" style={{ color: 'var(--text-muted)' }}>Lắp đặt</span>
                        <span className="font-medium truncate block" style={{ color: 'var(--text-primary)' }}>
                          {d.mounting || '—'}
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onDrillToModels(d.id)}
                      className="w-full rounded-xl px-4 py-3.5 border flex items-center justify-between gap-3 cursor-pointer transition-colors hover:bg-[var(--bg-hover)]"
                      style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-strong)' }}
                    >
                      <div className="text-left">
                        <div className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
                          Xem {modelCount} mẫu mã thực tế của thiết bị này
                        </div>
                        <div className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
                          Lọc theo hãng, điện áp, chứng chỉ và sao chép mã đặt hàng
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 shrink-0" style={{ color: 'var(--text-secondary)' }} />
                    </button>

                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap gap-1.5">
                        {d.signals.map((s) => (
                          <span
                            key={s}
                            className="font-mono-tech text-[11px] px-2 py-0.5 rounded"
                            style={{ backgroundColor: 'var(--bg-inset)', color: 'var(--text-secondary)' }}
                          >
                            {s}
                          </span>
                        ))}
                        {(d.standards || []).slice(0, 3).map((std) => (
                          <span
                            key={std}
                            className="font-mono-tech text-[11px] px-2 py-0.5 rounded"
                            style={{ backgroundColor: 'var(--bg-inset)', color: 'var(--text-muted)' }}
                          >
                            {std}
                          </span>
                        ))}
                      </div>

                      <div
                        className="inline-flex p-0.5 rounded-lg border"
                        style={{ backgroundColor: 'var(--bg-inset)', borderColor: 'var(--border-subtle)' }}
                      >
                        {(['new', 'learning', 'mastered'] as MasteryLevel[]).map((lvl) => {
                          const meta = MASTERY_META[lvl];
                          const active = d.mastery === lvl;
                          return (
                            <button
                              key={lvl}
                              type="button"
                              onClick={() => onChangeMastery(d.id, lvl)}
                              className="px-2.5 py-1 rounded-md text-[11px] font-medium cursor-pointer transition-all"
                              style={{
                                backgroundColor: active ? 'var(--bg-surface)' : 'transparent',
                                color: active ? 'var(--text-primary)' : 'var(--text-muted)',
                                boxShadow: active ? 'var(--shadow-card)' : 'none',
                              }}
                            >
                              {meta.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {(d.referenceLinks?.length || 0) > 0 && (
                      <div className="space-y-2.5">
                        <h4
                          className="text-xs font-semibold uppercase tracking-wide"
                          style={{ color: 'var(--text-muted)' }}
                        >
                          Datasheet &amp; Tài liệu tham khảo
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {d.datasheetUrl && d.datasheetUrl.startsWith('./uploads/') && (
                            <a
                              href={d.datasheetUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium hover:underline"
                              style={{
                                backgroundColor: 'var(--btn-primary-bg)',
                                borderColor: 'var(--btn-primary-bg)',
                                color: 'var(--btn-primary-text)',
                              }}
                            >
                              <FileText className="w-3.5 h-3.5" />
                              {d.datasheetName || 'PDF đã tải'}
                            </a>
                          )}
                          {(d.referenceLinks || []).map((link, i) => (
                            <a
                              key={`${link.url}-${i}`}
                              href={link.url}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors hover:bg-[var(--bg-hover)]"
                              style={{
                                backgroundColor: 'var(--bg-surface)',
                                borderColor: 'var(--border-subtle)',
                                color: 'var(--text-primary)',
                              }}
                            >
                              {link.label}
                              <ExternalLink className="w-3 h-3" style={{ color: 'var(--text-muted)' }} />
                            </a>
                          ))}
                        </div>
                      </div>
                    )}

                    {d.series && d.series.length > 0 && (
                      <div className="space-y-2.5">
                        <h4
                          className="text-xs font-semibold uppercase tracking-wide"
                          style={{ color: 'var(--text-muted)' }}
                        >
                          Dòng sản phẩm tiêu biểu ({d.series.length})
                        </h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {d.series.map((s) => (
                            <a
                              key={s.id}
                              href={s.officialUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="p-3 rounded-lg border flex items-center justify-between gap-3 transition-colors hover:bg-[var(--bg-hover)]"
                              style={{
                                backgroundColor: 'var(--bg-surface)',
                                borderColor: 'var(--border-subtle)',
                              }}
                            >
                              <div className="min-w-0">
                                <div className="text-xs font-semibold truncate">
                                  {s.brandName} · {s.seriesName}
                                </div>
                                <div
                                  className="font-mono-tech text-[11px] truncate mt-0.5"
                                  style={{ color: 'var(--text-muted)' }}
                                >
                                  {s.sampleOrderCode}
                                </div>
                              </div>
                              <ExternalLink className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--text-muted)' }} />
                            </a>
                          ))}
                        </div>
                      </div>
                    )}

                    <div
                      className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t text-[13px]"
                      style={{ borderColor: 'var(--border-subtle)' }}
                    >
                      <div>
                        <span className="text-xs font-semibold block mb-1.5" style={{ color: 'var(--text-primary)' }}>
                          Nguyên lý hoạt động
                        </span>
                        <p className="leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                          {d.workingPrinciple}
                        </p>
                      </div>
                      <div>
                        <span className="text-xs font-semibold block mb-1.5" style={{ color: 'var(--text-primary)' }}>
                          Kiểm tra lỗi nhanh
                        </span>
                        {d.troubleshooting[0] ? (
                          <p className="leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                            <strong className="font-medium" style={{ color: 'var(--text-primary)' }}>
                              {d.troubleshooting[0].symptom}:
                            </strong>{' '}
                            {d.troubleshooting[0].check}
                          </p>
                        ) : (
                          <p style={{ color: 'var(--text-muted)' }}>Chưa có ghi chú.</p>
                        )}
                      </div>
                    </div>

                    {d.relatedDeviceIds && d.relatedDeviceIds.length > 0 && (
                      <div className="pt-4 border-t space-y-2.5" style={{ borderColor: 'var(--border-subtle)' }}>
                        <span className="text-xs font-semibold block" style={{ color: 'var(--text-muted)' }}>
                          Thiết bị thường đi kèm
                        </span>
                        <div className="flex flex-wrap gap-2">
                          {d.relatedDeviceIds.map((rid) => {
                            const rel = deviceById.get(rid);
                            if (!rel) return null;
                            return (
                              <button
                                key={rid}
                                type="button"
                                onClick={() => onSelectDexId(rel.id)}
                                className="inline-flex items-center gap-2 pl-1.5 pr-3 py-1 rounded-lg border text-xs cursor-pointer transition-colors hover:bg-[var(--bg-hover)]"
                                style={{
                                  backgroundColor: 'var(--bg-surface)',
                                  borderColor: 'var(--border-subtle)',
                                  color: 'var(--text-primary)',
                                }}
                              >
                                <span
                                  className="w-6 h-5 rounded p-0.5 flex items-center justify-center overflow-hidden"
                                  style={{ backgroundColor: 'var(--bg-canvas)' }}
                                >
                                  {rel.productImage ? (
                                    <img
                                      src={rel.productImage}
                                      alt={rel.name}
                                      className="max-h-full max-w-full object-contain"
                                    />
                                  ) : (
                                    <DeviceIllustration preset={rel.visualPreset} className="w-full h-full" />
                                  )}
                                </span>
                                <span className="truncate max-w-[160px] font-medium">{rel.name}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                </article>
              );
            })()
          : null}
      </div>

      {lightboxOpen && selectedDexDevice && (
        <ImageLightbox
          title={selectedDexDevice.name}
          subtitle={`${fmtDex(selectedDexDevice.dexNumber, selectedDexIndex)} · ${selectedDexDevice.code}`}
          imageUrl={selectedDexDevice.productImage}
          iecImageUrl={selectedDexDevice.iecSymbolImage}
          wiringImageUrl={selectedDexDevice.wiringImage}
          preset={selectedDexDevice.visualPreset}
          initialMode={visualMode}
          attribution={selectedDexDevice.imageAttribution}
          sourceUrl={selectedDexDevice.imageSourceUrl}
          onClose={() => setLightboxOpen(false)}
        />
      )}
    </div>
  );
}
