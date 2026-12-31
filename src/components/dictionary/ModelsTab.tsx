import { useEffect, useRef, useState } from 'react';
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  ExternalLink,
  FileText,
  ImagePlus,
  Link2,
  Plus,
  RotateCcw,
  Star,
  Trash2,
  X,
} from 'lucide-react';
import type {
  CatalogModel,
  Device,
  GlobalBrand,
  ModelTier,
} from '../../types/gallery';
import { CATEGORY_MAP, REGION_META } from '../../constants/taxonomy';
import { decodePartNumber } from '../../utils/partNumberDecoder';
import { findEquivalentModels } from '../../utils/engineeringUtils';
import { DeviceIllustration } from '../visuals/DeviceIllustration';
import { IecSymbolSvg } from '../visuals/IecSymbolSvg';
import { WiringDiagramSvg } from '../visuals/WiringDiagramSvg';
import { StudioImage } from '../StudioImage';
import { ImageLightbox } from '../ImageLightbox';
import { VirtualList } from '../VirtualList';
import { ModelImageAttachPanel } from './ModelImageAttachPanel';
import type { DexVisualMode } from './helpers';
import { MODEL_TIERS, fmtDex } from './helpers';

interface ModelsTabProps {
  devices: Device[];
  brands: GlobalBrand[];
  catalogModels: CatalogModel[];
  filteredModels: CatalogModel[];
  selectedModelIndex: number;
  selectedModel: CatalogModel | null;
  selectedModelParent: Device | null;
  deviceById: Map<string, Device>;
  modelsByDeviceId: Map<string, CatalogModel[]>;
  visualMode: DexVisualMode;
  showAddModelForm: boolean;
  isLocalDev: boolean;
  bomModelIds: Set<string>;
  onAddToBom: (model: CatalogModel) => void;
  onChangeVisualMode: (mode: DexVisualMode) => void;
  onSelectModelId: (modelId: string) => void;
  onResetFilters?: () => void;
  onCloseAddModelForm: () => void;
  onAddCatalogModel: (model: CatalogModel) => void;
  onDeleteCatalogModel: (modelId: string) => void;
  onToggleModelBookmark: (modelId: string) => void;
  onUpdateModelImage: (
    modelId: string,
    imageUrl: string,
    applyToSeries: boolean,
    attribution?: string,
    sourceUrl?: string,
  ) => void;
  onJumpToSpecies: (deviceId: string) => void;
  onOpenDevice: (device: Device) => void;
  onNotify: (msg: string, type?: 'success' | 'error' | 'info') => void;
}

export function ModelsTab({
  devices,
  brands,
  catalogModels,
  filteredModels,
  selectedModelIndex,
  selectedModel,
  selectedModelParent,
  deviceById,
  modelsByDeviceId,
  visualMode,
  showAddModelForm,
  isLocalDev,
  bomModelIds,
  onAddToBom,
  onChangeVisualMode,
  onSelectModelId,
  onResetFilters,
  onCloseAddModelForm,
  onAddCatalogModel,
  onDeleteCatalogModel,
  onToggleModelBookmark,
  onUpdateModelImage,
  onJumpToSpecies,
  onOpenDevice,
  onNotify,
}: ModelsTabProps) {
  const listRef = useRef<HTMLDivElement | null>(null);
  const inspectorRef = useRef<HTMLDivElement | null>(null);
  const [copiedModelId, setCopiedModelId] = useState<string | null>(null);
  const [showAttachImg, setShowAttachImg] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const handlePickModel = (modelId: string) => {
    onSelectModelId(modelId);
    if (window.innerWidth < 1024) {
      requestAnimationFrame(() => {
        inspectorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
  };

  // Add Model Inline Form
  const [mCode, setMCode] = useState('');
  const [mSeries, setMSeries] = useState('');
  const [mVariant, setMVariant] = useState('');
  const [mDeviceId, setMDeviceId] = useState(devices[0]?.id || '');
  const [mBrandId, setMBrandId] = useState(brands[0]?.id || '');
  const [mVoltage, setMVoltage] = useState('24VDC');
  const [mProtocol, setMProtocol] = useState('');
  const [mIp, setMIp] = useState('IP20');
  const [mTier, setMTier] = useState<ModelTier>('Standard');
  const [mSpecs, setMSpecs] = useState('');
  const [mCerts, setMCerts] = useState('CE, IEC');

  useEffect(() => {
    setShowAttachImg(false);
    setLightboxOpen(false);
  }, [selectedModel?.id]);

  const handleCopyModelCode = async (model: CatalogModel) => {
    try {
      await navigator.clipboard.writeText(model.modelCode);
      setCopiedModelId(model.id);
      window.setTimeout(
        () => setCopiedModelId((prev) => (prev === model.id ? null : prev)),
        1800,
      );
    } catch {
      // ignore clipboard errors
    }
  };

  const handleSubmitModel = (e: React.FormEvent) => {
    e.preventDefault();
    const code = mCode.trim();
    const brand = brands.find((b) => b.id === mBrandId);
    const dev = deviceById.get(mDeviceId);
    if (!code || !brand || !dev) return;

    const slug = `${brand.id}-${code}`
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 60);

    const series = mSeries.trim() || `${brand.name} Custom`;
    const pdfQ = encodeURIComponent(`${brand.name} ${code} ${series} datasheet filetype:pdf`);
    const newModel: CatalogModel = {
      id: `m-user-${slug}-${Date.now().toString(36)}`,
      modelCode: code,
      seriesName: series,
      variantLabel: mVariant.trim() || series,
      deviceId: dev.id,
      brandId: brand.id,
      brandName: brand.name,
      country: brand.country,
      region: brand.region,
      category: dev.category,
      voltage: mVoltage.trim() || dev.voltages[0] || '—',
      protocolOrSignal: mProtocol.trim() || dev.signals[0] || '—',
      ipRating: mIp.trim() || dev.ipRating || 'IP20',
      certifications: mCerts
        .split(',')
        .map((c) => c.trim())
        .filter(Boolean),
      keySpecs: mSpecs.trim() || `${series} — ${dev.name}`,
      tier: mTier,
      officialUrl: brand.website,
      pdfSearchUrl: `https://www.google.com/search?q=${pdfQ}`,
      bookmarked: true,
      userAdded: true,
    };

    onAddCatalogModel(newModel);
    onSelectModelId(newModel.id);
    setMCode('');
    setMSeries('');
    setMVariant('');
    setMSpecs('');
    onCloseAddModelForm();
  };

  return (
    <div className="space-y-4">
      {showAddModelForm && (
        <form
          onSubmit={handleSubmitModel}
          className="rounded-xl p-5 border space-y-3"
          style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-strong)' }}
        >
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold">Thêm mẫu mã / model mới</h3>
            <button
              type="button"
              onClick={onCloseAddModelForm}
              className="cursor-pointer"
              style={{ color: 'var(--text-muted)' }}
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
            <input required value={mCode} onChange={(e) => setMCode(e.target.value)} placeholder="Mã model / Order code *" className="px-3 py-2 rounded-lg border text-xs font-mono-tech" style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }} />
            <input value={mSeries} onChange={(e) => setMSeries(e.target.value)} placeholder="Dòng sản phẩm (Series)" className="px-3 py-2 rounded-lg border text-xs" style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }} />
            <input value={mVariant} onChange={(e) => setMVariant(e.target.value)} placeholder="Biến thể (vd: 3P · C16 · 10kA)" className="px-3 py-2 rounded-lg border text-xs" style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }} />
            <select value={mTier} onChange={(e) => setMTier(e.target.value as ModelTier)} className="px-3 py-2 rounded-lg border text-xs" style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}>
              {MODEL_TIERS.map((t) => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
            <select value={mDeviceId} onChange={(e) => setMDeviceId(e.target.value)} className="px-3 py-2 rounded-lg border text-xs" style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}>
              {devices.map((d, i) => <option key={d.id} value={d.id}>{fmtDex(d.dexNumber, i)} {d.name}</option>)}
            </select>
            <select value={mBrandId} onChange={(e) => setMBrandId(e.target.value)} className="px-3 py-2 rounded-lg border text-xs" style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}>
              {brands.map((b) => <option key={b.id} value={b.id}>{b.name} ({b.country})</option>)}
            </select>
            <input value={mVoltage} onChange={(e) => setMVoltage(e.target.value)} placeholder="Điện áp" className="px-3 py-2 rounded-lg border text-xs" style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }} />
            <input value={mProtocol} onChange={(e) => setMProtocol(e.target.value)} placeholder="Tín hiệu / Giao thức" className="px-3 py-2 rounded-lg border text-xs" style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }} />
            <input value={mIp} onChange={(e) => setMIp(e.target.value)} placeholder="Cấp IP" className="px-3 py-2 rounded-lg border text-xs" style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }} />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <input value={mSpecs} onChange={(e) => setMSpecs(e.target.value)} placeholder="Thông số chính / ghi chú" className="sm:col-span-2 px-3 py-2 rounded-lg border text-xs" style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }} />
            <input value={mCerts} onChange={(e) => setMCerts(e.target.value)} placeholder="Chứng chỉ (CE, UL...)" className="px-3 py-2 rounded-lg border text-xs" style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }} />
          </div>
          <div className="flex justify-end gap-2">
            <button type="button" onClick={onCloseAddModelForm} className="px-3 py-1.5 rounded-lg border text-xs cursor-pointer" style={{ borderColor: 'var(--border-subtle)' }}>Hủy</button>
            <button type="submit" className="px-4 py-1.5 rounded-lg text-xs font-medium cursor-pointer" style={{ backgroundColor: 'var(--btn-primary-bg)', color: 'var(--btn-primary-text)' }}>Lưu model</button>
          </div>
        </form>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LEFT: Virtualized List */}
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
            className="px-4 py-2.5 border-b flex items-center justify-between gap-2 text-[11px] font-medium"
            style={{
              backgroundColor: 'var(--bg-elevated)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-muted)',
            }}
          >
            <span>
              {filteredModels.length.toLocaleString('vi-VN')} / {catalogModels.length.toLocaleString('vi-VN')} mẫu mã
            </span>
            <span>↑ ↓ chọn nhanh</span>
          </div>

          <VirtualList
            items={filteredModels}
            itemHeight={70}
            activeIndex={selectedModelIndex}
            getKey={(m) => m.id}
            className="h-[72vh] overflow-y-auto"
            emptyState={
              <div className="p-10 text-center text-sm space-y-3" style={{ color: 'var(--text-muted)' }}>
                <p>Không có mẫu mã khớp bộ lọc.</p>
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
            }
            renderItem={(m) => {
              const parent = deviceById.get(m.deviceId);
              const active = m.id === selectedModel?.id;
              const thumb = m.imageUrl || parent?.productImage;
              return (
                <button
                  type="button"
                  onClick={() => handlePickModel(m.id)}
                  className="w-full h-full text-left px-3.5 py-2 flex items-center gap-3 cursor-pointer transition-colors border-b border-l-2"
                  style={{
                    backgroundColor: active ? 'var(--bg-hover)' : 'transparent',
                    borderLeftColor: active ? 'var(--text-primary)' : 'transparent',
                    borderBottomColor: 'var(--border-subtle)',
                  }}
                >
                  <div
                    className="relative w-11 h-10 rounded-lg flex items-center justify-center shrink-0 overflow-hidden"
                    style={{ backgroundColor: 'var(--bg-canvas)' }}
                  >
                    {thumb ? (
                      <img
                        src={thumb}
                        alt={m.modelCode}
                        loading="lazy"
                        className="max-h-full max-w-full object-contain p-0.5"
                      />
                    ) : parent ? (
                      <DeviceIllustration preset={parent.visualPreset} className="w-8 h-8" />
                    ) : null}
                    {m.imageUrl && (
                      <span
                        className="w-2 h-2 rounded-full absolute bottom-0.5 right-0.5 border border-white"
                        style={{
                          backgroundColor:
                            m.imageMatch === 'exact' || m.imageMatch === 'user'
                              ? 'var(--accent-emerald)'
                              : 'var(--accent-primary)',
                        }}
                        title={m.imageMatch === 'exact' ? 'Ảnh đúng model' : 'Ảnh đúng dòng'}
                      />
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <span
                        className="font-mono-tech text-[12px] font-semibold truncate"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        {m.modelCode}
                      </span>
                    </div>
                    <div className="text-[11px] truncate mt-0.5" style={{ color: 'var(--text-muted)' }}>
                      {m.brandName} · {m.variantLabel}
                    </div>
                  </div>

                  {m.bookmarked && (
                    <Star className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--text-primary)' }} fill="currentColor" />
                  )}
                </button>
              );
            }}
          />
        </div>

        {/* RIGHT: Model Inspector */}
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
          {selectedModel
            ? (() => {
                const m = selectedModel;
                const parent = selectedModelParent;
                const cat = CATEGORY_MAP[m.category];
                const rm = REGION_META[m.region];
                const prevM = selectedModelIndex > 0 ? filteredModels[selectedModelIndex - 1] : null;
                const nextM = selectedModelIndex < filteredModels.length - 1 ? filteredModels[selectedModelIndex + 1] : null;
                const decoded = decodePartNumber(m.modelCode);
                const equivalents = findEquivalentModels(m, catalogModels, 6);
                const inBom = bomModelIds.has(m.id);
                const siblings = (modelsByDeviceId.get(m.deviceId) || [])
                  .filter((s) => s.id !== m.id && s.brandId === m.brandId)
                  .slice(0, 6);

                const displayImg = m.imageUrl || parent?.productImage;
                const isOwnImg = Boolean(m.imageUrl);
                const matchLabel =
                  m.imageMatch === 'exact' || m.imageMatch === 'user'
                    ? 'Ảnh đúng model'
                    : m.imageMatch === 'series'
                      ? `Ảnh đúng dòng ${m.seriesName}`
                      : 'Ảnh tham khảo chung (chưa có ảnh riêng mã này)';
                const sameSeriesCount = catalogModels.filter(
                  (x) => x.brandId === m.brandId && x.seriesName === m.seriesName,
                ).length;
                const googleImgUrl = `https://www.google.com/search?tbm=isch&q=${encodeURIComponent(`${m.brandName} ${m.modelCode}`)}`;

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
                          <span>
                            {rm.shortLabel} · {m.country}
                          </span>
                          <span>·</span>
                          <span>{m.tier || 'Standard'}</span>
                          <span>·</span>
                          <span>{cat.shortLabel}</span>
                        </div>
                        <div className="flex flex-wrap items-center gap-2.5">
                          <h3 className="font-mono-tech text-2xl font-semibold tracking-tight break-all">
                            {m.modelCode}
                          </h3>
                          <button
                            type="button"
                            onClick={() => handleCopyModelCode(m)}
                            className="px-2.5 py-1 rounded-lg border text-xs font-medium inline-flex items-center gap-1 cursor-pointer transition-colors hover:bg-[var(--bg-hover)]"
                            style={{
                              backgroundColor: 'var(--bg-surface)',
                              borderColor: 'var(--border-subtle)',
                              color: 'var(--text-secondary)',
                            }}
                          >
                            {copiedModelId === m.id ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                            {copiedModelId === m.id ? 'Đã copy' : 'Copy'}
                          </button>
                          <button
                            type="button"
                            onClick={() => onAddToBom(m)}
                            className="px-2.5 py-1 rounded-lg border text-xs font-medium inline-flex items-center gap-1 cursor-pointer transition-colors"
                            style={{
                              backgroundColor: inBom ? 'var(--accent-emerald-soft)' : 'var(--btn-primary-bg)',
                              borderColor: inBom ? 'rgba(4,120,87,0.28)' : 'var(--btn-primary-bg)',
                              color: inBom ? 'var(--accent-emerald)' : 'var(--btn-primary-text)',
                            }}
                            title="Thêm mẫu mã vào bảng dự toán BOM"
                          >
                            {inBom ? <Check className="w-3 h-3" /> : <Plus className="w-3 h-3" />}
                            {inBom ? 'Trong BOM' : 'BOM'}
                          </button>
                          <button
                            type="button"
                            onClick={async () => {
                              try {
                                await navigator.clipboard.writeText(window.location.href);
                                onNotify('Đã sao chép đường dẫn trực tiếp tới mã model');
                              } catch {
                                onNotify('Không thể copy liên kết', 'error');
                              }
                            }}
                            className="p-1.5 rounded-lg border cursor-pointer transition-colors hover:bg-[var(--bg-hover)]"
                            style={{
                              backgroundColor: 'var(--bg-surface)',
                              borderColor: 'var(--border-subtle)',
                              color: 'var(--text-muted)',
                            }}
                            title="Sao chép link chia sẻ"
                            aria-label="Sao chép link"
                          >
                            <Link2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>
                          {m.brandName} — {m.seriesName}
                        </p>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => onToggleModelBookmark(m.id)}
                          className="p-2 rounded-lg border cursor-pointer"
                          style={{
                            backgroundColor: 'var(--bg-surface)',
                            borderColor: 'var(--border-subtle)',
                            color: m.bookmarked ? 'var(--text-primary)' : 'var(--text-muted)',
                          }}
                          title={m.bookmarked ? 'Bỏ ghim' : 'Ghim model'}
                        >
                          <Star className="w-4 h-4" fill={m.bookmarked ? 'currentColor' : 'none'} />
                        </button>
                        {m.userAdded && (
                          <button
                            type="button"
                            onClick={() => onDeleteCatalogModel(m.id)}
                            className="p-2 rounded-lg border cursor-pointer"
                            style={{
                              backgroundColor: 'var(--bg-surface)',
                              borderColor: 'var(--border-subtle)',
                              color: 'var(--accent-rose)',
                            }}
                            title="Xóa model"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                        <button
                          type="button"
                          disabled={!prevM}
                          onClick={() => prevM && onSelectModelId(prevM.id)}
                          className="p-2 rounded-lg border cursor-pointer disabled:opacity-30"
                          style={{
                            backgroundColor: 'var(--bg-surface)',
                            borderColor: 'var(--border-subtle)',
                            color: 'var(--text-secondary)',
                          }}
                        >
                          <ChevronLeft className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          disabled={!nextM}
                          onClick={() => nextM && onSelectModelId(nextM.id)}
                          className="p-2 rounded-lg border cursor-pointer disabled:opacity-30"
                          style={{
                            backgroundColor: 'var(--bg-surface)',
                            borderColor: 'var(--border-subtle)',
                            color: 'var(--text-secondary)',
                          }}
                        >
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <div className="p-6 space-y-5">
                      {/* Visual Frame */}
                      <div className="space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div
                            className="inline-flex p-0.5 rounded-lg border"
                            style={{
                              backgroundColor: 'var(--bg-inset)',
                              borderColor: 'var(--border-subtle)',
                            }}
                          >
                            {[
                              { id: 'photo' as DexVisualMode, label: isOwnImg ? 'Ảnh thật' : 'Ảnh chung', disabled: !displayImg },
                              { id: 'svg' as DexVisualMode, label: 'SVG', disabled: !parent },
                              { id: 'iec' as DexVisualMode, label: 'Ký hiệu IEC', disabled: !parent },
                              { id: 'wiring' as DexVisualMode, label: 'Đấu dây', disabled: !parent },
                            ].map((vm) => {
                              const active = visualMode === vm.id;
                              return (
                                <button
                                  key={vm.id}
                                  type="button"
                                  disabled={vm.disabled}
                                  onClick={() => onChangeVisualMode(vm.id)}
                                  className="px-2.5 py-1 rounded-md text-xs font-medium cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed"
                                  style={{
                                    backgroundColor: active ? 'var(--bg-surface)' : 'transparent',
                                    color: active ? 'var(--text-primary)' : 'var(--text-muted)',
                                    boxShadow: active ? 'var(--shadow-card)' : 'none',
                                  }}
                                >
                                  {vm.label}
                                </button>
                              );
                            })}
                          </div>

                          <span
                            className="text-[11px] font-medium px-2.5 py-1 rounded-full border"
                            style={{
                              backgroundColor: isOwnImg ? 'var(--accent-emerald-soft)' : 'var(--bg-elevated)',
                              borderColor: isOwnImg ? 'rgba(4,120,87,0.28)' : 'var(--border-subtle)',
                              color: isOwnImg ? 'var(--accent-emerald)' : 'var(--text-muted)',
                            }}
                          >
                            {matchLabel}
                          </span>
                        </div>

                        <div
                          className="h-56 sm:h-64 rounded-xl p-4 flex items-center justify-center overflow-hidden"
                          style={{ backgroundColor: 'var(--bg-canvas)' }}
                        >
                          {visualMode === 'photo' && displayImg && (
                            <StudioImage
                              src={displayImg}
                              alt={m.modelCode}
                              fallbackPreset={parent?.visualPreset}
                              zoomable
                              onZoom={() => setLightboxOpen(true)}
                              className="w-full h-full"
                            />
                          )}
                          {parent && (visualMode === 'svg' || (visualMode === 'photo' && !displayImg)) && (
                            <div
                              onClick={() => setLightboxOpen(true)}
                              className="w-full h-full flex items-center justify-center cursor-zoom-in"
                            >
                              <DeviceIllustration preset={parent.visualPreset} className="w-full h-full max-w-[260px]" />
                            </div>
                          )}
                          {parent && visualMode === 'iec' && (
                            <div
                              onClick={() => setLightboxOpen(true)}
                              className="w-full h-full flex items-center justify-center cursor-zoom-in"
                            >
                              {parent.iecSymbolImage ? (
                                <img src={parent.iecSymbolImage} alt="IEC" className="max-h-full max-w-full object-contain" />
                              ) : (
                                <IecSymbolSvg preset={parent.visualPreset} className="w-full h-full max-w-[220px]" />
                              )}
                            </div>
                          )}
                          {parent && visualMode === 'wiring' && (
                            <div
                              onClick={() => setLightboxOpen(true)}
                              className="w-full h-full flex items-center justify-center cursor-zoom-in"
                            >
                              {parent.wiringImage ? (
                                <img src={parent.wiringImage} alt="Wiring" className="max-h-full max-w-full object-contain" />
                              ) : (
                                <WiringDiagramSvg preset={parent.visualPreset} className="w-full h-full max-w-[380px]" />
                              )}
                            </div>
                          )}
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                          <span className="truncate" style={{ color: 'var(--text-muted)' }}>
                            {isOwnImg && m.imageAttribution
                              ? m.imageAttribution
                              : parent?.imageAttribution
                                ? `Ảnh tham khảo chung (${parent.name})`
                                : 'Chưa có ảnh — bấm Ảnh Google để xem đúng mã'}
                          </span>

                          <div className="flex items-center gap-2 shrink-0">
                            {isOwnImg && m.imageSourceUrl && (
                              <a
                                href={m.imageSourceUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="hover:underline inline-flex items-center gap-0.5"
                                style={{ color: 'var(--text-muted)' }}
                              >
                                Nguồn <ExternalLink className="w-3 h-3" />
                              </a>
                            )}
                            <a
                              href={googleImgUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="px-2.5 py-1 rounded-md border font-medium inline-flex items-center gap-1 hover:bg-[var(--bg-hover)]"
                              style={{
                                backgroundColor: 'var(--bg-surface)',
                                borderColor: 'var(--border-subtle)',
                                color: 'var(--text-primary)',
                              }}
                            >
                              Ảnh Google <ExternalLink className="w-3 h-3" style={{ color: 'var(--text-muted)' }} />
                            </a>
                            <button
                              type="button"
                              onClick={() => setShowAttachImg((v) => !v)}
                              className="px-2.5 py-1 rounded-md border font-medium inline-flex items-center gap-1 cursor-pointer hover:bg-[var(--bg-hover)]"
                              style={{
                                backgroundColor: showAttachImg ? 'var(--btn-primary-bg)' : 'var(--bg-surface)',
                                borderColor: showAttachImg ? 'var(--btn-primary-bg)' : 'var(--border-subtle)',
                                color: showAttachImg ? 'var(--btn-primary-text)' : 'var(--text-primary)',
                              }}
                            >
                              <ImagePlus className="w-3 h-3" /> Gắn ảnh riêng
                            </button>
                          </div>
                        </div>

                        {showAttachImg && (
                          <ModelImageAttachPanel
                            model={m}
                            sameSeriesCount={sameSeriesCount}
                            isLocalDev={isLocalDev}
                            onUpdateModelImage={onUpdateModelImage}
                            onNotify={onNotify}
                            onClose={() => setShowAttachImg(false)}
                          />
                        )}
                      </div>

                      {parent && (
                        <div
                          className="rounded-xl px-4 py-3 border flex flex-wrap items-center justify-between gap-2"
                          style={{
                            backgroundColor: 'var(--bg-elevated)',
                            borderColor: 'var(--border-subtle)',
                          }}
                        >
                          <div className="min-w-0">
                            <span className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                              Chủng loại · <span className="font-mono-tech">{fmtDex(parent.dexNumber, 0)}</span>
                            </span>
                            <div className="text-sm font-semibold truncate">{parent.name}</div>
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            <button
                              type="button"
                              onClick={() => onJumpToSpecies(parent.id)}
                              className="px-3 py-1.5 rounded-lg border text-xs font-medium cursor-pointer"
                              style={{
                                backgroundColor: 'var(--bg-surface)',
                                borderColor: 'var(--border-subtle)',
                                color: 'var(--text-secondary)',
                              }}
                            >
                              Về nhóm
                            </button>
                            <button
                              type="button"
                              onClick={() => onOpenDevice(parent)}
                              className="px-3 py-1.5 rounded-lg text-xs font-medium inline-flex items-center gap-1 cursor-pointer"
                              style={{
                                backgroundColor: 'var(--btn-primary-bg)',
                                color: 'var(--btn-primary-text)',
                              }}
                            >
                              Chi tiết thiết bị <ArrowUpRight className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      )}

                      <div
                        className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-4 border-y text-xs"
                        style={{ borderColor: 'var(--border-subtle)' }}
                      >
                        <div>
                          <span className="block mb-1" style={{ color: 'var(--text-muted)' }}>Biến thể</span>
                          <span className="font-medium block truncate" title={m.variantLabel}>{m.variantLabel}</span>
                        </div>
                        <div>
                          <span className="block mb-1" style={{ color: 'var(--text-muted)' }}>Điện áp</span>
                          <span className="font-mono-tech font-medium block truncate" title={m.voltage}>{m.voltage}</span>
                        </div>
                        <div>
                          <span className="block mb-1" style={{ color: 'var(--text-muted)' }}>Tín hiệu / Mạng</span>
                          <span className="font-mono-tech font-medium block truncate" title={m.protocolOrSignal}>{m.protocolOrSignal}</span>
                        </div>
                        <div>
                          <span className="block mb-1" style={{ color: 'var(--text-muted)' }}>Cấp bảo vệ</span>
                          <span className="font-mono-tech font-medium">{m.ipRating}</span>
                        </div>
                      </div>

                      <div className="space-y-3">
                        <p className="text-[14px] leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                          {m.keySpecs}
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {m.certifications.map((cert) => (
                            <span
                              key={cert}
                              className="font-mono-tech text-[11px] px-2 py-0.5 rounded"
                              style={{ backgroundColor: 'var(--bg-inset)', color: 'var(--text-secondary)' }}
                            >
                              {cert}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2.5">
                        <a
                          href={m.officialUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-medium"
                          style={{
                            backgroundColor: 'var(--btn-primary-bg)',
                            color: 'var(--btn-primary-text)',
                          }}
                        >
                          Catalog {m.brandName}
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                        <a
                          href={m.pdfSearchUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border text-xs font-medium transition-colors hover:bg-[var(--bg-hover)]"
                          style={{
                            backgroundColor: 'var(--bg-surface)',
                            borderColor: 'var(--border-strong)',
                            color: 'var(--text-primary)',
                          }}
                        >
                          <FileText className="w-3.5 h-3.5" />
                          Tìm PDF Datasheet
                          <ExternalLink className="w-3 h-3" style={{ color: 'var(--text-muted)' }} />
                        </a>
                      </div>

                      {decoded && (
                        <div
                          className="rounded-xl p-4 border space-y-2.5"
                          style={{
                            backgroundColor: 'var(--bg-elevated)',
                            borderColor: 'var(--border-subtle)',
                          }}
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>
                              Giải mã mã đặt hàng · {decoded.family}
                            </span>
                            <span className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                              {decoded.brandHint}
                            </span>
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {decoded.segments.map((seg, i) => (
                              <div
                                key={`${seg.token}-${i}`}
                                className="rounded-lg border px-2.5 py-1.5 min-w-[100px]"
                                style={{
                                  backgroundColor: 'var(--bg-surface)',
                                  borderColor: 'var(--border-subtle)',
                                }}
                              >
                                <div className="font-mono-tech text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>
                                  {seg.token}
                                </div>
                                <div className="text-[10px] font-medium mt-0.5" style={{ color: 'var(--text-muted)' }}>
                                  {seg.label}
                                </div>
                                <div className="text-[11px] leading-snug" style={{ color: 'var(--text-secondary)' }}>
                                  {seg.meaning}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {equivalents.length > 0 && (
                        <div className="pt-4 border-t space-y-3" style={{ borderColor: 'var(--border-subtle)' }}>
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <span className="text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>
                              Đề xuất sản phẩm thay thế (Khác hãng)
                            </span>
                            <span className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                              Tự động so khớp công suất / dòng / cực / tín hiệu / chuẩn kết nối
                            </span>
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                            {equivalents.map((eq) => {
                              const eqInBom = bomModelIds.has(eq.model.id);
                              const badgeStyle =
                                eq.badge === 'Kinh tế hơn'
                                  ? { bg: 'var(--accent-emerald-soft)', fg: 'var(--accent-emerald)', bd: 'rgba(4,120,87,0.22)' }
                                  : eq.badge === 'Cao cấp hơn'
                                    ? { bg: 'var(--bg-inset)', fg: 'var(--text-primary)', bd: 'var(--border-strong)' }
                                    : { bg: 'var(--bg-elevated)', fg: 'var(--text-secondary)', bd: 'var(--border-subtle)' };
                              return (
                                <div
                                  key={eq.model.id}
                                  className="rounded-xl border p-3 flex flex-col justify-between gap-2 transition-colors hover:border-[var(--border-strong)]"
                                  style={{
                                    backgroundColor: 'var(--bg-surface)',
                                    borderColor: 'var(--border-subtle)',
                                  }}
                                >
                                  <div className="flex items-start justify-between gap-2">
                                    <button
                                      type="button"
                                      onClick={() => onSelectModelId(eq.model.id)}
                                      className="min-w-0 text-left cursor-pointer group"
                                    >
                                      <div className="font-mono-tech text-[12px] font-semibold truncate group-hover:underline" style={{ color: 'var(--text-primary)' }}>
                                        {eq.model.modelCode}
                                      </div>
                                      <div className="text-[11px] truncate" style={{ color: 'var(--text-muted)' }}>
                                        {eq.model.brandName} · {eq.model.variantLabel}
                                      </div>
                                    </button>
                                    <span
                                      className="font-mono-tech text-[11px] font-semibold px-1.5 py-0.5 rounded shrink-0"
                                      style={{ backgroundColor: 'var(--bg-inset)', color: 'var(--text-primary)' }}
                                      title="Độ tương thích kỹ thuật ước tính"
                                    >
                                      {eq.score}%
                                    </span>
                                  </div>

                                  {eq.matchedPoints.length > 0 && (
                                    <div className="text-[11px] leading-snug" style={{ color: 'var(--text-secondary)' }}>
                                      Khớp: {eq.matchedPoints.join(' · ')}
                                    </div>
                                  )}

                                  {eq.caution && (
                                    <div className="text-[11px] leading-snug" style={{ color: 'var(--accent-amber)' }}>
                                      Lưu ý: {eq.caution}
                                    </div>
                                  )}

                                  <div className="flex items-center justify-between gap-2 pt-1.5 border-t" style={{ borderColor: 'var(--border-subtle)' }}>
                                    <span
                                      className="text-[10px] font-medium px-2 py-0.5 rounded-full border"
                                      style={{
                                        backgroundColor: badgeStyle.bg,
                                        color: badgeStyle.fg,
                                        borderColor: badgeStyle.bd,
                                      }}
                                    >
                                      {eq.badge}
                                    </span>
                                    <button
                                      type="button"
                                      onClick={() => onAddToBom(eq.model)}
                                      className="px-2 py-1 rounded-md border text-[11px] font-medium inline-flex items-center gap-1 cursor-pointer transition-colors hover:bg-[var(--bg-hover)]"
                                      style={{
                                        backgroundColor: eqInBom ? 'var(--accent-emerald-soft)' : 'var(--bg-surface)',
                                        borderColor: eqInBom ? 'rgba(4,120,87,0.28)' : 'var(--border-subtle)',
                                        color: eqInBom ? 'var(--accent-emerald)' : 'var(--text-primary)',
                                      }}
                                    >
                                      {eqInBom ? <Check className="w-3 h-3" /> : <Plus className="w-3 h-3" />}
                                      {eqInBom ? 'Đã thêm' : 'BOM'}
                                    </button>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      {siblings.length > 0 && (
                        <div className="pt-4 border-t space-y-2.5" style={{ borderColor: 'var(--border-subtle)' }}>
                          <span className="text-xs font-semibold block" style={{ color: 'var(--text-muted)' }}>
                            Biến thể khác cùng hãng {m.brandName}
                          </span>
                          <div className="flex flex-wrap gap-2">
                            {siblings.map((sib) => (
                              <button
                                key={sib.id}
                                type="button"
                                onClick={() => onSelectModelId(sib.id)}
                                className="px-2.5 py-1.5 rounded-lg border text-xs cursor-pointer transition-colors hover:bg-[var(--bg-hover)]"
                                style={{
                                  backgroundColor: 'var(--bg-surface)',
                                  borderColor: 'var(--border-subtle)',
                                }}
                              >
                                <span
                                  className="font-mono-tech font-medium"
                                  style={{ color: 'var(--text-primary)' }}
                                >
                                  {sib.modelCode}
                                </span>
                                <span className="ml-1.5 text-[11px]" style={{ color: 'var(--text-muted)' }}>
                                  {sib.variantLabel}
                                </span>
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </article>
                );
              })()
            : null}
        </div>
      </div>

      {lightboxOpen && selectedModel && (
        <ImageLightbox
          title={selectedModel.modelCode}
          subtitle={`${selectedModel.brandName} · ${selectedModel.seriesName}`}
          imageUrl={selectedModel.imageUrl || selectedModelParent?.productImage}
          iecImageUrl={selectedModelParent?.iecSymbolImage}
          wiringImageUrl={selectedModelParent?.wiringImage}
          preset={selectedModelParent?.visualPreset}
          initialMode={visualMode}
          attribution={
            selectedModel.imageUrl
              ? selectedModel.imageAttribution
              : selectedModelParent?.imageAttribution
                ? `Ảnh tham khảo chung (${selectedModelParent.name})`
                : undefined
          }
          sourceUrl={
            selectedModel.imageUrl
              ? selectedModel.imageSourceUrl
              : selectedModelParent?.imageSourceUrl
          }
          onClose={() => setLightboxOpen(false)}
        />
      )}
    </div>
  );
}
