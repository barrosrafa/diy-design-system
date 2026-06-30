import React from 'react';
import { cn } from '../../lib/utils';

export const DiyNewsroomArticleCard = ({ date, category, title, image, className }: any) => (
  <div className={cn("group cursor-pointer flex flex-col gap-4", className)}>
    <div className="w-full aspect-[16/9] bg-[#f5f5f7] overflow-hidden rounded-2xl relative">
      {image ? <img src={image} alt={title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" /> : <div className="w-full h-full bg-[#e8e8ed]"></div>}
    </div>
    <div>
      <div className="flex items-center gap-2 mb-2 text-xs font-semibold uppercase tracking-widest text-[#86868b]">
        <span>{date}</span>
        <span>•</span>
        <span>{category}</span>
      </div>
      <h3 className="text-xl font-semibold text-[#1d1d1f] group-hover:text-[#0066cc] transition-colors line-clamp-3">{title}</h3>
    </div>
  </div>
);
