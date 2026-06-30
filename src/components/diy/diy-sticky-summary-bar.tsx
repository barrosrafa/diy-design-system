import React from 'react';
import { cn } from '../../lib/utils';
import { DiyButton } from './diy-button';

export const DiyStickySummaryBar = ({ title, price, buttonText = "Continue", className }: any) => (
  <div className={cn("sticky bottom-0 w-full bg-white/80 backdrop-blur-xl border-t border-[#d2d2d7] z-40 py-4 px-6 md:px-12 transition-all", className)}>
    <div className="max-w-6xl mx-auto flex items-center justify-between">
      <div className="flex flex-col">
        <span className="font-semibold text-lg">{title}</span>
        <span className="text-sm text-[#86868b]">From {price}</span>
      </div>
      <DiyButton size="lg">{buttonText}</DiyButton>
    </div>
  </div>
);
