import { useEffect, useRef, useState } from 'react';
import { ClipboardPaste, Loader2, Upload, X } from 'lucide-react';
import type { CatalogModel, WikiImageCandidate } from '../../types/gallery';
import {
  saveWikiImageAsset,
  searchWikimediaCommons,
  uploadAsset,
} from '../../services/storage';

interface ModelImageAttachPanelProps {
  model: CatalogModel;
  sameSeriesCount: number;
  isLocalDev: boolean;
  onUpdateModelImage: (
    modelId: string,
    imageUrl: string,
    applyToSeries: boolean,
    attribution?: string,
    sourceUrl?: string,
  ) => void;
  onNotify: (msg: string, type?: 'success' | 'error' | 'info') => void;
  onClose: () => void;
}

export function ModelImageAttachPanel({
  model,
  sameSeriesCount,
  isLocalDev,
  onUpdateModelImage,
  onNotify,
  onClose,
}: ModelImageAttachPanelProps) {
  const [applySeries, setApplySeries] = useState(true);
  const [urlInput, setUrlInput] = useState('');
  const [wikiQuery, setWikiQuery] = useState(`${model.brandName} ${model.modelCode}`);
  const [wikiResults, setWikiResults] = useState<WikiImageCandidate[]>([]);
  const [loading, setLoading] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const fileRef = useRef<HTMLInputElement | null>(null);

  const handleFileUpload = async (file: File) => {
    try {
      setLoading(true);
      const { path, warning } = await uploadAsset(file, isLocalDev);
      onUpdateModelImage(model.id, path, applySeries, `Ảnh tải lên (${file.name})`);
      if (warning) onNotify(warning, 'info');
      onClose();
    } catch (err) {
      onNotify(err instanceof Error ? err.message : 'Lỗi tải ảnh lên', 'error');
    } finally {
      setLoading(false);
    }
  };

  // Support Ctrl+V pasting screenshots/images directly from clipboard
  useEffect(() => {
    const onPaste = (e: ClipboardEvent) => {
      const items = e.clipboardData?.items;
      if (!items) return;
      for (let i = 0; i < items.length; i += 1) {
        const item = items[i];
        if (item.type.startsWith('image/')) {
          const blob = item.getAsFile();
          if (blob) {
            e.preventDefault();
            const ext = item.type.split('/')[1]?.replace('jpeg', 'jpg') || 'png';
            const pastedFile = new File([blob], `${model.modelCode}-paste.${ext}`, {
              type: item.type,
            });
            void handleFileUpload(pastedFile);
            break;
          }
        }
      }
    };
    window.addEventListener('paste', onPaste);
    return () => window.removeEventListener('paste', onPaste);
  });

  const handleWikiSearch = async () => {
    const q = wikiQuery.trim();
    if (!q) return;
    try {
      setLoading(true);
      const hits = await searchWikimediaCommons(q, 8);
      setWikiResults(hits);
      if (hits.length === 0) onNotify('Không tìm thấy ảnh Wikimedia khớp từ khóa', 'info');
    } catch (err) {
      onNotify(err instanceof Error ? err.message : 'Lỗi tìm ảnh Wikimedia', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handlePickWiki = async (cand: WikiImageCandidate) => {
    try {
      setLoading(true);
      const localPath = await saveWikiImageAsset(
        cand.thumbUrl,
        `${model.brandId}-${model.modelCode}`,
        isLocalDev,
      );
      onUpdateModelImage(
        model.id,
        localPath,
        applySeries,
        `${cand.author} · ${cand.license}`,
        cand.descriptionUrl,
      );
      onClose();
    } catch (err) {
      onNotify(err instanceof Error ? err.message : 'Không tải được ảnh Wikimedia', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="rounded-xl p-4 border space-y-3"
      style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-strong)' }}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <label className="inline-flex items-center gap-2 cursor-pointer font-medium">
          <input
            type="checkbox"
            checked={applySeries}
            onChange={(e) => setApplySeries(e.target.checked)}
          />
          Áp dụng cho cả dòng <strong>{model.seriesName}</strong> ({sameSeriesCount} mẫu)
        </label>
        <button
          type="button"
          onClick={onClose}
          className="cursor-pointer"
          style={{ color: 'var(--text-muted)' }}
          aria-label="Đóng bảng gắn ảnh"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <div
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setIsDragging(false);
          const f = e.dataTransfer.files?.[0];
          if (f && f.type.startsWith('image/')) void handleFileUpload(f);
        }}
        onClick={() => !loading && fileRef.current?.click()}
        className="rounded-lg border border-dashed px-4 py-3.5 flex items-center justify-center gap-2 text-xs cursor-pointer transition-colors"
        style={{
          backgroundColor: isDragging ? 'var(--bg-hover)' : 'var(--bg-surface)',
          borderColor: isDragging ? 'var(--text-primary)' : 'var(--border-strong)',
          color: 'var(--text-secondary)',
        }}
      >
        {loading ? (
          <Loader2 className="w-4 h-4 animate-spin" />
        ) : (
          <ClipboardPaste className="w-4 h-4" />
        )}
        <span>
          Kéo thả ảnh vào đây, bấm để chọn file, hoặc nhấn{' '}
          <kbd className="font-mono-tech px-1.5 py-0.5 rounded border text-[10px]" style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--bg-elevated)' }}>
            Ctrl+V
          </kbd>{' '}
          dán trực tiếp từ Clipboard
        </span>
      </div>

      <div className="flex flex-wrap gap-2">
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) {
              handleFileUpload(f);
              e.target.value = '';
            }
          }}
        />
        <button
          type="button"
          disabled={loading}
          onClick={() => fileRef.current?.click()}
          className="px-3 py-1.5 rounded-lg border text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-strong)',
            color: 'var(--text-primary)',
          }}
        >
          {loading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Upload className="w-3.5 h-3.5" />}
          Tải ảnh từ máy
        </button>

        <div className="flex flex-1 min-w-[200px] gap-1.5">
          <input
            type="url"
            value={urlInput}
            onChange={(e) => setUrlInput(e.target.value)}
            placeholder="Hoặc dán URL ảnh trực tiếp..."
            className="flex-1 px-2.5 py-1.5 rounded-lg border text-xs"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-primary)',
            }}
          />
          <button
            type="button"
            disabled={!urlInput.trim()}
            onClick={() => {
              onUpdateModelImage(model.id, urlInput.trim(), applySeries, 'Ảnh từ URL ngoài');
              onClose();
            }}
            className="px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer disabled:opacity-40"
            style={{
              backgroundColor: 'var(--btn-primary-bg)',
              color: 'var(--btn-primary-text)',
            }}
          >
            Lưu
          </button>
        </div>
      </div>

      <div className="flex gap-1.5">
        <input
          type="text"
          value={wikiQuery}
          onChange={(e) => setWikiQuery(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleWikiSearch()}
          placeholder="Tìm ảnh mở trên Wikimedia Commons..."
          className="flex-1 px-2.5 py-1.5 rounded-lg border text-xs"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-subtle)',
            color: 'var(--text-primary)',
          }}
        />
        <button
          type="button"
          disabled={loading}
          onClick={handleWikiSearch}
          className="px-3 py-1.5 rounded-lg border text-xs font-medium cursor-pointer"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-strong)',
            color: 'var(--text-primary)',
          }}
        >
          Tìm Wiki
        </button>
      </div>

      {wikiResults.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
          {wikiResults.map((cand) => (
            <button
              key={cand.descriptionUrl}
              type="button"
              disabled={loading}
              onClick={() => handlePickWiki(cand)}
              className="rounded-lg border p-1.5 text-left cursor-pointer hover:border-[var(--border-strong)]"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              <div
                className="h-20 flex items-center justify-center rounded overflow-hidden mb-1"
                style={{ backgroundColor: 'var(--bg-canvas)' }}
              >
                <img
                  src={cand.thumbUrl}
                  alt={cand.title}
                  className="max-h-full max-w-full object-contain"
                />
              </div>
              <div className="text-[10px] truncate font-medium">{cand.title}</div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
