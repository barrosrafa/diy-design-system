import React from 'react';
import { cn } from '../../lib/utils';

export const DiyAccordionItem = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ className, ...props }, ref) => <div ref={ref} className={cn("border-b border-[#d2d2d7]", className)} {...props} />);