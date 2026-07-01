import React from 'react';
import { cn } from '../../lib/utils';

export const DiyTimelineContent = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn('flex-1 pb-6', className)} {...props} />
  )
);
DiyTimelineContent.displayName = 'DiyTimelineContent';
