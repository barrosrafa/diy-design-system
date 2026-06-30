import React from 'react';
import { cn } from '../../lib/utils';

export const DiyDataGridCell = ({ children, className }: any) => <td className={cn("py-4 px-4 text-sm text-[#1d1d1f]", className)}>{children}</td>;