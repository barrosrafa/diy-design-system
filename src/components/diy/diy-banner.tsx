import React from 'react';
import { cn } from '../../lib/utils';

export const DiyBanner = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ className, children, ...props }, ref) => <div ref={ref} className={cn("w-full bg-[#0066cc] text-white py-3 px-4 text-center text-sm font-medium", className)} {...props}>{children}</div>);