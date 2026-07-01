import React from 'react';
import { cn } from '../../lib/utils';

export interface DiyTableProps extends React.HTMLAttributes<HTMLTableElement> {
  striped?: boolean;
}

export const DiyTable = React.forwardRef<HTMLTableElement, DiyTableProps>(
  ({ className, striped = false, ...props }, ref) => (
    <div className="w-full overflow-auto">
      <table ref={ref} className={cn('w-full caption-bottom text-sm border-collapse', striped && '[&_tbody_tr:nth-child(odd)]:bg-gray-50', className)} {...props} />
    </div>
  )
);
DiyTable.displayName = 'DiyTable';
