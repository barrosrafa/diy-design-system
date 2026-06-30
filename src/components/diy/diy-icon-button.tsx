import React from 'react';
import { cn } from '../../lib/utils';
import { DiyButtonProps } from './diy-button';
import { DiyButton } from './diy-button';

export const DiyIconButton = React.forwardRef<HTMLButtonElement, DiyButtonProps>(({ className, ...props }, ref) => <DiyButton ref={ref} size="icon" variant="ghost" className={cn("rounded-full", className)} {...props} />);