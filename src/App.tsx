import { Suspense, lazy, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Loader2, CheckCircle2, AlertTriangle, Info } from 'lucide-react';
import type {
  ActiveTab,
  BomItem,
  BomProject,
  CatalogModel,
  Device,
  GalleryData,
  GlossaryEntry,
  MasteryLevel,
  PanelMap,
  StorageMode,
  ThemeMode,
} from './types/gallery';
import {
  checkLocalApi,
  exportGalleryJson,
  loadCatalogModels,
  loadGalleryData,
  saveCatalogModels,
  saveGalleryData,
} from './services/storage';
import { Header } from './components/Header';
import { MobileBottomNav } from './components/MobileBottomNav';
import { ScrollToTopButton } from './components/ScrollToTopButton';
import { DictionaryView } from './components/DictionaryView';
import type { DictNavIntent, DictSubTab } from './components/DictionaryView';
import type { RecentLookupEntry } from './components/QuickLookupModal';
import { parseHashState, syncHashState } from './utils/urlState';

// Lazy-loaded secondary views & modals (keeps pdfjs-dist out of initial bundle)
const GalleryView = lazy(() => import('./components/GalleryView').then((m) => ({ default: m.GalleryView })));
const GlobalCatalogView = lazy(() => import('./components/GlobalCatalogView').then((m) => ({ default: m.GlobalCatalogView })));
const CompareView = lazy(() => import('./components/CompareView').then((m) => ({ default: m.CompareView })));
const PanelMapView = lazy(() => import('./components/PanelMapView').then((m) => ({ default: m.PanelMapView })));
const ToolsView = lazy(() => import('./components/ToolsView').then((m) => ({ default: m.ToolsView })));
const QuizView = lazy(() => import('./components/QuizView').then((m) => ({ default: m.QuizView })));
const BomDrawer = lazy(() => import('./components/BomDrawer').then((m) => ({ default: m.BomDrawer })));
const ShortcutsModal = lazy(() => import('./components/ShortcutsModal').then((m) => ({ default: m.ShortcutsModal })));
const DeviceDetailModal = lazy(() => import('./components/DeviceDetailModal').then((m) => ({ default: m.DeviceDetailModal })));
const DeviceFormModal = lazy(() => import('./components/DeviceFormModal').then((m) => ({ default: m.DeviceFormModal })));
const CollectorModal = lazy(() => import('./components/CollectorModal').then((m) => ({ default: m.CollectorModal })));
const QuickLookupModal = lazy(() => import('./components/QuickLookupModal').then((m) => ({ default: m.QuickLookupModal })));

const THEME_STORAGE_KEY = 'autodex_theme_v3';
const BOM_LEGACY_KEY = 'autobase_bom_v1';
const BOM_PROJECTS_KEY = 'autobase_bom_projects_v2';
const RECENT_STORAGE_KEY = 'autobase_recent_v1';
const DEFAULT_PROJECT_ID = 'proj-default';

interface ToastState {
  id: number;
  message: string;
  type: 'success' | 'error' | 'info';
}

function ViewFallback() {
  return (
    <div className="py-24 flex items-center justify-center">
      <Loader2 className="w-6 h-6 animate-spin" style={{ color: 'var(--text-muted)' }} />
    </div>
  );
}

export default function App() {
  const initialHashRef = useRef(parseHashState());

  const [theme, setTheme] = useState<ThemeMode>(() => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      return saved === 'dark' ? 'dark' : 'light';
    } catch {
      return 'light';
    }
  });

  const [activeTab, setActiveTab] = useState<ActiveTab>(
    initialHashRef.current.tab || 'dictionary',
  );
  const [dictState, setDictState] = useState<{
    sub: DictSubTab;
    device?: string;
    model?: string;
  }>({
    sub: initialHashRef.current.sub || 'pokedex',
    device: initialHashRef.current.device,
    model: initialHashRef.current.model,
  });

  const [data, setData] = useState<GalleryData>({
    version: 3,
    brands: [],
    devices: [],
    panels: [],
    glossary: [],
  });
  const [catalogModels, setCatalogModels] = useState<CatalogModel[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [isLocalDev, setIsLocalDev] = useState(false);
  const [storageMode, setStorageMode] = useState<StorageMode>('static-localstorage');
  const [isSaving, setIsSaving] = useState(false);

  const [selectedDeviceId, setSelectedDeviceId] = useState<string | null>(null);
  const [editingDevice, setEditingDevice] = useState<Device | null>(null);
  const [prefillDraft, setPrefillDraft] = useState<Partial<Device> | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [showCollector, setShowCollector] = useState(false);
  const [showQuickLookup, setShowQuickLookup] = useState(false);
  const [showBomDrawer, setShowBomDrawer] = useState(false);
  const [showShortcuts, setShowShortcuts] = useState(false);
  const [globalBrandFocus, setGlobalBrandFocus] = useState<{ brandId: string; nonce: number } | null>(null);
  const [dictNavIntent, setDictNavIntent] = useState<DictNavIntent | null>(null);

  const [recentItems, setRecentItems] = useState<RecentLookupEntry[]>(() => {
    try {
      const raw = localStorage.getItem(RECENT_STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? (parsed as RecentLookupEntry[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(RECENT_STORAGE_KEY, JSON.stringify(recentItems));
    } catch {
      // ignore
    }
  }, [recentItems]);

  const recordRecent = useCallback((entry: RecentLookupEntry) => {
    setRecentItems((prev) => {
      const dedup = prev.filter((x) => !(x.kind === entry.kind && x.id === entry.id));
      return [entry, ...dedup].slice(0, 6);
    });
  }, []);

  const [bomProjects, setBomProjects] = useState<BomProject[]>(() => {
    try {
      const savedV2 = localStorage.getItem(BOM_PROJECTS_KEY);
      if (savedV2) {
        const parsed = JSON.parse(savedV2);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed as BomProject[];
      }
      // Migrate legacy single-BOM items cleanly on first load
      const legacyRaw = localStorage.getItem(BOM_LEGACY_KEY);
      const legacyItems = legacyRaw ? JSON.parse(legacyRaw) : [];
      return [
        {
          id: DEFAULT_PROJECT_ID,
          name: 'Dự án chính',
          createdAt: new Date().toISOString(),
          items: Array.isArray(legacyItems) ? (legacyItems as BomItem[]) : [],
        },
      ];
    } catch {
      return [
        {
          id: DEFAULT_PROJECT_ID,
          name: 'Dự án chính',
          createdAt: new Date().toISOString(),
          items: [],
        },
      ];
    }
  });

  const [activeBomProjectId, setActiveBomProjectId] = useState<string>(
    () => bomProjects[0]?.id || DEFAULT_PROJECT_ID,
  );

  useEffect(() => {
    try {
      localStorage.setItem(BOM_PROJECTS_KEY, JSON.stringify(bomProjects));
    } catch {
      // ignore storage quota errors
    }
  }, [bomProjects]);

  const activeBomProject = useMemo(
    () => bomProjects.find((p) => p.id === activeBomProjectId) || bomProjects[0],
    [bomProjects, activeBomProjectId],
  );
  const bomItems = activeBomProject?.items || [];

  const bomModelIds = useMemo(
    () => new Set(bomItems.map((it) => it.modelId)),
    [bomItems],
  );

  const [compareIds, setCompareIds] = useState<string[]>(() => {
    if (initialHashRef.current.left && initialHashRef.current.right) {
      return [initialHashRef.current.left, initialHashRef.current.right];
    }
    return ['vfd', 'soft-starter'];
  });
  const [toast, setToast] = useState<ToastState | null>(null);

  // Sync URL hash for deep-linking & F5 persistence
  useEffect(() => {
    if (loading) return;
    if (activeTab === 'dictionary') {
      syncHashState({
        tab: 'dictionary',
        sub: dictState.sub,
        device: dictState.sub === 'pokedex' ? dictState.device : undefined,
        model: dictState.sub === 'models' ? dictState.model : undefined,
      });
    } else if (activeTab === 'compare') {
      syncHashState({
        tab: 'compare',
        left: compareIds[0],
        right: compareIds[1],
      });
    } else {
      syncHashState({ tab: activeTab });
    }
  }, [loading, activeTab, dictState.sub, dictState.device, dictState.model, compareIds]);

  // Support browser Back/Forward navigation
  useEffect(() => {
    const onHash = () => {
      const parsed = parseHashState();
      const nextTab = parsed.tab || 'dictionary';
      setActiveTab(nextTab);
      if (parsed.left && parsed.right) {
        setCompareIds([parsed.left, parsed.right]);
      }
      if (parsed.sub || parsed.device || parsed.model) {
        setDictNavIntent({
          subTab: parsed.sub || 'pokedex',
          speciesId: parsed.device,
          modelId: parsed.model,
          nonce: Date.now(),
        });
      }
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  // Global keyboard shortcuts (Ctrl+K, /, ?, B, Alt+1..7)
  useEffect(() => {
    const tabMap: Record<string, ActiveTab> = {
      '1': 'dictionary',
      '2': 'gallery',
      '3': 'global',
      '4': 'compare',
      '5': 'panel',
      '6': 'tools',
      '7': 'quiz',
    };
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName?.toLowerCase();
      const typing =
        tag === 'input' ||
        tag === 'textarea' ||
        tag === 'select' ||
        Boolean(target?.isContentEditable);

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setShowQuickLookup((v) => !v);
        return;
      }
      if (e.altKey && !e.ctrlKey && !e.metaKey && e.key in tabMap) {
        e.preventDefault();
        setActiveTab(tabMap[e.key]);
        return;
      }
      if (typing || e.ctrlKey || e.metaKey || e.altKey) return;

      if (e.key === '/') {
        e.preventDefault();
        setShowQuickLookup(true);
      } else if (e.key === '?') {
        e.preventDefault();
        setShowShortcuts((v) => !v);
      } else if (e.key.toLowerCase() === 'b' && !showQuickLookup && !showShortcuts) {
        e.preventDefault();
        setShowBomDrawer((v) => !v);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [showQuickLookup, showShortcuts]);

  const notify = useCallback(
    (message: string, type: 'success' | 'error' | 'info' = 'success') => {
      const id = Date.now();
      setToast({ id, message, type });
      window.setTimeout(() => {
        setToast((prev) => (prev?.id === id ? null : prev));
      }, 3400);
    },
    [],
  );

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // ignore
    }
  }, [theme]);

  useEffect(() => {
    let active = true;
    async function init() {
      try {
        const localWritable = await checkLocalApi();
        if (!active) return;
        setIsLocalDev(localWritable);
        setStorageMode(localWritable ? 'local-dev' : 'static-localstorage');

        const [loaded, loadedModels] = await Promise.all([
          loadGalleryData(localWritable),
          loadCatalogModels(localWritable),
        ]);
        if (!active) return;
        setData(loaded);
        setCatalogModels(loadedModels);

        if (!initialHashRef.current.left && !initialHashRef.current.right && loaded.devices.length >= 2) {
          const hasVfd = loaded.devices.some((d) => d.id === 'vfd');
          const hasSoft = loaded.devices.some((d) => d.id === 'soft-starter');
          if (hasVfd && hasSoft) {
            setCompareIds(['vfd', 'soft-starter']);
          } else {
            setCompareIds([loaded.devices[0].id, loaded.devices[1].id]);
          }
        }
      } catch (err) {
        if (!active) return;
        setLoadError(err instanceof Error ? err.message : 'Lỗi tải dữ liệu thư viện');
      } finally {
        if (active) setLoading(false);
      }
    }
    init();
    return () => {
      active = false;
    };
  }, []);

  const handleDictStateChange = useCallback(
    (next: { sub: DictSubTab; device?: string; model?: string }) => {
      setDictState((prev) => {
        if (prev.sub === next.sub && prev.device === next.device && prev.model === next.model) {
          return prev;
        }
        return next;
      });
    },
    [],
  );

  const persist = useCallback(
    async (nextData: GalleryData, successMsg?: string) => {
      setData(nextData);
      setIsSaving(true);
      const res = await saveGalleryData(nextData, isLocalDev);
      setIsSaving(false);
      setStorageMode(res.mode);
      if (res.ok) {
        if (successMsg) notify(successMsg, 'success');
      } else {
        notify(`Không thể lưu dữ liệu: ${res.error || 'Lỗi không xác định'}`, 'error');
      }
    },
    [isLocalDev, notify],
  );

  const persistCatalog = useCallback(
    async (nextModels: CatalogModel[], successMsg?: string) => {
      setCatalogModels(nextModels);
      setIsSaving(true);
      const res = await saveCatalogModels(nextModels, isLocalDev);
      setIsSaving(false);
      setStorageMode(res.mode);
      if (res.ok) {
        if (successMsg) notify(successMsg, 'success');
      } else {
        notify(`Không thể lưu catalog: ${res.error || 'Lỗi không xác định'}`, 'error');
      }
    },
    [isLocalDev, notify],
  );

  const handleToggleModelBookmark = async (modelId: string) => {
    const target = catalogModels.find((m) => m.id === modelId);
    if (!target) return;
    const nextModels = catalogModels.map((m) =>
      m.id === modelId ? { ...m, bookmarked: !m.bookmarked } : m,
    );
    await persistCatalog(
      nextModels,
      target.bookmarked ? `Đã bỏ ghim ${target.modelCode}` : `Đã ghim ${target.modelCode}`,
    );
  };

  const handleAddCatalogModel = async (model: CatalogModel) => {
    await persistCatalog(
      [model, ...catalogModels],
      `Đã thêm mẫu mã ${model.modelCode} (${model.brandName})`,
    );
  };

  const handleDeleteCatalogModel = async (modelId: string) => {
    const target = catalogModels.find((m) => m.id === modelId);
    await persistCatalog(
      catalogModels.filter((m) => m.id !== modelId),
      target ? `Đã xóa mẫu mã ${target.modelCode}` : 'Đã xóa mẫu mã',
    );
  };

  const handleUpdateModelImage = async (
    modelId: string,
    imageUrl: string,
    applyToSeries: boolean,
    attribution?: string,
    sourceUrl?: string,
  ) => {
    const target = catalogModels.find((m) => m.id === modelId);
    if (!target) return;
    let count = 0;
    const nextModels = catalogModels.map((m) => {
      const match = applyToSeries
        ? m.brandId === target.brandId && m.seriesName === target.seriesName
        : m.id === modelId;
      if (!match) return m;
      count += 1;
      return {
        ...m,
        imageUrl,
        imageMatch: 'user' as const,
        imageAttribution: attribution || 'Ảnh người dùng gắn',
        imageSourceUrl: sourceUrl,
      };
    });
    await persistCatalog(
      nextModels,
      applyToSeries
        ? `Đã gắn ảnh riêng cho cả dòng ${target.seriesName} (${count} mẫu)`
        : `Đã gắn ảnh riêng cho ${target.modelCode}`,
    );
  };

  const handleOpenModelInDex = (model: CatalogModel) => {
    recordRecent({
      kind: 'model',
      id: model.id,
      title: `${model.modelCode} — ${model.brandName}`,
      subtitle: `${model.seriesName} · ${model.variantLabel}`,
    });
    setDictNavIntent({ subTab: 'models', modelId: model.id, nonce: Date.now() });
    setActiveTab('dictionary');
  };

  const handleOpenDeviceModal = (device: Device) => {
    recordRecent({
      kind: 'device',
      id: device.id,
      title: device.name,
      subtitle: `${device.englishName} · ${device.code}`,
    });
    setSelectedDeviceId(device.id);
  };

  const handleCompareDevice = (device: Device) => {
    const related = (device.relatedDeviceIds || []).find((rid) =>
      data.devices.some((d) => d.id === rid && d.id !== device.id),
    );
    const fallback = data.devices.find((d) => d.id !== device.id)?.id || device.id;
    setCompareIds([device.id, related || fallback]);
    setActiveTab('compare');
  };

  const handleAddToBom = useCallback(
    (model: CatalogModel) => {
      const dev = data.devices.find((d) => d.id === model.deviceId);
      const targetProjId = activeBomProject?.id || DEFAULT_PROJECT_ID;
      setBomProjects((prev) =>
        prev.map((proj) => {
          if (proj.id !== targetProjId) return proj;
          const existing = proj.items.find((it) => it.modelId === model.id);
          if (existing) {
            return {
              ...proj,
              items: proj.items.map((it) =>
                it.modelId === model.id ? { ...it, qty: it.qty + 1 } : it,
              ),
            };
          }
          const newItem: BomItem = {
            id: `bom-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
            modelId: model.id,
            modelCode: model.modelCode,
            brandName: model.brandName,
            seriesName: model.seriesName,
            variantLabel: model.variantLabel,
            deviceId: model.deviceId,
            deviceName: dev?.name || model.deviceId,
            tag: '',
            qty: 1,
            note: '',
            officialUrl: model.officialUrl,
            pdfSearchUrl: model.pdfSearchUrl,
          };
          return { ...proj, items: [newItem, ...proj.items] };
        }),
      );
      notify(`Đã thêm ${model.modelCode} vào "${activeBomProject?.name || 'Dự án chính'}"`);
    },
    [data.devices, activeBomProject, notify],
  );

  const handleUpdateBomItem = useCallback(
    (id: string, patch: Partial<BomItem>) => {
      const targetProjId = activeBomProject?.id || DEFAULT_PROJECT_ID;
      setBomProjects((prev) =>
        prev.map((proj) =>
          proj.id !== targetProjId
            ? proj
            : { ...proj, items: proj.items.map((it) => (it.id === id ? { ...it, ...patch } : it)) },
        ),
      );
    },
    [activeBomProject],
  );

  const handleRemoveBomItem = useCallback(
    (id: string) => {
      const targetProjId = activeBomProject?.id || DEFAULT_PROJECT_ID;
      setBomProjects((prev) =>
        prev.map((proj) =>
          proj.id !== targetProjId
            ? proj
            : { ...proj, items: proj.items.filter((it) => it.id !== id) },
        ),
      );
    },
    [activeBomProject],
  );

  const handleClearBom = useCallback(() => {
    const targetProjId = activeBomProject?.id || DEFAULT_PROJECT_ID;
    setBomProjects((prev) =>
      prev.map((proj) => (proj.id !== targetProjId ? proj : { ...proj, items: [] })),
    );
    notify(`Đã xóa hết vật tư trong "${activeBomProject?.name || 'Dự án'}"`, 'info');
  }, [activeBomProject, notify]);

  const handleCreateBomProject = useCallback(
    (name: string) => {
      const newProj: BomProject = {
        id: `proj-${Date.now().toString(36)}`,
        name,
        createdAt: new Date().toISOString(),
        items: [],
      };
      setBomProjects((prev) => [...prev, newProj]);
      setActiveBomProjectId(newProj.id);
      notify(`Đã tạo dự án BOM "${name}"`);
    },
    [notify],
  );

  const handleRenameBomProject = useCallback(
    (id: string, name: string) => {
      setBomProjects((prev) => prev.map((p) => (p.id === id ? { ...p, name } : p)));
      notify(`Đã đổi tên dự án thành "${name}"`);
    },
    [notify],
  );

  const handleDeleteBomProject = useCallback(
    (id: string) => {
      setBomProjects((prev) => {
        if (prev.length <= 1) return prev;
        const next = prev.filter((p) => p.id !== id);
        if (activeBomProjectId === id && next[0]) {
          setActiveBomProjectId(next[0].id);
        }
        return next;
      });
      notify('Đã xóa dự án BOM', 'info');
    },
    [activeBomProjectId, notify],
  );

  const handleSaveDevice = async (device: Device) => {
    const exists = data.devices.some((d) => d.id === device.id);
    const nextDevices = exists
      ? data.devices.map((d) => (d.id === device.id ? device : d))
      : [device, ...data.devices];

    await persist(
      { ...data, devices: nextDevices },
      exists ? `Đã cập nhật "${device.name}"` : `Đã thêm "${device.name}" vào thư viện`,
    );
    setShowAddForm(false);
    setEditingDevice(null);
    setPrefillDraft(null);
  };

  const handleBulkAddDevices = async (newDevices: Device[]) => {
    await persist(
      { ...data, devices: [...newDevices, ...data.devices] },
      `Đã nhập thành công ${newDevices.length} thiết bị từ CSV`,
    );
  };

  const handleAttachWikiImage = async (
    deviceId: string,
    path: string,
    attribution: string,
    sourceUrl: string,
  ) => {
    const target = data.devices.find((d) => d.id === deviceId);
    const nextDevices = data.devices.map((d) =>
      d.id === deviceId
        ? {
            ...d,
            productImage: path,
            imageAttribution: attribution,
            imageSourceUrl: sourceUrl,
          }
        : d,
    );
    await persist(
      { ...data, devices: nextDevices },
      target ? `Đã gắn ảnh thật cho "${target.name}"` : 'Đã gắn ảnh Wikimedia',
    );
  };

  const handleDeleteDevice = async (deviceId: string) => {
    const target = data.devices.find((d) => d.id === deviceId);
    const nextDevices = data.devices.filter((d) => d.id !== deviceId);
    const nextPanels = data.panels.map((p) => ({
      ...p,
      hotspots: p.hotspots.filter((h) => h.deviceId !== deviceId),
    }));
    setCompareIds((prev) => prev.filter((id) => id !== deviceId));
    setSelectedDeviceId(null);
    await persist(
      { ...data, devices: nextDevices, panels: nextPanels },
      target ? `Đã xóa "${target.name}"` : 'Đã xóa thiết bị',
    );
  };

  const handleCycleMastery = async (deviceId: string) => {
    const order: MasteryLevel[] = ['new', 'learning', 'mastered'];
    const target = data.devices.find((d) => d.id === deviceId);
    if (!target) return;
    const nextLevel = order[(order.indexOf(target.mastery) + 1) % order.length];
    await persist({
      ...data,
      devices: data.devices.map((d) =>
        d.id === deviceId ? { ...d, mastery: nextLevel } : d,
      ),
    });
  };

  const handleChangeMastery = async (deviceId: string, mastery: MasteryLevel) => {
    await persist(
      { ...data, devices: data.devices.map((d) => (d.id === deviceId ? { ...d, mastery } : d)) },
      'Đã cập nhật tiến độ học',
    );
  };

  const handleToggleBookmark = async (deviceId: string) => {
    const target = data.devices.find((d) => d.id === deviceId);
    if (!target) return;
    await persist(
      { ...data, devices: data.devices.map((d) => (d.id === deviceId ? { ...d, bookmarked: !d.bookmarked } : d)) },
      target.bookmarked ? `Đã bỏ ghim "${target.name}"` : `Đã ghim "${target.name}"`,
    );
  };

  const handleToggleCompare = (deviceId: string) => {
    setCompareIds((prev) => {
      if (prev.includes(deviceId)) return prev.filter((id) => id !== deviceId);
      if (prev.length >= 2) return [prev[1], deviceId];
      return [...prev, deviceId];
    });
  };

  const handleUpdatePanel = async (panel: PanelMap) => {
    await persist({
      ...data,
      panels: data.panels.map((p) => (p.id === panel.id ? panel : p)),
    });
  };

  const handleAddPanel = async (panel: PanelMap) => {
    await persist({ ...data, panels: [...data.panels, panel] }, `Đã tạo sơ đồ tủ "${panel.name}"`);
  };

  const handleDeletePanel = async (panelId: string) => {
    await persist({ ...data, panels: data.panels.filter((p) => p.id !== panelId) }, 'Đã xóa sơ đồ tủ điện');
  };

  const handleAddGlossaryEntry = async (entry: GlossaryEntry) => {
    await persist({ ...data, glossary: [entry, ...data.glossary] }, `Đã thêm thuật ngữ "${entry.term}"`);
  };

  const handleDeleteGlossaryEntry = async (entryId: string) => {
    await persist({ ...data, glossary: data.glossary.filter((g) => g.id !== entryId) }, 'Đã xóa mục từ điển');
  };

  const handleExport = () => {
    exportGalleryJson(data, catalogModels);
    notify(
      `Đã xuất autobase-backup.json (${data.devices.length} chủng loại + ${catalogModels.length.toLocaleString('vi-VN')} mẫu mã)`,
    );
  };

  const handleImport = async (file: File) => {
    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as GalleryData & { catalogModels?: CatalogModel[] };
      if (!Array.isArray(parsed.devices) || !Array.isArray(parsed.panels)) {
        throw new Error('File JSON không đúng định dạng { devices, panels }');
      }
      await persist(
        {
          version: 3,
          brands: Array.isArray(parsed.brands) ? parsed.brands : data.brands,
          devices: parsed.devices,
          panels: parsed.panels,
          glossary: Array.isArray(parsed.glossary) ? parsed.glossary : data.glossary,
        },
        Array.isArray(parsed.catalogModels)
          ? undefined
          : `Đã nhập ${parsed.devices.length} thiết bị & ${parsed.panels.length} sơ đồ tủ`,
      );
      if (Array.isArray(parsed.catalogModels) && parsed.catalogModels.length > 0) {
        await persistCatalog(
          parsed.catalogModels,
          `Đã khôi phục ${parsed.devices.length} thiết bị & ${parsed.catalogModels.length.toLocaleString('vi-VN')} mẫu mã`,
        );
      }
    } catch (err) {
      notify(err instanceof Error ? err.message : 'Lỗi đọc file JSON', 'error');
    }
  };

  const selectedDevice = selectedDeviceId
    ? data.devices.find((d) => d.id === selectedDeviceId) || null
    : null;
  const masteredCount = useMemo(
    () => data.devices.filter((d) => d.mastery === 'mastered').length,
    [data.devices],
  );

  return (
    <div className="min-h-screen flex flex-col">
      <Header
        activeTab={activeTab}
        onTabChange={setActiveTab}
        deviceCount={data.devices.length}
        modelCount={catalogModels.length}
        glossaryCount={data.glossary.length}
        brandCount={data.brands.length}
        compareCount={compareIds.length}
        panelCount={data.panels.length}
        bomCount={bomItems.length}
        masteredCount={masteredCount}
        onOpenBom={() => setShowBomDrawer(true)}
        onOpenShortcuts={() => setShowShortcuts(true)}
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
        storageMode={storageMode}
        isSaving={isSaving}
        onAddDevice={() => {
          setEditingDevice(null);
          setPrefillDraft(null);
          setShowAddForm(true);
        }}
        onOpenCollector={() => setShowCollector(true)}
        onOpenQuickLookup={() => setShowQuickLookup(true)}
        onExport={handleExport}
        onImport={handleImport}
      />

      <main className="flex-1 max-w-[1360px] w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 pb-24 md:pb-8">
        {loading ? (
          <div className="py-28 flex flex-col items-center justify-center gap-3" style={{ color: 'var(--text-muted)' }}>
            <Loader2 className="w-7 h-7 animate-spin" style={{ color: 'var(--text-muted)' }} />
            <p className="text-sm">Đang tải thư viện thiết bị...</p>
          </div>
        ) : loadError ? (
          <div
            className="rounded-xl p-8 border text-center max-w-lg mx-auto mt-10"
            style={{ backgroundColor: 'var(--accent-rose-soft)', borderColor: 'var(--accent-rose)' }}
          >
            <p className="font-semibold text-base" style={{ color: 'var(--accent-rose)' }}>
              Không thể khởi tạo AutoBase
            </p>
            <p className="text-sm mt-2">{loadError}</p>
          </div>
        ) : activeTab === 'dictionary' ? (
          <DictionaryView
            glossary={data.glossary}
            devices={data.devices}
            catalogModels={catalogModels}
            brands={data.brands}
            isLocalDev={isLocalDev}
            bomModelIds={bomModelIds}
            onAddToBom={handleAddToBom}
            onCompareDevice={handleCompareDevice}
            navIntent={dictNavIntent}
            initialSubTab={dictState.sub}
            initialDeviceId={dictState.device}
            initialModelId={dictState.model}
            onStateChange={handleDictStateChange}
            onOpenDevice={handleOpenDeviceModal}
            onChangeMastery={handleChangeMastery}
            onToggleBookmark={handleToggleBookmark}
            onToggleModelBookmark={handleToggleModelBookmark}
            onAddCatalogModel={handleAddCatalogModel}
            onDeleteCatalogModel={handleDeleteCatalogModel}
            onUpdateModelImage={handleUpdateModelImage}
            onAddEntry={handleAddGlossaryEntry}
            onDeleteEntry={handleDeleteGlossaryEntry}
            onNotify={notify}
          />
        ) : (
          <Suspense fallback={<ViewFallback />}>
            {activeTab === 'gallery' ? (
              <GalleryView
                devices={data.devices}
                compareIds={compareIds}
                onToggleCompare={handleToggleCompare}
                onSelectDevice={(d) => setSelectedDeviceId(d.id)}
                onCycleMastery={handleCycleMastery}
                onOpenCompareView={() => setActiveTab('compare')}
              />
            ) : activeTab === 'global' ? (
              <GlobalCatalogView
                brands={data.brands}
                devices={data.devices}
                catalogModels={catalogModels}
                bomModelIds={bomModelIds}
                focusBrandId={globalBrandFocus}
                onAddToBom={handleAddToBom}
                onOpenDevice={handleOpenDeviceModal}
                onOpenModel={handleOpenModelInDex}
              />
            ) : activeTab === 'compare' ? (
              <CompareView
                devices={data.devices}
                leftId={compareIds[0] || data.devices[0]?.id || ''}
                rightId={compareIds[1] || data.devices[1]?.id || ''}
                onChangePair={(left, right) => setCompareIds([left, right])}
                onOpenDevice={(d) => setSelectedDeviceId(d.id)}
              />
            ) : activeTab === 'tools' ? (
              <ToolsView
                catalogModels={catalogModels}
                bomModelIds={bomModelIds}
                onAddToBom={handleAddToBom}
                onOpenModel={handleOpenModelInDex}
              />
            ) : activeTab === 'quiz' ? (
              <QuizView
                devices={data.devices}
                onOpenDevice={(d) => setSelectedDeviceId(d.id)}
                onChangeMastery={handleChangeMastery}
              />
            ) : (
              <PanelMapView
                panels={data.panels}
                devices={data.devices}
                isLocalDev={isLocalDev}
                onUpdatePanel={handleUpdatePanel}
                onAddPanel={handleAddPanel}
                onDeletePanel={handleDeletePanel}
                onOpenDevice={(d) => setSelectedDeviceId(d.id)}
                onNotify={notify}
              />
            )}
          </Suspense>
        )}
      </main>

      <footer
        className="border-t py-5 px-4 sm:px-6 text-xs mt-6"
        style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-muted)' }}
      >
        <div className="max-w-[1360px] mx-auto flex flex-wrap items-center justify-between gap-2">
          <span>
            AutoBase · {data.devices.length} chủng loại · {catalogModels.length.toLocaleString('vi-VN')} mẫu mã · {data.brands.length} hãng · {data.glossary.length} thuật ngữ
          </span>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="https://github.com/RoyEngineer/AutoBase"
              target="_blank"
              rel="noreferrer"
              className="font-mono-tech font-medium hover:underline transition-colors"
              style={{ color: 'var(--text-secondary)' }}
            >
              @RoyEngineer
            </a>
            <span>·</span>
            <span>
              {storageMode === 'local-dev'
                ? 'Tự động lưu cục bộ'
                : 'Chế độ tĩnh · Xuất JSON để sao lưu'}
            </span>
          </div>
        </div>
      </footer>

      <Suspense fallback={null}>
        {selectedDevice && !showAddForm && (
          <DeviceDetailModal
            device={selectedDevice}
            allDevices={data.devices}
            inCompare={compareIds.includes(selectedDevice.id)}
            onClose={() => setSelectedDeviceId(null)}
            onSelectRelated={(id) => setSelectedDeviceId(id)}
            onToggleBookmark={handleToggleBookmark}
            onEdit={(d) => {
              setEditingDevice(d);
              setPrefillDraft(null);
              setShowAddForm(true);
            }}
            onDelete={handleDeleteDevice}
            onToggleCompare={handleToggleCompare}
            onChangeMastery={handleChangeMastery}
          />
        )}

        {showAddForm && (
          <DeviceFormModal
            initialDevice={editingDevice}
            prefillDraft={prefillDraft}
            isLocalDev={isLocalDev}
            onClose={() => {
              setShowAddForm(false);
              setEditingDevice(null);
              setPrefillDraft(null);
            }}
            onSave={handleSaveDevice}
            onNotify={notify}
          />
        )}

        {showCollector && (
          <CollectorModal
            brands={data.brands}
            devices={data.devices}
            isLocalDev={isLocalDev}
            onClose={() => setShowCollector(false)}
            onBulkAddDevices={handleBulkAddDevices}
            onCreateFromPdf={(draft) => {
              setEditingDevice(null);
              setPrefillDraft(draft);
              setShowAddForm(true);
            }}
            onAttachWikiImage={handleAttachWikiImage}
            onNotify={notify}
          />
        )}

        {showBomDrawer && (
          <BomDrawer
            projects={bomProjects}
            activeProjectId={activeBomProject?.id || DEFAULT_PROJECT_ID}
            onSelectProject={setActiveBomProjectId}
            onCreateProject={handleCreateBomProject}
            onRenameProject={handleRenameBomProject}
            onDeleteProject={handleDeleteBomProject}
            onClose={() => setShowBomDrawer(false)}
            onUpdateItem={handleUpdateBomItem}
            onRemoveItem={handleRemoveBomItem}
            onClearAll={handleClearBom}
            onNotify={notify}
          />
        )}

        {showQuickLookup && (
          <QuickLookupModal
            devices={data.devices}
            catalogModels={catalogModels}
            brands={data.brands}
            glossary={data.glossary}
            recentItems={recentItems}
            onClose={() => setShowQuickLookup(false)}
            onOpenDevice={handleOpenDeviceModal}
            onOpenModel={handleOpenModelInDex}
            onOpenDictionaryTerm={(q) => {
              setDictNavIntent({ subTab: 'terms', query: q, nonce: Date.now() });
              setActiveTab('dictionary');
            }}
            onOpenGlobalTab={(brandId) => {
              if (brandId) setGlobalBrandFocus({ brandId, nonce: Date.now() });
              setActiveTab('global');
            }}
            onNavigateTab={setActiveTab}
            onOpenBom={() => setShowBomDrawer(true)}
            onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
          />
        )}

        {showShortcuts && <ShortcutsModal onClose={() => setShowShortcuts(false)} />}
      </Suspense>

      <MobileBottomNav
        activeTab={activeTab}
        bomCount={bomItems.length}
        onTabChange={setActiveTab}
        onOpenBom={() => setShowBomDrawer(true)}
        onOpenShortcuts={() => setShowShortcuts(true)}
      />

      <ScrollToTopButton />

      {toast && (
        <div
          className="no-print fixed bottom-20 md:bottom-5 right-4 md:right-5 z-[60] max-w-sm px-4 py-3 rounded-xl border shadow-xl flex items-center gap-2.5 text-xs sm:text-sm font-medium backdrop-blur-md animate-toast-in"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-strong)',
            color: 'var(--text-primary)',
          }}
        >
          {toast.type === 'error' ? (
            <AlertTriangle className="w-4 h-4 shrink-0" style={{ color: 'var(--accent-rose)' }} />
          ) : toast.type === 'info' ? (
            <Info className="w-4 h-4 shrink-0" style={{ color: 'var(--accent-amber)' }} />
          ) : (
            <CheckCircle2 className="w-4 h-4 shrink-0" style={{ color: 'var(--accent-emerald)' }} />
          )}
          <span>{toast.message}</span>
        </div>
      )}
    </div>
  );
}
