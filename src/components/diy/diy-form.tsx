import React from 'react';
import { cn } from '../../lib/utils';

export const DiyForm = React.forwardRef<HTMLFormElement, React.FormHTMLAttributes<HTMLFormElement>>(({ className, ...props }, ref) => <form ref={ref} className={cn("space-y-6", className)} {...props} />);