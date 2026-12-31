import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';

interface VirtualListProps<T> {
  items: T[];
  itemHeight: number;
  overscan?: number;
  activeIndex?: number;
  getKey: (item: T, index: number) => string;
  renderItem: (item: T, index: number) => ReactNode;
  emptyState?: ReactNode;
  className?: string;
}

/**
 * Zero-dependency windowed virtual scroll list (O(1) DOM nodes).
 * Runs smoothly at 60fps for 10,000+ rows.
 */
export function VirtualList<T>({
  items,
  itemHeight,
  overscan = 8,
  activeIndex,
  getKey,
  renderItem,
  emptyState,
  className = 'h-[72vh] overflow-y-auto',
}: VirtualListProps<T>) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [scrollTop, setScrollTop] = useState(0);
  const [viewportHeight, setViewportHeight] = useState(560);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateHeight = () => {
      if (el.clientHeight > 0) {
        setViewportHeight(el.clientHeight);
      }
    };
    updateHeight();

    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(updateHeight);
      ro.observe(el);
      return () => ro.disconnect();
    }
    window.addEventListener('resize', updateHeight);
    return () => window.removeEventListener('resize', updateHeight);
  }, []);

  // Reset scroll when item list shrinks below current scroll offset
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const maxScroll = Math.max(0, items.length * itemHeight - viewportHeight);
    if (el.scrollTop > maxScroll) {
      el.scrollTop = maxScroll;
      setScrollTop(maxScroll);
    }
  }, [items.length, itemHeight, viewportHeight]);

  // Keep keyboard-selected row visible without jarring jumps
  useEffect(() => {
    if (typeof activeIndex !== 'number' || activeIndex < 0 || activeIndex >= items.length) {
      return;
    }
    const el = containerRef.current;
    if (!el) return;
    const itemTop = activeIndex * itemHeight;
    const itemBottom = itemTop + itemHeight;
    const viewTop = el.scrollTop;
    const viewBottom = viewTop + el.clientHeight;

    if (itemTop < viewTop) {
      el.scrollTop = itemTop;
      setScrollTop(itemTop);
    } else if (itemBottom > viewBottom) {
      const target = Math.max(0, itemBottom - el.clientHeight);
      el.scrollTop = target;
      setScrollTop(target);
    }
  }, [activeIndex, itemHeight, items.length]);

  if (items.length === 0) {
    return (
      <div className={className}>
        {emptyState || (
          <div className="p-10 text-center text-sm" style={{ color: 'var(--text-muted)' }}>
            Không có dữ liệu khớp bộ lọc.
          </div>
        )}
      </div>
    );
  }

  const totalHeight = items.length * itemHeight;
  const startIdx = Math.max(0, Math.floor(scrollTop / itemHeight) - overscan);
  const endIdx = Math.min(
    items.length - 1,
    Math.ceil((scrollTop + viewportHeight) / itemHeight) + overscan,
  );

  const visibleSlice = items.slice(startIdx, endIdx + 1);
  const offsetY = startIdx * itemHeight;

  return (
    <div
      ref={containerRef}
      onScroll={(e) => setScrollTop(e.currentTarget.scrollTop)}
      className={className}
    >
      <div style={{ height: totalHeight, position: 'relative', width: '100%' }}>
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            transform: `translateY(${offsetY}px)`,
          }}
        >
          {visibleSlice.map((item, localIdx) => {
            const index = startIdx + localIdx;
            return (
              <div
                key={getKey(item, index)}
                style={{ height: itemHeight }}
                className="overflow-hidden"
              >
                {renderItem(item, index)}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
