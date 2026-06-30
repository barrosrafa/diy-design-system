import React from 'react';
import { cn } from '../../lib/utils';

export const DiyInputRightAddon = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ className, ...props }, ref) => <div ref={ref} className={cn("flex items-center px-4 bg-[#f5f5f7] border border-l-0 border-[#d2d2d7] rounded-r-xl text-[#86868b] text-sm", className)} {...props} />);
