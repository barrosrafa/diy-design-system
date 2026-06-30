import React from 'react';
import { cn } from '../../lib/utils';

export const DiyProgressBar = ({ className, value = 0 }: { className?: string, value?: number }) => (
  <div className={cn("w-full bg-[#e8e8ed] rounded-full h-1.5 overflow-hidden", className)}>
    <div className="bg-[#0066cc] h-1.5 rounded-full transition-all duration-300" style={{ width: `${Math.min(100, Math.max(0, value))}%` }} />
  </div>
);