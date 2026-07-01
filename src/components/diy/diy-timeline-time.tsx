import React from 'react';
import { cn } from '../../lib/utils';

export const DiyTimelineTime = React.forwardRef<HTMLTimeElement, React.TimeHTMLAttributes<HTMLTimeElement>>(
  ({ className, ...props }, ref) => (
    <time ref={ref} className={cn('text-xs text-gray-400 tabular-nums', className)} {...props} />
  )
);
DiyTimelineTime.displayName = 'DiyTimelineTime';
