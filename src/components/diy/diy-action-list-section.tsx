import React from 'react';
import { cn } from '../../lib/utils';

export const DiyActionListSection = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ className, ...props }, ref) => <div ref={ref} className={cn("bg-[#f5f5f7] px-6 py-2 text-xs font-semibold text-[#86868b] uppercase tracking-widest", className)} {...props} />);
