import React from 'react';
import { cn } from '../../lib/utils';

export interface DiyStepSeparatorProps extends React.HTMLAttributes<HTMLDivElement> {
  isCompleted?: boolean;
}

export const DiyStepSeparator = React.forwardRef<HTMLDivElement, DiyStepSeparatorProps>(
  ({ className, isCompleted = false, ...props }, ref) => (
    <div ref={ref} aria-hidden="true" className={cn('h-px flex-1 transition-colors mx-2', isCompleted ? 'bg-blue-600' : 'bg-gray-200', className)} {...props} />
  )
);
DiyStepSeparator.displayName = 'DiyStepSeparator';
