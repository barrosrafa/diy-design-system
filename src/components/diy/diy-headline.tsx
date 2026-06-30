import React from 'react';
import { cn } from '../../lib/utils';
import { DiyHeading } from './diy-heading';

export const DiyHeadline = React.forwardRef<HTMLHeadingElement, React.HTMLAttributes<HTMLHeadingElement>>(({ className, ...props }, ref) => <DiyHeading ref={ref} as="h3" className={className} {...props} />);