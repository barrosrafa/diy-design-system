import React from 'react';
import { cn } from '../../lib/utils';

export const DiyMenuItem = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ className, ...props }, ref) => <div ref={ref} className={cn("relative flex cursor-pointer select-none items-center rounded-xl px-4 py-2.5 text-sm outline-none transition-colors hover:bg-[#0066cc] hover:text-white data-[disabled]:pointer-events-none data-[disabled]:opacity-50", className)} {...props} />);