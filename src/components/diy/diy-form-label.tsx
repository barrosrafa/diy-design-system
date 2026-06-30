import React from 'react';
import { cn } from '../../lib/utils';

export const DiyFormLabel = React.forwardRef<HTMLLabelElement, React.LabelHTMLAttributes<HTMLLabelElement>>(({ className, ...props }, ref) => <label ref={ref} className={cn("text-sm font-semibold text-[#1d1d1f]", className)} {...props} />);