import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Check,
  Copy,
  Gauge,
  RotateCcw,
  Search,
  Wrench,
  X,
} from 'lucide-react';
import {
  FAULT_CATEGORIES,
  POPULAR_FAULT_CHIPS,
  VFD_BRANDS,
  VFD_FAULT_CODES,
  searchVfdFaults,
  type FaultCategory,
  type VfdBrand,
  type VfdFaultCode,
} from '../../data/vfdFaultCodes';

export function VfdFaultLookup() {
  const [query, setQuery] = useState('');
  const [brand, setBrand] = useState<VfdBrand | 'all'>('all');
  const [category, setCategory] = useState<FaultCategory | 'all'>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const results = useMemo(
    () => searchVfdFaults(query, brand, category),
    [query, brand, category],
  );

  const hasFilters = query.trim() !== '' || brand !== 'all' || category !== 'all';

  const resetAll = () => {
    setQuery('');
    setBrand('all');
    setCategory('all');
  };

  const handleCopy = async (fault: VfdFaultCode) => {
    const text = [
      `[${fault.brand} · ${fault.series}] ${fault.code} — ${fault.title}`,
      '',
      'Nguyên nhân gốc:',
      ...fault.causes.map((c) => `- ${c}`),
      '',
      'Đo kiểm thực tế (VOM / Megohm):',
      ...fault.vomChecks.map((v) => `- ${v}`),
      '',
      'Cách khắc phục:',
      ...fault.fixes.map((f) => `- ${f}`),
    ].join('\n');
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(fault.id);
      window.setTimeout(
        () => setCopiedId((prev) => (prev === fault.id ? null : prev)),
        1800,
      );
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <div className="space-y-5">
      {/* Search + Quick Chips */}
      <div
        className="rounded-xl border p-4 sm:p-5 space-y-3.5"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-subtle)',
          boxShadow: 'var(--shadow-card)',
        }}
      >
        <div className="flex flex-col md:flex-row gap-2.5">
          <div className="relative flex-1">
            <Search
              className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              style={{ color: 'var(--text-muted)' }}
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Gõ mã lỗi hoặc triệu chứng (vd: OCF, F30001, Err05, cham dat, STO, qua nhiet)..."
              className="w-full h-10 pl-10 pr-9 rounded-lg border text-sm"
              style={{
                backgroundColor: 'var(--bg-canvas)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-primary)',
              }}
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer"
                style={{ color: 'var(--text-muted)' }}
                aria-label="Xóa từ khóa"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as FaultCategory | 'all')}
            aria-label="Lọc theo nhóm lỗi"
            className="h-10 px-3 rounded-lg border text-xs font-medium cursor-pointer md:w-52"
            style={{
              backgroundColor: 'var(--bg-canvas)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-primary)',
            }}
          >
            <option value="all">Tất cả nhóm lỗi</option>
            {FAULT_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>

          {hasFilters && (
            <button
              type="button"
              onClick={resetAll}
              className="h-10 px-3 rounded-lg border text-xs font-medium inline-flex items-center justify-center gap-1.5 cursor-pointer hover:bg-[var(--bg-hover)]"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-strong)',
                color: 'var(--text-primary)',
              }}
            >
              <RotateCcw className="w-3.5 h-3.5" /> Đặt lại
            </button>
          )}
        </div>

        {/* Brand Pills */}
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setBrand('all')}
            className="px-3 py-1 rounded-full border text-xs font-medium cursor-pointer transition-colors"
            style={{
              backgroundColor: brand === 'all' ? 'var(--btn-primary-bg)' : 'var(--bg-surface)',
              borderColor: brand === 'all' ? 'var(--btn-primary-bg)' : 'var(--border-subtle)',
              color: brand === 'all' ? 'var(--btn-primary-text)' : 'var(--text-secondary)',
            }}
          >
            Tất cả ({VFD_FAULT_CODES.length})
          </button>
          {VFD_BRANDS.map((b) => {
            const active = brand === b;
            const count = VFD_FAULT_CODES.filter((f) => f.brand === b).length;
            return (
              <button
                key={b}
                type="button"
                onClick={() => setBrand(b)}
                className="px-3 py-1 rounded-full border text-xs font-medium cursor-pointer transition-colors"
                style={{
                  backgroundColor: active ? 'var(--btn-primary-bg)' : 'var(--bg-surface)',
                  borderColor: active ? 'var(--btn-primary-bg)' : 'var(--border-subtle)',
                  color: active ? 'var(--btn-primary-text)' : 'var(--text-secondary)',
                }}
              >
                {b} ({count})
              </button>
            );
          })}
        </div>

        {/* Popular Fault Chips */}
        <div className="flex flex-wrap items-center gap-1.5 pt-1 border-t" style={{ borderColor: 'var(--border-subtle)' }}>
          <span className="text-[11px] font-medium mr-1" style={{ color: 'var(--text-muted)' }}>
            Mã hay gặp:
          </span>
          {POPULAR_FAULT_CHIPS.map((chip) => (
            <button
              key={chip}
              type="button"
              onClick={() => {
                setBrand('all');
                setCategory('all');
                setQuery(chip);
              }}
              className="font-mono-tech text-[11px] px-2 py-0.5 rounded-md border cursor-pointer transition-colors hover:bg-[var(--bg-hover)]"
              style={{
                backgroundColor: query.trim().toUpperCase() === chip.toUpperCase() ? 'var(--bg-inset)' : 'transparent',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-primary)',
              }}
            >
              {chip}
            </button>
          ))}
          <span className="ml-auto text-[11px]" style={{ color: 'var(--text-muted)' }}>
            Hiển thị <strong style={{ color: 'var(--text-primary)' }}>{results.length}</strong> / {VFD_FAULT_CODES.length} mã
          </span>
        </div>
      </div>

      {/* Results Grid */}
      {results.length === 0 ? (
        <div
          className="rounded-xl border p-12 text-center space-y-3"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-subtle)',
            color: 'var(--text-muted)',
          }}
        >
          <p className="text-sm">Không tìm thấy mã lỗi khớp &ldquo;{query}&rdquo;.</p>
          <button
            type="button"
            onClick={resetAll}
            className="px-3.5 py-2 rounded-lg border text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer hover:bg-[var(--bg-hover)]"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-strong)',
              color: 'var(--text-primary)',
            }}
          >
            <RotateCcw className="w-3.5 h-3.5" /> Đặt lại bộ lọc &amp; từ khóa
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {results.map((fault) => {
            const sevStyle =
              fault.severity === 'critical'
                ? { bg: 'var(--accent-rose-soft)', fg: 'var(--accent-rose)', bd: 'rgba(190,18,60,0.28)', label: 'Nghiêm trọng' }
                : fault.severity === 'warning'
                  ? { bg: 'var(--accent-amber-soft)', fg: 'var(--accent-amber)', bd: 'rgba(180,83,9,0.25)', label: 'Cảnh báo' }
                  : { bg: 'var(--bg-inset)', fg: 'var(--text-secondary)', bd: 'var(--border-subtle)', label: 'Thông tin' };

            return (
              <article
                key={fault.id}
                className="rounded-xl border overflow-hidden"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-subtle)',
                  boxShadow: 'var(--shadow-card)',
                }}
              >
                <div
                  className="px-5 py-3.5 border-b flex flex-wrap items-start justify-between gap-3"
                  style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className="font-mono-tech text-sm sm:text-base font-bold px-2.5 py-0.5 rounded-lg border"
                        style={{ backgroundColor: sevStyle.bg, color: sevStyle.fg, borderColor: sevStyle.bd }}
                      >
                        {fault.code}
                      </span>
                      <span className="text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>
                        {fault.brand}
                      </span>
                      <span className="text-xs" style={{ color: 'var(--text-muted)' }}>
                        · {fault.series}
                      </span>
                    </div>
                    <h3 className="text-sm sm:text-base font-semibold mt-1.5">{fault.title}</h3>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <span
                      className="text-[11px] font-medium px-2 py-0.5 rounded-full border"
                      style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', color: 'var(--text-secondary)' }}
                    >
                      {fault.category}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopy(fault)}
                      className="px-2.5 py-1.5 rounded-lg border text-xs font-medium inline-flex items-center gap-1 cursor-pointer hover:bg-[var(--bg-hover)]"
                      style={{
                        backgroundColor: 'var(--bg-surface)',
                        borderColor: 'var(--border-subtle)',
                        color: 'var(--text-primary)',
                      }}
                      title="Sao chép hướng dẫn xử lý lỗi"
                    >
                      {copiedId === fault.id ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      {copiedId === fault.id ? 'Đã copy' : 'Copy'}
                    </button>
                  </div>
                </div>

                <div className="p-5 grid grid-cols-1 lg:grid-cols-3 gap-4 text-xs">
                  <div className="space-y-2">
                    <div className="flex items-center gap-1.5 font-semibold uppercase tracking-wide text-[11px]" style={{ color: 'var(--accent-rose)' }}>
                      <AlertTriangle className="w-3.5 h-3.5" /> Nguyên nhân gốc
                    </div>
                    <ul className="space-y-1.5 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                      {fault.causes.map((c) => (
                        <li key={c} className="flex gap-1.5">
                          <span className="opacity-50">•</span>
                          <span>{c}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-2 lg:border-l lg:pl-4" style={{ borderColor: 'var(--border-subtle)' }}>
                    <div className="flex items-center gap-1.5 font-semibold uppercase tracking-wide text-[11px]" style={{ color: 'var(--accent-primary)' }}>
                      <Gauge className="w-3.5 h-3.5" /> Đo kiểm VOM / Megohm
                    </div>
                    <ul className="space-y-1.5 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                      {fault.vomChecks.map((v) => (
                        <li key={v} className="flex gap-1.5">
                          <span className="opacity-50">•</span>
                          <span>{v}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-2 lg:border-l lg:pl-4" style={{ borderColor: 'var(--border-subtle)' }}>
                    <div className="flex items-center gap-1.5 font-semibold uppercase tracking-wide text-[11px]" style={{ color: 'var(--accent-emerald)' }}>
                      <Wrench className="w-3.5 h-3.5" /> Cách khắc phục
                    </div>
                    <ul className="space-y-1.5 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                      {fault.fixes.map((fix) => (
                        <li key={fix} className="flex gap-1.5">
                          <span className="opacity-50">•</span>
                          <span>{fix}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
