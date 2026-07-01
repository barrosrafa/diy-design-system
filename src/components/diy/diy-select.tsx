import React from 'react';
import { cn } from '../../lib/utils';

export const Select = React.forwardRef<HTMLSelectElement, React.SelectHTMLAttributes<HTMLSelectElement>>(({ className, ...props }, ref) => (
  <div className="relative w-full">
    <select ref={ref} className={cn("flex h-12 w-full appearance-none rounded-xl border border-[#d2d2d7] bg-white px-4 py-2 text-base text-[#1d1d1f] focus:outline-none focus:ring-4 focus:border-[#0066cc] focus:ring-[#0066cc]/20 disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer", className)} {...props} />
    <svg className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#86868b] pointer-events-none" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
  </div>
));
/** @alias Select */ export const DiySelect = Select;
