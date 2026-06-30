import React from 'react';
import { cn } from '../../lib/utils';

export const DiyFormHelperText = React.forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLParagraphElement>>(({ className, ...props }, ref) => <p ref={ref} className={cn("text-sm text-[#86868b] mt-1", className)} {...props} />);
