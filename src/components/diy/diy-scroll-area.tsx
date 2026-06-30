import React from 'react';
import { cn } from '../../lib/utils';

export const DiyScrollArea = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ className, ...props }, ref) => <div ref={ref} className={cn("overflow-auto custom-scrollbar", className)} {...props} />);