import React from 'react';
import { cn } from '../../lib/utils';

export const DiyCarousel = ({ children, className }: any) => (
  <div className={cn("relative w-full overflow-hidden group py-4", className)}>
    <div className="flex transition-transform duration-500 ease-in-out gap-6 overflow-x-auto hide-scrollbar snap-x snap-mandatory px-4">
      {children}
    </div>
    <button className="absolute left-6 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 backdrop-blur-md rounded-full shadow-lg flex items-center justify-center text-lg opacity-0 group-hover:opacity-100 transition-opacity hover:scale-110 border border-black/5 z-10">&larr;</button>
    <button className="absolute right-6 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 backdrop-blur-md rounded-full shadow-lg flex items-center justify-center text-lg opacity-0 group-hover:opacity-100 transition-opacity hover:scale-110 border border-black/5 z-10">&rarr;</button>
  </div>
);
