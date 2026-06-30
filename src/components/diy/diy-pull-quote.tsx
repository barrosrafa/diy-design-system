import React from 'react';
import { cn } from '../../lib/utils';

export const DiyPullQuote = ({ children, author, className }: any) => (
  <figure className={cn("my-12 py-8 border-y-2 border-[#1d1d1f] max-w-3xl mx-auto", className)}>
    <blockquote className="text-3xl font-medium italic text-[#1d1d1f] text-center leading-tight tracking-tight mb-6">
      "{children}"
    </blockquote>
    {author && (
      <figcaption className="text-center text-sm font-semibold text-[#86868b] uppercase tracking-widest">
        — {author}
      </figcaption>
    )}
  </figure>
);
