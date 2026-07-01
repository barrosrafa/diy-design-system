import React from 'react';
import { cn } from '../../lib/utils';

export interface DiySliderProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string;
  showValue?: boolean;
}

export const DiySlider = React.forwardRef<HTMLInputElement, DiySliderProps>(
  ({ className, label, showValue = false, ...props }, ref) => (
    <div className="flex flex-col gap-1 w-full">
      {label && <label className="text-sm font-medium text-gray-700">{label}</label>}
      <div className="flex items-center gap-3">
        <input
          ref={ref}
          type="range"
          className={cn('w-full h-2 rounded-lg appearance-none cursor-pointer accent-blue-600 bg-gray-200', className)}
          {...props}
        />
        {showValue && <span className="text-sm tabular-nums text-gray-700 min-w-[3ch] text-right">{props.value ?? props.defaultValue}</span>}
      </div>
    </div>
  )
);
DiySlider.displayName = 'DiySlider';
