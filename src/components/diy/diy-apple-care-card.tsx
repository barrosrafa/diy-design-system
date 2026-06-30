import React from 'react';
import { cn } from '../../lib/utils';

export const DiyAppleCareCard = ({ price, className }: any) => (
  <div className={cn("flex flex-col sm:flex-row gap-6 p-6 border-2 border-[#d2d2d7] rounded-3xl items-start sm:items-center justify-between bg-white", className)}>
    <div className="flex gap-4 items-center">
      <div className="w-12 h-12 bg-[#ff3b30] text-white rounded-xl flex items-center justify-center font-bold text-xl italic"></div>
      <div>
        <h4 className="font-semibold text-lg">AppleCare+</h4>
        <p className="text-sm text-[#86868b]">Protect your device with unlimited repairs for accidental damage protection.</p>
      </div>
    </div>
    <div className="text-right shrink-0">
      <p className="font-medium text-lg">{price}</p>
      <button className="text-[#0066cc] text-sm mt-1 hover:underline">Learn more</button>
    </div>
  </div>
);
