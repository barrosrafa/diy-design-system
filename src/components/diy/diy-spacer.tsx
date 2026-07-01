import React from 'react';

export interface DiySpacerProps {
  size?: number | string;
  axis?: 'horizontal' | 'vertical' | 'both';
}

export const DiySpacer: React.FC<DiySpacerProps> = ({ size = 1, axis = 'both' }) => {
  const style: React.CSSProperties = {
    display: 'block',
    width:  (axis === 'vertical')   ? 1    : typeof size === 'number' ? `${size * 4}px` : size,
    height: (axis === 'horizontal') ? 1    : typeof size === 'number' ? `${size * 4}px` : size,
    flexShrink: 0,
  };
  return <span aria-hidden="true" style={style} />;
};
DiySpacer.displayName = 'DiySpacer';
