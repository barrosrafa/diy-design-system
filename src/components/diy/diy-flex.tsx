import React from 'react';
import { cn } from '../../lib/utils';

export const DiyFlex = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ className, ...props }, ref) => <div ref={ref} className={cn("flex", className)} {...props} />);