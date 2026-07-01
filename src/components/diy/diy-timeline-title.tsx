import React from 'react';
import { cn } from '../../lib/utils';

export const DiyTimelineTitle = React.forwardRef<HTMLHeadingElement, React.HTMLAttributes<HTMLHeadingElement>>(
  ({ className, ...props }, ref) => (
    <h3 ref={ref} className={cn('text-sm font-semibold text-gray-900 leading-tight', className)} {...props} />
  )
);
DiyTimelineTitle.displayName = 'DiyTimelineTitle';
