import React from 'react';
import { cn } from '../../lib/utils';

export const DiyScaleFade = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement> & { in?: boolean }>(({ className, in: isOpen = true, ...props }, ref) => <div ref={ref} className={cn("transition-all duration-300", isOpen ? "opacity-100 scale-100" : "opacity-0 scale-95", className)} {...props} />);