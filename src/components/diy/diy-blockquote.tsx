import React from 'react';
import { cn } from '../../lib/utils';

export const DiyBlockquote = React.forwardRef<HTMLQuoteElement, React.QuoteHTMLAttributes<HTMLQuoteElement>>(({ className, children, ...props }, ref) => <blockquote ref={ref} className={cn("border-l-4 border-[#1d1d1f] pl-6 py-2 text-xl font-medium italic text-[#1d1d1f]", className)} {...props}>{children}</blockquote>);