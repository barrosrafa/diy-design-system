import React from 'react';
import { cn } from '../../lib/utils';

export const DiyTableHead = React.forwardRef<HTMLTableCellElement, React.ThHTMLAttributes<HTMLTableCellElement>>(
  ({ className, ...props }, ref) => (
    <th ref={ref} className={cn('h-10 px-4 text-left align-middle font-medium text-gray-500 text-xs uppercase tracking-wide', className)} {...props} />
  )
);
DiyTableHead.displayName = 'DiyTableHead';
