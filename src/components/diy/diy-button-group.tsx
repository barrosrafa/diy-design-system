import React from 'react';
import { cn } from '../../lib/utils';

export const DiyButtonGroup = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ className, ...props }, ref) => <div ref={ref} className={cn("flex items-center gap-2", className)} {...props} />);
