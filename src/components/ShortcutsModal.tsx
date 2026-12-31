import { useEffect } from 'react';
import { Keyboard, X } from 'lucide-react';

interface ShortcutsModalProps {
  onClose: () => void;
}

const GROUPS = [
  {
    title: 'Điều hướng nhanh',
    items: [
      { keys: ['Ctrl', 'K'], alt: '/', desc: 'Mở tìm kiếm & bảng lệnh nhanh (Command Palette)' },
      { keys: ['Alt', '1–7'], desc: 'Chuyển nhanh tab: Từ điển, Lưới ảnh, Hãng, So sánh, Tủ điện, Công cụ, Luyện tập' },
      { keys: ['B'], desc: 'Mở / đóng bảng dự toán vật tư (BOM)' },
      { keys: ['?'], desc: 'Mở bảng hướng dẫn phím tắt' },
    ],
  },
  {
    title: 'Duyệt danh sách & So sánh',
    items: [
      { keys: ['↑', '↓'], desc: 'Chuyển nhanh thiết bị / mẫu mã kế tiếp' },
      { keys: ['Enter'], desc: 'Mở mục đang chọn trong bảng tìm kiếm' },
      { keys: ['Esc'], desc: 'Đóng cửa sổ, Lightbox hoặc ngăn BOM' },
    ],
  },
  {
    title: 'Xem phóng to ảnh (Lightbox)',
    items: [
      { keys: ['Scroll'], desc: 'Cuộn chuột để phóng to 100% – 400%' },
      { keys: ['Double-click'], desc: 'Chuyển nhanh giữa 1× và 2.2×' },
      { keys: ['+', '-'], desc: 'Phóng to / Thu nhỏ theo từng bước' },
      { keys: ['0'], desc: 'Đặt lại tỉ lệ ảnh 1:1 & vị trí giữa' },
    ],
  },
];

export function ShortcutsModal({ onClose }: ShortcutsModalProps) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[72] flex items-center justify-center p-4 bg-black/35 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl rounded-2xl border overflow-hidden animate-modal-in"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-subtle)',
          boxShadow: 'var(--shadow-modal)',
        }}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="Phím tắt AutoBase"
      >
        <div
          className="px-6 py-4 border-b flex items-center justify-between gap-3"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <div className="flex items-center gap-2">
            <Keyboard className="w-4 h-4" style={{ color: 'var(--text-muted)' }} />
            <h2 className="text-base font-semibold">Phím tắt thao tác nhanh</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg border cursor-pointer hover:bg-[var(--bg-hover)]"
            style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-secondary)' }}
            aria-label="Đóng"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-5 max-h-[75vh] overflow-y-auto">
          {GROUPS.map((grp) => (
            <div key={grp.title} className="space-y-2.5">
              <h3 className="text-xs font-semibold uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>
                {grp.title}
              </h3>
              <div className="divide-y rounded-xl border overflow-hidden" style={{ borderColor: 'var(--border-subtle)' }}>
                {grp.items.map((it) => (
                  <div
                    key={it.desc}
                    className="px-3.5 py-2.5 flex items-center justify-between gap-4 text-xs"
                    style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}
                  >
                    <span style={{ color: 'var(--text-secondary)' }}>{it.desc}</span>
                    <div className="flex items-center gap-1 shrink-0">
                      {it.keys.map((k) => (
                        <kbd
                          key={k}
                          className="font-mono-tech text-[10px] font-medium px-1.5 py-0.5 rounded border"
                          style={{
                            backgroundColor: 'var(--bg-surface)',
                            borderColor: 'var(--border-strong)',
                            color: 'var(--text-primary)',
                          }}
                        >
                          {k}
                        </kbd>
                      ))}
                      {'alt' in it && it.alt && (
                        <>
                          <span className="text-[10px]" style={{ color: 'var(--text-muted)' }}>hoặc</span>
                          <kbd
                            className="font-mono-tech text-[10px] font-medium px-1.5 py-0.5 rounded border"
                            style={{
                              backgroundColor: 'var(--bg-surface)',
                              borderColor: 'var(--border-strong)',
                              color: 'var(--text-primary)',
                            }}
                          >
                            {it.alt}
                          </kbd>
                        </>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
