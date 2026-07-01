import React from 'react';
import { cn } from '../../lib/utils';

export interface DiyStepItemProps extends React.HTMLAttributes<HTMLDivElement> {
  step: number;
  isActive?: boolean;
  isCompleted?: boolean;
}

export const DiyStepItem = React.forwardRef<HTMLDivElement, DiyStepItemProps>(
  ({ className, step, isActive = false, isCompleted = false, children, ...props }, ref) => (
    <div ref={ref} role="listitem" data-active={isActive} data-completed={isCompleted}
      className={cn('flex items-center gap-2', className)} {...props}>{children}</div>
  )
);
DiyStepItem.displayName = 'DiyStepItem';
