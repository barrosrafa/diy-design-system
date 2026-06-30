import React from 'react';
import { cn } from '../../lib/utils';
import { DiyInputProps } from './diy-input';
import { DiyTextInput } from './diy-text-input';

export const DiyNumberInput = React.forwardRef<HTMLInputElement, DiyInputProps>(({ className, ...props }, ref) => <DiyTextInput ref={ref} type="number" className={className} {...props} />);
