import { useState, useRef } from 'react';
import {
  X,
  FileSpreadsheet,
  FileText,
  ImagePlus,
  Download,
  Upload,
  Search,
  Loader2,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';
import type {
  Device,
  GlobalBrand,
  WikiImageCandidate,
} from '../types/gallery';
import {
  downloadCsvTemplate,
  extractSpecsFromPdf,
  parseDevicesFromCsv,
  type ExtractedPdfInfo,
} from '../utils/collectorUtils';
import {
  saveWikiImageAsset,
  searchWikimediaCommons,
  uploadAsset,
} from '../services/storage';

type CollectorTab = 'csv' | 'pdf' | 'wiki';

interface CollectorModalProps {
  brands: GlobalBrand[];
  devices: Device[];
  isLocalDev: boolean;
  onClose: () => void;
  onBulkAddDevices: (devices: Device[]) => void;
  onCreateFromPdf: (prefill: Partial<Device>) => void;
  onAttachWikiImage: (
    deviceId: string,
    path: string,
    attribution: string,
    sourceUrl: string,
  ) => void;
  onNotify: (msg: string, type?: 'success' | 'error' | 'info') => void;
}

export function CollectorModal({
  brands,
  devices,
  isLocalDev,
  onClose,
  onBulkAddDevices,
  onCreateFromPdf,
  onAttachWikiImage,
  onNotify,
}: CollectorModalProps) {
  const [tab, setTab] = useState<CollectorTab>('csv');

  // CSV State
  const [csvPreview, setCsvPreview] = useState<Device[]>([]);
  const csvInputRef = useRef<HTMLInputElement | null>(null);

  // PDF State
  const [pdfLoading, setPdfLoading] = useState(false);
  const [pdfInfo, setPdfInfo] = useState<ExtractedPdfInfo | null>(null);
  const [pdfUploadedPath, setPdfUploadedPath] = useState<string | undefined>(undefined);
  const pdfInputRef = useRef<HTMLInputElement | null>(null);

  // Wiki State
  const [wikiQuery, setWikiQuery] = useState('Siemens PLC S7-1200');
  const [wikiLoading, setWikiLoading] = useState(false);
  const [wikiResults, setWikiResults] = useState<WikiImageCandidate[]>([]);
  const [targetDeviceId, setTargetDeviceId] = useState(devices[0]?.id || '');
  const [attachingUrl, setAttachingUrl] = useState<string | null>(null);

  const handleCsvFile = async (file: File) => {
    try {
      const text = await file.text();
      const parsed = parseDevicesFromCsv(text);
      if (parsed.length === 0) {
        onNotify('File CSV không có dòng thiết bị hợp lệ nào', 'error');
        return;
      }
      setCsvPreview(parsed);
      onNotify(`Đã đọc thử ${parsed.length} thiết bị từ file CSV`, 'info');
    } catch (err) {
      onNotify(err instanceof Error ? err.message : 'Lỗi đọc file CSV', 'error');
    }
  };

  const handlePdfFile = async (file: File) => {
    try {
      setPdfLoading(true);
      setPdfInfo(null);
      const info = await extractSpecsFromPdf(file, brands);
      setPdfInfo(info);

      if (isLocalDev) {
        const uploaded = await uploadAsset(file, true);
        setPdfUploadedPath(uploaded.path);
      } else {
        setPdfUploadedPath(undefined);
      }
      onNotify(`Đã trích xuất thông số từ ${info.pageCount} trang PDF`);
    } catch (err) {
      onNotify(
        err instanceof Error ? err.message : 'Không thể phân tích file PDF',
        'error',
      );
    } finally {
      setPdfLoading(false);
    }
  };

  const handleWikiSearch = async () => {
    if (!wikiQuery.trim()) return;
    try {
      setWikiLoading(true);
      const results = await searchWikimediaCommons(wikiQuery, 12);
      setWikiResults(results);
      if (results.length === 0) {
        onNotify('Không tìm thấy ảnh bitmap phù hợp trên Wikimedia Commons', 'info');
      }
    } catch (err) {
      onNotify(err instanceof Error ? err.message : 'Lỗi tìm ảnh Wikimedia', 'error');
    } finally {
      setWikiLoading(false);
    }
  };

  const handleAttach = async (item: WikiImageCandidate) => {
    if (!targetDeviceId) {
      onNotify('Hãy chọn thiết bị cần gắn ảnh', 'error');
      return;
    }
    try {
      setAttachingUrl(item.thumbUrl);
      const savedPath = await saveWikiImageAsset(
        item.thumbUrl,
        targetDeviceId,
        isLocalDev,
      );
      onAttachWikiImage(
        targetDeviceId,
        savedPath,
        `${item.author} · ${item.license}`,
        item.descriptionUrl,
      );
    } catch (err) {
      onNotify(
        err instanceof Error ? err.message : 'Lỗi lưu ảnh về thư viện',
        'error',
      );
    } finally {
      setAttachingUrl(null);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-5 bg-black/70 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[90vh] rounded-2xl border flex flex-col overflow-hidden"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-strong)',
          boxShadow: 'var(--shadow-modal)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          className="px-5 py-4 border-b flex items-center justify-between shrink-0"
          style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}
        >
          <div className="flex items-center gap-2.5">
            <Sparkles className="w-5 h-5" style={{ color: 'var(--accent-primary)' }} />
            <div>
              <h2 className="text-lg font-bold">Nhập &amp; Thu thập Dữ liệu</h2>
              <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                Nhập hàng loạt từ Excel/CSV · Trích xuất Datasheet PDF · Tìm ảnh thật Wikimedia Commons
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg border cursor-pointer"
            style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', color: 'var(--text-secondary)' }}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Tabs */}
        <div
          className="px-5 pt-3 border-b flex gap-2 overflow-x-auto shrink-0"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          {[
            { id: 'csv' as CollectorTab, label: 'Nhập hàng loạt CSV / Excel', icon: FileSpreadsheet },
            { id: 'pdf' as CollectorTab, label: 'Trích xuất Datasheet PDF', icon: FileText },
            { id: 'wiki' as CollectorTab, label: 'Tìm ảnh Wikimedia Commons', icon: ImagePlus },
          ].map((t) => {
            const Icon = t.icon;
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold border-b-2 cursor-pointer whitespace-nowrap"
                style={{
                  borderColor: active ? 'var(--accent-primary)' : 'transparent',
                  color: active ? 'var(--accent-primary)' : 'var(--text-muted)',
                }}
              >
                <Icon className="w-3.5 h-3.5" />
                {t.label}
              </button>
            );
          })}
        </div>

        {/* Body */}
        <div className="p-5 overflow-y-auto flex-1 space-y-4">
          {tab === 'csv' && (
            <div className="space-y-4">
              <div
                className="p-4 rounded-xl border text-xs leading-relaxed flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                style={{ backgroundColor: 'var(--bg-inset)', borderColor: 'var(--border-subtle)' }}
              >
                <div style={{ color: 'var(--text-secondary)' }}>
                  Tải file mẫu chuẩn UTF-8 BOM (mở thẳng bằng Excel không lỗi tiếng Việt), điền thêm hàng chục/trăm thiết bị rồi tải ngược lên đây. Các cột nhiều giá trị cách nhau bằng dấu chấm phẩy <code className="font-mono-tech">;</code>.
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={downloadCsvTemplate}
                    className="flex items-center gap-1.5 px-3 py-2 rounded-lg border font-semibold cursor-pointer"
                    style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-strong)', color: 'var(--text-primary)' }}
                  >
                    <Download className="w-3.5 h-3.5" />
                    Tải file CSV mẫu
                  </button>
                  <button
                    type="button"
                    onClick={() => csvInputRef.current?.click()}
                    className="flex items-center gap-1.5 px-3 py-2 rounded-lg font-semibold cursor-pointer"
                    style={{ backgroundColor: 'var(--btn-primary-bg)', color: 'var(--btn-primary-text)' }}
                  >
                    <Upload className="w-3.5 h-3.5" />
                    Chọn file CSV
                  </button>
                  <input
                    ref={csvInputRef}
                    type="file"
                    accept=".csv,text/csv"
                    className="hidden"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) handleCsvFile(f);
                      e.target.value = '';
                    }}
                  />
                </div>
              </div>

              {csvPreview.length > 0 && (
                <div className="space-y-3">
                  <div className="rounded-xl border overflow-hidden" style={{ borderColor: 'var(--border-subtle)' }}>
                    <table className="w-full text-left text-xs border-collapse">
                      <thead>
                        <tr style={{ backgroundColor: 'var(--bg-elevated)', color: 'var(--text-muted)' }}>
                          <th className="py-2 px-3">Mã IEC</th>
                          <th className="py-2 px-3">Tên thiết bị</th>
                          <th className="py-2 px-3">Nhóm</th>
                          <th className="py-2 px-3">Điện áp</th>
                          <th className="py-2 px-3">Tín hiệu</th>
                        </tr>
                      </thead>
                      <tbody>
                        {csvPreview.map((d) => (
                          <tr key={d.id} className="border-t" style={{ borderColor: 'var(--border-subtle)' }}>
                            <td className="py-2 px-3 font-mono-tech">{d.code}</td>
                            <td className="py-2 px-3 font-medium">{d.name}</td>
                            <td className="py-2 px-3 font-mono-tech text-[11px]">{d.category}</td>
                            <td className="py-2 px-3">{d.voltages.join(', ')}</td>
                            <td className="py-2 px-3">{d.signals.join(', ')}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setCsvPreview([])}
                      className="px-3 py-1.5 rounded-lg border text-xs cursor-pointer"
                      style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-secondary)' }}
                    >
                      Hủy xem trước
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onBulkAddDevices(csvPreview);
                        setCsvPreview([]);
                        onClose();
                      }}
                      className="px-4 py-1.5 rounded-lg text-xs font-semibold cursor-pointer"
                      style={{ backgroundColor: 'var(--accent-emerald)', color: '#052e16' }}
                    >
                      Nhập {csvPreview.length} thiết bị vào thư viện
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {tab === 'pdf' && (
            <div className="space-y-4">
              <div
                onClick={() => pdfInputRef.current?.click()}
                className="rounded-xl border-2 border-dashed p-10 text-center cursor-pointer transition-colors hover:border-cyan-400"
                style={{ backgroundColor: 'var(--bg-inset)', borderColor: 'var(--border-strong)' }}
              >
                {pdfLoading ? (
                  <div className="flex flex-col items-center gap-2">
                    <Loader2 className="w-8 h-8 animate-spin" style={{ color: 'var(--accent-primary)' }} />
                    <p className="text-sm font-medium">Đang đọc &amp; bóc tách thông số kỹ thuật từ PDF...</p>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <FileText className="w-10 h-10 mx-auto" style={{ color: 'var(--accent-amber)' }} />
                    <p className="text-sm font-semibold">Bấm chọn file PDF Datasheet / Manual trên máy</p>
                    <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                      Tự động quét Hãng, Điện áp, Tín hiệu/Giao thức, Cấp IP, Tiêu chuẩn IEC/UL/ATEX/SIL và Mã đặt hàng (chạy hoàn toàn offline trên trình duyệt!).
                    </p>
                  </div>
                )}
                <input
                  ref={pdfInputRef}
                  type="file"
                  accept=".pdf,application/pdf"
                  className="hidden"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) handlePdfFile(f);
                    e.target.value = '';
                  }}
                />
              </div>

              {pdfInfo && (
                <div
                  className="rounded-xl p-4 border space-y-3"
                  style={{ backgroundColor: 'var(--bg-inset)', borderColor: 'var(--accent-emerald)' }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4" style={{ color: 'var(--accent-emerald)' }} />
                      <span className="text-sm font-bold">{pdfInfo.fileName}</span>
                      <span className="font-mono-tech text-[11px]" style={{ color: 'var(--text-muted)' }}>
                        ({pdfInfo.pageCount} trang)
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        onCreateFromPdf({
                          name: pdfInfo.suggestedName,
                          englishName: pdfInfo.suggestedName,
                          brands: pdfInfo.matchedBrands,
                          voltages: pdfInfo.voltages,
                          signals: pdfInfo.signals,
                          standards: pdfInfo.standards,
                          ipRating: pdfInfo.ipRating,
                          summary: pdfInfo.previewText.slice(0, 200),
                          datasheetUrl: pdfUploadedPath,
                          datasheetName: pdfInfo.fileName,
                          tags: pdfInfo.orderCodes,
                        });
                        onClose();
                      }}
                      className="px-3.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer"
                      style={{ backgroundColor: 'var(--btn-primary-bg)', color: 'var(--btn-primary-text)' }}
                    >
                      Tạo thiết bị từ PDF này
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                    <div>
                      <span style={{ color: 'var(--text-muted)' }}>Hãng nhận diện:</span>{' '}
                      <strong>{pdfInfo.matchedBrands.join(', ') || 'Chưa nhận diện'}</strong>
                    </div>
                    <div>
                      <span style={{ color: 'var(--text-muted)' }}>Cấp bảo vệ:</span>{' '}
                      <span className="font-mono-tech">{pdfInfo.ipRating}</span>
                    </div>
                    <div>
                      <span style={{ color: 'var(--text-muted)' }}>Điện áp:</span>{' '}
                      <span className="font-mono-tech" style={{ color: 'var(--accent-amber)' }}>
                        {pdfInfo.voltages.join(', ') || '—'}
                      </span>
                    </div>
                    <div>
                      <span style={{ color: 'var(--text-muted)' }}>Tín hiệu:</span>{' '}
                      <span className="font-mono-tech" style={{ color: 'var(--accent-primary)' }}>
                        {pdfInfo.signals.join(', ') || '—'}
                      </span>
                    </div>
                    <div>
                      <span style={{ color: 'var(--text-muted)' }}>Tiêu chuẩn:</span>{' '}
                      <span className="font-mono-tech">{pdfInfo.standards.join(', ') || '—'}</span>
                    </div>
                    <div>
                      <span style={{ color: 'var(--text-muted)' }}>Mã nghi vấn:</span>{' '}
                      <span className="font-mono-tech">{pdfInfo.orderCodes.join(', ') || '—'}</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {tab === 'wiki' && (
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row gap-2">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-muted)' }} />
                  <input
                    type="text"
                    value={wikiQuery}
                    onChange={(e) => setWikiQuery(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') handleWikiSearch();
                    }}
                    placeholder="Từ khóa tiếng Anh (VD: circuit breaker, flow meter, industrial robot)..."
                    className="w-full pl-9 pr-3 py-2 rounded-lg border text-sm"
                    style={{
                      backgroundColor: 'var(--bg-inset)',
                      borderColor: 'var(--border-subtle)',
                      color: 'var(--text-primary)',
                    }}
                  />
                </div>
                <select
                  value={targetDeviceId}
                  onChange={(e) => setTargetDeviceId(e.target.value)}
                  className="px-3 py-2 rounded-lg border text-xs max-w-[240px]"
                  style={{
                    backgroundColor: 'var(--bg-inset)',
                    borderColor: 'var(--border-strong)',
                    color: 'var(--text-primary)',
                  }}
                >
                  {devices.map((d) => (
                    <option key={d.id} value={d.id}>
                      Gắn vào: {d.name}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={handleWikiSearch}
                  disabled={wikiLoading}
                  className="px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer inline-flex items-center justify-center gap-1.5"
                  style={{ backgroundColor: 'var(--btn-primary-bg)', color: 'var(--btn-primary-text)' }}
                >
                  {wikiLoading && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                  Tìm ảnh
                </button>
              </div>

              {wikiResults.length > 0 && (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                  {wikiResults.map((item) => (
                    <div
                      key={item.thumbUrl}
                      className="rounded-xl border overflow-hidden flex flex-col"
                      style={{ backgroundColor: 'var(--bg-inset)', borderColor: 'var(--border-subtle)' }}
                    >
                      <div className="h-32 bg-black/20 flex items-center justify-center overflow-hidden p-1">
                        <img
                          src={item.thumbUrl}
                          alt={item.title}
                          className="max-h-full max-w-full object-contain"
                          loading="lazy"
                        />
                      </div>
                      <div className="p-2 flex-1 flex flex-col gap-1.5 text-[10px]">
                        <p className="font-medium line-clamp-2" title={item.title}>
                          {item.title}
                        </p>
                        <p className="font-mono-tech truncate" style={{ color: 'var(--text-muted)' }}>
                          {item.license}
                        </p>
                        <button
                          type="button"
                          onClick={() => handleAttach(item)}
                          disabled={attachingUrl === item.thumbUrl}
                          className="mt-auto w-full py-1.5 rounded font-semibold cursor-pointer"
                          style={{
                            backgroundColor: 'var(--accent-emerald)',
                            color: '#052e16',
                          }}
                        >
                          {attachingUrl === item.thumbUrl ? 'Đang tải về...' : 'Gắn vào thiết bị'}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
