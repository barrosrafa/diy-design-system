import React from 'react';
import { cn } from '../../lib/utils';

export const DiyPressReleaseList = ({ releases, className }: any) => (
  <div className={cn("flex flex-col border-t border-[#d2d2d7]", className)}>
    {releases.map((release: any, i: number) => (
      <div key={i} className="py-6 border-b border-[#d2d2d7] flex flex-col sm:flex-row gap-4 sm:gap-12 hover:bg-[#f5f5f7] transition-colors -mx-6 px-6 rounded-2xl cursor-pointer">
        <div className="w-full sm:w-1/4 text-sm font-medium text-[#86868b]">{release.date}</div>
        <div className="w-full sm:w-3/4">
          <h4 className="text-lg font-semibold text-[#1d1d1f]">{release.title}</h4>
        </div>
      </div>
    ))}
  </div>
);
