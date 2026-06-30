import React from 'react';
import { cn } from '../../lib/utils';

export const DiyModalHeader = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ className, ...props }, ref) => <div ref={ref} className={cn("flex flex-col space-y-1.5 text-center sm:text-left mb-6", className)} {...props} />);