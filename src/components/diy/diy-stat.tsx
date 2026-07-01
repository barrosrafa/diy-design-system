import React from 'react';
import { cn } from '../../lib/utils';

export const DiyStat = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn('flex flex-col gap-1 p-4 rounded-lg border border-gray-200 bg-white min-w-[140px]', className)} {...props} />
  )
);
DiyStat.displayName = 'DiyStat';
