import React from 'react';
import { cn } from '../../lib/utils';

export const DiyAccordionHeader = React.forwardRef<HTMLHeadingElement, React.HTMLAttributes<HTMLHeadingElement>>(({ className, ...props }, ref) => <h3 ref={ref} className={cn("flex", className)} {...props} />);