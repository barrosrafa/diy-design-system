import React from 'react';
import { cn } from '../../lib/utils';

export const DiyCallout = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ className, children, ...props }, ref) => <div ref={ref} className={cn("bg-[#f5f5f7] p-6 rounded-3xl border border-[#d2d2d7]", className)} {...props}>{children}</div>);