import React from 'react';
import { cn } from '../../lib/utils';

export const DiyColorPicker = ({ value = '#0066cc', className }: any) => (
  <div className={cn("flex items-center gap-3 p-2 bg-white border border-[#d2d2d7] rounded-2xl w-max shadow-sm", className)}>
    <div className="w-10 h-10 rounded-xl shadow-inner border border-black/5" style={{ backgroundColor: value }}></div>
    <input type="text" defaultValue={value} className="w-24 px-2 text-sm outline-none font-mono font-medium text-[#1d1d1f] uppercase" />
  </div>
);
