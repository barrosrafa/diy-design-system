import React from 'react';
import { cn } from '../../lib/utils';

export const DiyCommandPalette = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ className, ...props }, ref) => <div ref={ref} className={cn("w-full max-w-xl bg-white rounded-3xl shadow-2xl border border-black/5 overflow-hidden", className)} {...props}><div className="p-4 border-b border-[#d2d2d7]"><input type="text" placeholder="Search commands..." className="w-full bg-transparent outline-none text-xl" /></div><div className="p-2 h-64 overflow-y-auto">{props.children}</div></div>);