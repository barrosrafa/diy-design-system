import React from 'react';
import { cn } from '../../lib/utils';

export const DiyCardBody = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ className, ...props }, ref) => <div ref={ref} className={cn("p-8", className)} {...props} />);