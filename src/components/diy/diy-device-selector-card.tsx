import React from 'react';
import { cn } from '../../lib/utils';

export const DiyDeviceSelectorCard = ({ image, title, className }: any) => (
  <div className={cn("flex flex-col items-center justify-center p-6 bg-white rounded-3xl border border-[#d2d2d7] hover:border-[#86868b] transition-all cursor-pointer group shadow-sm hover:shadow-md", className)}>
    <div className="h-32 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
      <div className="w-24 h-24 bg-[#f5f5f7] rounded-2xl flex items-center justify-center text-3xl">{image || '📱'}</div>
    </div>
    <span className="font-medium text-[#1d1d1f] text-center">{title}</span>
  </div>
);
