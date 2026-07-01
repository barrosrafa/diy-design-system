import React from 'react';
import { cn } from '../../lib/utils';

export interface DiyTechSpecItemProps extends React.HTMLAttributes<HTMLDivElement> {
  label: string;
  value: React.ReactNode;
}

export const DiyTechSpecItem: React.FC<DiyTechSpecItemProps> = ({ className, label, value, ...props }) => (
  <div className={cn('flex flex-col gap-0.5 px-4 py-3 sm:flex-row sm:items-baseline sm:gap-4', className)} {...props}>
    <dt className="min-w-[140px] shrink-0 text-xs font-medium uppercase tracking-wide text-gray-500">{label}</dt>
    <dd className="text-sm text-gray-900">{value}</dd>
  </div>
);
DiyTechSpecItem.displayName = 'DiyTechSpecItem';
