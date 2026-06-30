import React from 'react';
import { cn } from '../../lib/utils';

export const DiyPopoverTrigger = React.forwardRef<HTMLButtonElement, React.ButtonHTMLAttributes<HTMLButtonElement>>(({ className, ...props }, ref) => <button ref={ref} className={className} {...props} />);