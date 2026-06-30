import React from 'react';
import { cn } from '../../lib/utils';

export const DiyActionList = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ className, ...props }, ref) => <div ref={ref} className={cn("flex flex-col rounded-2xl bg-white border border-[#d2d2d7] overflow-hidden", className)} {...props} />);