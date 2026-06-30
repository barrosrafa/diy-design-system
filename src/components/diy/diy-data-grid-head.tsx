import React from 'react';
import { cn } from '../../lib/utils';

export const DiyDataGridHead = ({ children, className }: any) => <th className={cn("py-3 px-4 text-xs font-semibold text-[#86868b] uppercase tracking-widest", className)}>{children}</th>;