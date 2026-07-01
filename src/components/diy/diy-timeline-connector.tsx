import React from 'react';
import { cn } from '../../lib/utils';

export const DiyTimelineConnector = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn('mt-1 flex-1 w-px bg-gray-200', className)} {...props} />
  )
);
DiyTimelineConnector.displayName = 'DiyTimelineConnector';
