import React from 'react';
import { cn } from '../../lib/utils';

export const DiyMenuList = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ className, ...props }, ref) => <div ref={ref} className={cn("z-50 min-w-[8rem] overflow-hidden rounded-2xl border border-black/5 bg-white/70 backdrop-blur-xl p-2 shadow-xl", className)} {...props} />);