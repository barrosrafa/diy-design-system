import React from 'react';
import { cn } from '../../lib/utils';

export const DiyDrawerContent = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement> & { side?: 'left'|'right' }>(({ className, side = 'right', ...props }, ref) => <div ref={ref} className={cn("fixed z-50 gap-4 bg-white p-6 shadow-2xl transition ease-in-out data-[state=open]:animate-in data-[state=closed]:animate-out", side === 'right' ? "inset-y-0 right-0 h-full w-3/4 border-l sm:max-w-sm" : "inset-y-0 left-0 h-full w-3/4 border-r sm:max-w-sm", className)} {...props} />);