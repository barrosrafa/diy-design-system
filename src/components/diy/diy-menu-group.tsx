import React from 'react';
import { cn } from '../../lib/utils';

export const DiyMenuGroup = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ className, ...props }, ref) => <div ref={ref} className={cn("px-4 py-2 text-xs font-semibold text-[#86868b] uppercase tracking-widest", className)} {...props} />);