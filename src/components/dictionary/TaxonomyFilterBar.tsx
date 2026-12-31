import { useMemo } from 'react';
import { X } from 'lucide-react';
import type {
  Device,
  DeviceCategory,
  DeviceLocation,
  FunctionalRole,
  Isa95Level,
} from '../../types/gallery';
import {
  CATEGORIES,
  FUNCTIONAL_ROLES,
  ISA95_LEVELS,
  SUBCATEGORIES_BY_CATEGORY,
  classifyDevice,
} from '../../constants/taxonomy';

export type TaxonomyAxis = 'category' | 'function' | 'isa95';

interface TaxonomyFilterBarProps {
  devices: Device[];
  viewAxis: TaxonomyAxis;
  onChangeViewAxis: (axis: TaxonomyAxis) => void;
  dexCategory: DeviceCategory | 'all';
  onChangeCategory: (cat: DeviceCategory | 'all') => void;
  dexSubCategory: string;
  onChangeSubCategory: (sub: string) => void;
  dexRole: FunctionalRole | 'all';
  onChangeRole: (role: FunctionalRole | 'all') => void;
  dexIsaLevel: Isa95Level | 'all';
  onChangeIsaLevel: (level: Isa95Level | 'all') => void;
  dexLocation: DeviceLocation | 'all';
  onChangeLocation: (loc: DeviceLocation | 'all') => void;
  onResetTaxonomy: () => void;
}

export function TaxonomyFilterBar({
  devices,
  viewAxis,
  onChangeViewAxis,
  dexCategory,
  onChangeCategory,
  dexSubCategory,
  onChangeSubCategory,
  dexRole,
  onChangeRole,
  dexIsaLevel,
  onChangeIsaLevel,
  dexLocation,
  onChangeLocation,
  onResetTaxonomy,
}: TaxonomyFilterBarProps) {
  const counts = useMemo(() => {
    const byCat: Record<string, number> = {};
    const bySub: Record<string, number> = {};
    const byRole: Record<string, number> = {};
    const byIsa: Record<string, number> = {};

    for (const d of devices) {
      byCat[d.category] = (byCat[d.category] || 0) + 1;
      const cls = classifyDevice(d);
      const subKey = `${d.category}::${cls.subCategoryId}`;
      bySub[subKey] = (bySub[subKey] || 0) + 1;
      for (const r of cls.functionalRoles) {
        byRole[r] = (byRole[r] || 0) + 1;
      }
      byIsa[cls.isaLevel] = (byIsa[cls.isaLevel] || 0) + 1;
    }

    return { byCat, bySub, byRole, byIsa };
  }, [devices]);

  const hasActiveFilter =
    dexCategory !== 'all' ||
    dexSubCategory !== 'all' ||
    dexRole !== 'all' ||
    dexIsaLevel !== 'all' ||
    dexLocation !== 'all';

  const subCategories =
    dexCategory !== 'all' ? SUBCATEGORIES_BY_CATEGORY[dexCategory] || [] : [];

  const pillStyle = (active: boolean) => ({
    backgroundColor: active ? 'var(--btn-primary-bg)' : 'var(--bg-surface)',
    borderColor: active ? 'var(--btn-primary-bg)' : 'var(--border-subtle)',
    color: active ? 'var(--btn-primary-text)' : 'var(--text-secondary)',
  });

  return (
    <div className="space-y-2.5">
      {/* Row 1: Axis Switcher + Location Quick Filter */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div
          className="inline-flex p-0.5 rounded-lg border"
          style={{ backgroundColor: 'var(--bg-inset)', borderColor: 'var(--border-subtle)' }}
        >
          {[
            { id: 'category' as TaxonomyAxis, label: `Theo nhóm (${CATEGORIES.length})` },
            { id: 'function' as TaxonomyAxis, label: `Theo chức năng (${FUNCTIONAL_ROLES.length})` },
            { id: 'isa95' as TaxonomyAxis, label: `Tầng ISA-95 (${ISA95_LEVELS.length})` },
          ].map((ax) => {
            const active = viewAxis === ax.id;
            return (
              <button
                key={ax.id}
                type="button"
                onClick={() => onChangeViewAxis(ax.id)}
                className="px-2.5 py-1 rounded-md text-xs font-medium cursor-pointer transition-all whitespace-nowrap"
                style={{
                  backgroundColor: active ? 'var(--bg-surface)' : 'transparent',
                  color: active ? 'var(--text-primary)' : 'var(--text-muted)',
                  boxShadow: active ? 'var(--shadow-card)' : 'none',
                }}
              >
                {ax.label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <select
            value={dexLocation}
            onChange={(e) => onChangeLocation(e.target.value as DeviceLocation | 'all')}
            aria-label="Lọc theo vị trí lắp đặt"
            className="h-8 px-2.5 rounded-lg border text-xs cursor-pointer"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-secondary)',
            }}
          >
            <option value="all">Mọi vị trí lắp</option>
            <option value="cabinet">Trong tủ điện</option>
            <option value="field">Hiện trường</option>
          </select>

          {hasActiveFilter && (
            <button
              type="button"
              onClick={onResetTaxonomy}
              className="h-8 px-2 rounded-lg text-xs font-medium inline-flex items-center gap-1 cursor-pointer hover:underline"
              style={{ color: 'var(--text-muted)' }}
            >
              <X className="w-3.5 h-3.5" /> Xóa lọc
            </button>
          )}
        </div>
      </div>

      {/* Row 2: Active Axis Pills */}
      {viewAxis === 'category' && (
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => {
              onChangeCategory('all');
              onChangeSubCategory('all');
            }}
            className="px-3 py-1 rounded-full border text-xs font-medium cursor-pointer transition-colors"
            style={pillStyle(dexCategory === 'all')}
          >
            Tất cả ({devices.length})
          </button>
          {CATEGORIES.map((c) => {
            const active = dexCategory === c.id;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => {
                  onChangeCategory(c.id);
                  onChangeSubCategory('all');
                }}
                title={`${c.label} (${c.iecHint})`}
                className="px-2.5 py-1 rounded-full border text-xs font-medium cursor-pointer transition-colors"
                style={pillStyle(active)}
              >
                {c.shortLabel}{' '}
                <span className="opacity-70 font-mono-tech text-[10px]">
                  {counts.byCat[c.id] || 0}
                </span>
              </button>
            );
          })}
        </div>
      )}

      {viewAxis === 'function' && (
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => onChangeRole('all')}
            className="px-3 py-1 rounded-full border text-xs font-medium cursor-pointer transition-colors"
            style={pillStyle(dexRole === 'all')}
          >
            Mọi chức năng
          </button>
          {FUNCTIONAL_ROLES.map((r) => {
            const active = dexRole === r.id;
            return (
              <button
                key={r.id}
                type="button"
                onClick={() => onChangeRole(r.id)}
                title={`${r.label} (${r.iecHint}) — ${r.description}`}
                className="px-2.5 py-1 rounded-full border text-xs font-medium cursor-pointer transition-colors"
                style={pillStyle(active)}
              >
                {r.shortLabel}{' '}
                <span className="opacity-70 font-mono-tech text-[10px]">
                  {counts.byRole[r.id] || 0}
                </span>
              </button>
            );
          })}
        </div>
      )}

      {viewAxis === 'isa95' && (
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => onChangeIsaLevel('all')}
            className="px-3 py-1 rounded-full border text-xs font-medium cursor-pointer transition-colors"
            style={pillStyle(dexIsaLevel === 'all')}
          >
            Tất cả các tầng
          </button>
          {ISA95_LEVELS.map((lv) => {
            const active = dexIsaLevel === lv.id;
            return (
              <button
                key={lv.id}
                type="button"
                onClick={() => onChangeIsaLevel(lv.id)}
                title={lv.description}
                className="px-2.5 py-1 rounded-full border text-xs font-medium cursor-pointer transition-colors"
                style={pillStyle(active)}
              >
                {lv.shortLabel}{' '}
                <span className="opacity-70 font-mono-tech text-[10px]">
                  {counts.byIsa[lv.id] || 0}
                </span>
              </button>
            );
          })}
        </div>
      )}

      {/* Row 3: Sub-category Level-2 Drilldown */}
      {viewAxis === 'category' && dexCategory !== 'all' && subCategories.length > 0 && (
        <div
          className="flex flex-wrap items-center gap-1.5 pl-3 border-l-2 py-0.5"
          style={{ borderColor: 'var(--border-strong)' }}
        >
          <span className="text-[11px] font-medium mr-1" style={{ color: 'var(--text-muted)' }}>
            Nhóm con:
          </span>
          <button
            type="button"
            onClick={() => onChangeSubCategory('all')}
            className="px-2.5 py-0.5 rounded-md border text-[11px] font-medium cursor-pointer transition-colors"
            style={pillStyle(dexSubCategory === 'all')}
          >
            Tất cả
          </button>
          {subCategories.map((sub) => {
            const active = dexSubCategory === sub.id;
            const n = counts.bySub[`${dexCategory}::${sub.id}`] || 0;
            return (
              <button
                key={sub.id}
                type="button"
                onClick={() => onChangeSubCategory(sub.id)}
                className="px-2.5 py-0.5 rounded-md border text-[11px] font-medium cursor-pointer transition-colors"
                style={pillStyle(active)}
              >
                {sub.label}{' '}
                <span className="opacity-70 font-mono-tech text-[10px]">{n}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
