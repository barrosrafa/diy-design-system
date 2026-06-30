import React from 'react';
import { cn } from '../../lib/utils';

export const DiyDockIcon = ({ icon, label, className }: any) => (
  <div className={cn("group relative flex flex-col items-center justify-end cursor-pointer transition-all hover:-translate-y-2 hover:scale-125 duration-300", className)}>
    <div className="w-12 h-12 bg-white/50 rounded-2xl shadow-sm flex items-center justify-center text-xl border border-black/5 hover:bg-white">
      {icon}
    </div>
    <span className="absolute -top-8 bg-black/80 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap font-medium pointer-events-none">
      {label}
    </span>
  </div>
);
