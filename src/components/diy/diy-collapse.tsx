import React from 'react';
import { cn } from '../../lib/utils';

export const DiyCollapse = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement> & { in?: boolean }>(({ className, in: isOpen, ...props }, ref) => <div ref={ref} className={cn("overflow-hidden transition-all duration-300 ease-in-out", isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0", className)} {...props} />);