import React from 'react';
import { cn } from '../../lib/utils';

export const DiyBreadcrumbItem = React.forwardRef<HTMLSpanElement, React.HTMLAttributes<HTMLSpanElement>>(({ className, ...props }, ref) => <span ref={ref} className={cn("hover:text-[#1d1d1f] cursor-pointer transition-colors", className)} {...props} />);