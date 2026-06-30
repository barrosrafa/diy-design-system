import React from 'react';
import { cn } from '../../lib/utils';

export const DiyDock = ({ children, className }: any) => (
  <div className={cn("fixed bottom-4 left-1/2 -translate-x-1/2 flex items-end gap-2 bg-white/70 backdrop-blur-2xl border border-white/40 p-2 rounded-2xl shadow-2xl z-50", className)}>
    {children}
  </div>
);
