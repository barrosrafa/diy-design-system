import React from 'react';
import { cn } from '../../lib/utils';

export const DiyTableCell = React.forwardRef<HTMLTableCellElement, React.TdHTMLAttributes<HTMLTableCellElement>>(
  ({ className, ...props }, ref) => (
    <td ref={ref} className={cn('p-4 align-middle text-sm text-gray-700', className)} {...props} />
  )
);
DiyTableCell.displayName = 'DiyTableCell';
