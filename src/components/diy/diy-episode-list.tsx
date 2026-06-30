import React from 'react';
import { cn } from '../../lib/utils';

export const DiyEpisodeList = ({ episodes, className }: any) => (
  <div className={cn("flex flex-col gap-4", className)}>
    {episodes.map((ep: any, i: number) => (
      <div key={i} className="flex gap-4 p-4 rounded-2xl hover:bg-[#f5f5f7] transition-colors cursor-pointer group">
        <div className="w-32 aspect-video bg-[#d2d2d7] rounded-lg shrink-0 relative overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity">
            <div className="w-8 h-8 rounded-full bg-white/30 backdrop-blur flex items-center justify-center text-white text-xs">▶</div>
          </div>
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex justify-between items-start mb-1">
            <h5 className="font-semibold text-[#1d1d1f] truncate">{ep.id}. {ep.title}</h5>
            <span className="text-xs text-[#86868b] font-medium shrink-0 ml-2">{ep.duration}</span>
          </div>
          <p className="text-sm text-[#86868b] line-clamp-2 leading-relaxed">{ep.description}</p>
        </div>
      </div>
    ))}
  </div>
);
