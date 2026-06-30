import React from 'react';
import { cn } from '../../lib/utils';

export const DiyAccordionIcon = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ className, ...props }, ref) => <svg ref={ref as any} className={cn("h-4 w-4 shrink-0 transition-transform duration-200", className)} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>);