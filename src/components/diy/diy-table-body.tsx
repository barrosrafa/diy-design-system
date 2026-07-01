import React from 'react';
import { cn } from '../../lib/utils';

export const DiyTableBody = React.forwardRef<HTMLTableSectionElement, React.HTMLAttributes<HTMLTableSectionElement>>(
  ({ className, ...props }, ref) => (
    <tbody ref={ref} className={cn('[&_tr:last-child]:border-0 divide-y divide-gray-100', className)} {...props} />
  )
);
DiyTableBody.displayName = 'DiyTableBody';
