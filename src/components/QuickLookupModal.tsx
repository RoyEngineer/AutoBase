import { useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  Building2,
  ClipboardList,
  Clock,
  CornerDownLeft,
  Cpu,
  GitCompareArrows,
  GraduationCap,
  Layers,
  LayoutGrid,
  Search,
  SunMoon,
  Wrench,
  X,
} from 'lucide-react';
import type {
  ActiveTab,
  CatalogModel,
  Device,
  GlobalBrand,
  GlossaryEntry,
} from '../types/gallery';
import { buildSearchHaystack, matchesSearch } from '../utils/searchUtils';

export interface RecentLookupEntry {
  kind: 'device' | 'model';
  id: string;
  title: string;
  subtitle: string;
}

interface LookupItem {
  id: string;
  kind: 'recent' | 'command' | 'model' | 'glossary' | 'device' | 'brand';
  title: string;
  subtitle: string;
  badge: string;
  device?: Device;
  model?: CatalogModel;
  brandId?: string;
  termQuery?: string;
  run?: () => void;
  icon?: typeof Search;
}

interface QuickLookupModalProps {
  devices: Device[];
  catalogModels: CatalogModel[];
  brands: GlobalBrand[];
  glossary: GlossaryEntry[];
  recentItems?: RecentLookupEntry[];
  onClose: () => void;
  onOpenDevice: (device: Device) => void;
  onOpenModel: (model: CatalogModel) => void;
  onOpenDictionaryTerm: (query: string) => void;
  onOpenGlobalTab: (brandId?: string) => void;
  onNavigateTab?: (tab: ActiveTab) => void;
  onOpenBom?: () => void;
  onToggleTheme?: () => void;
}

export function QuickLookupModal({
  devices,
  catalogModels,
  brands,
  glossary,
  recentItems = [],
  onClose,
  onOpenDevice,
  onOpenModel,
  onOpenDictionaryTerm,
  onOpenGlobalTab,
  onNavigateTab,
  onOpenBom,
  onToggleTheme,
}: QuickLookupModalProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const activeItemRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    activeItemRef.current?.scrollIntoView({ block: 'nearest' });
  }, [activeIndex]);

  const modelById = useMemo(() => new Map(catalogModels.map((m) => [m.id, m])), [catalogModels]);
  const deviceById = useMemo(() => new Map(devices.map((d) => [d.id, d])), [devices]);

  const quickCommands = useMemo(() => {
    const cmds: Array<{ id: string; title: string; subtitle: string; keywords: string; badge: string; icon: typeof Search; run: () => void }> = [];
    if (onNavigateTab) {
      cmds.push(
        { id: 'cmd-tools', title: 'Công cụ: 6 máy tính & Mạch đấu nối', subtitle: 'Động cơ, 4–20mA, PSU 24V, sụt áp cáp, tỏa nhiệt tủ, khí nén', keywords: 'cong cu may tinh tool calculator analog motor psu cap nhiet khi nen', badge: 'LỆNH', icon: Wrench, run: () => onNavigateTab('tools') },
        { id: 'cmd-quiz', title: 'Luyện tập Kỹ sư (Quiz)', subtitle: 'Nhìn ảnh đoán thiết bị, IEC/P&ID, tình huống thực tế', keywords: 'luyen tap quiz trac nghiem hoc kiem tra', badge: 'LỆNH', icon: GraduationCap, run: () => onNavigateTab('quiz') },
        { id: 'cmd-panel', title: 'Sơ đồ Tủ điện mẫu (3 tủ)', subtitle: 'Tủ điều khiển chính, MCC/VFD, PLC/Safety PL e', keywords: 'tu dien panel map mcc plc safety', badge: 'LỆNH', icon: LayoutGrid, run: () => onNavigateTab('panel') },
        { id: 'cmd-compare', title: 'So sánh 2 thiết bị', subtitle: 'Đặt cạnh thông số, nguyên lý & ký hiệu IEC', keywords: 'so sanh compare diff', badge: 'LỆNH', icon: GitCompareArrows, run: () => onNavigateTab('compare') },
      );
    }
    if (onOpenBom) {
      cmds.push({ id: 'cmd-bom', title: 'Mở bảng vật tư (BOM đa dự án)', subtitle: 'Chỉnh SL, Tag và xuất file Excel (.csv)', keywords: 'bom du toan vat tu excel csv', badge: 'LỆNH', icon: ClipboardList, run: onOpenBom });
    }
    if (onToggleTheme) {
      cmds.push({ id: 'cmd-theme', title: 'Đổi giao diện Sáng / Tối', subtitle: 'Chuyển nhanh giữa nền trắng tối giản & nền tối', keywords: 'sang toi theme dark light giao dien', badge: 'LỆNH', icon: SunMoon, run: onToggleTheme });
    }
    return cmds.map((c) => ({ ...c, hay: buildSearchHaystack([c.title, c.subtitle, c.keywords]) }));
  }, [onNavigateTab, onOpenBom, onToggleTheme]);

  const modelIdx = useMemo(
    () =>
      catalogModels.map((m) => ({
        item: m,
        hay: buildSearchHaystack([
          m.modelCode,
          m.seriesName,
          m.variantLabel,
          m.brandName,
          m.keySpecs,
        ]),
      })),
    [catalogModels],
  );

  const deviceIdx = useMemo(
    () =>
      devices.map((d) => ({
        item: d,
        hay: buildSearchHaystack([d.name, d.englishName, d.code, d.nfpaCode, d.summary]),
      })),
    [devices],
  );

  const glossaryIdx = useMemo(
    () =>
      glossary.map((g) => ({
        item: g,
        hay: buildSearchHaystack([g.term, g.fullName, g.vietnameseTitle, g.definition]),
      })),
    [glossary],
  );

  const brandIdx = useMemo(
    () =>
      brands.map((b) => ({
        item: b,
        hay: buildSearchHaystack([b.name, b.country, b.flagshipEcosystem]),
      })),
    [brands],
  );

  const results: LookupItem[] = useMemo(() => {
    const q = query.trim();
    const out: LookupItem[] = [];

    if (!q) {
      // 1. Recent viewed items
      for (const r of recentItems.slice(0, 4)) {
        if (r.kind === 'device') {
          const d = deviceById.get(r.id);
          if (d) out.push({ id: `r-d-${r.id}`, kind: 'recent', title: r.title, subtitle: r.subtitle, badge: 'GẦN ĐÂY', device: d });
        } else {
          const m = modelById.get(r.id);
          if (m) out.push({ id: `r-m-${r.id}`, kind: 'recent', title: r.title, subtitle: r.subtitle, badge: 'GẦN ĐÂY', model: m });
        }
      }
      // 2. Quick commands
      for (const c of quickCommands.slice(0, 4)) {
        out.push({ id: c.id, kind: 'command', title: c.title, subtitle: c.subtitle, badge: c.badge, icon: c.icon, run: c.run });
      }
      // 3. Popular models
      catalogModels.slice(0, 3).forEach((m) =>
        out.push({
          id: `m-${m.id}`,
          kind: 'model',
          title: `${m.modelCode} — ${m.brandName}`,
          subtitle: `${m.seriesName} · ${m.variantLabel}`,
          badge: 'MODEL',
          model: m,
        }),
      );
      return out;
    }

    // Commands matching query first
    for (const c of quickCommands) {
      if (matchesSearch(c.hay, q)) {
        out.push({ id: c.id, kind: 'command', title: c.title, subtitle: c.subtitle, badge: c.badge, icon: c.icon, run: c.run });
      }
    }

    let mCount = 0;
    for (const { item: m, hay } of modelIdx) {
      if (mCount >= 8) break;
      if (matchesSearch(hay, q)) {
        out.push({
          id: `m-${m.id}`,
          kind: 'model',
          title: `${m.modelCode} — ${m.brandName}`,
          subtitle: `${m.seriesName} · ${m.variantLabel}`,
          badge: 'MODEL',
          model: m,
        });
        mCount += 1;
      }
    }

    let dCount = 0;
    for (const { item: d, hay } of deviceIdx) {
      if (dCount >= 5) break;
      if (matchesSearch(hay, q)) {
        out.push({
          id: `d-${d.id}`,
          kind: 'device',
          title: d.name,
          subtitle: `${d.englishName} · ${d.code}`,
          badge: 'THIẾT BỊ',
          device: d,
        });
        dCount += 1;
      }
    }

    let gCount = 0;
    for (const { item: g, hay } of glossaryIdx) {
      if (gCount >= 5) break;
      if (matchesSearch(hay, q)) {
        out.push({
          id: `g-${g.id}`,
          kind: 'glossary',
          title: `${g.term} — ${g.vietnameseTitle}`,
          subtitle: g.definition.slice(0, 90),
          badge: 'TỪ ĐIỂN',
          termQuery: g.term,
        });
        gCount += 1;
      }
    }

    let bCount = 0;
    for (const { item: b, hay } of brandIdx) {
      if (bCount >= 4) break;
      if (matchesSearch(hay, q)) {
        out.push({
          id: `b-${b.id}`,
          kind: 'brand',
          title: `${b.name} (${b.country})`,
          subtitle: b.flagshipEcosystem,
          badge: 'HÃNG',
          brandId: b.id,
        });
        bCount += 1;
      }
    }

    return out;
  }, [query, recentItems, quickCommands, catalogModels, deviceById, modelById, modelIdx, deviceIdx, glossaryIdx, brandIdx]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  const handleSelect = (item: LookupItem) => {
    if (item.kind === 'command' && item.run) {
      item.run();
    } else if (item.model) {
      onOpenModel(item.model);
    } else if (item.device) {
      onOpenDevice(item.device);
    } else if (item.kind === 'glossary' && item.termQuery) {
      onOpenDictionaryTerm(item.termQuery);
    } else if (item.kind === 'brand') {
      onOpenGlobalTab(item.brandId);
    }
    onClose();
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((i) => Math.min(i + 1, Math.max(0, results.length - 1)));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((i) => Math.max(0, i - 1));
      } else if (e.key === 'Enter' && results[activeIndex]) {
        e.preventDefault();
        handleSelect(results[activeIndex]);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [results, activeIndex]);

  return (
    <div
      className="fixed inset-0 z-[70] flex items-start justify-center pt-[9vh] px-3 bg-black/35 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Tra cứu nhanh AutoBase"
        className="w-full max-w-2xl rounded-2xl border overflow-hidden animate-modal-in"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-subtle)',
          boxShadow: 'var(--shadow-modal)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-4 py-3.5 border-b flex items-center gap-3" style={{ borderColor: 'var(--border-subtle)' }}>
          <Search className="w-4 h-4 shrink-0" style={{ color: 'var(--text-muted)' }} />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Tìm ${catalogModels.length.toLocaleString('vi-VN')} mã model, ${devices.length} thiết bị, hãng hoặc gõ lệnh (bom, quiz, may tinh)...`}
            className="flex-1 bg-transparent outline-none text-sm"
            style={{ color: 'var(--text-primary)' }}
          />
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded cursor-pointer"
            style={{ color: 'var(--text-muted)' }}
            aria-label="Đóng"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[58vh] overflow-y-auto p-2 space-y-0.5">
          {results.length === 0 ? (
            <div className="py-12 text-center text-sm" style={{ color: 'var(--text-muted)' }}>
              Không tìm thấy kết quả cho &ldquo;{query}&rdquo;.
            </div>
          ) : (
            results.map((item, idx) => {
              const active = idx === activeIndex;
              const Icon =
                item.icon ||
                (item.kind === 'recent'
                  ? Clock
                  : item.kind === 'glossary'
                    ? BookOpen
                    : item.kind === 'model'
                      ? Layers
                      : item.kind === 'brand'
                        ? Building2
                        : Cpu);

              return (
                <button
                  key={item.id}
                  ref={active ? activeItemRef : null}
                  type="button"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => handleSelect(item)}
                  className="w-full text-left px-3 py-2.5 rounded-lg flex items-center gap-3 cursor-pointer transition-colors"
                  style={{
                    backgroundColor: active ? 'var(--bg-hover)' : 'transparent',
                  }}
                >
                  <Icon className="w-4 h-4 shrink-0" style={{ color: 'var(--text-muted)' }} />
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-medium truncate" style={{ color: 'var(--text-primary)' }}>
                      {item.title}
                    </div>
                    <p className="text-[11px] truncate" style={{ color: 'var(--text-muted)' }}>
                      {item.subtitle}
                    </p>
                  </div>
                  <span
                    className="font-mono-tech text-[10px] px-1.5 py-0.5 rounded shrink-0"
                    style={{
                      backgroundColor: item.kind === 'command' ? 'var(--accent-primary-soft)' : 'var(--bg-inset)',
                      color: item.kind === 'command' ? 'var(--accent-primary-text)' : 'var(--text-muted)',
                    }}
                  >
                    {item.badge}
                  </span>
                  {active && <CornerDownLeft className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--text-muted)' }} />}
                </button>
              );
            })
          )}
        </div>

        <div
          className="px-4 py-2 border-t flex items-center justify-between text-[11px] font-mono-tech"
          style={{ backgroundColor: 'var(--bg-inset)', borderColor: 'var(--border-subtle)', color: 'var(--text-muted)' }}
        >
          <span>↑ ↓ di chuyển · Enter mở · Esc đóng · ? phím tắt</span>
          <span>AutoBase · {brands.length} hãng · {catalogModels.length.toLocaleString('vi-VN')} mẫu mã</span>
        </div>
      </div>
    </div>
  );
}
