import React from 'react';
import { cn } from '../../lib/utils';

export const DiyDivider = React.forwardRef<HTMLHRElement, React.HTMLAttributes<HTMLHRElement> & { orientation?: 'horizontal' | 'vertical' }>(({ className, orientation = 'horizontal', ...props }, ref) => <hr ref={ref} className={cn("shrink-0 bg-[#d2d2d7] border-none", orientation === 'horizontal' ? "h-[1px] w-full" : "h-full w-[1px]", className)} {...props} />);