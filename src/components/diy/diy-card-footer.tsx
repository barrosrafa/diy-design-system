import React from 'react';
import { cn } from '../../lib/utils';

export const DiyCardFooter = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ className, ...props }, ref) => <div ref={ref} className={cn("flex items-center p-8 pt-0", className)} {...props} />);