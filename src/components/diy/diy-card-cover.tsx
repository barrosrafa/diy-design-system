import React from 'react';
import { cn } from '../../lib/utils';

export const DiyCardCover = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ className, ...props }, ref) => <div ref={ref} className={cn("absolute inset-0 bg-gradient-to-t from-black/60 to-transparent", className)} {...props} />);
