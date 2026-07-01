import React from 'react';
import { cn } from '../../lib/utils';

export const DiyStatGroup = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn('flex flex-wrap gap-6', className)} {...props} />
  )
);
DiyStatGroup.displayName = 'DiyStatGroup';
