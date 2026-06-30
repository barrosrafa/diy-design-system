import React from 'react';
import { cn } from '../../lib/utils';

export const DiyInputRightElement = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ className, ...props }, ref) => <div ref={ref} className={cn("absolute inset-y-0 right-0 flex items-center pr-4 text-[#86868b]", className)} {...props} />);