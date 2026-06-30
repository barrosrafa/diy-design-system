import React from 'react';
import { cn } from '../../lib/utils';

export const DiyCheckbox = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(({ className, ...props }, ref) => (
  <input ref={ref} type="checkbox" className={cn("w-5 h-5 rounded border-[#d2d2d7] text-[#0066cc] focus:ring-[#0066cc] cursor-pointer transition-colors", className)} {...props} />
));