import React from 'react';
import { cn } from '../../lib/utils';

export const DiyCarbonFootprintChart = ({ data, className }: any) => (
  <div className={cn("w-full bg-[#f5f5f7] p-8 rounded-3xl", className)}>
    <h4 className="font-semibold mb-6">Carbon Footprint by Lifecycle Stage</h4>
    <div className="flex h-12 rounded-full overflow-hidden mb-8 shadow-inner border border-black/5">
      {data.map((item: any, i: number) => (
        <div key={i} className="h-full flex items-center justify-center text-white text-xs font-semibold" style={{ width: `${item.percentage}%`, backgroundColor: item.color }}>
          {item.percentage > 10 ? `${item.percentage}%` : ''}
        </div>
      ))}
    </div>
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {data.map((item: any, i: number) => (
        <div key={i} className="flex flex-col items-start gap-1">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full shadow-sm" style={{ backgroundColor: item.color }}></div>
            <span className="text-sm font-medium text-[#1d1d1f]">{item.label}</span>
          </div>
          <span className="text-2xl font-bold ml-5">{item.percentage}%</span>
        </div>
      ))}
    </div>
  </div>
);
