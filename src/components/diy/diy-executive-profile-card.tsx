import React from 'react';
import { cn } from '../../lib/utils';

export const DiyExecutiveProfileCard = ({ name, title, image, className }: any) => (
  <div className={cn("flex flex-col text-center items-center group cursor-pointer", className)}>
    <div className="w-48 h-48 rounded-full overflow-hidden mb-6 bg-[#f5f5f7] transition-transform duration-500 group-hover:scale-105 border border-black/5">
      {image && <img src={image} alt={name} className="w-full h-full object-cover" />}
    </div>
    <h3 className="text-xl font-semibold text-[#1d1d1f] mb-1">{name}</h3>
    <p className="text-sm text-[#86868b]">{title}</p>
  </div>
);
