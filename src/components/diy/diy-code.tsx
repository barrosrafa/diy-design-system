import React from 'react';
import { cn } from '../../lib/utils';

export const DiyCode = React.forwardRef<HTMLElement, React.HTMLAttributes<HTMLElement>>(({ className, ...props }, ref) => <code ref={ref} className={cn("font-mono text-sm bg-[#f5f5f7] px-1.5 py-0.5 rounded-md text-[#1d1d1f]", className)} {...props} />);

// Legacy aliases to preserve App.tsx imports temporarily