import { useEffect, useRef, useState } from 'react';
import {
  ExternalLink,
  Minus,
  Plus,
  RotateCcw,
  X,
} from 'lucide-react';
import type { VisualPresetKey } from '../types/gallery';
import { DeviceIllustration } from './visuals/DeviceIllustration';
import { IecSymbolSvg } from './visuals/IecSymbolSvg';
import { WiringDiagramSvg } from './visuals/WiringDiagramSvg';

export type LightboxMode = 'photo' | 'svg' | 'iec' | 'wiring';

interface ImageLightboxProps {
  title: string;
  subtitle?: string;
  imageUrl?: string;
  iecImageUrl?: string;
  wiringImageUrl?: string;
  preset?: VisualPresetKey;
  initialMode?: LightboxMode;
  attribution?: string;
  sourceUrl?: string;
  onClose: () => void;
}

export function ImageLightbox({
  title,
  subtitle,
  imageUrl,
  iecImageUrl,
  wiringImageUrl,
  preset,
  initialMode = 'photo',
  attribution,
  sourceUrl,
  onClose,
}: ImageLightboxProps) {
  const availableModes: { id: LightboxMode; label: string }[] = [];
  if (imageUrl) availableModes.push({ id: 'photo', label: 'Ảnh sản phẩm' });
  if (preset) availableModes.push({ id: 'svg', label: 'SVG' });
  if (preset || iecImageUrl) availableModes.push({ id: 'iec', label: 'Ký hiệu IEC' });
  if (preset || wiringImageUrl) availableModes.push({ id: 'wiring', label: 'Đấu dây' });

  const defaultMode = availableModes.some((m) => m.id === initialMode)
    ? initialMode
    : availableModes[0]?.id || 'photo';

  const [mode, setMode] = useState<LightboxMode>(defaultMode);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const dragStartRef = useRef({ x: 0, y: 0, panX: 0, panY: 0 });

  const resetView = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  const clampZoom = (next: number) => Math.max(1, Math.min(4, Number(next.toFixed(2))));

  useEffect(() => {
    resetView();
  }, [mode]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === '+' || e.key === '=') {
        e.preventDefault();
        setZoom((z) => clampZoom(z + 0.4));
      } else if (e.key === '-') {
        e.preventDefault();
        setZoom((z) => {
          const nz = clampZoom(z - 0.4);
          if (nz === 1) setPan({ x: 0, y: 0 });
          return nz;
        });
      } else if (e.key === '0') {
        e.preventDefault();
        resetView();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    e.preventDefault();
    const delta = e.deltaY < 0 ? 0.25 : -0.25;
    setZoom((z) => {
      const nz = clampZoom(z + delta);
      if (nz === 1) setPan({ x: 0, y: 0 });
      return nz;
    });
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (zoom <= 1) return;
    setDragging(true);
    dragStartRef.current = { x: e.clientX, y: e.clientY, panX: pan.x, panY: pan.y };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging || zoom <= 1) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    setPan({ x: dragStartRef.current.panX + dx, y: dragStartRef.current.panY + dy });
  };

  const handlePointerUp = () => {
    setDragging(false);
  };

  const handleDoubleClick = () => {
    if (zoom > 1) resetView();
    else setZoom(2.2);
  };

  return (
    <div
      className="fixed inset-0 z-[75] flex flex-col backdrop-blur-sm"
      style={{ backgroundColor: 'rgba(255, 255, 255, 0.96)', color: 'var(--text-primary)' }}
      role="dialog"
      aria-modal="true"
      aria-label={`Xem phóng to ${title}`}
    >
      {/* Top Bar */}
      <div
        className="px-4 sm:px-6 h-14 border-b flex items-center justify-between gap-3 shrink-0"
        style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
      >
        <div className="min-w-0">
          <h3 className="text-sm font-semibold truncate">{title}</h3>
          {subtitle && (
            <p className="text-[11px] truncate font-mono-tech" style={{ color: 'var(--text-muted)' }}>
              {subtitle}
            </p>
          )}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {availableModes.length > 1 && (
            <div
              className="hidden sm:inline-flex p-0.5 rounded-lg border"
              style={{ backgroundColor: 'var(--bg-inset)', borderColor: 'var(--border-subtle)' }}
            >
              {availableModes.map((m) => {
                const active = mode === m.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setMode(m.id)}
                    className="px-2.5 py-1 rounded-md text-xs font-medium cursor-pointer transition-all"
                    style={{
                      backgroundColor: active ? 'var(--bg-surface)' : 'transparent',
                      color: active ? 'var(--text-primary)' : 'var(--text-muted)',
                      boxShadow: active ? 'var(--shadow-card)' : 'none',
                    }}
                  >
                    {m.label}
                  </button>
                );
              })}
            </div>
          )}

          <div
            className="inline-flex items-center gap-0.5 px-1 py-0.5 rounded-lg border"
            style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
          >
            <button
              type="button"
              onClick={() =>
                setZoom((z) => {
                  const nz = clampZoom(z - 0.4);
                  if (nz === 1) setPan({ x: 0, y: 0 });
                  return nz;
                })
              }
              disabled={zoom <= 1}
              className="p-1.5 rounded-md cursor-pointer disabled:opacity-30 hover:bg-[var(--bg-hover)]"
              aria-label="Thu nhỏ"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <span className="font-mono-tech text-xs px-1.5 min-w-[46px] text-center">
              {Math.round(zoom * 100)}%
            </span>
            <button
              type="button"
              onClick={() => setZoom((z) => clampZoom(z + 0.4))}
              disabled={zoom >= 4}
              className="p-1.5 rounded-md cursor-pointer disabled:opacity-30 hover:bg-[var(--bg-hover)]"
              aria-label="Phóng to"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={resetView}
              className="p-1.5 rounded-md cursor-pointer hover:bg-[var(--bg-hover)]"
              title="Đặt lại 1:1 (Phím 0)"
              aria-label="Đặt lại tỉ lệ"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg border cursor-pointer hover:bg-[var(--bg-hover)]"
            style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}
            title="Đóng (Esc)"
            aria-label="Đóng"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Viewport */}
      <div
        className={`flex-1 flex items-center justify-center overflow-hidden p-4 sm:p-8 select-none ${zoom > 1 ? (dragging ? 'cursor-grabbing' : 'cursor-grab') : 'cursor-zoom-in'}`}
        style={{ backgroundColor: 'var(--bg-canvas)' }}
        onWheel={handleWheel}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onDoubleClick={handleDoubleClick}
      >
        <div
          className="flex items-center justify-center w-full h-full max-w-[960px] max-h-[78vh] transition-transform duration-100"
          style={{
            transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
          }}
        >
          {mode === 'photo' && imageUrl && (
            <img
              src={imageUrl}
              alt={title}
              draggable={false}
              className="max-h-full max-w-full object-contain drop-shadow-[0_12px_28px_rgba(17,24,39,0.12)]"
            />
          )}
          {mode === 'svg' && preset && (
            <DeviceIllustration preset={preset} className="w-full h-full max-w-[520px] max-h-[480px]" />
          )}
          {mode === 'iec' &&
            (iecImageUrl ? (
              <img src={iecImageUrl} alt={`${title} IEC`} draggable={false} className="max-h-full max-w-full object-contain" />
            ) : preset ? (
              <IecSymbolSvg preset={preset} className="w-full h-full max-w-[440px] max-h-[400px]" />
            ) : null)}
          {mode === 'wiring' &&
            (wiringImageUrl ? (
              <img src={wiringImageUrl} alt={`${title} Wiring`} draggable={false} className="max-h-full max-w-full object-contain" />
            ) : preset ? (
              <WiringDiagramSvg preset={preset} className="w-full h-full max-w-[760px] max-h-[520px]" />
            ) : null)}
        </div>
      </div>

      {/* Bottom Caption Bar */}
      <div
        className="px-4 sm:px-6 h-11 border-t flex items-center justify-between gap-3 text-xs shrink-0"
        style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', color: 'var(--text-muted)' }}
      >
        <span className="truncate">
          {mode === 'photo' && attribution ? attribution : 'Cuộn chuột để phóng to · Nhấp đúp 2.2x · Kéo để di chuyển · Esc để đóng'}
        </span>
        {mode === 'photo' && sourceUrl && (
          <a
            href={sourceUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 hover:underline shrink-0"
            style={{ color: 'var(--text-primary)' }}
          >
            Nguồn ảnh <ExternalLink className="w-3 h-3" />
          </a>
        )}
      </div>
    </div>
  );
}
