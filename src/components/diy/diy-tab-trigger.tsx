import React from 'react';
import { cn } from '../../lib/utils';
import { useDiyTabs } from './diy-tabs';

export interface DiyTabTriggerProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  value: string;
}

export const DiyTabTrigger = React.forwardRef<HTMLButtonElement, DiyTabTriggerProps>(
  ({ value, className, children, ...props }, ref) => {
    const { active, setActive } = useDiyTabs();
    const isActive = active === value;
    return (
      <button
        ref={ref}
        role="tab"
        type="button"
        aria-selected={isActive}
        onClick={() => setActive(value)}
        className={cn(
          'inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 py-1.5 text-sm font-medium',
          'transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600',
          'disabled:pointer-events-none disabled:opacity-50',
          isActive ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-600 hover:text-gray-900',
          className
        )}
        {...props}
      >
        {children}
      </button>
    );
  }
);
DiyTabTrigger.displayName = 'DiyTabTrigger';
