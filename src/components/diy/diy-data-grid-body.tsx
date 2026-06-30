import React from 'react';
import { cn } from '../../lib/utils';

export const DiyDataGridBody = ({ children, className }: any) => <tbody className={cn("divide-y divide-[#d2d2d7]", className)}>{children}</tbody>;