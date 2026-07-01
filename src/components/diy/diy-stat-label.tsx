import React from 'react';
import { cn } from '../../lib/utils';

export const DiyStatLabel = React.forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLParagraphElement>>(
  ({ className, ...props }, ref) => (
    <p ref={ref} className={cn('text-xs font-medium uppercase tracking-wide text-gray-500', className)} {...props} />
  )
);
DiyStatLabel.displayName = 'DiyStatLabel';
