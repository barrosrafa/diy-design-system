import React from 'react';
import { cn } from '../../lib/utils';

export const DiyMenuButton = React.forwardRef<HTMLButtonElement, React.ButtonHTMLAttributes<HTMLButtonElement>>(({ className, ...props }, ref) => <button ref={ref} className={cn("inline-flex items-center justify-center rounded-xl bg-[#f5f5f7] px-4 py-2 text-sm font-medium transition-colors hover:bg-[#e8e8ed]", className)} {...props} />);