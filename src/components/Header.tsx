import { useRef } from 'react';
import {
  Plus,
  Download,
  Upload,
  Sun,
  Moon,
  Search,
  Loader2,
  FolderInput,
  ClipboardList,
  HelpCircle,
} from 'lucide-react';
import type { ActiveTab, StorageMode, ThemeMode } from '../types/gallery';

interface HeaderProps {
  activeTab: ActiveTab;
  onTabChange: (tab: ActiveTab) => void;
  deviceCount: number;
  modelCount?: number;
  glossaryCount: number;
  brandCount: number;
  compareCount: number;
  panelCount: number;
  bomCount?: number;
  masteredCount?: number;
  onOpenBom?: () => void;
  onOpenShortcuts?: () => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
  storageMode: StorageMode;
  isSaving: boolean;
  onAddDevice: () => void;
  onOpenCollector: () => void;
  onOpenQuickLookup: () => void;
  onExport: () => void;
  onImport: (file: File) => void;
}

export function Header({
  activeTab,
  onTabChange,
  deviceCount,
  bomCount = 0,
  masteredCount = 0,
  onOpenBom,
  onOpenShortcuts,
  theme,
  onToggleTheme,
  isSaving,
  onAddDevice,
  onOpenCollector,
  onOpenQuickLookup,
  onExport,
  onImport,
}: HeaderProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const navItems: { id: ActiveTab; label: string }[] = [
    { id: 'dictionary', label: 'Từ điển' },
    { id: 'gallery', label: 'Lưới ảnh' },
    { id: 'global', label: 'Hãng' },
    { id: 'compare', label: 'So sánh' },
    { id: 'panel', label: 'Tủ điện' },
    { id: 'tools', label: 'Công cụ' },
    { id: 'quiz', label: 'Luyện tập' },
  ];

  return (
    <header
      className="sticky top-0 z-40 border-b backdrop-blur-md no-print"
      style={{
        backgroundColor:
          theme === 'dark'
            ? 'rgba(15, 17, 21, 0.92)'
            : 'rgba(255, 255, 255, 0.94)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-2.5 2xl:gap-4">
        {/* Left: Minimal Brand + Navigation */}
        <div className="flex items-center gap-3 2xl:gap-5 min-w-0">
          <button
            type="button"
            onClick={() => onTabChange('dictionary')}
            className="flex items-center gap-2 shrink-0 cursor-pointer"
          >
            <div
              className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0"
              style={{
                backgroundColor: 'var(--btn-primary-bg)',
                color: 'var(--btn-primary-text)',
              }}
            >
              <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.4">
                <path d="M4 12h4l2.5-6 3 12 2.5-6H20" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <span className="text-[15px] font-semibold tracking-tight" style={{ color: 'var(--text-primary)' }}>
              AutoBase
            </span>
            {isSaving && (
              <Loader2 className="w-3.5 h-3.5 animate-spin ml-1" style={{ color: 'var(--text-muted)' }} />
            )}
          </button>

          <nav className="hidden md:flex items-center gap-0.5 2xl:gap-1 overflow-x-auto scrollbar-none">
            {navItems.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onTabChange(item.id)}
                  className="px-2 2xl:px-2.5 py-1.5 rounded-lg text-[13px] transition-colors cursor-pointer whitespace-nowrap inline-flex items-center gap-1.5"
                  style={{
                    backgroundColor: active ? 'var(--bg-hover)' : 'transparent',
                    color: active ? 'var(--text-primary)' : 'var(--text-muted)',
                    fontWeight: active ? 600 : 500,
                  }}
                >
                  <span>{item.label}</span>
                  {item.id === 'quiz' && masteredCount > 0 && (
                    <span
                      className="hidden 2xl:inline-block font-mono-tech text-[10px] px-1.5 py-0.5 rounded-full leading-none"
                      style={{ backgroundColor: 'var(--bg-inset)', color: 'var(--text-muted)' }}
                      title={`Đã nắm vững ${masteredCount}/${deviceCount} thiết bị`}
                    >
                      {masteredCount}/{deviceCount}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Right: Minimal Actions */}
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={onOpenQuickLookup}
            className="flex items-center justify-center gap-2 min-w-[36px] min-h-[36px] sm:min-w-0 sm:min-h-0 px-2 sm:px-2.5 py-1.5 rounded-lg border text-[13px] cursor-pointer transition-colors hover:border-[var(--border-strong)]"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-muted)',
            }}
            title="Tìm kiếm nhanh (Ctrl+K)"
            aria-label="Tìm kiếm nhanh"
          >
            <Search className="w-3.5 h-3.5" />
            <span className="hidden md:inline">Tìm kiếm...</span>
            <kbd
              className="hidden 2xl:inline font-mono-tech text-[10px] px-1.5 py-0.5 rounded border"
              style={{
                borderColor: 'var(--border-subtle)',
                backgroundColor: 'var(--bg-elevated)',
                color: 'var(--text-muted)',
              }}
            >
              Ctrl K
            </kbd>
          </button>

          {onOpenBom && (
            <button
              type="button"
              onClick={onOpenBom}
              className="flex items-center justify-center gap-1.5 min-w-[36px] min-h-[36px] sm:min-w-0 sm:min-h-0 px-2 sm:px-2.5 py-1.5 rounded-lg border text-[13px] font-medium cursor-pointer transition-colors hover:bg-[var(--bg-hover)]"
              style={{
                backgroundColor: bomCount > 0 ? 'var(--bg-elevated)' : 'var(--bg-surface)',
                borderColor: bomCount > 0 ? 'var(--border-strong)' : 'var(--border-subtle)',
                color: 'var(--text-primary)',
              }}
              title="Mở bảng dự toán BOM & Xuất Excel CSV"
              aria-label="Mở BOM"
            >
              <ClipboardList className="w-3.5 h-3.5" />
              <span className="hidden md:inline">BOM</span>
              {bomCount > 0 && (
                <span
                  className="font-mono-tech text-[10px] font-semibold px-1.5 py-0.5 rounded-full leading-none"
                  style={{
                    backgroundColor: 'var(--btn-primary-bg)',
                    color: 'var(--btn-primary-text)',
                  }}
                >
                  {bomCount}
                </span>
              )}
            </button>
          )}

          <button
            type="button"
            onClick={onOpenCollector}
            className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-[13px] font-medium cursor-pointer transition-colors hover:bg-[var(--bg-hover)]"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-secondary)',
            }}
            title="Nhập CSV / Trích xuất PDF / Tải ảnh Wikimedia"
          >
            <FolderInput className="w-3.5 h-3.5" />
            <span className="hidden xl:inline">Nhập</span>
          </button>

          <button
            type="button"
            onClick={onAddDevice}
            className="flex items-center justify-center gap-1 min-w-[36px] min-h-[36px] sm:min-w-0 sm:min-h-0 px-2 sm:px-3 py-1.5 rounded-lg text-[13px] font-medium cursor-pointer transition-opacity hover:opacity-90"
            style={{
              backgroundColor: 'var(--btn-primary-bg)',
              color: 'var(--btn-primary-text)',
            }}
            aria-label="Thêm thiết bị"
          >
            <Plus className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Thêm</span>
          </button>

          <div className="hidden sm:flex items-center gap-0.5 pl-1 ml-1 border-l" style={{ borderColor: 'var(--border-subtle)' }}>
            <button
              type="button"
              onClick={onExport}
              className="p-1.5 rounded-lg cursor-pointer transition-colors"
              style={{ color: 'var(--text-muted)' }}
              title="Xuất gallery-data.json"
              aria-label="Xuất JSON"
            >
              <Download className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="p-1.5 rounded-lg cursor-pointer transition-colors"
              style={{ color: 'var(--text-muted)' }}
              title="Nhập gallery-data.json"
              aria-label="Nhập JSON"
            >
              <Upload className="w-4 h-4" />
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept=".json,application/json"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) {
                  onImport(file);
                  e.target.value = '';
                }
              }}
            />
          </div>

          {onOpenShortcuts && (
            <button
              type="button"
              onClick={onOpenShortcuts}
              className="hidden sm:flex p-1.5 rounded-lg cursor-pointer transition-colors hover:bg-[var(--bg-hover)]"
              style={{ color: 'var(--text-muted)' }}
              title="Phím tắt (?)"
              aria-label="Phím tắt"
            >
              <HelpCircle className="w-4 h-4" />
            </button>
          )}

          <button
            type="button"
            onClick={onToggleTheme}
            className="min-w-[36px] min-h-[36px] sm:min-w-0 sm:min-h-0 p-1.5 flex items-center justify-center rounded-lg cursor-pointer transition-colors hover:bg-[var(--bg-hover)]"
            style={{ color: 'var(--text-muted)' }}
            title={theme === 'dark' ? 'Chuyển nền trắng sáng' : 'Chuyển nền tối'}
            aria-label="Đổi giao diện sáng/tối"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </header>
  );
}
