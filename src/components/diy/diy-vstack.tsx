import React from 'react';
import { cn } from '../../lib/utils';

export interface DiyVStackProps extends React.HTMLAttributes<HTMLDivElement> {
  spacing?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  align?: 'start' | 'center' | 'end' | 'stretch';
}

const spacing = { xs: 'gap-1', sm: 'gap-2', md: 'gap-4', lg: 'gap-6', xl: 'gap-8' } as const;
const align   = { start: 'items-start', center: 'items-center', end: 'items-end', stretch: 'items-stretch' } as const;

export const DiyVStack = React.forwardRef<HTMLDivElement, DiyVStackProps>(
  ({ className, spacing: s = 'md', align: a = 'stretch', ...props }, ref) => (
    <div ref={ref} className={cn('flex flex-col', spacing[s], align[a], className)} {...props} />
  )
);
DiyVStack.displayName = 'DiyVStack';
