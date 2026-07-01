import React from 'react';
import { cn } from '../../lib/utils';

export interface DiySliderRangeProps extends React.HTMLAttributes<HTMLDivElement> {
  min?: number;
  max?: number;
  step?: number;
  values?: [number, number];
  onValuesChange?: (values: [number, number]) => void;
}

export const DiySliderRange = React.forwardRef<HTMLDivElement, DiySliderRangeProps>(
  ({ className, min = 0, max = 100, step = 1, values = [20, 80], onValuesChange, ...props }, ref) => (
    <div ref={ref} className={cn('relative flex items-center w-full gap-2', className)} {...props}>
      <input type="range" min={min} max={max} step={step} value={values[0]}
        className="w-full h-2 rounded-lg appearance-none cursor-pointer accent-blue-600 bg-gray-200"
        onChange={(e) => onValuesChange?.([Number(e.target.value), values[1]])} />
      <input type="range" min={min} max={max} step={step} value={values[1]}
        className="w-full h-2 rounded-lg appearance-none cursor-pointer accent-blue-600 bg-gray-200"
        onChange={(e) => onValuesChange?.([values[0], Number(e.target.value)])} />
    </div>
  )
);
DiySliderRange.displayName = 'DiySliderRange';
