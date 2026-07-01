import React from 'react';
import { cn } from '../../lib/utils';

export const DiyTimelineDescription = React.forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLParagraphElement>>(
  ({ className, ...props }, ref) => (
    <p ref={ref} className={cn('mt-0.5 text-sm text-gray-500', className)} {...props} />
  )
);
DiyTimelineDescription.displayName = 'DiyTimelineDescription';
