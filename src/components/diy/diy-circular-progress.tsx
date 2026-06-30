import React from 'react';
import { cn } from '../../lib/utils';

export const DiyCircularProgress = ({ value = 50, size = 48, strokeWidth = 4, className }: any) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (value / 100) * circumference;
  
  return (
    <div className={cn("relative inline-flex items-center justify-center", className)} style={{ width: size, height: size }}>
      <svg className="transform -rotate-90" width={size} height={size}>
        <circle className="text-[#e8e8ed]" strokeWidth={strokeWidth} stroke="currentColor" fill="transparent" r={radius} cx={size/2} cy={size/2} />
        <circle className="text-[#0066cc] transition-all duration-500 ease-in-out" strokeWidth={strokeWidth} strokeDasharray={circumference} strokeDashoffset={offset} strokeLinecap="round" stroke="currentColor" fill="transparent" r={radius} cx={size/2} cy={size/2} />
      </svg>
      <div className="absolute flex items-center justify-center text-xs font-semibold text-[#1d1d1f]">{value}%</div>
    </div>
  );
};
