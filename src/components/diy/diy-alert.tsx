import React from 'react';
import { cn } from '../../lib/utils';

export const DiyAlert = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement> & { variant?: 'info'|'success'|'warning'|'error' }>(({ className, variant = 'info', children, ...props }, ref) => {
  const variants = {
    info: "bg-[#f5f5f7] text-[#1d1d1f] border-[#d2d2d7]",
    success: "bg-green-50 text-green-900 border-green-200",
    warning: "bg-yellow-50 text-yellow-900 border-yellow-200",
    error: "bg-red-50 text-red-900 border-red-200",
  };
  return <div ref={ref} className={cn("p-4 rounded-2xl border text-sm font-medium", variants[variant], className)} {...props}>{children}</div>;
});