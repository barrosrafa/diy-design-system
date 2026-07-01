import React from 'react';
import { cn } from '../../lib/utils';

export const DiyStepTitle = React.forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLParagraphElement>>(
  ({ className, ...props }, ref) => (
    <p ref={ref} className={cn('text-sm font-medium text-gray-900', className)} {...props} />
  )
);
DiyStepTitle.displayName = 'DiyStepTitle';
