import { useMemo, useState, useEffect } from 'react';
import {
  Search,
  RotateCcw,
  GitCompareArrows,
  ArrowUpRight,
  ChevronDown,
} from 'lucide-react';
import type {
  Device,
  DeviceCategory,
  DeviceLocation,
  FunctionalRole,
  MasteryLevel,
} from '../types/gallery';
import {
  CATEGORIES,
  CATEGORY_MAP,
  FUNCTIONAL_ROLES,
  MASTERY_META,
  classifyDevice,
} from '../constants/taxonomy';
import { DeviceIllustration } from './visuals/DeviceIllustration';
import { StudioImage } from './StudioImage';
import { buildSearchHaystack, matchesSearch } from '../utils/searchUtils';

interface GalleryViewProps {
  devices: Device[];
  compareIds: string[];
  onToggleCompare: (deviceId: string) => void;
  onSelectDevice: (device: Device) => void;
  onCycleMastery: (deviceId: string) => void;
  onOpenCompareView: () => void;
}

const PAGE_SIZE = 24;

export function GalleryView({
  devices,
  compareIds,
  onToggleCompare,
  onSelectDevice,
  onCycleMastery,
  onOpenCompareView,
}: GalleryViewProps) {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<DeviceCategory | 'all'>('all');
  const [selectedRole, setSelectedRole] = useState<FunctionalRole | 'all'>('all');
  const [selectedSignal, setSelectedSignal] = useState<string>('all');
  const [selectedVoltage, setSelectedVoltage] = useState<string>('all');
  const [selectedLocation, setSelectedLocation] = useState<DeviceLocation | 'all'>('all');
  const [selectedMastery, setSelectedMastery] = useState<MasteryLevel | 'all'>('all');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [search, selectedCategory, selectedRole, selectedSignal, selectedVoltage, selectedLocation, selectedMastery]);

  const allSignals = useMemo(() => {
    const set = new Set<string>();
    devices.forEach((d) => d.signals.forEach((s) => set.add(s)));
    return Array.from(set).sort();
  }, [devices]);

  const allVoltages = useMemo(() => {
    const set = new Set<string>();
    devices.forEach((d) => d.voltages.forEach((v) => set.add(v)));
    return Array.from(set).sort();
  }, [devices]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: devices.length };
    devices.forEach((d) => {
      counts[d.category] = (counts[d.category] || 0) + 1;
    });
    return counts;
  }, [devices]);

  const stats = useMemo(() => {
    const mastered = devices.filter((d) => d.mastery === 'mastered').length;
    const withPhoto = devices.filter((d) => Boolean(d.productImage)).length;
    return { total: devices.length, mastered, withPhoto };
  }, [devices]);

  const searchIndex = useMemo(() => {
    const map = new Map<string, string>();
    for (const d of devices) {
      const seriesText = (d.series || [])
        .map((s) => `${s.brandName} ${s.seriesName} ${s.sampleOrderCode}`)
        .join(' ');
      map.set(
        d.id,
        buildSearchHaystack([
          d.name,
          d.englishName,
          d.code,
          d.nfpaCode,
          d.summary,
          seriesText,
          ...d.brands,
          ...d.tags,
          ...d.signals,
          ...d.voltages,
          ...(d.standards || []),
        ]),
      );
    }
    return map;
  }, [devices]);

  const filteredDevices = useMemo(() => {
    return devices.filter((d) => {
      if (selectedCategory !== 'all' && d.category !== selectedCategory) return false;
      if (selectedRole !== 'all' && !classifyDevice(d).functionalRoles.includes(selectedRole)) {
        return false;
      }
      if (selectedSignal !== 'all' && !d.signals.includes(selectedSignal)) return false;
      if (selectedVoltage !== 'all' && !d.voltages.includes(selectedVoltage)) return false;
      if (selectedLocation !== 'all' && d.location !== selectedLocation && d.location !== 'both') {
        return false;
      }
      if (selectedMastery !== 'all' && d.mastery !== selectedMastery) return false;

      if (search.trim()) {
        const hay = searchIndex.get(d.id) || '';
        if (!matchesSearch(hay, search)) return false;
      }
      return true;
    });
  }, [
    devices,
    searchIndex,
    search,
    selectedCategory,
    selectedRole,
    selectedSignal,
    selectedVoltage,
    selectedLocation,
    selectedMastery,
  ]);

  const visibleDevices = filteredDevices.slice(0, visibleCount);

  const hasFilters =
    search !== '' ||
    selectedCategory !== 'all' ||
    selectedRole !== 'all' ||
    selectedSignal !== 'all' ||
    selectedVoltage !== 'all' ||
    selectedLocation !== 'all' ||
    selectedMastery !== 'all';

  const resetFilters = () => {
    setSearch('');
    setSelectedCategory('all');
    setSelectedRole('all');
    setSelectedSignal('all');
    setSelectedVoltage('all');
    setSelectedLocation('all');
    setSelectedMastery('all');
  };

  return (
    <div className="space-y-6">
      {/* Clean Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-4 border-b" style={{ borderColor: 'var(--border-subtle)' }}>
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">Lưới ảnh Thiết bị</h2>
          <p className="text-sm mt-1" style={{ color: 'var(--text-muted)' }}>
            {stats.total} thiết bị · {stats.withPhoto} ảnh thực tế · {stats.mastered} đã nắm vững
          </p>
        </div>
        {compareIds.length > 0 && (
          <button
            type="button"
            onClick={onOpenCompareView}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium cursor-pointer w-fit"
            style={{ backgroundColor: 'var(--btn-primary-bg)', color: 'var(--btn-primary-text)' }}
          >
            <GitCompareArrows className="w-3.5 h-3.5" />
            So sánh ({compareIds.length}/2)
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* Minimal Search & Filters */}
      <div className="space-y-3">
        <div className="flex flex-col lg:flex-row gap-2.5">
          <div className="relative flex-1 min-w-0">
            <Search
              className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              style={{ color: 'var(--text-muted)' }}
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Tìm tên thiết bị, mã IEC, hãng, thông số..."
              className="w-full h-10 pl-10 pr-3 rounded-lg border text-sm"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-primary)',
              }}
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              value={selectedRole}
              onChange={(e) => setSelectedRole(e.target.value as FunctionalRole | 'all')}
              aria-label="Lọc theo chức năng"
              className="h-10 px-3 rounded-lg border text-xs font-medium cursor-pointer"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-secondary)',
              }}
            >
              <option value="all">Chức năng</option>
              {FUNCTIONAL_ROLES.map((r) => (
                <option key={r.id} value={r.id}>{r.shortLabel}</option>
              ))}
            </select>

            <select
              value={selectedSignal}
              onChange={(e) => setSelectedSignal(e.target.value)}
              aria-label="Lọc theo tín hiệu"
              className="h-10 px-3 rounded-lg border text-xs font-medium cursor-pointer"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-secondary)',
              }}
            >
              <option value="all">Tín hiệu</option>
              {allSignals.map((sig) => (
                <option key={sig} value={sig}>{sig}</option>
              ))}
            </select>

            <select
              value={selectedVoltage}
              onChange={(e) => setSelectedVoltage(e.target.value)}
              aria-label="Lọc theo điện áp"
              className="h-10 px-3 rounded-lg border text-xs font-medium cursor-pointer"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-secondary)',
              }}
            >
              <option value="all">Điện áp</option>
              {allVoltages.map((v) => (
                <option key={v} value={v}>{v}</option>
              ))}
            </select>

            <select
              value={selectedLocation}
              onChange={(e) => setSelectedLocation(e.target.value as DeviceLocation | 'all')}
              aria-label="Lọc theo vị trí"
              className="h-10 px-3 rounded-lg border text-xs font-medium cursor-pointer"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-secondary)',
              }}
            >
              <option value="all">Vị trí</option>
              <option value="cabinet">Trong tủ điện</option>
              <option value="field">Hiện trường</option>
            </select>

            <select
              value={selectedMastery}
              onChange={(e) => setSelectedMastery(e.target.value as MasteryLevel | 'all')}
              aria-label="Lọc theo mức độ nắm vững"
              className="h-10 px-3 rounded-lg border text-xs font-medium cursor-pointer"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-secondary)',
              }}
            >
              <option value="all">Trạng thái</option>
              <option value="new">Mới</option>
              <option value="learning">Đang học</option>
              <option value="mastered">Nắm vững</option>
            </select>

            {hasFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="h-10 px-3 rounded-lg border text-xs font-medium inline-flex items-center gap-1 cursor-pointer"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--text-secondary)',
                }}
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Đặt lại
              </button>
            )}
          </div>
        </div>

        {/* Quiet Monochrome Category Pills */}
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className="px-3 py-1 rounded-full text-xs font-medium cursor-pointer border transition-colors"
            style={{
              backgroundColor: selectedCategory === 'all' ? 'var(--btn-primary-bg)' : 'var(--bg-surface)',
              borderColor: selectedCategory === 'all' ? 'var(--btn-primary-bg)' : 'var(--border-subtle)',
              color: selectedCategory === 'all' ? 'var(--btn-primary-text)' : 'var(--text-secondary)',
            }}
          >
            Tất cả ({categoryCounts.all || 0})
          </button>
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className="px-2.5 py-1 rounded-full text-xs font-medium cursor-pointer border transition-colors"
                style={{
                  backgroundColor: active ? 'var(--btn-primary-bg)' : 'var(--bg-surface)',
                  borderColor: active ? 'var(--btn-primary-bg)' : 'var(--border-subtle)',
                  color: active ? 'var(--btn-primary-text)' : 'var(--text-secondary)',
                }}
              >
                {cat.shortLabel}
              </button>
            );
          })}
        </div>
      </div>

      {/* Results Count */}
      <div className="text-xs" style={{ color: 'var(--text-muted)' }}>
        Hiển thị {visibleDevices.length} / {filteredDevices.length} thiết bị
      </div>

      {/* Minimal Gallery Grid */}
      {filteredDevices.length === 0 ? (
        <div
          className="rounded-xl border border-dashed py-16 px-4 text-center"
          style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-strong)' }}
        >
          <p className="text-sm font-medium">Không tìm thấy thiết bị phù hợp</p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-4 px-4 py-2 rounded-lg text-xs font-medium cursor-pointer"
            style={{ backgroundColor: 'var(--btn-primary-bg)', color: 'var(--btn-primary-text)' }}
          >
            Xóa bộ lọc
          </button>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {visibleDevices.map((device) => {
              const cat = CATEGORY_MAP[device.category];
              const mastery = MASTERY_META[device.mastery];
              const inCompare = compareIds.includes(device.id);

              return (
                <article
                  key={device.id}
                  className="group rounded-xl border overflow-hidden flex flex-col transition-all duration-150"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: inCompare ? 'var(--text-primary)' : 'var(--border-subtle)',
                    boxShadow: 'var(--shadow-card)',
                  }}
                >
                  {/* Clean Studio Photo Stage */}
                  <div
                    onClick={() => onSelectDevice(device)}
                    className="relative h-48 p-4 flex items-center justify-center cursor-pointer overflow-hidden"
                    style={{ backgroundColor: 'var(--bg-canvas)' }}
                  >
                    {device.productImage ? (
                      <StudioImage
                        src={device.productImage}
                        alt={device.name}
                        fallbackPreset={device.visualPreset}
                        className="w-full h-full"
                        imgClassName="group-hover:scale-[1.03]"
                      />
                    ) : (
                      <DeviceIllustration
                        preset={device.visualPreset}
                        className="w-full h-full max-w-[190px] transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    )}

                    {/* Subtle Index Number */}
                    {device.dexNumber !== undefined && (
                      <span
                        className="absolute top-3 left-3 font-mono-tech text-[11px]"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        #{String(device.dexNumber).padStart(3, '0')}
                      </span>
                    )}

                    {/* Quiet Mastery Dot */}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onCycleMastery(device.id);
                      }}
                      className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-full text-[10px] font-medium border flex items-center gap-1 cursor-pointer"
                      style={{
                        backgroundColor: 'var(--bg-surface)',
                        borderColor: 'var(--border-subtle)',
                        color: 'var(--text-secondary)',
                      }}
                      title="Đổi trạng thái học"
                    >
                      <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: mastery.color }} />
                      {mastery.label}
                    </button>
                  </div>

                  {/* Clean Card Content */}
                  <div className="p-4 flex-1 flex flex-col">
                    <p className="text-[11px] font-medium" style={{ color: 'var(--text-muted)' }}>
                      {cat.shortLabel} · <span className="font-mono-tech">{device.code}</span>
                    </p>

                    <h3
                      onClick={() => onSelectDevice(device)}
                      className="text-[15px] font-semibold leading-snug mt-1 cursor-pointer group-hover:underline underline-offset-4"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {device.name}
                    </h3>

                    <p className="text-xs leading-relaxed mt-1.5 line-clamp-2 flex-1" style={{ color: 'var(--text-secondary)' }}>
                      {device.summary}
                    </p>

                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {device.voltages.slice(0, 1).map((v) => (
                        <span
                          key={v}
                          className="font-mono-tech text-[10px] px-2 py-0.5 rounded"
                          style={{ backgroundColor: 'var(--bg-inset)', color: 'var(--text-secondary)' }}
                        >
                          {v}
                        </span>
                      ))}
                      {device.signals.slice(0, 1).map((s) => (
                        <span
                          key={s}
                          className="font-mono-tech text-[10px] px-2 py-0.5 rounded"
                          style={{ backgroundColor: 'var(--bg-inset)', color: 'var(--text-secondary)' }}
                        >
                          {s}
                        </span>
                      ))}
                    </div>

                    <div
                      className="flex items-center justify-between gap-2 pt-3 mt-3 border-t"
                      style={{ borderColor: 'var(--border-subtle)' }}
                    >
                      <button
                        type="button"
                        onClick={() => onToggleCompare(device.id)}
                        className="text-xs font-medium cursor-pointer transition-colors"
                        style={{ color: inCompare ? 'var(--accent-primary)' : 'var(--text-muted)' }}
                      >
                        {inCompare ? '✓ Đang so sánh' : 'So sánh'}
                      </button>

                      <button
                        type="button"
                        onClick={() => onSelectDevice(device)}
                        className="text-xs font-medium inline-flex items-center gap-0.5 cursor-pointer"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        Chi tiết <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {filteredDevices.length > visibleCount && (
            <div className="flex items-center justify-center gap-3 pt-4">
              <button
                type="button"
                onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg border text-xs font-medium cursor-pointer"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-strong)',
                  color: 'var(--text-primary)',
                }}
              >
                <ChevronDown className="w-4 h-4" />
                Xem thêm {Math.min(PAGE_SIZE, filteredDevices.length - visibleCount)} thiết bị
              </button>
              <button
                type="button"
                onClick={() => setVisibleCount(filteredDevices.length)}
                className="px-4 py-2.5 rounded-lg text-xs font-medium cursor-pointer"
                style={{ color: 'var(--text-muted)' }}
              >
                Hiện tất cả ({filteredDevices.length})
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
