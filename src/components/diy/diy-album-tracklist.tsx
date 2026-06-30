import React from 'react';
import { cn } from '../../lib/utils';

export const DiyAlbumTracklist = ({ tracks, className }: any) => (
  <div className={cn("w-full", className)}>
    <div className="grid grid-cols-[auto_1fr_auto] gap-4 px-4 py-3 border-b border-white/10 text-xs font-semibold text-white/50 uppercase tracking-widest">
      <div className="w-8 text-center">#</div>
      <div>Title</div>
      <div>Time</div>
    </div>
    <div className="divide-y divide-white/5">
      {tracks.map((track: any, i: number) => (
        <div key={i} className="grid grid-cols-[auto_1fr_auto] gap-4 px-4 py-3 items-center hover:bg-white/10 transition-colors rounded-xl group cursor-pointer mt-1">
          <div className="w-8 text-center text-white/50 font-medium group-hover:hidden">{i + 1}</div>
          <div className="w-8 text-center text-white hidden group-hover:block">▶</div>
          <div className="font-medium text-white">{track.title}</div>
          <div className="text-sm text-white/50 font-mono">{track.time}</div>
        </div>
      ))}
    </div>
  </div>
);
