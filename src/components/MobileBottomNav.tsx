import { useEffect, useState } from 'react';
import {
  BookOpen,
  Building2,
  ClipboardList,
  GitCompareArrows,
  GraduationCap,
  HelpCircle,
  LayoutGrid,
  MoreHorizontal,
  Server,
  Wrench,
  X,
} from 'lucide-react';
import type { ActiveTab } from '../types/gallery';

interface MobileBottomNavProps {
  activeTab: ActiveTab;
  bomCount: number;
  onTabChange: (tab: ActiveTab) => void;
  onOpenBom: () => void;
  onOpenShortcuts?: () => void;
}

const MORE_TABS: ActiveTab[] = ['gallery', 'global', 'compare', 'panel'];

export function MobileBottomNav({
  activeTab,
  bomCount,
  onTabChange,
  onOpenBom,
  onOpenShortcuts,
}: MobileBottomNavProps) {
  const [moreOpen, setMoreOpen] = useState(false);

  useEffect(() => {
    if (!moreOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setMoreOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [moreOpen]);

  const items: Array<{ id: ActiveTab | 'bom' | 'more'; label: string; icon: typeof BookOpen }> = [
    { id: 'dictionary', label: 'Từ điển', icon: BookOpen },
    { id: 'tools', label: 'Công cụ', icon: Wrench },
    { id: 'quiz', label: 'Luyện tập', icon: GraduationCap },
    { id: 'bom', label: 'BOM', icon: ClipboardList },
    { id: 'more', label: 'Khác', icon: MoreHorizontal },
  ];

  const moreItems: Array<{
    id: ActiveTab | 'shortcuts';
    label: string;
    desc: string;
    icon: typeof LayoutGrid;
  }> = [
    { id: 'gallery', label: 'Lưới ảnh', desc: 'Duyệt nhanh toàn bộ hình ảnh thiết bị', icon: LayoutGrid },
    { id: 'global', label: 'Hãng toàn cầu', desc: 'Danh mục theo hãng & khu vực', icon: Building2 },
    { id: 'compare', label: 'So sánh', desc: 'Đặt 2 thiết bị cạnh nhau để đối chiếu', icon: GitCompareArrows },
    { id: 'panel', label: 'Tủ điện', desc: 'Sơ đồ tủ công nghiệp tương tác', icon: Server },
    ...(onOpenShortcuts
      ? [{ id: 'shortcuts' as const, label: 'Phím tắt', desc: 'Xem hướng dẫn thao tác nhanh', icon: HelpCircle }]
      : []),
  ];

  const isMoreActive = MORE_TABS.includes(activeTab);

  return (
    <>
      {moreOpen && (
        <div
          className="md:hidden fixed inset-0 z-50 flex items-end bg-black/35 backdrop-blur-[2px]"
          onClick={() => setMoreOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Thêm mục điều hướng"
            className="w-full rounded-t-2xl border-t p-4 space-y-2 animate-modal-in"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
              boxShadow: 'var(--shadow-modal)',
              paddingBottom: 'calc(env(safe-area-inset-bottom) + 16px)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-1 pb-2 border-b" style={{ borderColor: 'var(--border-subtle)' }}>
              <span className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
                Phân hệ khác
              </span>
              <button
                type="button"
                onClick={() => setMoreOpen(false)}
                className="min-w-[36px] min-h-[36px] rounded-lg border flex items-center justify-center cursor-pointer"
                style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-secondary)' }}
                aria-label="Đóng menu"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 gap-1.5 pt-1">
              {moreItems.map((m) => {
                const Icon = m.icon;
                const active = m.id !== 'shortcuts' && activeTab === m.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => {
                      setMoreOpen(false);
                      if (m.id === 'shortcuts') onOpenShortcuts?.();
                      else onTabChange(m.id);
                    }}
                    className="w-full px-3 py-2.5 rounded-xl border text-left flex items-center gap-3 cursor-pointer transition-colors hover:bg-[var(--bg-hover)]"
                    style={{
                      backgroundColor: active ? 'var(--bg-hover)' : 'var(--bg-surface)',
                      borderColor: active ? 'var(--border-strong)' : 'var(--border-subtle)',
                    }}
                  >
                    <div
                      className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
                      style={{ backgroundColor: 'var(--bg-inset)', color: 'var(--text-primary)' }}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>
                        {m.label}
                      </div>
                      <div className="text-[11px] truncate" style={{ color: 'var(--text-muted)' }}>
                        {m.desc}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      <nav
        className="md:hidden no-print fixed bottom-0 inset-x-0 z-40 border-t backdrop-blur-md"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-subtle)',
          paddingBottom: 'env(safe-area-inset-bottom)',
        }}
        aria-label="Điều hướng di động"
      >
        <div className="grid grid-cols-5 h-15">
          {items.map((item) => {
            const Icon = item.icon;
            const active =
              item.id === 'more'
                ? moreOpen || isMoreActive
                : item.id !== 'bom' && activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  if (item.id === 'bom') {
                    setMoreOpen(false);
                    onOpenBom();
                  } else if (item.id === 'more') {
                    setMoreOpen((v) => !v);
                  } else {
                    setMoreOpen(false);
                    onTabChange(item.id);
                  }
                }}
                className="relative flex flex-col items-center justify-center gap-0.5 text-[10px] cursor-pointer transition-colors"
                style={{
                  color: active ? 'var(--text-primary)' : 'var(--text-muted)',
                  fontWeight: active ? 600 : 500,
                }}
              >
                <span className="relative">
                  <Icon className="w-4.5 h-4.5" />
                  {item.id === 'bom' && bomCount > 0 && (
                    <span
                      className="absolute -top-1.5 -right-2.5 font-mono-tech text-[9px] font-semibold px-1 rounded-full leading-tight"
                      style={{
                        backgroundColor: 'var(--btn-primary-bg)',
                        color: 'var(--btn-primary-text)',
                      }}
                    >
                      {bomCount}
                    </span>
                  )}
                </span>
                <span>{item.label}</span>
                {active && (
                  <span
                    className="absolute top-0 inset-x-4 h-0.5 rounded-full"
                    style={{ backgroundColor: 'var(--text-primary)' }}
                  />
                )}
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}
