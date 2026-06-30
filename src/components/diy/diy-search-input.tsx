import React from 'react';
import { cn } from '../../lib/utils';
import { DiyInputProps } from './diy-input';
import { DiyTextInput } from './diy-text-input';

export const DiySearchInput = React.forwardRef<HTMLInputElement, DiyInputProps>(({ className, ...props }, ref) => (
  <div className="relative w-full">
    <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#86868b]" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M9 3.5a5.5 5.5 0 100 11 5.5 5.5 0 000-11zM2 9a7 7 0 1112.452 4.391l3.328 3.329a.75.75 0 11-1.06 1.06l-3.329-3.328A7 7 0 012 9z" clipRule="evenodd" /></svg>
    <DiyTextInput ref={ref} type="search" className={cn("pl-11 bg-[#f5f5f7] border-transparent focus:bg-white", className)} {...props} />
  </div>
));