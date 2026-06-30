import React from 'react';
import { cn } from '../../lib/utils';

export const DiyCardContent = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("p-8 md:p-12 flex flex-col h-full", className)} {...props} />
));