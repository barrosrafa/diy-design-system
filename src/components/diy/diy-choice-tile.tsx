import React from 'react';
import { cn } from '../../lib/utils';

export const DiyChoiceTile = ({ title, description, price, selected, onClick, className }: any) => (
  <button 
    onClick={onClick}
    className={cn("w-full flex flex-col items-center justify-center p-6 rounded-2xl border-2 transition-all outline-none", 
      selected ? "border-[#0066cc] bg-white ring-1 ring-[#0066cc]" : "border-[#d2d2d7] bg-white hover:border-[#86868b]", 
      className
    )}
  >
    <span className="text-xl font-semibold text-[#1d1d1f] mb-1">{title}</span>
    {description && <span className="text-sm text-[#86868b] mb-4">{description}</span>}
    {price && <span className="text-sm font-medium text-[#1d1d1f]">{price}</span>}
  </button>
);
