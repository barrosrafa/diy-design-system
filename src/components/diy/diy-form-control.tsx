import React from 'react';
import { cn } from '../../lib/utils';

export const DiyFormControl = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ className, ...props }, ref) => <div ref={ref} className={cn("flex flex-col gap-2 relative", className)} {...props} />);