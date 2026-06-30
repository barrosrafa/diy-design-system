import React from 'react';
import { cn } from '../../lib/utils';

export const DiyArtistHeader = ({ name, listeners, image, className }: any) => (
  <div className={cn("flex flex-col items-center text-center py-16", className)}>
    <div className="w-48 h-48 md:w-64 md:h-64 rounded-full overflow-hidden mb-8 border-4 border-white/10 shadow-2xl">
      {image ? <img src={image} alt={name} className="w-full h-full object-cover" /> : <div className="w-full h-full bg-[#2c2c2e]"></div>}
    </div>
    <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-4 text-white">{name}</h1>
    <p className="text-white/60 font-semibold uppercase tracking-widest text-xs">{listeners} Monthly Listeners</p>
  </div>
);
