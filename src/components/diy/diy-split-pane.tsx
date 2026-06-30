import React, { useState, useRef, useEffect } from 'react';
import { cn } from '../../lib/utils';

export interface DiySplitPaneProps extends React.HTMLAttributes<HTMLDivElement> {
  direction?: 'horizontal' | 'vertical';
  initialSplit?: number;
  minSize?: number;
  leftPane: React.ReactNode;
  rightPane: React.ReactNode;
}

export const DiySplitPane = React.forwardRef<HTMLDivElement, DiySplitPaneProps>(
  ({ className, direction = 'horizontal', initialSplit = 50, minSize = 10, leftPane, rightPane, ...props }, ref) => {
    const [split, setSplit] = useState(initialSplit);
    const [isDragging, setIsDragging] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);

    const onMouseDown = (e: React.MouseEvent) => {
      e.preventDefault();
      setIsDragging(true);
    };

    useEffect(() => {
      const onMouseMove = (e: MouseEvent) => {
        if (!isDragging || !containerRef.current) return;
        const containerRect = containerRef.current.getBoundingClientRect();
        let newSplit;
        if (direction === 'horizontal') {
          newSplit = ((e.clientX - containerRect.left) / containerRect.width) * 100;
        } else {
          newSplit = ((e.clientY - containerRect.top) / containerRect.height) * 100;
        }
        
        if (newSplit > minSize && newSplit < 100 - minSize) {
          setSplit(newSplit);
        }
      };

      const onMouseUp = () => setIsDragging(false);

      if (isDragging) {
        document.addEventListener('mousemove', onMouseMove);
        document.addEventListener('mouseup', onMouseUp);
      } else {
        document.removeEventListener('mousemove', onMouseMove);
        document.removeEventListener('mouseup', onMouseUp);
      }

      return () => {
        document.removeEventListener('mousemove', onMouseMove);
        document.removeEventListener('mouseup', onMouseUp);
      };
    }, [isDragging, direction, minSize]);

    return (
      <div
        ref={containerRef}
        className={cn(
          "flex h-full w-full",
          direction === 'vertical' ? 'flex-col' : 'flex-row',
          className
        )}
        {...props}
      >
        <div style={{ flex: `0 0 ${split}%`, overflow: 'auto' }}>{leftPane}</div>
        <div
          onMouseDown={onMouseDown}
          className={cn(
            "bg-gray-200 hover:bg-blue-500 transition-colors select-none z-10",
            direction === 'horizontal' ? 'w-1 cursor-col-resize h-full' : 'h-1 cursor-row-resize w-full'
          )}
        />
        <div style={{ flex: '1 1 0%', overflow: 'auto' }}>{rightPane}</div>
      </div>
    );
  }
);
DiySplitPane.displayName = "DiySplitPane";
