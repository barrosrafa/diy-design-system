import React from 'react';
import { cn } from '../../lib/utils';

export const DiyLink = React.forwardRef<HTMLAnchorElement, React.AnchorHTMLAttributes<HTMLAnchorElement>>(({ className, ...props }, ref) => <a ref={ref} className={cn("text-[#0066cc] hover:underline underline-offset-4 cursor-pointer", className)} {...props} />);