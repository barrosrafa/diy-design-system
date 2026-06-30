import React from 'react';
import { cn } from '../../lib/utils';

export const DiyCodeBlock = React.forwardRef<HTMLPreElement, React.HTMLAttributes<HTMLPreElement>>(({ className, children, ...props }, ref) => <pre ref={ref} className={cn("bg-[#1d1d1f] text-white p-6 rounded-3xl overflow-x-auto font-mono text-sm leading-relaxed", className)} {...props}><code>{children}</code></pre>);