import React from 'react';
import { cn } from '../../lib/utils';

export interface DiyTimelinePointProps extends React.HTMLAttributes<HTMLDivElement> {
  color?: 'blue' | 'green' | 'red' | 'gray';
}

export const DiyTimelinePoint = React.forwardRef<HTMLDivElement, DiyTimelinePointProps>(
  ({ className, color = 'blue', ...props }, ref) => {
    const colors = { blue: 'bg-blue-600', green: 'bg-green-500', red: 'bg-red-500', gray: 'bg-gray-400' };
    return <div ref={ref} className={cn('mt-1 h-3 w-3 shrink-0 rounded-full ring-2 ring-white', colors[color], className)} {...props} />;
  }
);
DiyTimelinePoint.displayName = 'DiyTimelinePoint';
