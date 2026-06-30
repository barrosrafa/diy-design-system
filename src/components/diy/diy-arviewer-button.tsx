import React from 'react';
import { cn } from '../../lib/utils';

export const DiyARViewerButton = ({ className }: any) => (
  <div className={cn("flex flex-col items-center gap-3", className)}>
    <div className="w-16 h-16 bg-[#f5f5f7] rounded-full flex items-center justify-center border border-[#d2d2d7] shadow-sm hover:scale-105 transition-transform cursor-pointer text-2xl">
      📱
    </div>
    <span className="text-sm font-medium text-[#0066cc]">View in your space</span>
  </div>
);
