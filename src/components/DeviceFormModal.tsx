import { useState, useEffect } from 'react';
import { X, Upload, Plus, Trash2, Loader2, Search } from 'lucide-react';
import type {
  Device,
  DeviceCategory,
  DeviceLocation,
  MasteryLevel,
  SpecItem,
  TroubleshootingItem,
  VisualPresetKey,
  WikiImageCandidate,
} from '../types/gallery';
import {
  CATEGORIES,
  SIGNAL_PRESETS,
  STANDARD_PRESETS,
  VISUAL_PRESETS,
  VOLTAGE_PRESETS,
} from '../constants/taxonomy';
import {
  saveWikiImageAsset,
  searchWikimediaCommons,
  uploadAsset,
} from '../services/storage';

type FormTab = 'basic' | 'specs' | 'media' | 'notes';

interface DeviceFormModalProps {
  initialDevice?: Device | null;
  prefillDraft?: Partial<Device> | null;
  isLocalDev: boolean;
  onClose: () => void;
  onSave: (device: Device) => void;
  onNotify: (msg: string, type?: 'success' | 'error' | 'info') => void;
}

function splitLines(text: string): string[] {
  return text.split('\n').map((s) => s.trim()).filter(Boolean);
}

function splitComma(text: string): string[] {
  return text.split(',').map((s) => s.trim()).filter(Boolean);
}

export function DeviceFormModal({
  initialDevice,
  prefillDraft,
  isLocalDev,
  onClose,
  onSave,
  onNotify,
}: DeviceFormModalProps) {
  const isEdit = Boolean(initialDevice);
  const src = initialDevice || prefillDraft || {};
  const [tab, setTab] = useState<FormTab>('basic');
  const [uploadingField, setUploadingField] = useState<string | null>(null);

  // Basic
  const [name, setName] = useState(src.name || '');
  const [englishName, setEnglishName] = useState(src.englishName || '');
  const [code, setCode] = useState(src.code || 'IEC -');
  const [nfpaCode, setNfpaCode] = useState(src.nfpaCode || '');
  const [category, setCategory] = useState<DeviceCategory>(src.category || 'discrete-sensors');
  const [location, setLocation] = useState<DeviceLocation>(src.location || 'cabinet');
  const [mastery, setMastery] = useState<MasteryLevel>(src.mastery || 'new');
  const [visualPreset, setVisualPreset] = useState<VisualPresetKey>(src.visualPreset || 'generic');
  const [summary, setSummary] = useState(src.summary || '');

  // Specs & Signals
  const [signals, setSignals] = useState<string[]>(src.signals || []);
  const [customSignal, setCustomSignal] = useState('');
  const [voltages, setVoltages] = useState<string[]>(src.voltages || []);
  const [customVoltage, setCustomVoltage] = useState('');
  const [standards, setStandards] = useState<string[]>(src.standards || ['CE']);
  const [ipRating, setIpRating] = useState(src.ipRating || 'IP20');
  const [mounting, setMounting] = useState(src.mounting || 'DIN rail 35mm');
  const [brandsText, setBrandsText] = useState((src.brands || []).join(', '));
  const [tagsText, setTagsText] = useState((src.tags || []).join(', '));

  // Media
  const [productImage, setProductImage] = useState(src.productImage || '');
  const [imageAttribution, setImageAttribution] = useState(src.imageAttribution || '');
  const [imageSourceUrl, setImageSourceUrl] = useState(src.imageSourceUrl || '');
  const [fieldImage, setFieldImage] = useState(src.fieldImage || '');
  const [iecSymbolImage, setIecSymbolImage] = useState(src.iecSymbolImage || '');
  const [wiringImage, setWiringImage] = useState(src.wiringImage || '');
  const [datasheetUrl, setDatasheetUrl] = useState(src.datasheetUrl || '');
  const [datasheetName, setDatasheetName] = useState(src.datasheetName || '');

  // Inline Wiki search
  const [wikiQuery, setWikiQuery] = useState(src.wikiSearchQuery || src.englishName || '');
  const [wikiResults, setWikiResults] = useState<WikiImageCandidate[]>([]);
  const [wikiLoading, setWikiLoading] = useState(false);

  // Notes
  const [workingPrinciple, setWorkingPrinciple] = useState(src.workingPrinciple || '');
  const [applicationsText, setApplicationsText] = useState((src.applications || []).join('\n'));
  const [selectionSpecs, setSelectionSpecs] = useState<SpecItem[]>(
    src.selectionSpecs?.length ? src.selectionSpecs : [{ label: '', value: '' }],
  );
  const [wiringNotesText, setWiringNotesText] = useState((src.wiringNotes || []).join('\n'));
  const [prosText, setProsText] = useState((src.pros || []).join('\n'));
  const [consText, setConsText] = useState((src.cons || []).join('\n'));
  const [troubleshooting, setTroubleshooting] = useState<TroubleshootingItem[]>(
    src.troubleshooting?.length ? src.troubleshooting : [{ symptom: '', cause: '', check: '' }],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const toggleChip = (value: string, list: string[], setter: (next: string[]) => void) => {
    setter(list.includes(value) ? list.filter((i) => i !== value) : [...list, value]);
  };

  const handleUpload = async (
    file: File,
    fieldKey: string,
    onDone: (path: string, filename: string) => void,
  ) => {
    try {
      setUploadingField(fieldKey);
      const { path, warning } = await uploadAsset(file, isLocalDev);
      onDone(path, file.name);
      if (warning) onNotify(warning, 'info');
      else onNotify(`Đã tải lên ${file.name}`);
    } catch (err) {
      onNotify(err instanceof Error ? err.message : 'Lỗi tải file', 'error');
    } finally {
      setUploadingField(null);
    }
  };

  const handleInlineWikiSearch = async () => {
    const q = wikiQuery.trim() || englishName.trim() || name.trim();
    if (!q) return;
    try {
      setWikiLoading(true);
      const res = await searchWikimediaCommons(q, 6);
      setWikiResults(res);
    } catch (err) {
      onNotify(err instanceof Error ? err.message : 'Lỗi tìm ảnh', 'error');
    } finally {
      setWikiLoading(false);
    }
  };

  const handlePickWiki = async (item: WikiImageCandidate) => {
    try {
      setUploadingField('wiki-pick');
      const savedPath = await saveWikiImageAsset(
        item.thumbUrl,
        initialDevice?.id || name || 'wiki-device',
        isLocalDev,
      );
      setProductImage(savedPath);
      setImageAttribution(`${item.author} · ${item.license}`);
      setImageSourceUrl(item.descriptionUrl);
      onNotify('Đã gắn ảnh Wikimedia Commons');
    } catch (err) {
      onNotify(err instanceof Error ? err.message : 'Lỗi lưu ảnh', 'error');
    } finally {
      setUploadingField(null);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      onNotify('Vui lòng nhập tên thiết bị', 'error');
      setTab('basic');
      return;
    }

    const slug = name
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 32);

    const device: Device = {
      id: initialDevice?.id || `${slug || 'device'}-${Date.now().toString(36)}`,
      code: code.trim() || 'IEC -',
      nfpaCode: nfpaCode.trim() || undefined,
      name: name.trim(),
      englishName: englishName.trim() || name.trim(),
      category,
      location,
      mastery,
      visualPreset,
      summary: summary.trim() || 'Chưa có mô tả tóm tắt.',
      voltages,
      signals,
      standards,
      ipRating: ipRating.trim(),
      mounting: mounting.trim(),
      brands: splitComma(brandsText),
      tags: splitComma(tagsText),
      workingPrinciple: workingPrinciple.trim(),
      applications: splitLines(applicationsText),
      selectionSpecs: selectionSpecs.filter((s) => s.label.trim() || s.value.trim()),
      wiringNotes: splitLines(wiringNotesText),
      pros: splitLines(prosText),
      cons: splitLines(consText),
      troubleshooting: troubleshooting.filter((t) => t.symptom.trim() || t.cause.trim() || t.check.trim()),
      series: initialDevice?.series || [],
      wikiSearchQuery: wikiQuery.trim() || undefined,
      productImage: productImage.trim() || undefined,
      imageAttribution: imageAttribution.trim() || undefined,
      imageSourceUrl: imageSourceUrl.trim() || undefined,
      fieldImage: fieldImage.trim() || undefined,
      iecSymbolImage: iecSymbolImage.trim() || undefined,
      wiringImage: wiringImage.trim() || undefined,
      datasheetUrl: datasheetUrl.trim() || undefined,
      datasheetName: datasheetName.trim() || undefined,
      updatedAt: new Date().toISOString(),
    };

    onSave(device);
  };

  const inputStyle = {
    backgroundColor: 'var(--bg-inset)',
    borderColor: 'var(--border-subtle)',
    color: 'var(--text-primary)',
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-5 bg-black/70 backdrop-blur-sm"
      onClick={onClose}
    >
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-3xl max-h-[92vh] rounded-2xl border flex flex-col overflow-hidden"
        style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-strong)', boxShadow: 'var(--shadow-modal)' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 py-4 border-b flex items-center justify-between shrink-0" style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}>
          <div>
            <h2 className="text-lg font-bold">
              {isEdit ? `Chỉnh sửa: ${initialDevice?.name}` : prefillDraft ? 'Tạo thiết bị từ Datasheet PDF' : 'Thêm thiết bị mới'}
            </h2>
            <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
              {isLocalDev ? 'Tự động lưu vào public/data/gallery-data.json và public/uploads/' : 'Lưu tạm trên trình duyệt (localStorage)'}
            </p>
          </div>
          <button type="button" onClick={onClose} className="p-1.5 rounded-lg border cursor-pointer" style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', color: 'var(--text-secondary)' }}>
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="px-5 pt-3 border-b flex gap-1 overflow-x-auto shrink-0" style={{ borderColor: 'var(--border-subtle)' }}>
          {[
            { id: 'basic' as FormTab, label: '1. Cơ bản' },
            { id: 'specs' as FormTab, label: '2. Thông số & Chuẩn' },
            { id: 'media' as FormTab, label: '3. Ảnh & Wikimedia' },
            { id: 'notes' as FormTab, label: '4. Nguyên lý & Lỗi' },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className="px-3.5 py-2 text-xs font-semibold border-b-2 cursor-pointer whitespace-nowrap"
              style={{
                borderColor: tab === t.id ? 'var(--accent-primary)' : 'transparent',
                color: tab === t.id ? 'var(--accent-primary)' : 'var(--text-muted)',
              }}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="p-5 overflow-y-auto flex-1 space-y-4 text-sm">
          {tab === 'basic' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="text-xs font-medium block mb-1" style={{ color: 'var(--text-muted)' }}>Tên thiết bị (Tiếng Việt) *</label>
                  <input required type="text" value={name} onChange={(e) => setName(e.target.value)} className="w-full px-3 py-2 rounded-lg border" style={inputStyle} />
                </div>
                <div>
                  <label className="text-xs font-medium block mb-1" style={{ color: 'var(--text-muted)' }}>Tên tiếng Anh</label>
                  <input type="text" value={englishName} onChange={(e) => setEnglishName(e.target.value)} className="w-full px-3 py-2 rounded-lg border" style={inputStyle} />
                </div>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div>
                  <label className="text-xs font-medium block mb-1" style={{ color: 'var(--text-muted)' }}>Mã IEC</label>
                  <input type="text" value={code} onChange={(e) => setCode(e.target.value)} className="w-full px-3 py-2 rounded-lg border font-mono-tech text-xs" style={inputStyle} />
                </div>
                <div>
                  <label className="text-xs font-medium block mb-1" style={{ color: 'var(--text-muted)' }}>Mã NFPA / P&amp;ID</label>
                  <input type="text" value={nfpaCode} onChange={(e) => setNfpaCode(e.target.value)} placeholder="VD: FT / SR" className="w-full px-3 py-2 rounded-lg border font-mono-tech text-xs" style={inputStyle} />
                </div>
                <div>
                  <label className="text-xs font-medium block mb-1" style={{ color: 'var(--text-muted)' }}>Nhóm (10 nhóm)</label>
                  <select value={category} onChange={(e) => setCategory(e.target.value as DeviceCategory)} className="w-full px-2.5 py-2 rounded-lg border text-xs cursor-pointer" style={inputStyle}>
                    {CATEGORIES.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-medium block mb-1" style={{ color: 'var(--text-muted)' }}>Vị trí</label>
                  <select value={location} onChange={(e) => setLocation(e.target.value as DeviceLocation)} className="w-full px-2.5 py-2 rounded-lg border text-xs cursor-pointer" style={inputStyle}>
                    <option value="cabinet">Trong tủ điện</option>
                    <option value="field">Hiện trường</option>
                    <option value="both">Cả hai</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="text-xs font-medium block mb-1" style={{ color: 'var(--text-muted)' }}>Minh họa SVG dự phòng</label>
                  <select value={visualPreset} onChange={(e) => setVisualPreset(e.target.value as VisualPresetKey)} className="w-full px-3 py-2 rounded-lg border cursor-pointer" style={inputStyle}>
                    {VISUAL_PRESETS.map((vp) => <option key={vp.value} value={vp.value}>{vp.label}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-medium block mb-1" style={{ color: 'var(--text-muted)' }}>Mức độ nắm vững</label>
                  <select value={mastery} onChange={(e) => setMastery(e.target.value as MasteryLevel)} className="w-full px-3 py-2 rounded-lg border cursor-pointer" style={inputStyle}>
                    <option value="new">Mới tìm hiểu</option>
                    <option value="learning">Đang học</option>
                    <option value="mastered">Nắm vững</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="text-xs font-medium block mb-1" style={{ color: 'var(--text-muted)' }}>Tóm tắt ngắn</label>
                <textarea rows={3} value={summary} onChange={(e) => setSummary(e.target.value)} className="w-full px-3 py-2 rounded-lg border" style={inputStyle} />
              </div>
            </div>
          )}

          {tab === 'specs' && (
            <div className="space-y-4">
              <div>
                <label className="text-xs font-medium block mb-1.5" style={{ color: 'var(--text-muted)' }}>Tín hiệu &amp; Giao thức</label>
                <div className="flex flex-wrap gap-1.5 mb-2">
                  {SIGNAL_PRESETS.map((sig) => {
                    const active = signals.includes(sig);
                    return (
                      <button key={sig} type="button" onClick={() => toggleChip(sig, signals, setSignals)} className="font-mono-tech text-[10px] px-2 py-1 rounded border cursor-pointer" style={{ backgroundColor: active ? 'var(--accent-primary-soft)' : 'var(--bg-inset)', borderColor: active ? 'var(--accent-primary)' : 'var(--border-subtle)', color: active ? 'var(--accent-primary)' : 'var(--text-secondary)' }}>
                        {sig}
                      </button>
                    );
                  })}
                </div>
                <div className="flex gap-2">
                  <input type="text" value={customSignal} onChange={(e) => setCustomSignal(e.target.value)} placeholder="Tín hiệu khác..." className="flex-1 px-3 py-1.5 rounded-lg border text-xs" style={inputStyle} />
                  <button type="button" onClick={() => { if (customSignal.trim() && !signals.includes(customSignal.trim())) { setSignals([...signals, customSignal.trim()]); setCustomSignal(''); } }} className="px-3 py-1.5 rounded-lg border text-xs cursor-pointer" style={{ borderColor: 'var(--border-strong)' }}>+ Thêm</button>
                </div>
              </div>

              <div>
                <label className="text-xs font-medium block mb-1.5" style={{ color: 'var(--text-muted)' }}>Điện áp</label>
                <div className="flex flex-wrap gap-1.5 mb-2">
                  {VOLTAGE_PRESETS.map((v) => {
                    const active = voltages.includes(v);
                    return (
                      <button key={v} type="button" onClick={() => toggleChip(v, voltages, setVoltages)} className="font-mono-tech text-[10px] px-2 py-1 rounded border cursor-pointer" style={{ backgroundColor: active ? 'var(--accent-amber-soft)' : 'var(--bg-inset)', borderColor: active ? 'var(--accent-amber)' : 'var(--border-subtle)', color: active ? 'var(--accent-amber)' : 'var(--text-secondary)' }}>
                        {v}
                      </button>
                    );
                  })}
                </div>
                <div className="flex gap-2">
                  <input type="text" value={customVoltage} onChange={(e) => setCustomVoltage(e.target.value)} placeholder="Điện áp khác..." className="flex-1 px-3 py-1.5 rounded-lg border text-xs" style={inputStyle} />
                  <button type="button" onClick={() => { if (customVoltage.trim() && !voltages.includes(customVoltage.trim())) { setVoltages([...voltages, customVoltage.trim()]); setCustomVoltage(''); } }} className="px-3 py-1.5 rounded-lg border text-xs cursor-pointer" style={{ borderColor: 'var(--border-strong)' }}>+ Thêm</button>
                </div>
              </div>

              <div>
                <label className="text-xs font-medium block mb-1.5" style={{ color: 'var(--text-muted)' }}>Tiêu chuẩn / Chứng chỉ quốc tế</label>
                <div className="flex flex-wrap gap-1.5">
                  {STANDARD_PRESETS.map((std) => {
                    const active = standards.includes(std);
                    return (
                      <button key={std} type="button" onClick={() => toggleChip(std, standards, setStandards)} className="font-mono-tech text-[10px] px-2 py-1 rounded border cursor-pointer" style={{ backgroundColor: active ? 'var(--accent-emerald-soft)' : 'var(--bg-inset)', borderColor: active ? 'var(--accent-emerald)' : 'var(--border-subtle)', color: active ? 'var(--accent-emerald)' : 'var(--text-secondary)' }}>
                        {std}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-medium block mb-1" style={{ color: 'var(--text-muted)' }}>Cấp bảo vệ (IP)</label>
                  <input type="text" value={ipRating} onChange={(e) => setIpRating(e.target.value)} className="w-full px-3 py-2 rounded-lg border font-mono-tech text-xs" style={inputStyle} />
                </div>
                <div>
                  <label className="text-xs font-medium block mb-1" style={{ color: 'var(--text-muted)' }}>Kiểu gá lắp</label>
                  <input type="text" value={mounting} onChange={(e) => setMounting(e.target.value)} className="w-full px-3 py-2 rounded-lg border" style={inputStyle} />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-medium block mb-1" style={{ color: 'var(--text-muted)' }}>Hãng (dấu phẩy)</label>
                  <input type="text" value={brandsText} onChange={(e) => setBrandsText(e.target.value)} className="w-full px-3 py-2 rounded-lg border" style={inputStyle} />
                </div>
                <div>
                  <label className="text-xs font-medium block mb-1" style={{ color: 'var(--text-muted)' }}>Tags (dấu phẩy)</label>
                  <input type="text" value={tagsText} onChange={(e) => setTagsText(e.target.value)} className="w-full px-3 py-2 rounded-lg border" style={inputStyle} />
                </div>
              </div>
            </div>
          )}

          {tab === 'media' && (
            <div className="space-y-4">
              {/* Inline Wikimedia Quick Search */}
              <div className="p-3 rounded-xl border space-y-2.5" style={{ backgroundColor: 'var(--accent-primary-soft)', borderColor: 'var(--accent-primary)' }}>
                <div className="text-xs font-semibold" style={{ color: 'var(--accent-primary)' }}>
                  Tìm nhanh ảnh mở từ Wikimedia Commons
                </div>
                <div className="flex gap-2">
                  <input type="text" value={wikiQuery} onChange={(e) => setWikiQuery(e.target.value)} placeholder="Từ khóa tiếng Anh..." className="flex-1 px-2.5 py-1.5 rounded-lg border text-xs" style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }} />
                  <button type="button" onClick={handleInlineWikiSearch} disabled={wikiLoading} className="px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer inline-flex items-center gap-1" style={{ backgroundColor: 'var(--btn-primary-bg)', color: 'var(--btn-primary-text)' }}>
                    {wikiLoading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Search className="w-3.5 h-3.5" />} Tìm
                  </button>
                </div>
                {wikiResults.length > 0 && (
                  <div className="grid grid-cols-3 gap-2">
                    {wikiResults.map((item) => (
                      <button
                        key={item.thumbUrl}
                        type="button"
                        onClick={() => handlePickWiki(item)}
                        className="rounded-lg border overflow-hidden p-1 text-left cursor-pointer hover:border-cyan-400"
                        style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
                      >
                        <img src={item.thumbUrl} alt={item.title} className="w-full h-16 object-contain bg-black/20 rounded" />
                        <span className="block text-[9px] truncate mt-1" style={{ color: 'var(--text-muted)' }}>{item.license}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {[
                { key: 'product', label: 'Ảnh sản phẩm thực tế', value: productImage, setter: setProductImage },
                { key: 'field', label: 'Ảnh lắp đặt thực tế', value: fieldImage, setter: setFieldImage },
                { key: 'iec', label: 'Ký hiệu IEC tùy chỉnh', value: iecSymbolImage, setter: setIecSymbolImage },
                { key: 'wiring', label: 'Sơ đồ đấu dây tùy chỉnh', value: wiringImage, setter: setWiringImage },
              ].map((item) => (
                <div key={item.key} className="p-3 rounded-xl border space-y-2" style={{ backgroundColor: 'var(--bg-inset)', borderColor: 'var(--border-subtle)' }}>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold">{item.label}</span>
                    <label className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border text-xs font-medium cursor-pointer" style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--accent-primary)', color: 'var(--accent-primary)' }}>
                      {uploadingField === item.key ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Upload className="w-3.5 h-3.5" />}
                      Tải ảnh
                      <input type="file" accept="image/*" className="hidden" onChange={(e) => { const f = e.target.files?.[0]; if (f) handleUpload(f, item.key, (p) => item.setter(p)); e.target.value = ''; }} />
                    </label>
                  </div>
                  <input type="text" value={item.value} onChange={(e) => item.setter(e.target.value)} placeholder="./uploads/... hoặc URL" className="w-full px-2.5 py-1.5 rounded-lg border text-xs font-mono-tech" style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }} />
                </div>
              ))}

              <div className="p-3 rounded-xl border space-y-2" style={{ backgroundColor: 'var(--bg-inset)', borderColor: 'var(--border-subtle)' }}>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold">Datasheet PDF / Link hãng</span>
                  <label className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border text-xs font-medium cursor-pointer" style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--accent-amber)', color: 'var(--accent-amber)' }}>
                    <Upload className="w-3.5 h-3.5" /> Tải PDF
                    <input type="file" accept=".pdf,application/pdf" className="hidden" onChange={(e) => { const f = e.target.files?.[0]; if (f) handleUpload(f, 'pdf', (p, fn) => { setDatasheetUrl(p); if (!datasheetName) setDatasheetName(fn); }); e.target.value = ''; }} />
                  </label>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <input type="text" value={datasheetName} onChange={(e) => setDatasheetName(e.target.value)} placeholder="Tên file hiển thị" className="px-2.5 py-1.5 rounded-lg border text-xs" style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }} />
                  <input type="text" value={datasheetUrl} onChange={(e) => setDatasheetUrl(e.target.value)} placeholder="URL / ./uploads/..." className="px-2.5 py-1.5 rounded-lg border text-xs font-mono-tech" style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }} />
                </div>
              </div>
            </div>
          )}

          {tab === 'notes' && (
            <div className="space-y-4">
              <div>
                <label className="text-xs font-medium block mb-1" style={{ color: 'var(--text-muted)' }}>Nguyên lý hoạt động</label>
                <textarea rows={3} value={workingPrinciple} onChange={(e) => setWorkingPrinciple(e.target.value)} className="w-full px-3 py-2 rounded-lg border" style={inputStyle} />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-medium block mb-1" style={{ color: 'var(--text-muted)' }}>Ứng dụng (1 dòng / ý)</label>
                  <textarea rows={3} value={applicationsText} onChange={(e) => setApplicationsText(e.target.value)} className="w-full px-3 py-2 rounded-lg border text-xs" style={inputStyle} />
                </div>
                <div>
                  <label className="text-xs font-medium block mb-1" style={{ color: 'var(--text-muted)' }}>Lưu ý đấu dây (1 dòng / ý)</label>
                  <textarea rows={3} value={wiringNotesText} onChange={(e) => setWiringNotesText(e.target.value)} className="w-full px-3 py-2 rounded-lg border text-xs" style={inputStyle} />
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>Thông số chọn thiết bị</label>
                  <button type="button" onClick={() => setSelectionSpecs([...selectionSpecs, { label: '', value: '' }])} className="text-xs flex items-center gap-1 cursor-pointer" style={{ color: 'var(--accent-primary)' }}><Plus className="w-3.5 h-3.5" /> Thêm dòng</button>
                </div>
                {selectionSpecs.map((spec, idx) => (
                  <div key={idx} className="flex gap-2">
                    <input type="text" value={spec.label} onChange={(e) => { const next = [...selectionSpecs]; next[idx] = { ...spec, label: e.target.value }; setSelectionSpecs(next); }} placeholder="Thông số" className="w-1/3 px-2.5 py-1.5 rounded border text-xs" style={inputStyle} />
                    <input type="text" value={spec.value} onChange={(e) => { const next = [...selectionSpecs]; next[idx] = { ...spec, value: e.target.value }; setSelectionSpecs(next); }} placeholder="Giá trị" className="flex-1 px-2.5 py-1.5 rounded border text-xs" style={inputStyle} />
                    <button type="button" onClick={() => setSelectionSpecs(selectionSpecs.filter((_, i) => i !== idx))} className="p-1.5 rounded border cursor-pointer" style={{ color: 'var(--accent-rose)', borderColor: 'var(--border-subtle)' }}><Trash2 className="w-3.5 h-3.5" /></button>
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-medium block mb-1" style={{ color: 'var(--accent-emerald)' }}>Ưu điểm</label>
                  <textarea rows={3} value={prosText} onChange={(e) => setProsText(e.target.value)} className="w-full px-3 py-2 rounded-lg border text-xs" style={inputStyle} />
                </div>
                <div>
                  <label className="text-xs font-medium block mb-1" style={{ color: 'var(--accent-rose)' }}>Nhược điểm</label>
                  <textarea rows={3} value={consText} onChange={(e) => setConsText(e.target.value)} className="w-full px-3 py-2 rounded-lg border text-xs" style={inputStyle} />
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-medium" style={{ color: 'var(--accent-amber)' }}>Chẩn đoán lỗi</label>
                  <button type="button" onClick={() => setTroubleshooting([...troubleshooting, { symptom: '', cause: '', check: '' }])} className="text-xs flex items-center gap-1 cursor-pointer" style={{ color: 'var(--accent-amber)' }}><Plus className="w-3.5 h-3.5" /> Thêm lỗi</button>
                </div>
                {troubleshooting.map((row, idx) => (
                  <div key={idx} className="grid grid-cols-1 sm:grid-cols-[1fr_1fr_1fr_auto] gap-2">
                    <input type="text" value={row.symptom} onChange={(e) => { const next = [...troubleshooting]; next[idx] = { ...row, symptom: e.target.value }; setTroubleshooting(next); }} placeholder="Hiện tượng" className="px-2 py-1.5 rounded border text-xs" style={inputStyle} />
                    <input type="text" value={row.cause} onChange={(e) => { const next = [...troubleshooting]; next[idx] = { ...row, cause: e.target.value }; setTroubleshooting(next); }} placeholder="Nguyên nhân" className="px-2 py-1.5 rounded border text-xs" style={inputStyle} />
                    <input type="text" value={row.check} onChange={(e) => { const next = [...troubleshooting]; next[idx] = { ...row, check: e.target.value }; setTroubleshooting(next); }} placeholder="Cách kiểm tra" className="px-2 py-1.5 rounded border text-xs" style={inputStyle} />
                    <button type="button" onClick={() => setTroubleshooting(troubleshooting.filter((_, i) => i !== idx))} className="p-1.5 rounded border cursor-pointer" style={{ color: 'var(--accent-rose)', borderColor: 'var(--border-subtle)' }}><Trash2 className="w-3.5 h-3.5" /></button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="px-5 py-3.5 border-t flex items-center justify-end gap-2.5 shrink-0" style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}>
          <button type="button" onClick={onClose} className="px-4 py-2 rounded-lg border text-xs font-semibold cursor-pointer" style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-strong)', color: 'var(--text-primary)' }}>Hủy</button>
          <button type="submit" disabled={uploadingField !== null} className="px-5 py-2 rounded-lg text-xs font-semibold cursor-pointer disabled:opacity-50" style={{ backgroundColor: 'var(--btn-primary-bg)', color: 'var(--btn-primary-text)' }}>
            {isEdit ? 'Lưu thay đổi' : 'Thêm vào thư viện'}
          </button>
        </div>
      </form>
    </div>
  );
}
