import React from 'react';
import { cn } from '../../lib/utils';

export const DiyInputLeftElement = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ className, ...props }, ref) => <div ref={ref} className={cn("absolute inset-y-0 left-0 flex items-center pl-4 text-[#86868b] pointer-events-none", className)} {...props} />);