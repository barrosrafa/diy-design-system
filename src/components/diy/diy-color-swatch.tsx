import React from 'react';
import { cn } from '../../lib/utils';

export const DiyColorSwatch = ({ color, name, selected, onClick, className }: any) => (
  <button 
    onClick={onClick}
    title={name}
    className={cn("w-12 h-12 rounded-full flex items-center justify-center transition-all outline-none", 
      selected ? "ring-2 ring-offset-2 ring-[#0066cc]" : "hover:scale-110",
      className
    )}
  >
    <div className="w-10 h-10 rounded-full border border-black/10 shadow-inner" style={{ backgroundColor: color }}></div>
  </button>
);
