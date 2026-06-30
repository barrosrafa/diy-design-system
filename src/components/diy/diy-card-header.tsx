import React from 'react';
import { cn } from '../../lib/utils';

export const DiyCardHeader = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ className, ...props }, ref) => <div ref={ref} className={cn("flex flex-col space-y-1.5 p-8 pb-0", className)} {...props} />);