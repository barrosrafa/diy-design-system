import React from 'react';
import { cn } from '../../lib/utils';

export interface DiyStatArrowProps extends React.HTMLAttributes<HTMLSpanElement> {
  type?: 'increase' | 'decrease';
}

export const DiyStatArrow = React.forwardRef<HTMLSpanElement, DiyStatArrowProps>(
  ({ className, type = 'increase', ...props }, ref) => (
    <span
      ref={ref}
      aria-label={type === 'increase' ? 'increased' : 'decreased'}
      className={cn('inline-flex items-center text-xs font-medium', type === 'increase' ? 'text-green-600' : 'text-red-600', className)}
      {...props}
    >
      {type === 'increase' ? '▲' : '▼'}
    </span>
  )
);
DiyStatArrow.displayName = 'DiyStatArrow';
