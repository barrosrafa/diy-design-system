import React from 'react';
import { cn } from '../../lib/utils';

export interface DiyTextProps extends React.HTMLAttributes<HTMLParagraphElement> {
  as?: React.ElementType;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  weight?: 'normal' | 'medium' | 'semibold' | 'bold';
  muted?: boolean;
}

const sizes   = { xs: 'text-xs', sm: 'text-sm', md: 'text-base', lg: 'text-lg', xl: 'text-xl' } as const;
const weights = { normal: 'font-normal', medium: 'font-medium', semibold: 'font-semibold', bold: 'font-bold' } as const;

export const DiyText = React.forwardRef<HTMLParagraphElement, DiyTextProps>(
  ({ as: Tag = 'p', className, size = 'md', weight = 'normal', muted = false, ...props }, ref) => (
    <Tag ref={ref} className={cn(sizes[size], weights[weight], muted && 'text-gray-500', className)} {...props} />
  )
);
DiyText.displayName = 'DiyText';
