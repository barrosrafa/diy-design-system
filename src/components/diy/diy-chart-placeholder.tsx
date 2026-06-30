import React from 'react';
import { cn } from '../../lib/utils';

export const DiyChartPlaceholder = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("w-full h-[300px] bg-[#f5f5f7] rounded-xl flex items-center justify-center text-[#86868b] border border-dashed border-[#d2d2d7]", className)} {...props}>
    Chart Placeholder
  </div>
));
DiyChartPlaceholder.displayName = "DiyChartPlaceholder";
