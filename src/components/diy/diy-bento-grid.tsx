import React from 'react';
import { cn } from '../../lib/utils';

export const DiyBentoGrid = ({ children, className }: any) => (
  <div className={cn("grid grid-cols-1 md:grid-cols-3 md:grid-rows-2 gap-4 md:gap-6 auto-rows-fr", className)}>
    {children}
  </div>
);
