import React from 'react';
import { cn } from '../../lib/utils';
import { DiyButton } from './diy-button';

export const DiyTradeInEstimator = ({ className }: any) => (
  <div className={cn("bg-[#f5f5f7] rounded-3xl p-8 flex flex-col md:flex-row items-center justify-between gap-6", className)}>
    <div>
      <h3 className="text-2xl font-semibold mb-2">Apple Trade In</h3>
      <p className="text-[#1d1d1f]">Get $180–$620 credit toward your new device.</p>
    </div>
    <DiyButton variant="outline" className="bg-white whitespace-nowrap shrink-0">Find your trade-in value</DiyButton>
  </div>
);
