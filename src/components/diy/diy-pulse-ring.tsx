import React from 'react';
import { cn } from '../../lib/utils';

export const DiyPulseRing = ({ color = 'bg-[#34c759]' }: any) => (
  <div className="relative flex w-3 h-3">
    <span className={cn("animate-ping absolute inline-flex h-full w-full rounded-full opacity-75", color)}></span>
    <span className={cn("relative inline-flex rounded-full w-3 h-3", color)}></span>
  </div>
);
