import React from 'react';
import { cn } from '../../lib/utils';

export const DiyTimelineItem = React.forwardRef<HTMLLIElement, React.LiHTMLAttributes<HTMLLIElement>>(
  ({ className, ...props }, ref) => (
    <li ref={ref} className={cn('relative flex gap-4', className)} {...props} />
  )
);
DiyTimelineItem.displayName = 'DiyTimelineItem';
