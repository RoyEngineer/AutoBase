import { useEffect, useMemo, useState } from 'react';
import { Plus, Search, Star, X } from 'lucide-react';
import type {
  CatalogModel,
  Device,
  DeviceCategory,
  DeviceLocation,
  FunctionalRole,
  GlobalBrand,
  GlossaryCategory,
  GlossaryEntry,
  Isa95Level,
  MasteryLevel,
  ModelTier,
  RegionKey,
} from '../types/gallery';
import { CATEGORIES, REGION_META, classifyDevice } from '../constants/taxonomy';
import { buildSearchHaystack, matchesSearch } from '../utils/searchUtils';
import { CodesDecoderTab } from './dictionary/CodesDecoderTab';
import { GlossaryTab } from './dictionary/GlossaryTab';
import { ModelsTab } from './dictionary/ModelsTab';
import { SpeciesTab } from './dictionary/SpeciesTab';
import { TaxonomyFilterBar, type TaxonomyAxis } from './dictionary/TaxonomyFilterBar';
import type { DexVisualMode, DictNavIntent, DictSubTab } from './dictionary/helpers';
import { MODEL_TIERS, fmtDex, getBucketLetter } from './dictionary/helpers';

export type { DictNavIntent, DictSubTab };

interface DictionaryViewProps {
  glossary: GlossaryEntry[];
  devices: Device[];
  catalogModels: CatalogModel[];
  brands: GlobalBrand[];
  isLocalDev: boolean;
  bomModelIds: Set<string>;
  onAddToBom: (model: CatalogModel) => void;
  onCompareDevice?: (device: Device) => void;
  navIntent?: DictNavIntent | null;
  initialSubTab?: DictSubTab;
  initialDeviceId?: string;
  initialModelId?: string;
  onStateChange?: (state: { sub: DictSubTab; device?: string; model?: string }) => void;
  onOpenDevice: (device: Device) => void;
  onChangeMastery: (deviceId: string, mastery: MasteryLevel) => void;
  onToggleBookmark: (deviceId: string) => void;
  onToggleModelBookmark: (modelId: string) => void;
  onAddCatalogModel: (model: CatalogModel) => void;
  onDeleteCatalogModel: (modelId: string) => void;
  onUpdateModelImage: (
    modelId: string,
    imageUrl: string,
    applyToSeries: boolean,
    attribution?: string,
    sourceUrl?: string,
  ) => void;
  onAddEntry: (entry: GlossaryEntry) => void;
  onDeleteEntry: (id: string) => void;
  onNotify: (msg: string, type?: 'success' | 'error' | 'info') => void;
}

export function DictionaryView({
  glossary,
  devices,
  catalogModels,
  brands,
  isLocalDev,
  bomModelIds,
  onAddToBom,
  onCompareDevice,
  navIntent,
  initialSubTab,
  initialDeviceId,
  initialModelId,
  onStateChange,
  onOpenDevice,
  onChangeMastery,
  onToggleBookmark,
  onToggleModelBookmark,
  onAddCatalogModel,
  onDeleteCatalogModel,
  onUpdateModelImage,
  onAddEntry,
  onDeleteEntry,
  onNotify,
}: DictionaryViewProps) {
  const [subTab, setSubTab] = useState<DictSubTab>(initialSubTab || 'pokedex');
  const [search, setSearch] = useState('');
  const [letter, setLetter] = useState<string>('all');

  // Tier 1 filters & selection
  const [taxonomyAxis, setTaxonomyAxis] = useState<TaxonomyAxis>('category');
  const [dexCategory, setDexCategory] = useState<DeviceCategory | 'all'>('all');
  const [dexSubCategory, setDexSubCategory] = useState<string>('all');
  const [dexRole, setDexRole] = useState<FunctionalRole | 'all'>('all');
  const [dexIsaLevel, setDexIsaLevel] = useState<Isa95Level | 'all'>('all');
  const [dexLocation, setDexLocation] = useState<DeviceLocation | 'all'>('all');
  const [onlyBookmarked, setOnlyBookmarked] = useState(false);
  const [onlyPhoto, setOnlyPhoto] = useState(false);
  const [onlyMastered, setOnlyMastered] = useState(false);
  const [selectedDexId, setSelectedDexId] = useState<string>(
    initialDeviceId || devices[0]?.id || '',
  );
  const [visualMode, setVisualMode] = useState<DexVisualMode>('photo');

  // Tier 2 filters & selection
  const [modelSpeciesFilter, setModelSpeciesFilter] = useState<string>('all');
  const [modelCategoryFilter, setModelCategoryFilter] = useState<DeviceCategory | 'all'>('all');
  const [modelBrandFilter, setModelBrandFilter] = useState<string>('all');
  const [modelRegionFilter, setModelRegionFilter] = useState<RegionKey | 'all'>('all');
  const [modelCertFilter, setModelCertFilter] = useState<string>('all');
  const [modelTierFilter, setModelTierFilter] = useState<ModelTier | 'all'>('all');
  const [onlyModelBookmarked, setOnlyModelBookmarked] = useState(false);
  const [onlyModelOwnImage, setOnlyModelOwnImage] = useState(false);
  const [selectedModelId, setSelectedModelId] = useState<string>(
    initialModelId || catalogModels[0]?.id || '',
  );
  const [showAddModelForm, setShowAddModelForm] = useState(false);

  // Glossary state
  const [catFilter, setCatFilter] = useState<GlossaryCategory | 'all'>('all');
  const [showAddForm, setShowAddForm] = useState(false);

  const resetDexFilters = () => {
    setDexCategory('all');
    setDexSubCategory('all');
    setDexRole('all');
    setDexIsaLevel('all');
    setDexLocation('all');
    setOnlyBookmarked(false);
    setOnlyPhoto(false);
    setOnlyMastered(false);
    setLetter('all');
    setSearch('');
  };

  const resetModelFilters = () => {
    setModelSpeciesFilter('all');
    setModelCategoryFilter('all');
    setModelBrandFilter('all');
    setModelRegionFilter('all');
    setModelCertFilter('all');
    setModelTierFilter('all');
    setOnlyModelBookmarked(false);
    setOnlyModelOwnImage(false);
    setSearch('');
  };

  // Sync external deep-link / QuickLookup navigation intent
  useEffect(() => {
    if (!navIntent) return;
    if (navIntent.subTab) setSubTab(navIntent.subTab);
    if (typeof navIntent.query === 'string') {
      setSearch(navIntent.query);
      setLetter('all');
      setCatFilter('all');
    }
    if (navIntent.speciesId) {
      resetModelFilters();
      setModelSpeciesFilter(navIntent.speciesId);
      setSelectedDexId(navIntent.speciesId);
    }
    if (navIntent.modelId) {
      setSubTab('models');
      resetModelFilters();
      setSelectedModelId(navIntent.modelId);
    }
  }, [navIntent]);

  const deviceById = useMemo(
    () => new Map(devices.map((d) => [d.id, d])),
    [devices],
  );

  // Pre-computed accent-insensitive search indexes
  const deviceSearchIndex = useMemo(() => {
    const map = new Map<string, string>();
    devices.forEach((d, idx) => {
      const seriesText = (d.series || [])
        .map((s) => `${s.brandName} ${s.seriesName} ${s.sampleOrderCode}`)
        .join(' ');
      map.set(
        d.id,
        buildSearchHaystack([
          fmtDex(d.dexNumber, idx),
          String(d.dexNumber || idx + 1),
          d.name,
          d.englishName,
          d.code,
          d.nfpaCode,
          d.summary,
          seriesText,
          ...(d.standards || []),
          ...d.brands,
          ...d.signals,
          ...d.tags,
        ]),
      );
    });
    return map;
  }, [devices]);

  const modelSearchIndex = useMemo(() => {
    const map = new Map<string, string>();
    catalogModels.forEach((m) => {
      const parent = deviceById.get(m.deviceId);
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
          m.tier,
          parent?.name,
          parent?.englishName,
          parent?.code,
          ...m.certifications,
        ]),
      );
    });
    return map;
  }, [catalogModels, deviceById]);

  const glossarySearchIndex = useMemo(() => {
    const map = new Map<string, string>();
    glossary.forEach((entry) => {
      map.set(
        entry.id,
        buildSearchHaystack([
          entry.term,
          entry.fullName,
          entry.vietnameseTitle,
          entry.definition,
          entry.fieldTip,
          ...entry.tags,
        ]),
      );
    });
    return map;
  }, [glossary]);

  const modelCountByDeviceId = useMemo(() => {
    const map = new Map<string, number>();
    for (const m of catalogModels) {
      map.set(m.deviceId, (map.get(m.deviceId) || 0) + 1);
    }
    return map;
  }, [catalogModels]);

  const modelsByDeviceId = useMemo(() => {
    const map = new Map<string, CatalogModel[]>();
    for (const m of catalogModels) {
      const list = map.get(m.deviceId);
      if (list) list.push(m);
      else map.set(m.deviceId, [m]);
    }
    return map;
  }, [catalogModels]);

  const filteredDex = useMemo(() => {
    return devices
      .filter((d) => {
        if (dexCategory !== 'all' && d.category !== dexCategory) return false;
        if (dexLocation !== 'all' && d.location !== dexLocation && d.location !== 'both') {
          return false;
        }
        if (dexSubCategory !== 'all' || dexRole !== 'all' || dexIsaLevel !== 'all') {
          const cls = classifyDevice(d);
          if (dexSubCategory !== 'all' && cls.subCategoryId !== dexSubCategory) return false;
          if (dexRole !== 'all' && !cls.functionalRoles.includes(dexRole)) return false;
          if (dexIsaLevel !== 'all' && cls.isaLevel !== dexIsaLevel) return false;
        }
        if (onlyBookmarked && !d.bookmarked) return false;
        if (onlyPhoto && !d.productImage) return false;
        if (onlyMastered && d.mastery !== 'mastered') return false;
        if (letter !== 'all' && getBucketLetter(d.name) !== letter) return false;
        if (search.trim()) {
          const hay = deviceSearchIndex.get(d.id) || '';
          if (!matchesSearch(hay, search)) return false;
        }
        return true;
      })
      .sort((a, b) => (a.dexNumber || 999) - (b.dexNumber || 999));
  }, [
    devices,
    deviceSearchIndex,
    dexCategory,
    dexSubCategory,
    dexRole,
    dexIsaLevel,
    dexLocation,
    onlyBookmarked,
    onlyPhoto,
    onlyMastered,
    letter,
    search,
  ]);

  const selectedDexIndex = useMemo(() => {
    const idx = filteredDex.findIndex((d) => d.id === selectedDexId);
    return idx >= 0 ? idx : 0;
  }, [filteredDex, selectedDexId]);

  const selectedDexDevice = filteredDex[selectedDexIndex] || null;

  useEffect(() => {
    if (selectedDexDevice && selectedDexDevice.id !== selectedDexId) {
      setSelectedDexId(selectedDexDevice.id);
    }
  }, [selectedDexDevice, selectedDexId]);

  const filteredModels = useMemo(() => {
    return catalogModels.filter((m) => {
      if (modelSpeciesFilter !== 'all' && m.deviceId !== modelSpeciesFilter) return false;
      if (modelCategoryFilter !== 'all' && m.category !== modelCategoryFilter) return false;
      if (modelBrandFilter !== 'all' && m.brandId !== modelBrandFilter) return false;
      if (modelRegionFilter !== 'all' && m.region !== modelRegionFilter) return false;
      if (modelTierFilter !== 'all' && (m.tier || 'Standard') !== modelTierFilter) return false;
      if (onlyModelBookmarked && !m.bookmarked) return false;
      if (onlyModelOwnImage && !m.imageUrl) return false;
      if (
        modelCertFilter !== 'all' &&
        !m.certifications.some((c) => c.toLowerCase().includes(modelCertFilter.toLowerCase())) &&
        !m.protocolOrSignal.toLowerCase().includes(modelCertFilter.toLowerCase())
      ) {
        return false;
      }
      if (search.trim()) {
        const hay = modelSearchIndex.get(m.id) || '';
        if (!matchesSearch(hay, search)) return false;
      }
      return true;
    });
  }, [
    catalogModels,
    modelSearchIndex,
    modelSpeciesFilter,
    modelCategoryFilter,
    modelBrandFilter,
    modelRegionFilter,
    modelCertFilter,
    modelTierFilter,
    onlyModelBookmarked,
    onlyModelOwnImage,
    search,
  ]);

  const selectedModelIndex = useMemo(() => {
    const idx = filteredModels.findIndex((m) => m.id === selectedModelId);
    return idx >= 0 ? idx : 0;
  }, [filteredModels, selectedModelId]);

  const selectedModel = filteredModels[selectedModelIndex] || null;
  const selectedModelParent = selectedModel ? deviceById.get(selectedModel.deviceId) || null : null;

  useEffect(() => {
    if (selectedModel && selectedModel.id !== selectedModelId) {
      setSelectedModelId(selectedModel.id);
    }
  }, [selectedModel, selectedModelId]);

  // Report current view state up to App for URL hash deep-linking
  useEffect(() => {
    if (!onStateChange) return;
    onStateChange({
      sub: subTab,
      device: subTab === 'pokedex' ? selectedDexDevice?.id : undefined,
      model: subTab === 'models' ? selectedModel?.id : undefined,
    });
  }, [onStateChange, subTab, selectedDexDevice?.id, selectedModel?.id]);

  // Reset visual tab nicely when switching items
  useEffect(() => {
    if (subTab === 'pokedex' && selectedDexDevice) {
      setVisualMode(selectedDexDevice.productImage ? 'photo' : 'svg');
    } else if (subTab === 'models' && selectedModel) {
      setVisualMode(selectedModel.imageUrl || selectedModelParent?.productImage ? 'photo' : 'svg');
    }
  }, [subTab, selectedDexDevice?.id, selectedModel?.id, selectedModelParent?.id]);

  // ArrowUp/ArrowDown navigation across both split-pane tabs
  useEffect(() => {
    if (subTab !== 'pokedex' && subTab !== 'models') return;
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select' || e.ctrlKey || e.metaKey) {
        return;
      }
      if (subTab === 'pokedex' && filteredDex.length > 0) {
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          setSelectedDexId(filteredDex[Math.min(filteredDex.length - 1, selectedDexIndex + 1)].id);
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          setSelectedDexId(filteredDex[Math.max(0, selectedDexIndex - 1)].id);
        }
      } else if (subTab === 'models' && filteredModels.length > 0) {
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          setSelectedModelId(filteredModels[Math.min(filteredModels.length - 1, selectedModelIndex + 1)].id);
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          setSelectedModelId(filteredModels[Math.max(0, selectedModelIndex - 1)].id);
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [subTab, filteredDex, selectedDexIndex, filteredModels, selectedModelIndex]);

  const dexStats = useMemo(() => {
    const withPhoto = devices.filter((d) => Boolean(d.productImage)).length;
    const mastered = devices.filter((d) => d.mastery === 'mastered').length;
    const bookmarked = devices.filter((d) => Boolean(d.bookmarked)).length;
    const bookmarkedModels = catalogModels.filter((m) => Boolean(m.bookmarked)).length;
    const modelsWithOwnImg = catalogModels.filter((m) => Boolean(m.imageUrl)).length;
    return { withPhoto, mastered, bookmarked, bookmarkedModels, modelsWithOwnImg };
  }, [devices, catalogModels]);

  const availableTermLetters = useMemo(() => {
    const set = new Set<string>();
    glossary.forEach((e) => set.add(getBucketLetter(e.term)));
    return set;
  }, [glossary]);

  const filteredTerms = useMemo(() => {
    return glossary
      .filter((entry) => {
        if (catFilter !== 'all' && entry.category !== catFilter) return false;
        if (letter !== 'all' && getBucketLetter(entry.term) !== letter) return false;
        if (search.trim()) {
          const hay = glossarySearchIndex.get(entry.id) || '';
          if (!matchesSearch(hay, search)) return false;
        }
        return true;
      })
      .sort((a, b) => a.term.localeCompare(b.term, 'vi'));
  }, [glossary, glossarySearchIndex, catFilter, letter, search]);

  const groupedTerms = useMemo(() => {
    const map = new Map<string, GlossaryEntry[]>();
    for (const entry of filteredTerms) {
      const bucket = getBucketLetter(entry.term);
      const list = map.get(bucket) || [];
      list.push(entry);
      map.set(bucket, list);
    }
    return Array.from(map.entries()).sort(([a], [b]) =>
      a === '#' ? -1 : b === '#' ? 1 : a.localeCompare(b),
    );
  }, [filteredTerms]);

  const handleJumpToSpecies = (deviceId: string) => {
    resetDexFilters();
    setSubTab('pokedex');
    setSelectedDexId(deviceId);
  };

  const handleDrillToModels = (deviceId: string) => {
    resetModelFilters();
    setModelSpeciesFilter(deviceId);
    const list = modelsByDeviceId.get(deviceId) || [];
    if (list[0]) setSelectedModelId(list[0].id);
    setSubTab('models');
  };

  const handleSelectModelId = (modelId: string) => {
    if (filteredModels.some((m) => m.id === modelId)) {
      setSelectedModelId(modelId);
      return;
    }
    const target = catalogModels.find((m) => m.id === modelId);
    resetModelFilters();
    setSelectedModelId(modelId);
    if (target) {
      onNotify(`Đã chuyển sang ${target.modelCode} (đã gỡ bộ lọc cũ)`, 'info');
    }
  };

  const hasModelFilters =
    modelSpeciesFilter !== 'all' ||
    modelCategoryFilter !== 'all' ||
    modelBrandFilter !== 'all' ||
    modelRegionFilter !== 'all' ||
    modelCertFilter !== 'all' ||
    modelTierFilter !== 'all' ||
    onlyModelBookmarked ||
    onlyModelOwnImage ||
    search !== '';

  return (
    <div className="space-y-6">
      {/* Clean Page Header */}
      <div
        className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-4 border-b"
        style={{ borderColor: 'var(--border-subtle)' }}
      >
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">Từ điển Thiết bị</h2>
          <p className="text-sm mt-1" style={{ color: 'var(--text-muted)' }}>
            {devices.length} chủng loại · {catalogModels.length.toLocaleString('vi-VN')} mẫu mã · {brands.length} hãng · {glossary.length} thuật ngữ
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 max-w-full">
          <div
            className="inline-flex max-w-full overflow-x-auto scrollbar-none p-1 rounded-lg border"
            style={{ backgroundColor: 'var(--bg-inset)', borderColor: 'var(--border-subtle)' }}
          >
            {[
              { id: 'pokedex' as DictSubTab, label: `Thiết bị (${devices.length})` },
              { id: 'models' as DictSubTab, label: `Mẫu mã (${catalogModels.length.toLocaleString('vi-VN')})` },
              { id: 'terms' as DictSubTab, label: `Thuật ngữ (${glossary.length})` },
              { id: 'codes' as DictSubTab, label: 'IEC & P&ID' },
            ].map((t) => {
              const active = subTab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => {
                    setSubTab(t.id);
                    setLetter('all');
                  }}
                  className="px-2.5 sm:px-3 py-1.5 rounded-md text-xs font-medium cursor-pointer transition-all whitespace-nowrap shrink-0"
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

          {subTab === 'models' && (
            <button
              type="button"
              onClick={() => setShowAddModelForm((v) => !v)}
              className="inline-flex items-center gap-1 px-3 py-2 rounded-lg text-xs font-medium cursor-pointer"
              style={{ backgroundColor: 'var(--btn-primary-bg)', color: 'var(--btn-primary-text)' }}
            >
              <Plus className="w-3.5 h-3.5" /> Thêm model
            </button>
          )}

          {subTab === 'terms' && (
            <button
              type="button"
              onClick={() => setShowAddForm((v) => !v)}
              className="inline-flex items-center gap-1 px-3 py-2 rounded-lg text-xs font-medium cursor-pointer"
              style={{ backgroundColor: 'var(--btn-primary-bg)', color: 'var(--btn-primary-text)' }}
            >
              <Plus className="w-3.5 h-3.5" /> Thêm từ
            </button>
          )}
        </div>
      </div>

      {/* Shared Search & Filter Bar */}
      {subTab !== 'codes' && (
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
                  subTab === 'pokedex'
                    ? 'Tìm không dấu hoặc có dấu (vd: bien tan, cam bien ap suat, #018)...'
                    : subTab === 'models'
                      ? 'Tìm mã model (6es7 214, atv320, lc1d25, ur5e, 87v...), hãng...'
                      : 'Tìm thuật ngữ (PNP, 4-20mA, STO, SIL 3, HART...)'
                }
                className="w-full h-10 pl-10 pr-9 rounded-lg border text-sm"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--text-primary)',
                }}
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer"
                  style={{ color: 'var(--text-muted)' }}
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {subTab === 'pokedex' && (
              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setOnlyBookmarked((v) => !v)}
                  className="h-10 px-3 rounded-lg border text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer"
                  style={{
                    backgroundColor: onlyBookmarked ? 'var(--btn-primary-bg)' : 'var(--bg-surface)',
                    borderColor: onlyBookmarked ? 'var(--btn-primary-bg)' : 'var(--border-subtle)',
                    color: onlyBookmarked ? 'var(--btn-primary-text)' : 'var(--text-secondary)',
                  }}
                >
                  <Star className="w-3.5 h-3.5" fill={onlyBookmarked ? 'currentColor' : 'none'} />
                  Đã ghim ({dexStats.bookmarked})
                </button>
                <button
                  type="button"
                  onClick={() => setOnlyPhoto((v) => !v)}
                  className="h-10 px-3 rounded-lg border text-xs font-medium cursor-pointer"
                  style={{
                    backgroundColor: onlyPhoto ? 'var(--btn-primary-bg)' : 'var(--bg-surface)',
                    borderColor: onlyPhoto ? 'var(--btn-primary-bg)' : 'var(--border-subtle)',
                    color: onlyPhoto ? 'var(--btn-primary-text)' : 'var(--text-secondary)',
                  }}
                >
                  Có ảnh thật ({dexStats.withPhoto})
                </button>
                <button
                  type="button"
                  onClick={() => setOnlyMastered((v) => !v)}
                  className="h-10 px-3 rounded-lg border text-xs font-medium cursor-pointer"
                  style={{
                    backgroundColor: onlyMastered ? 'var(--btn-primary-bg)' : 'var(--bg-surface)',
                    borderColor: onlyMastered ? 'var(--btn-primary-bg)' : 'var(--border-subtle)',
                    color: onlyMastered ? 'var(--btn-primary-text)' : 'var(--text-secondary)',
                  }}
                >
                  Nắm vững ({dexStats.mastered})
                </button>
              </div>
            )}

            {subTab === 'models' && (
              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setOnlyModelOwnImage((v) => !v)}
                  className="h-10 px-3 rounded-lg border text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer"
                  style={{
                    backgroundColor: onlyModelOwnImage ? 'var(--btn-primary-bg)' : 'var(--bg-surface)',
                    borderColor: onlyModelOwnImage ? 'var(--btn-primary-bg)' : 'var(--border-subtle)',
                    color: onlyModelOwnImage ? 'var(--btn-primary-text)' : 'var(--text-secondary)',
                  }}
                >
                  Ảnh riêng ({dexStats.modelsWithOwnImg})
                </button>
                <button
                  type="button"
                  onClick={() => setOnlyModelBookmarked((v) => !v)}
                  className="h-10 px-3 rounded-lg border text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer"
                  style={{
                    backgroundColor: onlyModelBookmarked ? 'var(--btn-primary-bg)' : 'var(--bg-surface)',
                    borderColor: onlyModelBookmarked ? 'var(--btn-primary-bg)' : 'var(--border-subtle)',
                    color: onlyModelBookmarked ? 'var(--btn-primary-text)' : 'var(--text-secondary)',
                  }}
                >
                  <Star className="w-3.5 h-3.5" fill={onlyModelBookmarked ? 'currentColor' : 'none'} />
                  Đã ghim ({dexStats.bookmarkedModels})
                </button>
              </div>
            )}
          </div>

          {subTab === 'pokedex' && (
            <TaxonomyFilterBar
              devices={devices}
              viewAxis={taxonomyAxis}
              onChangeViewAxis={setTaxonomyAxis}
              dexCategory={dexCategory}
              onChangeCategory={(cat) => {
                setDexCategory(cat);
                setDexSubCategory('all');
              }}
              dexSubCategory={dexSubCategory}
              onChangeSubCategory={setDexSubCategory}
              dexRole={dexRole}
              onChangeRole={setDexRole}
              dexIsaLevel={dexIsaLevel}
              onChangeIsaLevel={setDexIsaLevel}
              dexLocation={dexLocation}
              onChangeLocation={setDexLocation}
              onResetTaxonomy={() => {
                setDexCategory('all');
                setDexSubCategory('all');
                setDexRole('all');
                setDexIsaLevel('all');
                setDexLocation('all');
              }}
            />
          )}

          {subTab === 'models' && (
            <div className="flex flex-wrap items-center gap-2">
              <select
                value={modelSpeciesFilter}
                onChange={(e) => setModelSpeciesFilter(e.target.value)}
                className="h-9 px-2.5 rounded-lg border text-xs max-w-[220px] cursor-pointer"
                style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', color: 'var(--text-secondary)' }}
              >
                <option value="all">Tất cả {devices.length} chủng loại</option>
                {devices.map((d, idx) => (
                  <option key={d.id} value={d.id}>
                    {fmtDex(d.dexNumber, idx)} {d.name} ({modelCountByDeviceId.get(d.id) || 0})
                  </option>
                ))}
              </select>

              <select
                value={modelCategoryFilter}
                onChange={(e) => setModelCategoryFilter(e.target.value as DeviceCategory | 'all')}
                className="h-9 px-2.5 rounded-lg border text-xs cursor-pointer"
                style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', color: 'var(--text-secondary)' }}
              >
                <option value="all">Mọi lĩnh vực</option>
                {CATEGORIES.map((c) => <option key={c.id} value={c.id}>{c.shortLabel}</option>)}
              </select>

              <select
                value={modelBrandFilter}
                onChange={(e) => setModelBrandFilter(e.target.value)}
                className="h-9 px-2.5 rounded-lg border text-xs max-w-[180px] cursor-pointer"
                style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', color: 'var(--text-secondary)' }}
              >
                <option value="all">Tất cả {brands.length} hãng</option>
                {brands.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
              </select>

              <select
                value={modelRegionFilter}
                onChange={(e) => setModelRegionFilter(e.target.value as RegionKey | 'all')}
                className="h-9 px-2.5 rounded-lg border text-xs cursor-pointer"
                style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', color: 'var(--text-secondary)' }}
              >
                <option value="all">Mọi khu vực</option>
                {(['europe', 'americas', 'japan', 'asia-other'] as RegionKey[]).map((rk) => (
                  <option key={rk} value={rk}>{REGION_META[rk].label}</option>
                ))}
              </select>

              <select
                value={modelCertFilter}
                onChange={(e) => setModelCertFilter(e.target.value)}
                className="h-9 px-2.5 rounded-lg border text-xs cursor-pointer"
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
                <option value="EtherNet/IP">EtherNet/IP</option>
                <option value="IO-Link">IO-Link</option>
                <option value="Modbus">Modbus</option>
              </select>

              <select
                value={modelTierFilter}
                onChange={(e) => setModelTierFilter(e.target.value as ModelTier | 'all')}
                className="h-9 px-2.5 rounded-lg border text-xs cursor-pointer"
                style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', color: 'var(--text-secondary)' }}
              >
                <option value="all">Phân khúc</option>
                {MODEL_TIERS.map((t) => <option key={t} value={t}>{t}</option>)}
              </select>

              {hasModelFilters && (
                <button
                  type="button"
                  onClick={resetModelFilters}
                  className="h-9 px-2.5 rounded-lg text-xs font-medium inline-flex items-center gap-1 cursor-pointer ml-auto"
                  style={{ color: 'var(--text-muted)' }}
                >
                  <X className="w-3.5 h-3.5" /> Xóa lọc
                </button>
              )}
            </div>
          )}
        </div>
      )}

      {subTab === 'pokedex' && (
        <SpeciesTab
          devices={devices}
          filteredDex={filteredDex}
          selectedDexIndex={selectedDexIndex}
          selectedDexDevice={selectedDexDevice}
          deviceById={deviceById}
          modelCountByDeviceId={modelCountByDeviceId}
          visualMode={visualMode}
          onChangeVisualMode={setVisualMode}
          onSelectDexId={setSelectedDexId}
          onOpenDevice={onOpenDevice}
          onChangeMastery={onChangeMastery}
          onToggleBookmark={onToggleBookmark}
          onDrillToModels={handleDrillToModels}
          onCompareDevice={onCompareDevice}
          onResetFilters={resetDexFilters}
          onNotify={onNotify}
        />
      )}

      {subTab === 'models' && (
        <ModelsTab
          devices={devices}
          brands={brands}
          catalogModels={catalogModels}
          filteredModels={filteredModels}
          selectedModelIndex={selectedModelIndex}
          selectedModel={selectedModel}
          selectedModelParent={selectedModelParent}
          deviceById={deviceById}
          modelsByDeviceId={modelsByDeviceId}
          visualMode={visualMode}
          showAddModelForm={showAddModelForm}
          isLocalDev={isLocalDev}
          bomModelIds={bomModelIds}
          onAddToBom={onAddToBom}
          onChangeVisualMode={setVisualMode}
          onSelectModelId={handleSelectModelId}
          onResetFilters={resetModelFilters}
          onCloseAddModelForm={() => setShowAddModelForm(false)}
          onAddCatalogModel={onAddCatalogModel}
          onDeleteCatalogModel={onDeleteCatalogModel}
          onToggleModelBookmark={onToggleModelBookmark}
          onUpdateModelImage={onUpdateModelImage}
          onJumpToSpecies={handleJumpToSpecies}
          onOpenDevice={onOpenDevice}
          onNotify={onNotify}
        />
      )}

      {subTab === 'terms' && (
        <GlossaryTab
          glossary={glossary}
          devices={devices}
          deviceById={deviceById}
          groupedTerms={groupedTerms}
          availableTermLetters={availableTermLetters}
          letter={letter}
          catFilter={catFilter}
          showAddForm={showAddForm}
          onChangeLetter={setLetter}
          onChangeCatFilter={setCatFilter}
          onCloseAddForm={() => setShowAddForm(false)}
          onAddEntry={onAddEntry}
          onDeleteEntry={onDeleteEntry}
          onJumpToDevice={handleJumpToSpecies}
        />
      )}

      {subTab === 'codes' && <CodesDecoderTab />}
    </div>
  );
}
