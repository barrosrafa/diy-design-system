import React from 'react';
import { cn } from '../../lib/utils';

export const DiyPinInput = ({ length = 4, className }: any) => (
  <div className={cn("flex gap-3", className)}>
    {Array.from({ length }).map((_, i) => (
      <input 
        key={i} 
        type="text" 
        maxLength={1} 
        className="w-12 h-14 text-center text-2xl font-semibold bg-white border border-[#d2d2d7] rounded-xl outline-none focus:border-[#0066cc] focus:ring-2 focus:ring-[#0066cc]/20 transition-all shadow-sm" 
        placeholder="·" 
      />
    ))}
  </div>
);
