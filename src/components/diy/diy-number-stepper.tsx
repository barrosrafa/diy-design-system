import React, { useState } from 'react';
import { cn } from '../../lib/utils';


export const DiyNumberStepper = ({ defaultValue = 0, min = 0, max = 100, className }: any) => {
  const [val, setVal] = useState(defaultValue);
  return (
    <div className={cn("inline-flex items-center bg-white border border-[#d2d2d7] rounded-xl overflow-hidden shadow-sm", className)}>
      <button className="px-4 py-2 text-[#1d1d1f] hover:bg-[#f5f5f7] transition-colors active:bg-[#e8e8ed]" onClick={() => setVal(Math.max(min, val - 1))}>−</button>
      <div className="w-12 text-center font-semibold text-sm border-x border-[#d2d2d7] py-2">{val}</div>
      <button className="px-4 py-2 text-[#1d1d1f] hover:bg-[#f5f5f7] transition-colors active:bg-[#e8e8ed]" onClick={() => setVal(Math.min(max, val + 1))}>+</button>
    </div>
  );
};
