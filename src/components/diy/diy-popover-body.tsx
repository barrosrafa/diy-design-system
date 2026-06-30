import React from 'react';
import { cn } from '../../lib/utils';

export const DiyPopoverBody = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ className, ...props }, ref) => <div ref={ref} className={cn("text-sm text-[#1d1d1f]", className)} {...props} />);