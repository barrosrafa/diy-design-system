import React from 'react';
import { cn } from '../../lib/utils';

export const DiyHStack = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ className, ...props }, ref) => <div ref={ref} className={cn("flex flex-row gap-4 items-center", className)} {...props} />);