import React from 'react';
import { cn } from '../../lib/utils';

export const DiyCalendarGrid = ({ className }: any) => (
  <div className={cn("w-full max-w-sm bg-white border border-[#d2d2d7] rounded-3xl overflow-hidden p-6 shadow-sm", className)}>
    <div className="flex justify-between items-center mb-6">
      <button className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-[#f5f5f7] transition-colors">&larr;</button>
      <h4 className="font-semibold text-lg tracking-tight">October 2026</h4>
      <button className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-[#f5f5f7] transition-colors">&rarr;</button>
    </div>
    <div className="grid grid-cols-7 gap-1 text-center mb-4">
      {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(d => <div key={d} className="text-xs font-semibold text-[#86868b] tracking-widest uppercase">{d}</div>)}
    </div>
    <div className="grid grid-cols-7 gap-1 text-center text-sm font-medium">
      <div className="py-2 text-[#d2d2d7]">28</div>
      <div className="py-2 text-[#d2d2d7]">29</div>
      <div className="py-2 text-[#d2d2d7]">30</div>
      <div className="py-2 hover:bg-[#f5f5f7] rounded-full cursor-pointer transition-colors">1</div>
      <div className="py-2 hover:bg-[#f5f5f7] rounded-full cursor-pointer transition-colors">2</div>
      <div className="py-2 hover:bg-[#f5f5f7] rounded-full cursor-pointer transition-colors">3</div>
      <div className="py-2 hover:bg-[#f5f5f7] rounded-full cursor-pointer transition-colors">4</div>
      <div className="col-span-7 grid grid-cols-7 gap-1">
        {[5,6,7,8,9,10,11].map(d => <div key={d} className="py-2 hover:bg-[#f5f5f7] rounded-full cursor-pointer transition-colors">{d}</div>)}
      </div>
      <div className="col-span-7 grid grid-cols-7 gap-1">
        <div className="py-2 hover:bg-[#f5f5f7] rounded-full cursor-pointer transition-colors">12</div>
        <div className="py-2 hover:bg-[#f5f5f7] rounded-full cursor-pointer transition-colors">13</div>
        <div className="py-2 hover:bg-[#f5f5f7] rounded-full cursor-pointer transition-colors">14</div>
        <div className="py-2 bg-[#0066cc] text-white rounded-full font-semibold cursor-pointer shadow-md transform hover:scale-110 transition-transform">15</div>
        <div className="py-2 hover:bg-[#f5f5f7] rounded-full cursor-pointer transition-colors">16</div>
        <div className="py-2 hover:bg-[#f5f5f7] rounded-full cursor-pointer transition-colors">17</div>
        <div className="py-2 hover:bg-[#f5f5f7] rounded-full cursor-pointer transition-colors">18</div>
      </div>
    </div>
  </div>
);
