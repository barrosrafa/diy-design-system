import React from 'react';
import { cn } from '../../lib/utils';

export interface DiyMasonryProps extends React.HTMLAttributes<HTMLDivElement> {
  columns?: number;
  gap?: number;
}

export const DiyMasonry = React.forwardRef<HTMLDivElement, DiyMasonryProps>(
  ({ className, columns = 3, gap = 4, style, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn("w-full", className)}
        style={{
          columnCount: columns,
          columnGap: `${gap * 0.25}rem`,
          ...style
        }}
        {...props}
      >
        {React.Children.map(children, (child) => (
          <div style={{ breakInside: 'avoid', marginBottom: `${gap * 0.25}rem` }}>
            {child}
          </div>
        ))}
      </div>
    );
  }
);
DiyMasonry.displayName = "DiyMasonry";
