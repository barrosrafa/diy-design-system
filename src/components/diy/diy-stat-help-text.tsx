import React from 'react';
import { cn } from '../../lib/utils';

export const DiyStatHelpText = React.forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLParagraphElement>>(
  ({ className, ...props }, ref) => (
    <p ref={ref} className={cn('text-xs text-gray-500', className)} {...props} />
  )
);
DiyStatHelpText.displayName = 'DiyStatHelpText';
