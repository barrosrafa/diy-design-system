import React from 'react';
import { cn } from '../../lib/utils';

export const DiyTableRow = React.forwardRef<HTMLTableRowElement, React.HTMLAttributes<HTMLTableRowElement>>(
  ({ className, ...props }, ref) => (
    <tr ref={ref} className={cn('border-b border-gray-100 transition-colors hover:bg-gray-50 data-[state=selected]:bg-blue-50', className)} {...props} />
  )
);
DiyTableRow.displayName = 'DiyTableRow';
