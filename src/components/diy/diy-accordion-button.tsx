import React from 'react';
import { cn } from '../../lib/utils';

export const DiyAccordionButton = React.forwardRef<HTMLButtonElement, React.ButtonHTMLAttributes<HTMLButtonElement>>(({ className, ...props }, ref) => <button ref={ref} className={cn("flex flex-1 items-center justify-between py-6 font-medium transition-all hover:text-[#0066cc]", className)} {...props} />);