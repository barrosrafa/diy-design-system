import React from 'react';
import { cn } from '../../lib/utils';

export interface DiyTypingIndicatorProps extends React.HTMLAttributes<HTMLDivElement> {
  dotCount?: number;
}

export const DiyTypingIndicator = React.forwardRef<HTMLDivElement, DiyTypingIndicatorProps>(
  ({ className, dotCount = 3, ...props }, ref) => (
    <div ref={ref} aria-label="Typing…" className={cn('inline-flex items-center gap-1 p-2', className)} {...props}>
      {Array.from({ length: dotCount }).map((_, i) => (
        <span
          key={i}
          className="h-2 w-2 rounded-full bg-gray-400 animate-bounce"
          style={{ animationDelay: `${i * 0.15}s` }}
        />
      ))}
    </div>
  )
);
DiyTypingIndicator.displayName = 'DiyTypingIndicator';
