import React from 'react';
import { cn } from '../../lib/utils';

export interface DiySwitchProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'onChange'> {
  checked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  size?: 'sm' | 'md' | 'lg';
}

export const DiySwitch = React.forwardRef<HTMLButtonElement, DiySwitchProps>(
  ({ className, checked = false, onCheckedChange, size = 'md', disabled, ...props }, ref) => {
    const track = { sm: 'h-5 w-9', md: 'h-6 w-11', lg: 'h-7 w-14' };
    const thumb = { sm: 'h-3 w-3', md: 'h-4 w-4', lg: 'h-5 w-5' };
    const translate = { sm: checked ? 'translate-x-4' : 'translate-x-1', md: checked ? 'translate-x-5' : 'translate-x-1', lg: checked ? 'translate-x-7' : 'translate-x-1' };
    return (
      <button
        ref={ref}
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => onCheckedChange?.(!checked)}
        className={cn(
          'relative inline-flex shrink-0 cursor-pointer items-center rounded-full',
          'transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2',
          'focus-visible:ring-blue-600 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50',
          track[size],
          checked ? 'bg-blue-600' : 'bg-gray-200',
          className
        )}
        {...props}
      >
        <span className={cn('pointer-events-none inline-block rounded-full bg-white shadow transition-transform duration-200', thumb[size], translate[size])} />
      </button>
    );
  }
);
DiySwitch.displayName = 'DiySwitch';
