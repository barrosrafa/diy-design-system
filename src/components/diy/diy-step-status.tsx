import React from 'react';
import { cn } from '../../lib/utils';

export interface DiyStepStatusProps extends React.HTMLAttributes<HTMLDivElement> {
  step: number;
  isActive?: boolean;
  isCompleted?: boolean;
}

export const DiyStepStatus = React.forwardRef<HTMLDivElement, DiyStepStatusProps>(
  ({ className, step, isActive = false, isCompleted = false, ...props }, ref) => (
    <div
      ref={ref}
      aria-label={isCompleted ? 'Completed' : isActive ? 'Current step' : 'Upcoming'}
      className={cn(
        'flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-semibold transition-colors',
        isCompleted ? 'bg-blue-600 text-white' : isActive ? 'border-2 border-blue-600 text-blue-600' : 'border-2 border-gray-300 text-gray-400',
        className
      )}
      {...props}
    >
      {isCompleted ? '✓' : step}
    </div>
  )
);
DiyStepStatus.displayName = 'DiyStepStatus';
