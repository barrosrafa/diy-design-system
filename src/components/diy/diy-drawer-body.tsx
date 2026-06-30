import React from 'react';
import { cn } from '../../lib/utils';

export const DiyDrawerBody = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ className, ...props }, ref) => <div ref={ref} className={cn("flex-1 overflow-y-auto text-[#1d1d1f]", className)} {...props} />);