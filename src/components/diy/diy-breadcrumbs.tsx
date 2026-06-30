import React from 'react';
import { cn } from '../../lib/utils';

export const DiyBreadcrumbs = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ className, ...props }, ref) => <nav ref={ref} className={cn("flex items-center text-xs font-medium text-[#86868b] space-x-2", className)} {...props} />);