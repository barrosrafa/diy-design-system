import React from 'react';
import { cn } from '../../lib/utils';

export const DiyMediaPoster = ({ title, subtitle, image, size = 'lg', className }: any) => (
  <div className={cn("group cursor-pointer shrink-0 flex flex-col gap-3", size === 'lg' ? "w-64" : "w-48", className)}>
    <div className={cn("relative rounded-2xl overflow-hidden bg-[#f5f5f7] border border-black/5 shadow-sm transition-transform duration-300 group-hover:scale-105 group-hover:shadow-xl", size === 'lg' ? "aspect-[2/3]" : "aspect-square")}>
      {image ? <img src={image} alt={title} className="w-full h-full object-cover" /> : <div className="w-full h-full flex items-center justify-center text-4xl">🎬</div>}
      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors"></div>
    </div>
    <div>
      <h4 className="font-medium text-[#1d1d1f] truncate">{title}</h4>
      <p className="text-sm text-[#86868b] truncate">{subtitle}</p>
    </div>
  </div>
);
