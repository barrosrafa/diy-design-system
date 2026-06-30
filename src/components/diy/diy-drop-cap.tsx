import React from 'react';
import { cn } from '../../lib/utils';

export const DiyDropCap = ({ children, className }: any) => (
  <p className={cn("text-[#1d1d1f] leading-relaxed first-letter:float-left first-letter:text-6xl first-letter:font-semibold first-letter:mr-4 first-letter:-mt-2 first-letter:text-[#0066cc]", className)}>
    {children}
  </p>
);
