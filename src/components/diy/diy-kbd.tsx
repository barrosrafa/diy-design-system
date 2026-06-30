import React from 'react';
import { cn } from '../../lib/utils';

export const DiyKbd = ({ children, className }: any) => (
  <kbd className={cn("inline-flex items-center justify-center px-2 py-1 bg-white border border-[#d2d2d7] border-b-2 rounded-lg text-xs font-mono font-semibold text-[#1d1d1f] shadow-sm", className)}>
    {children}
  </kbd>
);
