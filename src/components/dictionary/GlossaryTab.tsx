import { useState } from 'react';
import { Lightbulb, Trash2, X } from 'lucide-react';
import type {
  Device,
  GlossaryCategory,
  GlossaryEntry,
} from '../../types/gallery';
import {
  GLOSSARY_CATEGORIES,
  GLOSSARY_CATEGORY_MAP,
} from '../../constants/taxonomy';
import { ALPHABET, fmtDex } from './helpers';

interface GlossaryTabProps {
  glossary: GlossaryEntry[];
  devices: Device[];
  deviceById: Map<string, Device>;
  groupedTerms: Array<[string, GlossaryEntry[]]>;
  availableTermLetters: Set<string>;
  letter: string;
  catFilter: GlossaryCategory | 'all';
  showAddForm: boolean;
  onChangeLetter: (letter: string) => void;
  onChangeCatFilter: (cat: GlossaryCategory | 'all') => void;
  onCloseAddForm: () => void;
  onAddEntry: (entry: GlossaryEntry) => void;
  onDeleteEntry: (id: string) => void;
  onJumpToDevice: (deviceId: string) => void;
}

export function GlossaryTab({
  glossary,
  devices,
  deviceById,
  groupedTerms,
  availableTermLetters,
  letter,
  catFilter,
  showAddForm,
  onChangeLetter,
  onChangeCatFilter,
  onCloseAddForm,
  onAddEntry,
  onDeleteEntry,
  onJumpToDevice,
}: GlossaryTabProps) {
  const [newTerm, setNewTerm] = useState('');
  const [newFullName, setNewFullName] = useState('');
  const [newViTitle, setNewViTitle] = useState('');
  const [newCat, setNewCat] = useState<GlossaryCategory>('signals-wiring');
  const [newDef, setNewDef] = useState('');
  const [newTip, setNewTip] = useState('');
  const [newRelatedId, setNewRelatedId] = useState('');

  const handleSubmitTerm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTerm.trim() || !newDef.trim()) return;
    const slug = newTerm
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 40);

    onAddEntry({
      id: `${slug || 'term'}-${Date.now().toString(36)}`,
      term: newTerm.trim(),
      fullName: newFullName.trim() || newTerm.trim(),
      vietnameseTitle: newViTitle.trim() || newTerm.trim(),
      category: newCat,
      definition: newDef.trim(),
      fieldTip: newTip.trim() || undefined,
      relatedDeviceIds: newRelatedId ? [newRelatedId] : [],
      tags: [],
    });

    setNewTerm('');
    setNewFullName('');
    setNewViTitle('');
    setNewDef('');
    setNewTip('');
    setNewRelatedId('');
    onCloseAddForm();
  };

  return (
    <div className="space-y-5">
      {showAddForm && (
        <form
          onSubmit={handleSubmitTerm}
          className="rounded-xl p-5 border space-y-3"
          style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-strong)' }}
        >
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold">Thêm thuật ngữ mới</h3>
            <button
              type="button"
              onClick={onCloseAddForm}
              className="cursor-pointer"
              style={{ color: 'var(--text-muted)' }}
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <input required value={newTerm} onChange={(e) => setNewTerm(e.target.value)} placeholder="Thuật ngữ *" className="px-3 py-2 rounded-lg border text-xs font-mono-tech" style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }} />
            <input value={newFullName} onChange={(e) => setNewFullName(e.target.value)} placeholder="Tên tiếng Anh" className="px-3 py-2 rounded-lg border text-xs" style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }} />
            <input value={newViTitle} onChange={(e) => setNewViTitle(e.target.value)} placeholder="Tên tiếng Việt" className="px-3 py-2 rounded-lg border text-xs" style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }} />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <select value={newCat} onChange={(e) => setNewCat(e.target.value as GlossaryCategory)} className="px-3 py-2 rounded-lg border text-xs" style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}>
              {GLOSSARY_CATEGORIES.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
            </select>
            <select value={newRelatedId} onChange={(e) => setNewRelatedId(e.target.value)} className="px-3 py-2 rounded-lg border text-xs" style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}>
              <option value="">Liên kết thiết bị (tùy chọn)</option>
              {devices.map((d) => <option key={d.id} value={d.id}>{fmtDex(d.dexNumber, 0)} {d.name}</option>)}
            </select>
          </div>
          <textarea required rows={2} value={newDef} onChange={(e) => setNewDef(e.target.value)} placeholder="Định nghĩa súc tích *" className="w-full px-3 py-2 rounded-lg border text-xs" style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }} />
          <input value={newTip} onChange={(e) => setNewTip(e.target.value)} placeholder="Kinh nghiệm hiện trường (tùy chọn)" className="w-full px-3 py-2 rounded-lg border text-xs" style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }} />
          <div className="flex justify-end gap-2">
            <button type="button" onClick={onCloseAddForm} className="px-3 py-1.5 rounded-lg border text-xs cursor-pointer" style={{ borderColor: 'var(--border-subtle)' }}>Hủy</button>
            <button type="submit" className="px-4 py-1.5 rounded-lg text-xs font-medium cursor-pointer" style={{ backgroundColor: 'var(--btn-primary-bg)', color: 'var(--btn-primary-text)' }}>Lưu</button>
          </div>
        </form>
      )}

      <div className="flex flex-wrap items-center gap-1 py-2 border-b" style={{ borderColor: 'var(--border-subtle)' }}>
        <button
          type="button"
          onClick={() => onChangeLetter('all')}
          className="px-2.5 py-1 rounded-md text-xs font-medium cursor-pointer mr-1"
          style={{
            backgroundColor: letter === 'all' ? 'var(--btn-primary-bg)' : 'transparent',
            color: letter === 'all' ? 'var(--btn-primary-text)' : 'var(--text-secondary)',
          }}
        >
          Tất cả
        </button>
        {ALPHABET.map((ch) => {
          const has = availableTermLetters.has(ch);
          const active = letter === ch;
          return (
            <button
              key={ch}
              type="button"
              disabled={!has}
              onClick={() => onChangeLetter(ch)}
              className="w-7 h-7 rounded-md font-mono-tech text-xs font-medium disabled:opacity-25 cursor-pointer"
              style={{
                backgroundColor: active ? 'var(--btn-primary-bg)' : 'transparent',
                color: active ? 'var(--btn-primary-text)' : 'var(--text-secondary)',
              }}
            >
              {ch}
            </button>
          );
        })}
      </div>

      <div className="flex flex-wrap gap-1.5">
        <button
          type="button"
          onClick={() => onChangeCatFilter('all')}
          className="px-3 py-1 rounded-full border text-xs font-medium cursor-pointer"
          style={{
            backgroundColor: catFilter === 'all' ? 'var(--btn-primary-bg)' : 'var(--bg-surface)',
            borderColor: catFilter === 'all' ? 'var(--btn-primary-bg)' : 'var(--border-subtle)',
            color: catFilter === 'all' ? 'var(--btn-primary-text)' : 'var(--text-secondary)',
          }}
        >
          Tất cả ({glossary.length})
        </button>
        {GLOSSARY_CATEGORIES.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => onChangeCatFilter(c.id)}
            className="px-2.5 py-1 rounded-full border text-xs font-medium cursor-pointer"
            style={{
              backgroundColor: catFilter === c.id ? 'var(--btn-primary-bg)' : 'var(--bg-surface)',
              borderColor: catFilter === c.id ? 'var(--btn-primary-bg)' : 'var(--border-subtle)',
              color: catFilter === c.id ? 'var(--btn-primary-text)' : 'var(--text-secondary)',
            }}
          >
            {c.label}
          </button>
        ))}
      </div>

      <div className="space-y-8">
        {groupedTerms.map(([bucket, items]) => (
          <section key={bucket} className="space-y-3">
            <div className="flex items-center gap-3">
              <span className="font-mono-tech text-base font-semibold" style={{ color: 'var(--text-primary)' }}>
                {bucket}
              </span>
              <div className="flex-1 h-px" style={{ backgroundColor: 'var(--border-subtle)' }} />
              <span className="text-xs" style={{ color: 'var(--text-muted)' }}>
                {items.length}
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {items.map((entry) => {
                const cat = GLOSSARY_CATEGORY_MAP[entry.category];
                return (
                  <article
                    key={entry.id}
                    className="rounded-xl p-5 border flex flex-col gap-2.5"
                    style={{
                      backgroundColor: 'var(--bg-surface)',
                      borderColor: 'var(--border-subtle)',
                      boxShadow: 'var(--shadow-card)',
                    }}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-mono-tech text-base font-semibold">{entry.term}</h3>
                          <span
                            className="text-[11px] px-2 py-0.5 rounded"
                            style={{ backgroundColor: 'var(--bg-inset)', color: 'var(--text-muted)' }}
                          >
                            {cat.label}
                          </span>
                        </div>
                        <p className="text-sm font-medium mt-0.5">{entry.vietnameseTitle}</p>
                        <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{entry.fullName}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onDeleteEntry(entry.id)}
                        className="p-1 rounded opacity-35 hover:opacity-100 cursor-pointer"
                        style={{ color: 'var(--accent-rose)' }}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <p className="text-[13px] leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                      {entry.definition}
                    </p>
                    {entry.fieldTip && (
                      <div
                        className="p-3 rounded-lg text-xs flex items-start gap-2"
                        style={{ backgroundColor: 'var(--bg-elevated)', color: 'var(--text-secondary)' }}
                      >
                        <Lightbulb className="w-3.5 h-3.5 shrink-0 mt-0.5" style={{ color: 'var(--text-muted)' }} />
                        <span>{entry.fieldTip}</span>
                      </div>
                    )}
                    {entry.relatedDeviceIds.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-1 mt-auto">
                        {entry.relatedDeviceIds.map((devId) => {
                          const d = deviceById.get(devId);
                          if (!d) return null;
                          return (
                            <button
                              key={devId}
                              type="button"
                              onClick={() => onJumpToDevice(devId)}
                              className="text-[11px] px-2.5 py-1 rounded-md border cursor-pointer hover:bg-[var(--bg-hover)]"
                              style={{
                                backgroundColor: 'var(--bg-surface)',
                                borderColor: 'var(--border-subtle)',
                                color: 'var(--text-secondary)',
                              }}
                            >
                              {d.name}
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
