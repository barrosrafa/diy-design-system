import React from 'react';
import { cn } from '../../lib/utils';
import { DiyButton } from './diy-button';

export const DiyStreamingHero = ({ title, genre, image, onPlay, className }: any) => (
  <div className={cn("relative w-full aspect-[4/3] md:aspect-[21/9] rounded-3xl overflow-hidden group border border-white/10 shadow-2xl", className)}>
    {image ? (
      <img src={image} alt={title} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
    ) : (
      <div className="w-full h-full bg-gradient-to-br from-[#1d1d1f] to-[#434353]"></div>
    )}
    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>
    <div className="absolute bottom-0 left-0 p-8 md:p-12 w-full flex items-end justify-between">
      <div>
        <span className="text-white/80 text-xs font-semibold uppercase tracking-widest mb-3 block">{genre}</span>
        <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight leading-none">{title}</h2>
        <DiyButton size="lg" className="bg-white text-black hover:bg-white/90 rounded-full px-8 font-semibold flex items-center gap-2" onClick={onPlay}>
          <span className="text-xl">▶</span> Play
        </DiyButton>
      </div>
    </div>
  </div>
);
