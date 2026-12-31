import { useState } from 'react';
import { Maximize2 } from 'lucide-react';
import type { VisualPresetKey } from '../types/gallery';
import { DeviceIllustration } from './visuals/DeviceIllustration';

interface StudioImageProps {
  src?: string;
  alt: string;
  fallbackPreset?: VisualPresetKey;
  className?: string;
  imgClassName?: string;
  zoomable?: boolean;
  onZoom?: () => void;
}

export function StudioImage({
  src,
  alt,
  fallbackPreset = 'generic',
  className = '',
  imgClassName = '',
  zoomable = false,
  onZoom,
}: StudioImageProps) {
  const [loadedSrc, setLoadedSrc] = useState<string | null>(null);
  const [errorSrc, setErrorSrc] = useState<string | null>(null);

  const hasValidSrc = Boolean(src) && errorSrc !== src;
  const isLoaded = hasValidSrc && loadedSrc === src;
  const canZoom = Boolean(zoomable && onZoom);

  return (
    <div
      className={`relative group flex items-center justify-center overflow-hidden ${canZoom ? 'cursor-zoom-in' : ''} ${className}`}
      onClick={canZoom ? onZoom : undefined}
      role={canZoom ? 'button' : undefined}
      tabIndex={canZoom ? 0 : undefined}
      aria-label={canZoom ? `Phóng to ${alt}` : undefined}
      onKeyDown={
        canZoom
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onZoom?.();
              }
            }
          : undefined
      }
    >
      {hasValidSrc ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onLoad={() => setLoadedSrc(src || null)}
          onError={() => setErrorSrc(src || null)}
          className={`studio-photo-img max-h-full max-w-full object-contain transition-all duration-300 drop-shadow-[0_6px_14px_rgba(17,24,39,0.08)] ${isLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-[0.98]'} ${canZoom ? 'group-hover:scale-[1.03]' : ''} ${imgClassName}`}
        />
      ) : (
        <DeviceIllustration preset={fallbackPreset} className="w-full h-full max-w-[260px]" />
      )}

      {canZoom && (
        <span
          className="absolute bottom-2.5 right-2.5 p-1.5 rounded-lg border opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-subtle)',
            color: 'var(--text-primary)',
            boxShadow: 'var(--shadow-card)',
          }}
        >
          <Maximize2 className="w-3.5 h-3.5" />
        </span>
      )}
    </div>
  );
}
