import React from 'react';
import { cn } from '../../lib/utils';
import { DiyKbd } from './diy-kbd';

export const DiyKeyboardShortcut = ({ keys, className }: { keys: string[], className?: string }) => (
  <div className={cn("flex items-center gap-1.5", className)}>
    {keys.map((k, i) => (
      <React.Fragment key={i}>
        <DiyKbd>{k}</DiyKbd>
        {i < keys.length - 1 && <span className="text-[#86868b] text-sm">+</span>}
      </React.Fragment>
    ))}
  </div>
);
