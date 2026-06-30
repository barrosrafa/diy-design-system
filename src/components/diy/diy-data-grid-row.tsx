import React from 'react';
import { cn } from '../../lib/utils';

export const DiyDataGridRow = ({ children, className, isHoverable = true }: any) => <tr className={cn(isHoverable && "hover:bg-[#f5f5f7]/50 transition-colors", className)}>{children}</tr>;