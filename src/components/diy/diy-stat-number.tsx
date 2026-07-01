import React from 'react';
import { cn } from '../../lib/utils';

export const DiyStatNumber = React.forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLParagraphElement>>(
  ({ className, ...props }, ref) => (
    <p ref={ref} className={cn('text-2xl font-bold text-gray-900 tabular-nums', className)} {...props} />
  )
);
DiyStatNumber.displayName = 'DiyStatNumber';
