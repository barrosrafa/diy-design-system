import React, { useState, useRef, useEffect } from 'react';
import { cn } from '../../lib/utils';

export interface DiyResizableBoxProps extends React.HTMLAttributes<HTMLDivElement> {
  initialWidth?: number;
  initialHeight?: number;
  minWidth?: number;
  minHeight?: number;
}

export const DiyResizableBox = React.forwardRef<HTMLDivElement, DiyResizableBoxProps>(
  ({ className, initialWidth = 300, initialHeight = 200, minWidth = 100, minHeight = 100, children, ...props }, ref) => {
    const [size, setSize] = useState({ width: initialWidth, height: initialHeight });
    const [isDragging, setIsDragging] = useState(false);
    const startPos = useRef({ x: 0, y: 0 });
    const startSize = useRef({ width: 0, height: 0 });

    const onMouseDown = (e: React.MouseEvent) => {
      e.preventDefault();
      setIsDragging(true);
      startPos.current = { x: e.clientX, y: e.clientY };
      startSize.current = { ...size };
    };

    useEffect(() => {
      const onMouseMove = (e: MouseEvent) => {
        if (!isDragging) return;
        const dx = e.clientX - startPos.current.x;
        const dy = e.clientY - startPos.current.y;
        
        setSize({
          width: Math.max(minWidth, startSize.current.width + dx),
          height: Math.max(minHeight, startSize.current.height + dy),
        });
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
    }, [isDragging, minWidth, minHeight]);

    return (
      <div
        ref={ref}
        className={cn("relative border border-gray-300 bg-white shadow-sm overflow-hidden", className)}
        style={{ width: size.width, height: size.height }}
        {...props}
      >
        <div className="w-full h-full overflow-auto p-4">{children}</div>
        <div
          onMouseDown={onMouseDown}
          className="absolute bottom-0 right-0 w-4 h-4 cursor-se-resize bg-gray-300 flex items-center justify-center text-[10px] text-gray-500 rounded-tl-sm hover:bg-gray-400"
        >
          ↘
        </div>
      </div>
    );
  }
);
DiyResizableBox.displayName = "DiyResizableBox";
