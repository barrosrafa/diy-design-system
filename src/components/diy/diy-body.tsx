import React from 'react';
import { cn } from '../../lib/utils';
import { DiyText } from './diy-text';

export const DiyBody = React.forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLParagraphElement>>(({ className, ...props }, ref) => <DiyText ref={ref} className={cn("text-lg", className)} {...props} />);