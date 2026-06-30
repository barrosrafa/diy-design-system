import React from 'react';
import { cn } from '../../lib/utils';

export const DiyAudioPlayer = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("flex items-center gap-4 bg-[#f5f5f7] p-4 rounded-3xl", className)} {...props}>
    <button className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm text-[#1d1d1f]">▶</button>
    <div className="flex-1 h-2 bg-[#d2d2d7] rounded-full overflow-hidden"><div className="w-1/3 h-full bg-[#1d1d1f]"></div></div>
    <span className="text-xs font-medium font-mono text-[#86868b]">01:23</span>
  </div>
));