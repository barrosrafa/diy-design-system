import React, { useState } from 'react';
import { cn } from '../../lib/utils';

export interface DiyTooltipProps {
  label: string;
  placement?: 'top' | 'bottom' | 'left' | 'right';
  children: React.ReactElement;
  delay?: number;
}

const placementClasses = {
  top:    'bottom-full left-1/2 -translate-x-1/2 mb-2',
  bottom: 'top-full left-1/2 -translate-x-1/2 mt-2',
  left:   'right-full top-1/2 -translate-y-1/2 mr-2',
  right:  'left-full top-1/2 -translate-y-1/2 ml-2',
} as const;

export const DiyTooltip: React.FC<DiyTooltipProps> = ({ label, placement = 'top', children, delay = 200 }) => {
  const [visible, setVisible] = useState(false);
  let timer: ReturnType<typeof setTimeout>;
  const show = () => { timer = setTimeout(() => setVisible(true), delay); };
  const hide = () => { clearTimeout(timer); setVisible(false); };
  return (
    <span className="relative inline-flex" onMouseEnter={show} onMouseLeave={hide} onFocus={show} onBlur={hide}>
      {children}
      {visible && (
        <span role="tooltip" className={cn('pointer-events-none absolute z-50 whitespace-nowrap rounded-md bg-gray-900 px-2 py-1 text-xs text-white shadow-md', placementClasses[placement])}>
          {label}
        </span>
      )}
    </span>
  );
};
DiyTooltip.displayName = 'DiyTooltip';
