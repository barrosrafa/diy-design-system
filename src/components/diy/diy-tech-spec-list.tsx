import React from 'react';
import { cn } from '../../lib/utils';

export const DiyTechSpecList = React.forwardRef<HTMLDListElement, React.HTMLAttributes<HTMLDListElement>>(
  ({ className, ...props }, ref) => (
    <dl ref={ref} className={cn('divide-y divide-gray-100 rounded-lg border border-gray-200', className)} {...props} />
  )
);
DiyTechSpecList.displayName = 'DiyTechSpecList';
