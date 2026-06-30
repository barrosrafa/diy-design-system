import React from 'react';
import { cn } from '../../lib/utils';

export const DiyModalBody = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ className, ...props }, ref) => <div ref={ref} className={cn("mb-6 text-[#1d1d1f]", className)} {...props} />);