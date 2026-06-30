import React from 'react';
import { cn } from '../../lib/utils';

export const DiyBox = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ className, ...props }, ref) => <div ref={ref} className={className} {...props} />);