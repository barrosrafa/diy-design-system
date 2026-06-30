import React from 'react';
import { cn } from '../../lib/utils';

export const DiyActionListItem = React.forwardRef<HTMLButtonElement, React.ButtonHTMLAttributes<HTMLButtonElement>>(({ className, ...props }, ref) => <button ref={ref} className={cn("flex w-full items-center px-6 py-4 text-left text-sm transition-colors hover:bg-[#f5f5f7] border-b border-[#d2d2d7] last:border-0", className)} {...props} />);