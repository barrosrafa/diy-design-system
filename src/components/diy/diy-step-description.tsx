import React from 'react';
import { cn } from '../../lib/utils';

export const DiyStepDescription = React.forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLParagraphElement>>(
  ({ className, ...props }, ref) => (
    <p ref={ref} className={cn('text-xs text-gray-500', className)} {...props} />
  )
);
DiyStepDescription.displayName = 'DiyStepDescription';
