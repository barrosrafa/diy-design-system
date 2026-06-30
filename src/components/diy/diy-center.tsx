import React from 'react';
import { cn } from '../../lib/utils';

export const DiyCenter = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ className, ...props }, ref) => <div ref={ref} className={cn("flex items-center justify-center", className)} {...props} />);