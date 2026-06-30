import React from 'react';
import { cn } from '../../lib/utils';

export const DiyMediaCarousel = ({ title, children, className }: any) => (
  <div className={cn("w-full py-4", className)}>
    <div className="flex justify-between items-end mb-4 px-4 sm:px-8">
      <h3 className="text-2xl font-bold">{title}</h3>
      <button className="text-[#0066cc] font-medium text-sm hover:underline">See All</button>
    </div>
    <div className="flex gap-6 overflow-x-auto hide-scrollbar px-4 sm:px-8 pb-8 pt-2 snap-x">
      {React.Children.map(children, (child) => (
        <div className="snap-start">{child}</div>
      ))}
    </div>
  </div>
);
