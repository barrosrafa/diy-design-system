import React from 'react';
import { cn } from '../../lib/utils';

export const DiyAvatar = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement> & { src?: string, fallback?: string }>(({ className, src, fallback, ...props }, ref) => (
  <div ref={ref} className={cn("relative flex h-10 w-10 shrink-0 overflow-hidden rounded-full bg-[#f5f5f7] items-center justify-center border border-black/5", className)} {...props}>
    {src ? <img src={src} className="aspect-square h-full w-full object-cover" alt="DiyAvatar" /> : <span className="font-medium text-[#86868b]">{fallback}</span>}
  </div>
));