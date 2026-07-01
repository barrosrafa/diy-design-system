import React from 'react';
import { cn } from '../../lib/utils';

export const DiyTableHeader = React.forwardRef<HTMLTableSectionElement, React.HTMLAttributes<HTMLTableSectionElement>>(
  ({ className, ...props }, ref) => (
    <thead ref={ref} className={cn('[&_tr]:border-b border-gray-200 bg-gray-50', className)} {...props} />
  )
);
DiyTableHeader.displayName = 'DiyTableHeader';
