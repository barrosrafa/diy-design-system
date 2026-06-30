import React from 'react';
import { cn } from '../../lib/utils';

export const DiyMenuDivider = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ className, ...props }, ref) => <div ref={ref} className={cn("-mx-2 my-2 h-px bg-[#d2d2d7]", className)} {...props} />);
