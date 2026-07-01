import React from 'react';
import { cn } from '../../lib/utils';

export interface DiyTextAreaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  resize?: 'none' | 'vertical' | 'horizontal' | 'both';
}

export const DiyTextArea = React.forwardRef<HTMLTextAreaElement, DiyTextAreaProps>(
  ({ className, resize = 'vertical', ...props }, ref) => (
    <textarea
      ref={ref}
      className={cn(
        'flex w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm',
        'placeholder:text-gray-400 focus-visible:outline-none focus-visible:ring-2',
        'focus-visible:ring-blue-600 focus-visible:ring-offset-2',
        'disabled:cursor-not-allowed disabled:opacity-50',
        resize === 'none'       && 'resize-none',
        resize === 'vertical'   && 'resize-y',
        resize === 'horizontal' && 'resize-x',
        resize === 'both'       && 'resize',
        className
      )}
      {...props}
    />
  )
);
DiyTextArea.displayName = 'DiyTextArea';
