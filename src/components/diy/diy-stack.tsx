import React from 'react';
import { cn } from '../../lib/utils';

export interface DiyStackProps extends React.HTMLAttributes<HTMLDivElement> {
  spacing?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  align?: 'start' | 'center' | 'end' | 'stretch';
  wrap?: boolean;
}

const spacing = { xs: 'gap-1', sm: 'gap-2', md: 'gap-4', lg: 'gap-6', xl: 'gap-8' } as const;
const align   = { start: 'items-start', center: 'items-center', end: 'items-end', stretch: 'items-stretch' } as const;

export const DiyStack = React.forwardRef<HTMLDivElement, DiyStackProps>(
  ({ className, spacing: s = 'md', align: a = 'center', wrap = false, ...props }, ref) => (
    <div ref={ref} className={cn('flex flex-row', spacing[s], align[a], wrap && 'flex-wrap', className)} {...props} />
  )
);
DiyStack.displayName = 'DiyStack';
