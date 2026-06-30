import React from 'react';
import { cn } from '../../lib/utils';

export const DiyFormErrorMessage = React.forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLParagraphElement>>(({ className, ...props }, ref) => <p ref={ref} className={cn("text-sm text-[#ff3b30] mt-1", className)} {...props} />);