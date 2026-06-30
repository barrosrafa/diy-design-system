import React from 'react';
import { cn } from '../../lib/utils';

export const DiyDeliveryEstimator = ({ date, zipCode, className }: any) => (
  <div className={cn("flex items-start gap-4 p-6 bg-white border border-[#d2d2d7] rounded-2xl", className)}>
    <div className="text-2xl mt-1">📦</div>
    <div>
      <p className="font-semibold text-[#1d1d1f]">Order today, delivers:</p>
      <p className="text-[#1d1d1f] font-medium">{date} — Free</p>
      <button className="text-[#0066cc] text-sm mt-1 hover:underline">Options for {zipCode}</button>
    </div>
  </div>
);
