import React from 'react';
import { cn } from '../../lib/utils';

export const DiyComboMenu = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ className, ...props }, ref) => <div ref={ref} className={cn("relative w-full", className)} {...props} />);