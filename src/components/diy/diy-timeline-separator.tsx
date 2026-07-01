import React from 'react';
import { cn } from '../../lib/utils';

export const DiyTimelineSeparator = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn('flex flex-col items-center', className)} {...props} />
  )
);
DiyTimelineSeparator.displayName = 'DiyTimelineSeparator';
