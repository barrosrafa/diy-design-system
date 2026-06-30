import React from 'react';
import { cn } from '../../lib/utils';

export const DiyInputGroup = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ className, ...props }, ref) => <div ref={ref} className={cn("relative flex w-full", className)} {...props} />);