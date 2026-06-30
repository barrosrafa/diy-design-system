import React from 'react';
import { cn } from '../../lib/utils';

export const DiyGradientText = ({ children, from = 'from-purple-500', via = 'via-blue-500', to = 'to-indigo-500', className }: any) => (
  <span className={cn("bg-clip-text text-transparent bg-gradient-to-r font-bold", from, via, to, className)}>
    {children}
  </span>
);
