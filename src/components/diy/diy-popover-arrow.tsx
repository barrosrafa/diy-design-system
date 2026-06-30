import React from 'react';
import { cn } from '../../lib/utils';

export const DiyPopoverArrow = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ className, ...props }, ref) => <div ref={ref} className={cn("w-3 h-3 rotate-45 bg-white border-l border-t border-black/5", className)} {...props} />);