import React from 'react';
import { cn } from '../../lib/utils';

export const DiyCarouselItem = ({ children, className }: any) => (
  <div className={cn("min-w-[85%] sm:min-w-[45%] lg:min-w-[30%] shrink-0 snap-center", className)}>
    {children}
  </div>
);
