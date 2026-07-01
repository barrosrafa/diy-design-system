import React from 'react';
import { cn } from '../../lib/utils';

export const DiyTimeline = React.forwardRef<HTMLOListElement, React.OlHTMLAttributes<HTMLOListElement>>(
  ({ className, ...props }, ref) => (
    <ol ref={ref} className={cn('relative flex flex-col gap-0', className)} {...props} />
  )
);
DiyTimeline.displayName = 'DiyTimeline';
