import { useState } from 'react';
import { ArrowLeftRight, Sparkles, Eye } from 'lucide-react';
import type { Device } from '../types/gallery';
import {
  CATEGORY_MAP,
  COMPARE_PRESETS,
  LOCATION_LABELS,
} from '../constants/taxonomy';
import { StudioImage } from './StudioImage';
import { ImageLightbox } from './ImageLightbox';
import { IecSymbolSvg } from './visuals/IecSymbolSvg';

interface CompareViewProps {
  devices: Device[];
  leftId: string;
  rightId: string;
  onChangePair: (leftId: string, rightId: string) => void;
  onOpenDevice: (device: Device) => void;
}

export function CompareView({
  devices,
  leftId,
  rightId,
  onChangePair,
  onOpenDevice,
}: CompareViewProps) {
  const [onlyDiff, setOnlyDiff] = useState(false);
  const [lightboxDevice, setLightboxDevice] = useState<Device | null>(null);

  const left = devices.find((d) => d.id === leftId) || devices[0];
  const right =
    devices.find((d) => d.id === rightId && d.id !== left?.id) ||
    devices.find((d) => d.id !== left?.id) ||
    devices[0];

  if (!left || !right) {
    return (
      <div className="rounded-xl p-12 text-center border" style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}>
        Cần ít nhất 2 thiết bị để so sánh.
      </div>
    );
  }

  const rows: {
    label: string;
    leftVal: string;
    rightVal: string;
    mono?: boolean;
    diffHighlight?: boolean;
  }[] = [
    { label: 'Nhóm lĩnh vực', leftVal: CATEGORY_MAP[left.category].label, rightVal: CATEGORY_MAP[right.category].label, diffHighlight: true },
    { label: 'Mã IEC / NFPA', leftVal: `${left.code}${left.nfpaCode ? `  |  ${left.nfpaCode}` : ''}`, rightVal: `${right.code}${right.nfpaCode ? `  |  ${right.nfpaCode}` : ''}`, mono: true, diffHighlight: true },
    { label: 'Vị trí lắp đặt', leftVal: LOCATION_LABELS[left.location], rightVal: LOCATION_LABELS[right.location], diffHighlight: true },
    { label: 'Điện áp làm việc', leftVal: left.voltages.join(', ') || '—', rightVal: right.voltages.join(', ') || '—', mono: true, diffHighlight: true },
    { label: 'Tín hiệu & Giao thức', leftVal: left.signals.join(', ') || '—', rightVal: right.signals.join(', ') || '—', mono: true, diffHighlight: true },
    { label: 'Tiêu chuẩn quốc tế', leftVal: (left.standards || []).join(', ') || '—', rightVal: (right.standards || []).join(', ') || '—', mono: true, diffHighlight: true },
    { label: 'Cấp bảo vệ (IP)', leftVal: left.ipRating || '—', rightVal: right.ipRating || '—', mono: true, diffHighlight: true },
    { label: 'Kiểu gá lắp', leftVal: left.mounting || '—', rightVal: right.mounting || '—', diffHighlight: true },
    { label: 'Nguyên lý hoạt động', leftVal: left.workingPrinciple, rightVal: right.workingPrinciple },
    { label: 'Ưu điểm nổi bật', leftVal: left.pros.map((p) => `• ${p}`).join('\n'), rightVal: right.pros.map((p) => `• ${p}`).join('\n') },
    { label: 'Nhược điểm / Giới hạn', leftVal: left.cons.map((c) => `• ${c}`).join('\n'), rightVal: right.cons.map((c) => `• ${c}`).join('\n') },
    { label: 'Tiêu chí chọn nhanh', leftVal: left.selectionSpecs.map((s) => `• ${s.label}: ${s.value}`).join('\n'), rightVal: right.selectionSpecs.map((s) => `• ${s.label}: ${s.value}`).join('\n') },
    { label: 'Lưu ý đấu dây', leftVal: left.wiringNotes.map((w) => `• ${w}`).join('\n'), rightVal: right.wiringNotes.map((w) => `• ${w}`).join('\n') },
    {
      label: 'Dòng SP tiêu biểu toàn cầu',
      leftVal: (left.series || []).map((s) => `• ${s.brandName}: ${s.seriesName} (${s.sampleOrderCode})`).join('\n') || left.brands.join(', '),
      rightVal: (right.series || []).map((s) => `• ${s.brandName}: ${s.seriesName} (${s.sampleOrderCode})`).join('\n') || right.brands.join(', '),
      mono: true,
    },
  ];

  const availablePresets = COMPARE_PRESETS.filter(
    (p) => devices.some((d) => d.id === p.leftId) && devices.some((d) => d.id === p.rightId),
  );
  const diffRowsCount = rows.filter(
    (r) => r.diffHighlight && r.leftVal.trim().toLowerCase() !== r.rightVal.trim().toLowerCase(),
  ).length;
  const visibleRows = onlyDiff
    ? rows.filter((r) => !r.diffHighlight || r.leftVal.trim().toLowerCase() !== r.rightVal.trim().toLowerCase())
    : rows;

  return (
    <div className="space-y-5">
      {availablePresets.length > 0 && (
        <div className="rounded-xl p-4 border space-y-2.5" style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>
            <Sparkles className="w-3.5 h-3.5" />
            Gợi ý so sánh phổ biến
          </div>
          <div className="flex flex-wrap gap-1.5">
            {availablePresets.map((preset) => {
              const active =
                (left.id === preset.leftId && right.id === preset.rightId) ||
                (left.id === preset.rightId && right.id === preset.leftId);
              return (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => onChangePair(preset.leftId, preset.rightId)}
                  title={preset.hint}
                  className="px-3 py-1.5 rounded-full border text-xs font-medium cursor-pointer transition-colors"
                  style={{
                    backgroundColor: active ? 'var(--btn-primary-bg)' : 'var(--bg-surface)',
                    borderColor: active ? 'var(--btn-primary-bg)' : 'var(--border-subtle)',
                    color: active ? 'var(--btn-primary-text)' : 'var(--text-secondary)',
                  }}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] items-center gap-3">
        <div className="rounded-xl p-3 border" style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}>
          <label className="text-[11px] font-medium block mb-1.5" style={{ color: 'var(--text-muted)' }}>
            Thiết bị A
          </label>
          <select
            value={left.id}
            onChange={(e) => onChangePair(e.target.value, right.id)}
            className="w-full px-3 py-2 rounded-lg border text-sm font-medium cursor-pointer"
            style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}
          >
            {devices.map((d) => (
              <option key={d.id} value={d.id}>{d.name} ({d.code})</option>
            ))}
          </select>
        </div>

        <button
          type="button"
          onClick={() => onChangePair(right.id, left.id)}
          className="mx-auto p-2.5 rounded-lg border cursor-pointer hover:bg-[var(--bg-hover)]"
          style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}
          title="Đổi A ⇄ B"
        >
          <ArrowLeftRight className="w-4 h-4" />
        </button>

        <div className="rounded-xl p-3 border" style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}>
          <label className="text-[11px] font-medium block mb-1.5" style={{ color: 'var(--text-muted)' }}>
            Thiết bị B
          </label>
          <select
            value={right.id}
            onChange={(e) => onChangePair(left.id, e.target.value)}
            className="w-full px-3 py-2 rounded-lg border text-sm font-medium cursor-pointer"
            style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}
          >
            {devices.map((d) => (
              <option key={d.id} value={d.id}>{d.name} ({d.code})</option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[
          { device: left, badge: 'A' },
          { device: right, badge: 'B' },
        ].map(({ device, badge }) => (
          <div key={device.id} className="rounded-xl border overflow-hidden" style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', boxShadow: 'var(--shadow-card)' }}>
            <div className="h-44 p-4 flex items-center justify-around gap-3 border-b" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-subtle)' }}>
              <div className="flex-1 h-full flex items-center justify-center">
                <StudioImage
                  src={device.productImage}
                  alt={device.name}
                  fallbackPreset={device.visualPreset}
                  zoomable
                  onZoom={() => setLightboxDevice(device)}
                  className="w-full h-full"
                />
              </div>
              <div className="w-24 h-20 rounded-lg border p-2 flex items-center justify-center shrink-0" style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}>
                {device.iecSymbolImage ? (
                  <img src={device.iecSymbolImage} alt="IEC" className="max-h-full max-w-full object-contain" />
                ) : (
                  <IecSymbolSvg preset={device.visualPreset} />
                )}
              </div>
            </div>
            <div className="p-4 flex items-center justify-between gap-2">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-mono-tech text-[10px] font-semibold px-1.5 py-0.5 rounded" style={{ backgroundColor: 'var(--btn-primary-bg)', color: 'var(--btn-primary-text)' }}>{badge}</span>
                  <h3 className="text-base font-semibold truncate">{device.name}</h3>
                </div>
                <p className="text-xs truncate mt-0.5" style={{ color: 'var(--text-muted)' }}>{device.englishName}</p>
              </div>
              <button
                type="button"
                onClick={() => onOpenDevice(device)}
                className="px-2.5 py-1.5 rounded-lg border text-xs font-medium flex items-center gap-1 cursor-pointer shrink-0 hover:bg-[var(--bg-hover)]"
                style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}
              >
                <Eye className="w-3.5 h-3.5" /> Chi tiết
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-xl border overflow-hidden" style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}>
        <div
          className="px-4 py-2.5 border-b flex items-center justify-between gap-2 text-xs"
          style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}
        >
          <span style={{ color: 'var(--text-muted)' }}>
            Phát hiện <strong style={{ color: 'var(--text-primary)' }}>{diffRowsCount}</strong> thông số chính khác nhau
          </span>
          <button
            type="button"
            onClick={() => setOnlyDiff((v) => !v)}
            className="px-2.5 py-1 rounded-md border text-[11px] font-medium cursor-pointer transition-colors"
            style={{
              backgroundColor: onlyDiff ? 'var(--btn-primary-bg)' : 'var(--bg-surface)',
              borderColor: onlyDiff ? 'var(--btn-primary-bg)' : 'var(--border-subtle)',
              color: onlyDiff ? 'var(--btn-primary-text)' : 'var(--text-secondary)',
            }}
          >
            {onlyDiff ? 'Hiện tất cả tiêu chí' : 'Chỉ hiện điểm khác nhau'}
          </button>
        </div>
        {/* Desktop comparison table */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm border-collapse min-w-[640px]">
            <thead>
              <tr style={{ backgroundColor: 'var(--bg-elevated)', borderBottom: '1px solid var(--border-subtle)' }}>
                <th className="py-3 px-4 w-48 font-semibold text-xs" style={{ color: 'var(--text-muted)' }}>Tiêu chí</th>
                <th className="py-3 px-4 font-semibold" style={{ color: 'var(--text-primary)' }}>{left.name}</th>
                <th className="py-3 px-4 font-semibold" style={{ color: 'var(--text-primary)' }}>{right.name}</th>
              </tr>
            </thead>
            <tbody>
              {visibleRows.map((row) => {
                const isDiff = row.diffHighlight && row.leftVal.trim().toLowerCase() !== row.rightVal.trim().toLowerCase();
                return (
                  <tr
                    key={row.label}
                    className="border-b last:border-b-0"
                    style={{
                      borderColor: 'var(--border-subtle)',
                      backgroundColor: isDiff ? 'var(--bg-elevated)' : 'transparent',
                    }}
                  >
                    <td className="py-3 px-4 align-top font-medium text-xs" style={{ color: 'var(--text-muted)' }}>
                      <div className="flex items-center gap-1.5">
                        {isDiff && <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: 'var(--accent-primary)' }} />}
                        {row.label}
                      </div>
                    </td>
                    <td className={`py-3 px-4 align-top whitespace-pre-line leading-relaxed ${row.mono ? 'font-mono-tech text-xs' : ''}`}>{row.leftVal}</td>
                    <td className={`py-3 px-4 align-top whitespace-pre-line leading-relaxed ${row.mono ? 'font-mono-tech text-xs' : ''}`}>{row.rightVal}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Mobile stacked comparison cards (zero horizontal overflow) */}
        <div className="md:hidden divide-y" style={{ borderColor: 'var(--border-subtle)' }}>
          {visibleRows.map((row) => {
            const isDiff = row.diffHighlight && row.leftVal.trim().toLowerCase() !== row.rightVal.trim().toLowerCase();
            return (
              <div
                key={row.label}
                className="p-3.5 space-y-2"
                style={{ backgroundColor: isDiff ? 'var(--bg-elevated)' : 'transparent' }}
              >
                <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>
                  {isDiff && <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: 'var(--accent-primary)' }} />}
                  {row.label}
                </div>
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="min-w-0">
                    <div className="text-[10px] font-semibold mb-0.5 truncate" style={{ color: 'var(--text-muted)' }}>
                      A · {left.name}
                    </div>
                    <div className={`whitespace-pre-line break-words leading-relaxed ${row.mono ? 'font-mono-tech text-[11px]' : ''}`}>
                      {row.leftVal}
                    </div>
                  </div>
                  <div className="min-w-0 border-l pl-3" style={{ borderColor: 'var(--border-subtle)' }}>
                    <div className="text-[10px] font-semibold mb-0.5 truncate" style={{ color: 'var(--text-muted)' }}>
                      B · {right.name}
                    </div>
                    <div className={`whitespace-pre-line break-words leading-relaxed ${row.mono ? 'font-mono-tech text-[11px]' : ''}`}>
                      {row.rightVal}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {lightboxDevice && (
        <ImageLightbox
          title={lightboxDevice.name}
          subtitle={lightboxDevice.code}
          imageUrl={lightboxDevice.productImage}
          iecImageUrl={lightboxDevice.iecSymbolImage}
          wiringImageUrl={lightboxDevice.wiringImage}
          preset={lightboxDevice.visualPreset}
          attribution={lightboxDevice.imageAttribution}
          sourceUrl={lightboxDevice.imageSourceUrl}
          onClose={() => setLightboxDevice(null)}
        />
      )}
    </div>
  );
}
