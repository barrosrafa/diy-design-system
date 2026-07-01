import React from 'react';
import { cn } from '../../lib/utils';

export const DiyTabList = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} role="tablist" className={cn('inline-flex items-center rounded-lg bg-gray-100 p-1 gap-1', className)} {...props} />
  )
);
DiyTabList.displayName = 'DiyTabList';
