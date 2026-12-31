import { useMemo, useState } from 'react';
import { Compass } from 'lucide-react';
import {
  IEC_81346_CODES,
  ISA_5_1_FIRST_LETTERS,
  ISA_5_1_MODIFIERS,
  ISA_5_1_SUCCEEDING_LETTERS,
  decodePidTag,
} from '../../constants/taxonomy';
import { SAMPLE_PID_TAGS } from './helpers';

export function CodesDecoderTab() {
  const [pidInput, setPidInput] = useState('PDT');
  const decodedPid = useMemo(() => decodePidTag(pidInput), [pidInput]);

  return (
    <div className="space-y-6">
      <div
        className="rounded-xl p-6 border space-y-4"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-subtle)',
          boxShadow: 'var(--shadow-card)',
        }}
      >
        <h3 className="text-base font-semibold flex items-center gap-2">
          <Compass className="w-4 h-4" style={{ color: 'var(--text-muted)' }} />
          Giải mã thẻ P&amp;ID (Chuẩn ISA-5.1)
        </h3>
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            value={pidInput}
            onChange={(e) => setPidInput(e.target.value.toUpperCase())}
            className="sm:w-48 px-4 py-2 rounded-lg border font-mono-tech text-lg font-semibold tracking-widest uppercase text-center"
            style={{
              backgroundColor: 'var(--bg-canvas)',
              borderColor: 'var(--border-strong)',
              color: 'var(--text-primary)',
            }}
          />
          <div className="flex flex-wrap items-center gap-1.5">
            {SAMPLE_PID_TAGS.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => setPidInput(tag)}
                className="font-mono-tech text-xs px-2.5 py-1.5 rounded-lg border cursor-pointer"
                style={{
                  backgroundColor:
                    pidInput.toUpperCase() === tag ? 'var(--btn-primary-bg)' : 'var(--bg-surface)',
                  borderColor:
                    pidInput.toUpperCase() === tag ? 'var(--btn-primary-bg)' : 'var(--border-subtle)',
                  color:
                    pidInput.toUpperCase() === tag ? 'var(--btn-primary-text)' : 'var(--text-secondary)',
                }}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
        {decodedPid.parts.length > 0 && (
          <div className="space-y-3">
            <div className="flex flex-wrap gap-3">
              {decodedPid.parts.map((part, idx) => (
                <div
                  key={`${part.letter}-${idx}`}
                  className="rounded-lg p-3.5 border min-w-[160px] flex-1"
                  style={{
                    backgroundColor: 'var(--bg-elevated)',
                    borderColor: 'var(--border-subtle)',
                  }}
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="font-mono-tech text-2xl font-semibold">{part.letter}</span>
                    <span className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                      {part.role}
                    </span>
                  </div>
                  <p className="text-xs font-medium">{part.vi}</p>
                  <p className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                    {part.en}
                  </p>
                </div>
              ))}
            </div>
            <p className="text-sm pt-2" style={{ color: 'var(--text-secondary)' }}>
              <strong className="font-mono-tech" style={{ color: 'var(--text-primary)' }}>
                {decodedPid.tag}
              </strong>
              : {decodedPid.summary}
            </p>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
        <div
          className="rounded-xl border overflow-hidden"
          style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
        >
          <div
            className="px-4 py-3 border-b"
            style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}
          >
            <h3 className="text-xs font-semibold uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>
              Bảng ký hiệu điện IEC 81346
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <tbody>
                {IEC_81346_CODES.map((row) => (
                  <tr key={row.code} className="border-b last:border-b-0" style={{ borderColor: 'var(--border-subtle)' }}>
                    <td className="py-2.5 px-4 font-mono-tech font-semibold whitespace-nowrap">{row.code}</td>
                    <td className="py-2.5 px-4">
                      <div className="font-medium">{row.vietnamese}</div>
                      <div className="text-[11px]" style={{ color: 'var(--text-muted)' }}>{row.english}</div>
                    </td>
                    <td className="py-2.5 px-4" style={{ color: 'var(--text-secondary)' }}>{row.examples}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div
          className="rounded-xl border overflow-hidden"
          style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
        >
          <div
            className="px-4 py-3 border-b"
            style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}
          >
            <h3 className="text-xs font-semibold uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>
              Bảng ký tự ISA-5.1 P&amp;ID
            </h3>
          </div>
          <div className="p-4 space-y-5 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
              {Object.entries(ISA_5_1_FIRST_LETTERS).map(([k, v]) => (
                <div key={k} className="flex items-start gap-2 py-1 px-2 rounded" style={{ backgroundColor: 'var(--bg-elevated)' }}>
                  <span className="font-mono-tech font-semibold w-5 shrink-0">{k}</span>
                  <span style={{ color: 'var(--text-secondary)' }}>{v.vi}</span>
                </div>
              ))}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
              {Object.entries(ISA_5_1_MODIFIERS).map(([k, v]) => (
                <div key={k} className="flex items-start gap-2 py-1 px-2 rounded" style={{ backgroundColor: 'var(--bg-elevated)' }}>
                  <span className="font-mono-tech font-semibold w-5 shrink-0">{k}</span>
                  <span style={{ color: 'var(--text-secondary)' }}>{v.vi}</span>
                </div>
              ))}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
              {Object.entries(ISA_5_1_SUCCEEDING_LETTERS).map(([k, v]) => (
                <div key={k} className="flex items-start gap-2 py-1 px-2 rounded" style={{ backgroundColor: 'var(--bg-elevated)' }}>
                  <span className="font-mono-tech font-semibold w-5 shrink-0">{k}</span>
                  <span style={{ color: 'var(--text-secondary)' }}>{v.vi}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
