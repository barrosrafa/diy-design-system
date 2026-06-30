import React from 'react';
import { cn } from '../../lib/utils';

export const DiyCheckboxCard = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement> & { checked?: boolean }>(({ className, checked, ...props }, ref) => <div ref={ref} className={cn("flex flex-col items-center justify-center p-6 border-2 rounded-2xl cursor-pointer transition-all", checked ? "border-[#0066cc] bg-[#0066cc]/5" : "border-[#d2d2d7] hover:border-[#86868b] bg-white", className)} {...props} />);