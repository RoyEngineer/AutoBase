import { useState, useEffect } from 'react';
import {
  X,
  Edit3,
  Trash2,
  GitCompareArrows,
  FileText,
  ExternalLink,
  CheckCircle2,
  AlertTriangle,
  ThumbsUp,
  ThumbsDown,
  Wrench,
  ImagePlus,
  Cable,
  Cpu,
  Zap,
  MapPin,
  Shield,
  Layers,
  Globe2,
  Camera,
  Star,
} from 'lucide-react';
import type { Device, MasteryLevel } from '../types/gallery';
import {
  CATEGORY_MAP,
  LOCATION_LABELS,
  MASTERY_META,
  REGION_META,
} from '../constants/taxonomy';
import { DeviceIllustration } from './visuals/DeviceIllustration';
import { IecSymbolSvg } from './visuals/IecSymbolSvg';
import { WiringDiagramSvg } from './visuals/WiringDiagramSvg';
import { StudioImage } from './StudioImage';
import { ImageLightbox } from './ImageLightbox';

type VisualTab = 'product' | 'field' | 'iec' | 'wiring';

interface DeviceDetailModalProps {
  device: Device;
  allDevices?: Device[];
  inCompare: boolean;
  onClose: () => void;
  onSelectRelated?: (deviceId: string) => void;
  onToggleBookmark?: (deviceId: string) => void;
  onEdit: (device: Device) => void;
  onDelete: (deviceId: string) => void;
  onToggleCompare: (deviceId: string) => void;
  onChangeMastery: (deviceId: string, mastery: MasteryLevel) => void;
}

export function DeviceDetailModal({
  device,
  allDevices = [],
  inCompare,
  onClose,
  onSelectRelated,
  onToggleBookmark,
  onEdit,
  onDelete,
  onToggleCompare,
  onChangeMastery,
}: DeviceDetailModalProps) {
  const [visualTab, setVisualTab] = useState<VisualTab>('product');
  const [preferSvg, setPreferSvg] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const cat = CATEGORY_MAP[device.category];

  useEffect(() => {
    setPreferSvg(false);
    setLightboxOpen(false);
  }, [device.id]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !lightboxOpen) onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose, lightboxOpen]);

  const visualTabs: { id: VisualTab; label: string; icon: typeof Cpu }[] = [
    { id: 'product', label: 'Thiết bị', icon: Cpu },
    { id: 'field', label: 'Lắp đặt thực tế', icon: ImagePlus },
    { id: 'iec', label: 'Ký hiệu IEC', icon: Layers },
    { id: 'wiring', label: 'Đấu dây nhanh', icon: Cable },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-5 bg-black/40 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="w-full max-w-5xl max-h-[92vh] rounded-2xl border flex flex-col overflow-hidden"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-subtle)',
          boxShadow: 'var(--shadow-modal)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          className="px-6 py-4 border-b flex items-start justify-between gap-4 shrink-0"
          style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
        >
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs mb-1" style={{ color: 'var(--text-muted)' }}>
              {device.dexNumber !== undefined && (
                <span className="font-mono-tech font-medium">
                  #{String(device.dexNumber).padStart(3, '0')}
                </span>
              )}
              <span className="font-mono-tech">{device.code}</span>
              {device.nfpaCode && <span>· NFPA {device.nfpaCode}</span>}
              <span>· {cat.label}</span>
              <span className="flex items-center gap-1">
                · <MapPin className="w-3 h-3" /> {LOCATION_LABELS[device.location]}
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-semibold tracking-tight leading-tight">{device.name}</h2>
            <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
              {device.englishName}
            </p>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {onToggleBookmark && (
              <button
                type="button"
                onClick={() => onToggleBookmark(device.id)}
                className="p-1.5 rounded-lg border cursor-pointer"
                style={{
                  backgroundColor: device.bookmarked ? 'var(--accent-amber-soft)' : 'var(--bg-surface)',
                  borderColor: device.bookmarked ? 'var(--accent-amber)' : 'var(--border-subtle)',
                  color: device.bookmarked ? 'var(--accent-amber)' : 'var(--text-muted)',
                }}
                title={device.bookmarked ? 'Bỏ ghim' : 'Ghim thiết bị'}
              >
                <Star className="w-4 h-4" fill={device.bookmarked ? 'currentColor' : 'none'} />
              </button>
            )}
            <button
              type="button"
              onClick={() => onToggleCompare(device.id)}
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium cursor-pointer"
              style={{
                backgroundColor: inCompare ? 'var(--accent-primary-soft)' : 'var(--bg-surface)',
                borderColor: inCompare ? 'var(--accent-primary)' : 'var(--border-subtle)',
                color: inCompare ? 'var(--accent-primary)' : 'var(--text-secondary)',
              }}
            >
              <GitCompareArrows className="w-3.5 h-3.5" />
              {inCompare ? 'Bỏ so sánh' : 'So sánh'}
            </button>
            <button
              type="button"
              onClick={() => onEdit(device)}
              className="flex items-center gap-1 px-3 py-1.5 rounded-lg border text-xs font-medium cursor-pointer"
              style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}
            >
              <Edit3 className="w-3.5 h-3.5" />
              Sửa
            </button>
            <button
              type="button"
              onClick={() => setConfirmDelete(true)}
              className="p-1.5 rounded-lg border cursor-pointer"
              style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', color: 'var(--accent-rose)' }}
              title="Xóa thiết bị"
            >
              <Trash2 className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-lg border cursor-pointer ml-1"
              style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', color: 'var(--text-secondary)' }}
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Delete confirmation */}
        {confirmDelete && (
          <div
            className="px-5 py-2.5 border-b flex flex-wrap items-center justify-between gap-2 text-xs shrink-0"
            style={{ backgroundColor: 'var(--accent-rose-soft)', borderColor: 'var(--accent-rose)' }}
          >
            <span className="font-medium" style={{ color: 'var(--accent-rose)' }}>
              Bạn chắc chắn muốn xóa &ldquo;{device.name}&rdquo;?
            </span>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setConfirmDelete(false)}
                className="px-2.5 py-1 rounded border cursor-pointer"
                style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
              >
                Hủy
              </button>
              <button
                type="button"
                onClick={() => onDelete(device.id)}
                className="px-2.5 py-1 rounded font-semibold cursor-pointer text-white"
                style={{ backgroundColor: 'var(--accent-rose)' }}
              >
                Xóa vĩnh viễn
              </button>
            </div>
          </div>
        )}

        {/* Scrollable Body */}
        <div className="overflow-y-auto p-5 space-y-6 flex-1">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* Visual Viewer */}
            <div className="lg:col-span-7 space-y-2">
              <div
                className="flex items-center gap-1 p-1 rounded-xl border overflow-x-auto"
                style={{ backgroundColor: 'var(--bg-inset)', borderColor: 'var(--border-subtle)' }}
              >
                {visualTabs.map((tab) => {
                  const Icon = tab.icon;
                  const active = visualTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setVisualTab(tab.id)}
                      className="flex-1 min-w-fit flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer"
                      style={{
                        backgroundColor: active ? 'var(--bg-surface)' : 'transparent',
                        color: active ? 'var(--accent-primary)' : 'var(--text-secondary)',
                        border: active ? '1px solid var(--border-strong)' : '1px solid transparent',
                      }}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <div
                className="relative h-64 sm:h-72 rounded-xl border bg-tech-grid-major p-4 flex items-center justify-center overflow-hidden"
                style={{ borderColor: 'var(--border-subtle)' }}
              >
                {visualTab === 'product' && (
                  <>
                    {device.productImage && !preferSvg ? (
                      <StudioImage
                        src={device.productImage}
                        alt={device.name}
                        fallbackPreset={device.visualPreset}
                        zoomable
                        onZoom={() => setLightboxOpen(true)}
                        className="w-full h-full"
                      />
                    ) : (
                      <div
                        onClick={() => setLightboxOpen(true)}
                        className="w-full h-full flex items-center justify-center cursor-zoom-in"
                      >
                        <DeviceIllustration preset={device.visualPreset} className="w-full h-full max-w-[320px]" />
                      </div>
                    )}

                    {device.productImage && (
                      <button
                        type="button"
                        onClick={() => setPreferSvg((v) => !v)}
                        className="absolute top-2.5 right-2.5 px-2.5 py-1 rounded-lg border text-[11px] font-medium flex items-center gap-1 cursor-pointer backdrop-blur-sm"
                        style={{
                          backgroundColor: 'var(--bg-surface)',
                          borderColor: 'var(--border-strong)',
                          color: 'var(--text-primary)',
                        }}
                      >
                        <Camera className="w-3.5 h-3.5" style={{ color: 'var(--accent-primary)' }} />
                        {preferSvg ? 'Xem ảnh thật' : 'Xem minh họa SVG'}
                      </button>
                    )}
                  </>
                )}

                {visualTab === 'field' &&
                  (device.fieldImage ? (
                    <img src={device.fieldImage} alt={device.name} className="max-h-full max-w-full object-contain rounded-lg" />
                  ) : (
                    <div className="text-center max-w-xs space-y-2">
                      <ImagePlus className="w-10 h-10 mx-auto" style={{ color: 'var(--text-muted)' }} />
                      <p className="text-sm font-medium">Chưa có ảnh lắp đặt thực tế</p>
                      <button
                        type="button"
                        onClick={() => onEdit(device)}
                        className="mt-1 px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer"
                        style={{ backgroundColor: 'var(--btn-primary-bg)', color: 'var(--btn-primary-text)' }}
                      >
                        Thêm ảnh thực tế
                      </button>
                    </div>
                  ))}

                {visualTab === 'iec' && (
                  <div
                    onClick={() => setLightboxOpen(true)}
                    className="w-full h-full flex items-center justify-center cursor-zoom-in"
                  >
                    {device.iecSymbolImage ? (
                      <img src={device.iecSymbolImage} alt="IEC" className="max-h-full max-w-full object-contain rounded-lg" />
                    ) : (
                      <IecSymbolSvg preset={device.visualPreset} className="w-full h-full max-w-[280px]" />
                    )}
                  </div>
                )}

                {visualTab === 'wiring' && (
                  <div
                    onClick={() => setLightboxOpen(true)}
                    className="w-full h-full flex items-center justify-center cursor-zoom-in"
                  >
                    {device.wiringImage ? (
                      <img src={device.wiringImage} alt="Wiring" className="max-h-full max-w-full object-contain rounded-lg" />
                    ) : (
                      <WiringDiagramSvg preset={device.visualPreset} className="w-full h-full max-w-[440px]" />
                    )}
                  </div>
                )}
              </div>

              {/* Wikimedia / License Attribution */}
              {visualTab === 'product' && device.productImage && !preferSvg && device.imageAttribution && (
                <div className="flex items-center justify-between gap-2 text-[10px] px-1" style={{ color: 'var(--text-muted)' }}>
                  <span className="truncate">Nguồn ảnh: {device.imageAttribution}</span>
                  {device.imageSourceUrl && (
                    <a
                      href={device.imageSourceUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-0.5 hover:underline shrink-0"
                      style={{ color: 'var(--accent-primary)' }}
                    >
                      Wikimedia <ExternalLink className="w-2.5 h-2.5" />
                    </a>
                  )}
                </div>
              )}
            </div>

            {/* Right Quick Info */}
            <div className="lg:col-span-5 flex flex-col gap-3.5">
              <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                {device.summary}
              </p>

              <div className="rounded-xl border divide-y text-xs" style={{ backgroundColor: 'var(--bg-inset)', borderColor: 'var(--border-subtle)' }}>
                <div className="p-2.5 flex items-center justify-between gap-3">
                  <span className="flex items-center gap-1.5" style={{ color: 'var(--text-muted)' }}>
                    <Zap className="w-3.5 h-3.5" /> Điện áp
                  </span>
                  <span className="font-mono-tech font-medium text-right" style={{ color: 'var(--accent-amber)' }}>
                    {device.voltages.join(' · ') || '—'}
                  </span>
                </div>
                <div className="p-2.5 flex items-center justify-between gap-3">
                  <span className="flex items-center gap-1.5" style={{ color: 'var(--text-muted)' }}>
                    <Shield className="w-3.5 h-3.5" /> Cấp bảo vệ
                  </span>
                  <span className="font-mono-tech font-medium">{device.ipRating || '—'}</span>
                </div>
                <div className="p-2.5 flex items-center justify-between gap-3">
                  <span className="flex items-center gap-1.5" style={{ color: 'var(--text-muted)' }}>
                    <Layers className="w-3.5 h-3.5" /> Lắp đặt
                  </span>
                  <span className="text-right font-medium">{device.mounting || '—'}</span>
                </div>
              </div>

              {/* Signals */}
              <div className="flex flex-wrap gap-1.5">
                {device.signals.map((sig) => (
                  <span
                    key={sig}
                    className="font-mono-tech text-[10px] px-2 py-0.5 rounded border"
                    style={{
                      backgroundColor: 'var(--accent-primary-soft)',
                      borderColor: 'rgba(34,211,238,0.35)',
                      color: 'var(--accent-primary)',
                    }}
                  >
                    {sig}
                  </span>
                ))}
              </div>

              {/* Standards */}
              {device.standards && device.standards.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {device.standards.map((std) => (
                    <span
                      key={std}
                      className="font-mono-tech text-[10px] px-2 py-0.5 rounded border"
                      style={{
                        backgroundColor: 'var(--accent-emerald-soft)',
                        borderColor: 'rgba(16,185,129,0.35)',
                        color: 'var(--accent-emerald)',
                      }}
                    >
                      {std}
                    </span>
                  ))}
                </div>
              )}

              {/* Mastery */}
              <div className="grid grid-cols-3 gap-1.5">
                {(['new', 'learning', 'mastered'] as MasteryLevel[]).map((level) => {
                  const meta = MASTERY_META[level];
                  const active = device.mastery === level;
                  return (
                    <button
                      key={level}
                      type="button"
                      onClick={() => onChangeMastery(device.id, level)}
                      className="px-2 py-1.5 rounded-lg border text-[11px] font-medium cursor-pointer"
                      style={{
                        backgroundColor: active ? meta.softBg : 'var(--bg-inset)',
                        borderColor: active ? meta.color : 'var(--border-subtle)',
                        color: active ? meta.color : 'var(--text-secondary)',
                      }}
                    >
                      {meta.label}
                    </button>
                  );
                })}
              </div>

              {device.datasheetUrl && (
                <a
                  href={device.datasheetUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-lg text-xs font-medium"
                  style={{
                    backgroundColor: 'var(--btn-primary-bg)',
                    color: 'var(--btn-primary-text)',
                  }}
                >
                  <span className="flex items-center gap-2 truncate">
                    <FileText className="w-4 h-4 shrink-0" />
                    <span className="truncate">{device.datasheetName || 'Mở Datasheet PDF'}</span>
                  </span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                </a>
              )}
            </div>
          </div>

          {/* Reference Links / Datasheets Bar */}
          {(device.referenceLinks?.length || 0) > 0 && (
            <section className="rounded-xl p-4 border space-y-2.5" style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}>
              <h3 className="text-xs uppercase tracking-wide font-semibold flex items-center gap-1.5" style={{ color: 'var(--text-muted)' }}>
                <FileText className="w-3.5 h-3.5" />
                Datasheet &amp; Tài liệu tham khảo ({device.referenceLinks!.length})
              </h3>
              <div className="flex flex-wrap gap-2">
                {device.referenceLinks!.map((link, idx) => (
                  <a
                    key={`${link.url}-${idx}`}
                    href={link.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors hover:bg-[var(--bg-hover)]"
                    style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}
                  >
                    {link.kind === 'wiki' ? <Globe2 className="w-3.5 h-3.5" style={{ color: 'var(--text-muted)' }} /> : <FileText className="w-3.5 h-3.5" style={{ color: 'var(--text-muted)' }} />}
                    {link.label}
                    <ExternalLink className="w-3 h-3" style={{ color: 'var(--text-muted)' }} />
                  </a>
                ))}
              </div>
            </section>
          )}

          {/* Global Flagship Series Table */}
          {device.series && device.series.length > 0 && (
            <section className="rounded-xl border overflow-hidden" style={{ borderColor: 'var(--border-subtle)' }}>
              <div
                className="px-4 py-2.5 border-b flex items-center gap-2"
                style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}
              >
                <Globe2 className="w-4 h-4" style={{ color: 'var(--text-muted)' }} />
                <h3 className="text-xs uppercase tracking-wide font-semibold" style={{ color: 'var(--text-muted)' }}>
                  Dòng sản phẩm tiêu biểu toàn cầu ({device.series.length} series)
                </h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse min-w-[640px]">
                  <thead>
                    <tr style={{ backgroundColor: 'var(--bg-inset)', color: 'var(--text-muted)' }}>
                      <th className="py-2 px-4 border-b font-semibold" style={{ borderColor: 'var(--border-subtle)' }}>Hãng / Khu vực</th>
                      <th className="py-2 px-4 border-b font-semibold" style={{ borderColor: 'var(--border-subtle)' }}>Dòng sản phẩm</th>
                      <th className="py-2 px-4 border-b font-semibold" style={{ borderColor: 'var(--border-subtle)' }}>Mã mẫu</th>
                      <th className="py-2 px-4 border-b font-semibold" style={{ borderColor: 'var(--border-subtle)' }}>Điểm mạnh / Thông số</th>
                      <th className="py-2 px-4 border-b font-semibold text-right" style={{ borderColor: 'var(--border-subtle)' }}>Catalog</th>
                    </tr>
                  </thead>
                  <tbody>
                    {device.series.map((s) => {
                      const rm = REGION_META[s.region];
                      return (
                        <tr key={s.id} className="border-b last:border-b-0" style={{ borderColor: 'var(--border-subtle)' }}>
                          <td className="py-2.5 px-4">
                            <div className="font-semibold">{s.brandName}</div>
                            <span className="font-mono-tech text-[10px]" style={{ color: rm.color }}>
                              {rm.shortLabel} · {s.country}
                            </span>
                          </td>
                          <td className="py-2.5 px-4 font-medium">{s.seriesName}</td>
                          <td className="py-2.5 px-4 font-mono-tech text-[11px]" style={{ color: 'var(--accent-amber)' }}>
                            {s.sampleOrderCode}
                          </td>
                          <td className="py-2.5 px-4" style={{ color: 'var(--text-secondary)' }}>
                            {s.keySpecs}
                          </td>
                          <td className="py-2.5 px-4 text-right">
                            <a
                              href={s.officialUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1 px-2 py-1 rounded border font-medium"
                              style={{ borderColor: 'var(--border-strong)', color: 'var(--accent-primary)' }}
                            >
                              Mở <ExternalLink className="w-3 h-3" />
                            </a>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {/* Working Principle & Applications */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <section className="rounded-xl p-4 border" style={{ backgroundColor: 'var(--bg-inset)', borderColor: 'var(--border-subtle)' }}>
              <h3 className="text-xs uppercase tracking-wider font-semibold mb-2" style={{ color: 'var(--accent-primary)' }}>
                Nguyên lý hoạt động
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                {device.workingPrinciple || 'Chưa cập nhật.'}
              </p>
            </section>

            <section className="rounded-xl p-4 border" style={{ backgroundColor: 'var(--bg-inset)', borderColor: 'var(--border-subtle)' }}>
              <h3 className="text-xs uppercase tracking-wider font-semibold mb-2" style={{ color: 'var(--accent-emerald)' }}>
                Ứng dụng điển hình
              </h3>
              <ul className="space-y-1.5 text-sm" style={{ color: 'var(--text-secondary)' }}>
                {device.applications.map((app, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--accent-emerald)' }} />
                    <span>{app}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* Selection Specs & Wiring Notes */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <section className="rounded-xl p-4 border" style={{ backgroundColor: 'var(--bg-inset)', borderColor: 'var(--border-subtle)' }}>
              <h3 className="text-xs uppercase tracking-wider font-semibold mb-3" style={{ color: 'var(--accent-amber)' }}>
                Thông số chọn thiết bị
              </h3>
              <div className="divide-y text-sm" style={{ borderColor: 'var(--border-subtle)' }}>
                {device.selectionSpecs.map((spec, i) => (
                  <div key={i} className="py-2 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-4">
                    <span className="font-medium shrink-0" style={{ color: 'var(--text-muted)' }}>
                      {spec.label}
                    </span>
                    <span className="sm:text-right">{spec.value}</span>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-xl p-4 border" style={{ backgroundColor: 'var(--bg-inset)', borderColor: 'var(--border-subtle)' }}>
              <h3 className="text-xs uppercase tracking-wider font-semibold mb-3 flex items-center gap-1.5" style={{ color: 'var(--accent-primary)' }}>
                <Cable className="w-4 h-4" />
                Lưu ý đấu dây sống còn
              </h3>
              <ul className="space-y-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
                {device.wiringNotes.map((note, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="font-mono-tech text-[10px] font-bold px-1.5 py-0.5 rounded mt-0.5 shrink-0" style={{ backgroundColor: 'var(--accent-primary-soft)', color: 'var(--accent-primary)' }}>
                      0{i + 1}
                    </span>
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* Pros & Cons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <section className="rounded-xl p-4 border" style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}>
              <h3 className="text-xs uppercase tracking-wide font-semibold mb-2 flex items-center gap-1.5" style={{ color: 'var(--accent-emerald)' }}>
                <ThumbsUp className="w-3.5 h-3.5" /> Ưu điểm
              </h3>
              <ul className="space-y-1 text-sm" style={{ color: 'var(--text-secondary)' }}>{device.pros.map((p, i) => <li key={i}>• {p}</li>)}</ul>
            </section>
            <section className="rounded-xl p-4 border" style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}>
              <h3 className="text-xs uppercase tracking-wide font-semibold mb-2 flex items-center gap-1.5" style={{ color: 'var(--accent-rose)' }}>
                <ThumbsDown className="w-3.5 h-3.5" /> Nhược điểm / Giới hạn
              </h3>
              <ul className="space-y-1 text-sm" style={{ color: 'var(--text-secondary)' }}>{device.cons.map((c, i) => <li key={i}>• {c}</li>)}</ul>
            </section>
          </div>

          {/* Troubleshooting */}
          {device.troubleshooting.length > 0 && (
            <section className="rounded-xl border overflow-hidden" style={{ borderColor: 'var(--border-subtle)' }}>
              <div className="px-4 py-2.5 border-b flex items-center gap-2" style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}>
                <Wrench className="w-4 h-4" style={{ color: 'var(--accent-amber)' }} />
                <h3 className="text-xs uppercase tracking-wider font-semibold">Chẩn đoán lỗi thực tế</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs sm:text-sm border-collapse">
                  <thead>
                    <tr style={{ backgroundColor: 'var(--bg-inset)', color: 'var(--text-muted)' }}>
                      <th className="py-2 px-4 font-semibold border-b" style={{ borderColor: 'var(--border-subtle)' }}>Hiện tượng</th>
                      <th className="py-2 px-4 font-semibold border-b" style={{ borderColor: 'var(--border-subtle)' }}>Nguyên nhân</th>
                      <th className="py-2 px-4 font-semibold border-b" style={{ borderColor: 'var(--border-subtle)' }}>Cách kiểm tra</th>
                    </tr>
                  </thead>
                  <tbody>
                    {device.troubleshooting.map((row, i) => (
                      <tr key={i} className="border-b last:border-b-0" style={{ borderColor: 'var(--border-subtle)' }}>
                        <td className="py-2.5 px-4 font-medium align-top">
                          <span className="inline-flex items-start gap-1.5">
                            <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5" style={{ color: 'var(--accent-amber)' }} />
                            {row.symptom}
                          </span>
                        </td>
                        <td className="py-2.5 px-4 align-top" style={{ color: 'var(--text-secondary)' }}>{row.cause}</td>
                        <td className="py-2.5 px-4 align-top font-mono-tech text-xs" style={{ color: 'var(--accent-primary-text)' }}>{row.check}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {/* Related Ecosystem Devices */}
          {device.relatedDeviceIds && device.relatedDeviceIds.length > 0 && onSelectRelated && allDevices.length > 0 && (
            <section className="pt-2 border-t space-y-2.5" style={{ borderColor: 'var(--border-subtle)' }}>
              <h3 className="text-xs uppercase tracking-wider font-bold" style={{ color: 'var(--text-muted)' }}>
                Hệ sinh thái &amp; Thiết bị liên quan
              </h3>
              <div className="flex flex-wrap gap-2">
                {device.relatedDeviceIds.map((rid) => {
                  const rel = allDevices.find((x) => x.id === rid);
                  if (!rel) return null;
                  return (
                    <button
                      key={rid}
                      type="button"
                      onClick={() => onSelectRelated(rel.id)}
                      className="inline-flex items-center gap-2 pl-1.5 pr-3 py-1 rounded-xl border text-xs cursor-pointer hover:border-cyan-400"
                      style={{ backgroundColor: 'var(--bg-inset)', borderColor: 'var(--border-strong)' }}
                    >
                      <span className="w-7 h-6 rounded bg-tech-grid p-0.5 flex items-center justify-center overflow-hidden">
                        {rel.productImage ? (
                          <img src={rel.productImage} alt={rel.name} className="max-h-full max-w-full object-contain" />
                        ) : (
                          <DeviceIllustration preset={rel.visualPreset} className="w-full h-full" />
                        )}
                      </span>
                      {rel.dexNumber !== undefined && (
                        <span className="font-mono-tech text-[10px]" style={{ color: 'var(--accent-primary)' }}>
                          #{String(rel.dexNumber).padStart(3, '0')}
                        </span>
                      )}
                      <span className="font-medium">{rel.name}</span>
                    </button>
                  );
                })}
              </div>
            </section>
          )}
        </div>
      </div>

      {lightboxOpen && (
        <ImageLightbox
          title={device.name}
          subtitle={`${device.code}${device.nfpaCode ? ` / ${device.nfpaCode}` : ''}`}
          imageUrl={device.productImage}
          iecImageUrl={device.iecSymbolImage}
          wiringImageUrl={device.wiringImage}
          preset={device.visualPreset}
          initialMode={
            visualTab === 'iec'
              ? 'iec'
              : visualTab === 'wiring'
                ? 'wiring'
                : preferSvg
                  ? 'svg'
                  : 'photo'
          }
          attribution={device.imageAttribution}
          sourceUrl={device.imageSourceUrl}
          onClose={() => setLightboxOpen(false)}
        />
      )}
    </div>
  );
}
