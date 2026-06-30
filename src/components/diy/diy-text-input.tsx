import React from 'react';
import { cn } from '../../lib/utils';
import { DiyInputProps } from './diy-input';

export const DiyTextInput = React.forwardRef<HTMLInputElement, DiyInputProps>(({ className, error, type = "text", ...props }, ref) => (
  <input ref={ref} type={type} className={cn("flex h-12 w-full rounded-xl border bg-white px-4 py-2 text-base text-[#1d1d1f] placeholder:text-[#86868b] transition-all duration-200 focus:outline-none focus:ring-4 disabled:cursor-not-allowed disabled:opacity-50", error ? "border-[#ff3b30] focus:border-[#ff3b30] focus:ring-[#ff3b30]/20" : "border-[#d2d2d7] focus:border-[#0066cc] focus:ring-[#0066cc]/20", className)} {...props} />
));

// Legacy export for App.tsx compatibility