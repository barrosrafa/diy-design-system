import React from 'react';
import { cn } from '../../lib/utils';

export const DiyGrid = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ className, ...props }, ref) => <div ref={ref} className={cn("grid", className)} {...props} />);