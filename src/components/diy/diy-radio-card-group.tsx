import React from 'react';
import { cn } from '../../lib/utils';

export const DiyRadioCardGroup = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ className, ...props }, ref) => <div ref={ref} className={cn("grid grid-cols-1 sm:grid-cols-2 gap-4", className)} {...props} />);