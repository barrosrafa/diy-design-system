import React from 'react';
import { cn } from '../../lib/utils';

export const DiyDateRangePicker = ({ className }: any) => (
  <div className={cn("flex items-center bg-white border border-[#d2d2d7] rounded-2xl overflow-hidden shadow-sm", className)}>
    <input type="date" className="px-4 py-3 outline-none bg-transparent text-sm font-medium text-[#1d1d1f]" />
    <span className="text-[#86868b] px-2 font-medium">→</span>
    <input type="date" className="px-4 py-3 outline-none bg-transparent text-sm font-medium text-[#1d1d1f]" />
  </div>
);
