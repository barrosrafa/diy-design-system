import React from 'react';
import { cn } from '../../lib/utils';

export const DiyPopoverHeader = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ className, ...props }, ref) => <div ref={ref} className={cn("mb-4 font-semibold text-[#1d1d1f]", className)} {...props} />);