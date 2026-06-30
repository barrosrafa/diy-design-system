import React from 'react';
import { cn } from '../../lib/utils';

export const DiyRadio = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(({ className, ...props }, ref) => (
  <input ref={ref} type="radio" className={cn("w-5 h-5 rounded-full border-[#d2d2d7] text-[#0066cc] focus:ring-[#0066cc] cursor-pointer transition-colors", className)} {...props} />
));