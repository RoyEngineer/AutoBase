import { useEffect, useState } from 'react';
import {
  Check,
  Copy,
  Download,
  FolderPlus,
  Minus,
  Pencil,
  Plus,
  Trash2,
  X,
} from 'lucide-react';
import type { BomItem, BomProject } from '../types/gallery';
import { buildBomMarkdown, downloadBomCsv } from '../utils/engineeringUtils';

interface BomDrawerProps {
  projects: BomProject[];
  activeProjectId: string;
  onSelectProject: (id: string) => void;
  onCreateProject: (name: string) => void;
  onRenameProject: (id: string, name: string) => void;
  onDeleteProject: (id: string) => void;
  onClose: () => void;
  onUpdateItem: (id: string, patch: Partial<BomItem>) => void;
  onRemoveItem: (id: string) => void;
  onClearAll: () => void;
  onNotify: (msg: string, type?: 'success' | 'error' | 'info') => void;
}

export function BomDrawer({
  projects,
  activeProjectId,
  onSelectProject,
  onCreateProject,
  onRenameProject,
  onDeleteProject,
  onClose,
  onUpdateItem,
  onRemoveItem,
  onClearAll,
  onNotify,
}: BomDrawerProps) {
  const [copied, setCopied] = useState(false);
  const [creating, setCreating] = useState(false);
  const [newName, setNewName] = useState('');
  const [renaming, setRenaming] = useState(false);
  const [renameVal, setRenameVal] = useState('');
  const [confirmClear, setConfirmClear] = useState(false);

  const activeProject = projects.find((p) => p.id === activeProjectId) || projects[0];
  const items = activeProject?.items || [];
  const totalUnits = items.reduce((s, it) => s + Math.max(1, it.qty), 0);

  useEffect(() => {
    setConfirmClear(false);
  }, [activeProjectId, items.length]);

  useEffect(() => {
    if (!confirmClear) return;
    const t = window.setTimeout(() => setConfirmClear(false), 4000);
    return () => window.clearTimeout(t);
  }, [confirmClear]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        if (creating) {
          setCreating(false);
        } else if (renaming) {
          setRenaming(false);
        } else if (confirmClear) {
          setConfirmClear(false);
        } else {
          onClose();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [creating, renaming, confirmClear, onClose]);

  const handleCopyTable = async () => {
    try {
      await navigator.clipboard.writeText(buildBomMarkdown(items, activeProject?.name));
      setCopied(true);
      onNotify('Đã sao chép bảng BOM dạng Markdown');
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      onNotify('Không thể copy vào clipboard', 'error');
    }
  };

  const handleSubmitNewProject = (e: React.FormEvent) => {
    e.preventDefault();
    const n = newName.trim();
    if (!n) return;
    onCreateProject(n);
    setNewName('');
    setCreating(false);
  };

  const handleSubmitRename = (e: React.FormEvent) => {
    e.preventDefault();
    const n = renameVal.trim();
    if (!n || !activeProject) return;
    onRenameProject(activeProject.id, n);
    setRenaming(false);
  };

  return (
    <div
      className="fixed inset-0 z-[65] flex justify-end bg-black/35 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Danh mục Vật tư (BOM)"
        className="w-full max-w-xl h-full border-l flex flex-col animate-drawer-in"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-subtle)',
          boxShadow: 'var(--shadow-modal)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          className="px-6 py-4 border-b flex items-center justify-between gap-3 shrink-0"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <div>
            <h2 className="text-lg font-semibold">Danh mục Vật tư (BOM)</h2>
            <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
              {projects.length} dự án · {items.length} mã vật tư · {totalUnits} đơn vị
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg border cursor-pointer"
            style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-secondary)' }}
            aria-label="Đóng BOM"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Multi-Project Switcher Bar */}
        <div
          className="px-5 py-3 border-b space-y-2 shrink-0"
          style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}
        >
          <div className="flex items-center gap-2">
            <select
              value={activeProject?.id || ''}
              onChange={(e) => {
                onSelectProject(e.target.value);
                setRenaming(false);
              }}
              aria-label="Chọn dự án BOM"
              className="flex-1 h-8 px-2.5 rounded-lg border text-xs font-medium cursor-pointer"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-primary)',
              }}
            >
              {projects.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} ({p.items.length})
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={() => {
                setRenaming(false);
                setCreating((v) => !v);
              }}
              className="h-8 px-2.5 rounded-lg border text-xs font-medium inline-flex items-center gap-1 cursor-pointer"
              style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}
              title="Tạo dự án / tủ điện mới"
            >
              <FolderPlus className="w-3.5 h-3.5" /> Mới
            </button>

            {activeProject && (
              <button
                type="button"
                onClick={() => {
                  setCreating(false);
                  setRenameVal(activeProject.name);
                  setRenaming((v) => !v);
                }}
                className="h-8 w-8 rounded-lg border flex items-center justify-center cursor-pointer"
                style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', color: 'var(--text-secondary)' }}
                title="Đổi tên dự án"
              >
                <Pencil className="w-3.5 h-3.5" />
              </button>
            )}

            {projects.length > 1 && activeProject && (
              <button
                type="button"
                onClick={() => onDeleteProject(activeProject.id)}
                className="h-8 w-8 rounded-lg border flex items-center justify-center cursor-pointer"
                style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', color: 'var(--accent-rose)' }}
                title="Xóa dự án này"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {creating && (
            <form onSubmit={handleSubmitNewProject} className="flex gap-1.5">
              <input
                autoFocus
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="Tên tủ / dự án (VD: Tủ bơm Booster A)"
                className="flex-1 h-8 px-2.5 rounded-lg border text-xs"
                style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-strong)', color: 'var(--text-primary)' }}
              />
              <button
                type="submit"
                className="px-3 h-8 rounded-lg text-xs font-medium cursor-pointer"
                style={{ backgroundColor: 'var(--btn-primary-bg)', color: 'var(--btn-primary-text)' }}
              >
                Tạo
              </button>
            </form>
          )}

          {renaming && (
            <form onSubmit={handleSubmitRename} className="flex gap-1.5">
              <input
                autoFocus
                value={renameVal}
                onChange={(e) => setRenameVal(e.target.value)}
                className="flex-1 h-8 px-2.5 rounded-lg border text-xs"
                style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-strong)', color: 'var(--text-primary)' }}
              />
              <button
                type="submit"
                className="px-3 h-8 rounded-lg text-xs font-medium cursor-pointer"
                style={{ backgroundColor: 'var(--btn-primary-bg)', color: 'var(--btn-primary-text)' }}
              >
                Lưu
              </button>
            </form>
          )}
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-3">
          {items.length === 0 ? (
            <div className="py-20 text-center space-y-2" style={{ color: 'var(--text-muted)' }}>
              <p className="text-sm font-medium">Dự án &ldquo;{activeProject?.name}&rdquo; chưa có vật tư</p>
              <p className="text-xs">
                Bấm nút <strong>+ BOM</strong> ở tab Mẫu mã, Hãng hoặc Máy tính kỹ thuật để gom danh sách xuất Excel.
              </p>
            </div>
          ) : (
            items.map((it) => (
              <div
                key={it.id}
                className="rounded-xl p-4 border space-y-3"
                style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="font-mono-tech text-sm font-semibold truncate">{it.modelCode}</div>
                    <div className="text-xs truncate" style={{ color: 'var(--text-muted)' }}>
                      {it.brandName} · {it.variantLabel}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onRemoveItem(it.id)}
                    className="p-1.5 rounded-lg cursor-pointer"
                    style={{ color: 'var(--text-muted)' }}
                    title="Xóa dòng"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="grid grid-cols-[100px_110px_1fr] gap-2 items-center text-xs">
                  <input
                    value={it.tag}
                    onChange={(e) => onUpdateItem(it.id, { tag: e.target.value })}
                    placeholder="Tag (-Q1)"
                    className="h-8 px-2.5 rounded-lg border font-mono-tech"
                    style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}
                  />
                  <div className="h-8 flex items-center rounded-lg border overflow-hidden" style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}>
                    <button
                      type="button"
                      onClick={() => onUpdateItem(it.id, { qty: Math.max(1, it.qty - 1) })}
                      className="w-7 h-full flex items-center justify-center cursor-pointer"
                      aria-label="Giảm số lượng"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <input
                      type="number"
                      min="1"
                      aria-label="Số lượng"
                      value={it.qty}
                      onChange={(e) => onUpdateItem(it.id, { qty: Math.max(1, Number(e.target.value) || 1) })}
                      className="w-full h-full text-center font-mono-tech bg-transparent outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => onUpdateItem(it.id, { qty: it.qty + 1 })}
                      className="w-7 h-full flex items-center justify-center cursor-pointer"
                      aria-label="Tăng số lượng"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>
                  <input
                    value={it.note}
                    onChange={(e) => onUpdateItem(it.id, { note: e.target.value })}
                    placeholder="Ghi chú..."
                    className="h-8 px-2.5 rounded-lg border"
                    style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}
                  />
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div
          className="px-6 py-4 border-t flex flex-wrap items-center justify-between gap-2 shrink-0"
          style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}
        >
          <div className="flex items-center gap-2">
            {confirmClear ? (
              <>
                <button
                  type="button"
                  onClick={() => {
                    setConfirmClear(false);
                    onClearAll();
                  }}
                  className="px-2.5 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer"
                  style={{
                    backgroundColor: 'var(--accent-rose-soft)',
                    borderColor: 'rgba(190,18,60,0.35)',
                    color: 'var(--accent-rose)',
                  }}
                >
                  Chắc chắn xóa?
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmClear(false)}
                  className="text-xs cursor-pointer hover:underline"
                  style={{ color: 'var(--text-muted)' }}
                >
                  Hủy
                </button>
              </>
            ) : (
              <button
                type="button"
                disabled={items.length === 0}
                onClick={() => setConfirmClear(true)}
                className="text-xs font-medium cursor-pointer disabled:opacity-40"
                style={{ color: 'var(--accent-rose)' }}
              >
                Xóa hết
              </button>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={items.length === 0}
              onClick={handleCopyTable}
              className="px-3.5 py-2 rounded-lg border text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-40"
              style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-strong)', color: 'var(--text-primary)' }}
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? 'Đã copy' : 'Copy bảng'}
            </button>
            <button
              type="button"
              disabled={items.length === 0}
              onClick={() => {
                downloadBomCsv(items, activeProject?.name);
                onNotify(`Đã xuất Excel BOM dự án "${activeProject?.name}"`);
              }}
              className="px-4 py-2 rounded-lg text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-40"
              style={{ backgroundColor: 'var(--btn-primary-bg)', color: 'var(--btn-primary-text)' }}
            >
              <Download className="w-3.5 h-3.5" /> Xuất Excel (.csv)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
