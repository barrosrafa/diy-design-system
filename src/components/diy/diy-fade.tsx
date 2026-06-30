import React from 'react';
import { cn } from '../../lib/utils';

export const DiyFade = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement> & { in?: boolean }>(({ className, in: isOpen = true, ...props }, ref) => <div ref={ref} className={cn("transition-opacity duration-300", isOpen ? "opacity-100" : "opacity-0", className)} {...props} />);