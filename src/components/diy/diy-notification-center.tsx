import React from 'react';
import { cn } from '../../lib/utils';

export const DiyNotificationCenter = ({ children, className }: any) => (
  <div className={cn("w-80 bg-white border border-black/5 shadow-2xl rounded-3xl overflow-hidden flex flex-col", className)}>
    <div className="p-4 border-b border-[#d2d2d7] flex justify-between items-center bg-[#f5f5f7]">
      <h4 className="font-semibold text-sm">Notifications</h4>
      <button className="text-xs text-[#0066cc] font-medium hover:underline">Clear All</button>
    </div>
    <div className="flex-1 overflow-y-auto max-h-96 divide-y divide-[#d2d2d7]">
      {children}
    </div>
  </div>
);
