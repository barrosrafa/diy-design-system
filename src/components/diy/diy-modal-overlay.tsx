import React from 'react';
import { cn } from '../../lib/utils';

export const DiyModalOverlay = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ className, ...props }, ref) => <div ref={ref} className={cn("fixed inset-0 z-50 bg-black/40 backdrop-blur-sm transition-all", className)} {...props} />);