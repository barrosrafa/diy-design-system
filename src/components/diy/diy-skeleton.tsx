import React from 'react';
import { cn } from '../../lib/utils';

export interface DiySkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  width?: string;
  height?: string;
  circle?: boolean;
}

export const DiySkeleton = React.forwardRef<HTMLDivElement, DiySkeletonProps>(
  ({ className, width, height, circle = false, style, ...props }, ref) => (
    <div
      ref={ref}
      aria-hidden="true"
      className={cn('animate-pulse bg-gray-200', circle ? 'rounded-full' : 'rounded-md', className)}
      style={{ width, height, ...style }}
      {...props}
    />
  )
);
DiySkeleton.displayName = 'DiySkeleton';
