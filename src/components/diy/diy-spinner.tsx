import React from 'react';
import { cn } from '../../lib/utils';

export interface DiySpinnerProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  color?: 'primary' | 'white' | 'gray';
}

const sizes  = { xs: 'h-3 w-3', sm: 'h-4 w-4', md: 'h-6 w-6', lg: 'h-8 w-8', xl: 'h-12 w-12' } as const;
const colors = { primary: 'border-blue-600', white: 'border-white', gray: 'border-gray-400' } as const;

export const DiySpinner = React.forwardRef<HTMLDivElement, DiySpinnerProps>(
  ({ className, size = 'md', color = 'primary', ...props }, ref) => (
    <div ref={ref} role="status" aria-label="Loading" className={cn('inline-flex', className)} {...props}>
      <div className={cn('animate-spin rounded-full border-2 border-t-transparent', sizes[size], colors[color])} />
      <span className="sr-only">Loading…</span>
    </div>
  )
);
DiySpinner.displayName = 'DiySpinner';
