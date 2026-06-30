import React from 'react';
import { cn } from '../../lib/utils';

export const DiyPopoverFooter = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ className, ...props }, ref) => <div ref={ref} className={cn("mt-4 pt-4 border-t border-[#d2d2d7]", className)} {...props} />);