import React from 'react';
import { cn } from '../../lib/utils';

export const DiyJobPostingCard = ({ title, department, location, date, className }: any) => (
  <div className={cn("p-6 bg-white border border-[#d2d2d7] rounded-2xl hover:shadow-md transition-shadow cursor-pointer group flex flex-col sm:flex-row sm:items-center justify-between gap-4", className)}>
    <div>
      <h3 className="text-xl font-semibold group-hover:text-[#0066cc] transition-colors">{title}</h3>
      <div className="flex items-center gap-3 mt-2 text-sm text-[#86868b] font-medium">
        <span>{department}</span>
        <span className="text-[#d2d2d7]">•</span>
        <span>{location}</span>
      </div>
    </div>
    <span className="text-sm font-semibold text-[#1d1d1f] shrink-0 bg-[#f5f5f7] px-3 py-1 rounded-full">{date}</span>
  </div>
);
