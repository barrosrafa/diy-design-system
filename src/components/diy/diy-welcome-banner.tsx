import React from 'react';
import { cn } from '../../lib/utils';

export interface DiyWelcomeBannerProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
}

export const DiyWelcomeBanner: React.FC<DiyWelcomeBannerProps> = ({ className, title, subtitle, action, ...props }) => (
  <div className={cn('flex flex-col gap-3 rounded-xl bg-gradient-to-r from-blue-600 to-blue-700 p-6 text-white sm:flex-row sm:items-center sm:justify-between', className)} {...props}>
    <div className="flex flex-col gap-1">
      <h2 className="text-xl font-semibold">{title}</h2>
      {subtitle && <p className="text-sm text-blue-100">{subtitle}</p>}
    </div>
    {action && <div className="shrink-0">{action}</div>}
  </div>
);
DiyWelcomeBanner.displayName = 'DiyWelcomeBanner';
