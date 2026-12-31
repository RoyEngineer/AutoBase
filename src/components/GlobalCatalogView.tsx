import { useEffect, useMemo, useState } from 'react';
import { ExternalLink, Search, ArrowUpRight, Plus, Check } from 'lucide-react';
import type {
  CatalogModel,
  Device,
  DeviceCategory,
  GlobalBrand,
  RegionKey,
} from '../types/gallery';
import { CATEGORIES, REGION_META } from '../constants/taxonomy';
import { VirtualList } from './VirtualList';
import { buildSearchHaystack, matchesSearch } from '../utils/searchUtils';

interface GlobalCatalogViewProps {
  brands: GlobalBrand[];
  devices: Device[];
  catalogModels: CatalogModel[];
  bomModelIds?: Set<string>;
  focusBrandId?: { brandId: string; nonce: number } | null;
  onAddToBom?: (model: CatalogModel) => void;
  onOpenDevice: (device: Device) => void;
  onOpenModel: (model: CatalogModel) => void;
}

type SubTab = 'brands' | 'models';

export function GlobalCatalogView({
  brands,
  devices,
  catalogModels,
  bomModelIds,
  focusBrandId,
  onAddToBom,
  onOpenDevice,
  onOpenModel,
}: GlobalCatalogViewProps) {
  const [subTab, setSubTab] = useState<SubTab>('brands');
  const [regionFilter, setRegionFilter] = useState<RegionKey | 'all'>('all');
  const [search, setSearch] = useState('');
  const [brandFilter, setBrandFilter] = useState<string>('all');
  const [catFilter, setCatFilter] = useState<DeviceCategory | 'all'>('all');
  const [certFilter, setCertFilter] = useState<string>('all');

  useEffect(() => {
    if (!focusBrandId) return;
    setBrandFilter(focusBrandId.brandId);
    setRegionFilter('all');
    setCatFilter('all');
    setCertFilter('all');
    setSearch('');
    setSubTab('models');
  }, [focusBrandId]);

  const deviceById = useMemo(
    () => new Map(devices.map((d) => [d.id, d])),
    [devices],
  );

  const modelCountByBrand = useMemo(() => {
    const map: Record<string, number> = {};
    for (const m of catalogModels) {
      map[m.brandId] = (map[m.brandId] || 0) + 1;
    }
    return map;
  }, [catalogModels]);

  const regionCounts = useMemo(() => {
    const counts: Record<string, number> = { all: brands.length };
    brands.forEach((b) => {
      counts[b.region] = (counts[b.region] || 0) + 1;
    });
    return counts;
  }, [brands]);

  const brandSearchIndex = useMemo(() => {
    const map = new Map<string, string>();
    for (const b of brands) {
      map.set(
        b.id,
        buildSearchHaystack([
          b.name,
          b.country,
          b.headquarters,
          b.flagshipEcosystem,
          b.summary,
          ...b.standardsFocus,
        ]),
      );
    }
    return map;
  }, [brands]);

  const modelSearchIndex = useMemo(() => {
    const map = new Map<string, string>();
    for (const m of catalogModels) {
      const dev = deviceById.get(m.deviceId);
      map.set(
        m.id,
        buildSearchHaystack([
          m.modelCode,
          m.seriesName,
          m.variantLabel,
          m.brandName,
          m.country,
          m.keySpecs,
          m.voltage,
          m.protocolOrSignal,
          dev?.name,
          dev?.englishName,
          ...m.certifications,
        ]),
      );
    }
    return map;
  }, [catalogModels, deviceById]);

  const filteredBrands = useMemo(() => {
    return brands.filter((b) => {
      if (regionFilter !== 'all' && b.region !== regionFilter) return false;
      if (catFilter !== 'all' && !b.strengths.includes(catFilter)) return false;
      if (search.trim()) {
        if (!matchesSearch(brandSearchIndex.get(b.id) || '', search)) return false;
      }
      return true;
    });
  }, [brands, brandSearchIndex, regionFilter, catFilter, search]);

  const filteredModels = useMemo(() => {
    return catalogModels.filter((m) => {
      if (regionFilter !== 'all' && m.region !== regionFilter) return false;
      if (brandFilter !== 'all' && m.brandId !== brandFilter) return false;
      if (catFilter !== 'all' && m.category !== catFilter) return false;
      if (
        certFilter !== 'all' &&
        !m.certifications.some((c) => c.toLowerCase().includes(certFilter.toLowerCase())) &&
        !m.protocolOrSignal.toLowerCase().includes(certFilter.toLowerCase())
      ) {
        return false;
      }
      if (search.trim()) {
        if (!matchesSearch(modelSearchIndex.get(m.id) || '', search)) return false;
      }
      return true;
    });
  }, [catalogModels, modelSearchIndex, regionFilter, brandFilter, catFilter, certFilter, search]);

  const handleJumpToBrandModels = (brandId: string) => {
    setBrandFilter(brandId);
    setSubTab('models');
  };

  return (
    <div className="space-y-6">
      {/* Clean Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b" style={{ borderColor: 'var(--border-subtle)' }}>
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">Hãng sản xuất &amp; Mẫu mã</h2>
          <p className="text-sm mt-1" style={{ color: 'var(--text-muted)' }}>
            {brands.length} hãng toàn cầu · {catalogModels.length.toLocaleString('vi-VN')} mẫu mã · {devices.length} chủng loại thiết bị
          </p>
        </div>

        <div className="inline-flex p-1 rounded-lg border w-fit" style={{ backgroundColor: 'var(--bg-inset)', borderColor: 'var(--border-subtle)' }}>
          <button
            type="button"
            onClick={() => setSubTab('brands')}
            className="px-3.5 py-1.5 rounded-md text-xs font-medium cursor-pointer transition-all"
            style={{
              backgroundColor: subTab === 'brands' ? 'var(--bg-surface)' : 'transparent',
              color: subTab === 'brands' ? 'var(--text-primary)' : 'var(--text-muted)',
              boxShadow: subTab === 'brands' ? 'var(--shadow-card)' : 'none',
            }}
          >
            Hãng ({brands.length})
          </button>
          <button
            type="button"
            onClick={() => setSubTab('models')}
            className="px-3.5 py-1.5 rounded-md text-xs font-medium cursor-pointer transition-all"
            style={{
              backgroundColor: subTab === 'models' ? 'var(--bg-surface)' : 'transparent',
              color: subTab === 'models' ? 'var(--text-primary)' : 'var(--text-muted)',
              boxShadow: subTab === 'models' ? 'var(--shadow-card)' : 'none',
            }}
          >
            Mẫu mã ({catalogModels.length.toLocaleString('vi-VN')})
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="space-y-3">
        <div className="flex flex-col md:flex-row gap-2.5">
          <div className="relative flex-1">
            <Search
              className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              style={{ color: 'var(--text-muted)' }}
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={
                subTab === 'brands'
                  ? 'Tìm hãng (Siemens, Keyence, KUKA, Weintek...)'
                  : 'Tìm mã model (6ES7, ATV320, LC1D, UR5e...)'
              }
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
              value={catFilter}
              onChange={(e) => setCatFilter(e.target.value as DeviceCategory | 'all')}
              className="h-10 px-3 rounded-lg border text-xs font-medium cursor-pointer"
              style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', color: 'var(--text-secondary)' }}
            >
              <option value="all">Mọi lĩnh vực</option>
              {CATEGORIES.map((c) => (
                <option key={c.id} value={c.id}>{c.shortLabel}</option>
              ))}
            </select>

            {subTab === 'models' && (
              <>
                <select
                  value={brandFilter}
                  onChange={(e) => setBrandFilter(e.target.value)}
                  className="h-10 px-3 rounded-lg border text-xs font-medium cursor-pointer max-w-[180px]"
                  style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', color: 'var(--text-secondary)' }}
                >
                  <option value="all">Tất cả hãng</option>
                  {brands.map((b) => (
                    <option key={b.id} value={b.id}>{b.name}</option>
                  ))}
                </select>
                <select
                  value={certFilter}
                  onChange={(e) => setCertFilter(e.target.value)}
                  className="h-10 px-3 rounded-lg border text-xs font-medium cursor-pointer"
                  style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', color: 'var(--text-secondary)' }}
                >
                  <option value="all">Chứng chỉ / Mạng</option>
                  <option value="UL">UL / NEMA</option>
                  <option value="ATEX">ATEX / IECEx</option>
                  <option value="SIL">SIL 2 / SIL 3</option>
                  <option value="PL e">PL e / ISO 13849</option>
                  <option value="HART">HART</option>
                  <option value="PROFINET">PROFINET</option>
                  <option value="EtherCAT">EtherCAT</option>
                  <option value="IO-Link">IO-Link</option>
                </select>
              </>
            )}
          </div>
        </div>

        {/* Region Filter Pills */}
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setRegionFilter('all')}
            className="px-3 py-1 rounded-full border text-xs font-medium cursor-pointer transition-colors"
            style={{
              backgroundColor: regionFilter === 'all' ? 'var(--btn-primary-bg)' : 'var(--bg-surface)',
              borderColor: regionFilter === 'all' ? 'var(--btn-primary-bg)' : 'var(--border-subtle)',
              color: regionFilter === 'all' ? 'var(--btn-primary-text)' : 'var(--text-secondary)',
            }}
          >
            Tất cả ({regionCounts.all || 0})
          </button>
          {(['europe', 'americas', 'japan', 'asia-other'] as RegionKey[]).map((rk) => {
            const meta = REGION_META[rk];
            const active = regionFilter === rk;
            return (
              <button
                key={rk}
                type="button"
                onClick={() => setRegionFilter(rk)}
                title={meta.standardNote}
                className="px-3 py-1 rounded-full border text-xs font-medium cursor-pointer transition-colors"
                style={{
                  backgroundColor: active ? 'var(--btn-primary-bg)' : 'var(--bg-surface)',
                  borderColor: active ? 'var(--btn-primary-bg)' : 'var(--border-subtle)',
                  color: active ? 'var(--btn-primary-text)' : 'var(--text-secondary)',
                }}
              >
                {meta.label} ({regionCounts[rk] || 0})
              </button>
            );
          })}
        </div>
      </div>

      {/* Content */}
      {subTab === 'brands' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filteredBrands.map((brand) => {
            const rm = REGION_META[brand.region];
            const count = modelCountByBrand[brand.id] || 0;
            return (
              <article
                key={brand.id}
                className="rounded-xl p-5 border flex flex-col gap-3"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-subtle)',
                  boxShadow: 'var(--shadow-card)',
                }}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-[11px] font-medium" style={{ color: 'var(--text-muted)' }}>
                      {rm.shortLabel} · {brand.country}
                    </p>
                    <h3 className="text-[16px] font-semibold leading-snug mt-0.5">{brand.name}</h3>
                  </div>
                  <span
                    className="font-mono-tech text-[11px] px-2 py-0.5 rounded-full shrink-0"
                    style={{ backgroundColor: 'var(--bg-inset)', color: 'var(--text-secondary)' }}
                  >
                    {count}
                  </span>
                </div>

                <p className="text-[13px] leading-relaxed flex-1" style={{ color: 'var(--text-secondary)' }}>
                  {brand.summary}
                </p>

                <p className="text-xs font-mono-tech truncate" style={{ color: 'var(--text-muted)' }} title={brand.flagshipEcosystem}>
                  {brand.flagshipEcosystem}
                </p>

                <div className="flex items-center justify-between pt-3 border-t text-xs" style={{ borderColor: 'var(--border-subtle)' }}>
                  <button
                    type="button"
                    onClick={() => handleJumpToBrandModels(brand.id)}
                    className="font-medium inline-flex items-center gap-1 cursor-pointer"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    Xem {count} mẫu mã
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                  <a
                    href={brand.website}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 hover:underline"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    Website
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div
          className="rounded-xl border overflow-hidden"
          style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', boxShadow: 'var(--shadow-card)' }}
        >
          <div
            className="px-4 py-2.5 border-b flex items-center justify-between text-xs"
            style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)', color: 'var(--text-muted)' }}
          >
            <span>
              Hiển thị <strong style={{ color: 'var(--text-primary)' }}>{filteredModels.length.toLocaleString('vi-VN')}</strong> / {catalogModels.length.toLocaleString('vi-VN')} mẫu mã
            </span>
            {brandFilter !== 'all' && (
              <button
                type="button"
                onClick={() => setBrandFilter('all')}
                className="underline cursor-pointer"
                style={{ color: 'var(--text-primary)' }}
              >
                Bỏ lọc hãng
              </button>
            )}
          </div>
          <div className="overflow-x-auto">
            <div className="min-w-[980px]">
              <div
                className="grid grid-cols-[170px_160px_150px_155px_1fr_105px_124px] gap-2 px-4 py-2.5 border-b text-[11px] font-medium"
                style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)', color: 'var(--text-muted)' }}
              >
                <div>Mã model</div>
                <div>Dòng / Biến thể</div>
                <div>Hãng</div>
                <div>Chủng loại thiết bị</div>
                <div>Thông số chính</div>
                <div>Chứng chỉ</div>
                <div className="text-right">Thao tác</div>
              </div>

              <VirtualList
                items={filteredModels}
                itemHeight={58}
                getKey={(m) => m.id}
                className="h-[68vh] overflow-y-auto"
                emptyState={
                  <div className="p-10 text-center text-sm" style={{ color: 'var(--text-muted)' }}>
                    Không tìm thấy mẫu mã khớp bộ lọc.
                  </div>
                }
                renderItem={(m) => {
                  const dev = deviceById.get(m.deviceId);
                  const inBom = bomModelIds?.has(m.id) ?? false;
                  return (
                    <div
                      className="h-full grid grid-cols-[170px_160px_150px_155px_1fr_105px_124px] gap-2 px-4 items-center border-b text-xs transition-colors hover:bg-[var(--bg-hover)]"
                      style={{ borderColor: 'var(--border-subtle)' }}
                    >
                      <button
                        type="button"
                        onClick={() => onOpenModel(m)}
                        className="text-left font-mono-tech font-semibold truncate cursor-pointer hover:underline"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        {m.modelCode}
                      </button>
                      <div className="min-w-0">
                        <div className="font-medium truncate">{m.seriesName}</div>
                        <div className="text-[11px] truncate" style={{ color: 'var(--text-muted)' }}>{m.variantLabel}</div>
                      </div>
                      <div className="min-w-0">
                        <div className="truncate">{m.brandName}</div>
                        <div className="text-[10px] truncate" style={{ color: 'var(--text-muted)' }}>{m.country}</div>
                      </div>
                      <div className="min-w-0">
                        {dev ? (
                          <button
                            type="button"
                            onClick={() => onOpenDevice(dev)}
                            className="text-left hover:underline cursor-pointer truncate block w-full"
                            style={{ color: 'var(--accent-primary-text)' }}
                          >
                            {dev.name}
                          </button>
                        ) : (
                          <span>—</span>
                        )}
                      </div>
                      <div className="truncate text-[11px]" style={{ color: 'var(--text-secondary)' }} title={m.keySpecs}>
                        {m.keySpecs}
                      </div>
                      <div className="truncate text-[10px] font-mono-tech" style={{ color: 'var(--text-muted)' }}>
                        {m.certifications.slice(0, 2).join(', ')}
                      </div>
                      <div className="flex items-center justify-end gap-2">
                        {onAddToBom && (
                          <button
                            type="button"
                            onClick={() => onAddToBom(m)}
                            className="px-2 py-1 rounded-md border text-[10px] font-medium inline-flex items-center gap-0.5 cursor-pointer transition-colors"
                            style={{
                              backgroundColor: inBom ? 'var(--accent-emerald-soft)' : 'var(--bg-surface)',
                              borderColor: inBom ? 'rgba(4,120,87,0.28)' : 'var(--border-subtle)',
                              color: inBom ? 'var(--accent-emerald)' : 'var(--text-primary)',
                            }}
                            title="Thêm vào BOM"
                          >
                            {inBom ? <Check className="w-2.5 h-2.5" /> : <Plus className="w-2.5 h-2.5" />}
                            BOM
                          </button>
                        )}
                        <a
                          href={m.officialUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-0.5 text-[11px] font-medium hover:underline"
                          style={{ color: 'var(--text-secondary)' }}
                        >
                          Hãng <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    </div>
                  );
                }}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
