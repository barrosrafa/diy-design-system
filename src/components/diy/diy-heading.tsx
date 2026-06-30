import React from 'react';
import { cn } from '../../lib/utils';

export const DiyHeading = React.forwardRef<HTMLHeadingElement, React.HTMLAttributes<HTMLHeadingElement> & { as?: 'h1'|'h2'|'h3'|'h4'|'h5'|'h6' }>(({ className, as: Component = 'h2', ...props }, ref) => {
  const sizes = { h1: "text-5xl font-semibold tracking-tighter md:text-7xl", h2: "text-4xl font-semibold tracking-tight md:text-5xl", h3: "text-3xl font-semibold tracking-tight", h4: "text-2xl font-semibold tracking-tight", h5: "text-xl font-medium tracking-tight", h6: "text-lg font-medium tracking-tight" };
  return <Component ref={ref} className={cn("text-[#1d1d1f]", sizes[Component], className)} {...props} />;
});