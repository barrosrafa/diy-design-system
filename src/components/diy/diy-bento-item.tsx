import React from 'react';
import { cn } from '../../lib/utils';

export const DiyBentoItem = ({ children, className, colSpan = 1, rowSpan = 1 }: any) => (
  <div className={cn(
    "bg-[#f5f5f7] rounded-3xl p-8 overflow-hidden relative flex flex-col",
    colSpan === 2 && "md:col-span-2",
    colSpan === 3 && "md:col-span-3",
    rowSpan === 2 && "md:row-span-2",
    className
  )}>
    {children}
  </div>
);
