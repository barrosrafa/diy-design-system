import React from 'react';
import { cn } from '../../lib/utils';

export interface DiyTimePickerProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  format?: '12h' | '24h';
}

export const DiyTimePicker = React.forwardRef<HTMLInputElement, DiyTimePickerProps>(
  ({ className, format = '24h', ...props }, ref) => {
    return (
      <input
        type="time"
        ref={ref}
        className={cn(
          "flex h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:cursor-not-allowed disabled:opacity-50 transition-colors",
          className
        )}
        {...props}
      />
    );
  }
);
DiyTimePicker.displayName = "DiyTimePicker";
