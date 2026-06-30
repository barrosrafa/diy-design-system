import React from 'react';
import { cn } from '../../lib/utils';

export const DiyPopoverContent = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ className, ...props }, ref) => <div ref={ref} className={cn("z-50 w-72 rounded-3xl border border-black/5 bg-white p-6 shadow-2xl outline-none", className)} {...props} />);