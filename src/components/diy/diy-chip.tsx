import React from 'react';
import { cn } from '../../lib/utils';
import { X } from 'lucide-react';

export interface DiyChipProps extends React.HTMLAttributes<HTMLDivElement> {
  onRemove?: () => void;
  icon?: React.ReactNode;
}

export const DiyChip = React.forwardRef<HTMLDivElement, DiyChipProps>(
  ({ className, onRemove, icon, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "inline-flex items-center gap-1.5 rounded-full bg-gray-100 px-3 py-1 text-sm font-medium text-gray-900 transition-colors hover:bg-gray-200",
          className
        )}
        {...props}
      >
        {icon && <span className="flex items-center justify-center">{icon}</span>}
        <span>{children}</span>
        {onRemove && (
          <button
            type="button"
            onClick={onRemove}
            className="ml-1 inline-flex h-4 w-4 items-center justify-center rounded-full text-gray-500 hover:bg-gray-300 hover:text-gray-900 focus:outline-none focus:ring-2 focus:ring-gray-400"
          >
            <X size={12} />
            <span className="sr-only">Remove</span>
          </button>
        )}
      </div>
    );
  }
);
DiyChip.displayName = "DiyChip";
