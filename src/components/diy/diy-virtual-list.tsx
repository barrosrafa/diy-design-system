import React, { useRef } from 'react';
import { cn } from '../../lib/utils';

export interface DiyVirtualListProps<T = unknown> {
  className?: string;
  style?: React.CSSProperties;
  items?: T[];
  itemHeight?: number;
  renderItem?: (item: T, index: number) => React.ReactNode;
  overscan?: number;
}

export function DiyVirtualList<T = unknown>({
  className,
  items = [],
  itemHeight = 40,
  renderItem,
  overscan = 3,
  style,
}: DiyVirtualListProps<T>) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollTop, setScrollTop] = React.useState(0);
  const containerHeight = containerRef.current?.clientHeight ?? 400;
  const totalHeight = items.length * itemHeight;
  const startIndex = Math.max(0, Math.floor(scrollTop / itemHeight) - overscan);
  const endIndex = Math.min(items.length - 1, Math.ceil((scrollTop + containerHeight) / itemHeight) + overscan);
  const visibleItems = items.slice(startIndex, endIndex + 1);

  return (
    <div
      ref={containerRef}
      className={cn('overflow-auto', className)}
      style={{ ...style, position: 'relative' }}
      onScroll={(e) => setScrollTop((e.target as HTMLDivElement).scrollTop)}
    >
      <div style={{ height: totalHeight, position: 'relative' }}>
        <div style={{ position: 'absolute', top: startIndex * itemHeight, left: 0, right: 0 }}>
          {visibleItems.map((item, i) => (
            <div key={startIndex + i} style={{ height: itemHeight }}>
              {renderItem ? renderItem(item, startIndex + i) : String(item)}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
DiyVirtualList.displayName = 'DiyVirtualList';
