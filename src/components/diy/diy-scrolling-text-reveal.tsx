import React from 'react';
import { cn } from '../../lib/utils';

export const DiyScrollingTextReveal = ({ text, className }: any) => (
  <div className={cn("py-32 flex items-center justify-center min-h-[50vh]", className)}>
    <h2 className="text-4xl md:text-6xl font-semibold tracking-tight leading-tight max-w-4xl text-center">
      <span className="text-[#1d1d1f]">{text.substring(0, text.length / 2)}</span>
      <span className="text-[#d2d2d7]">{text.substring(text.length / 2)}</span>
    </h2>
  </div>
);
