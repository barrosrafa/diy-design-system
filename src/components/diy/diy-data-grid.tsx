import React from 'react';
import { cn } from '../../lib/utils';

export const DiyDataGrid = ({ children, className }: any) => <div className={cn("w-full overflow-x-auto border border-[#d2d2d7] rounded-2xl bg-white shadow-sm", className)}><table className="w-full text-left border-collapse">{children}</table></div>;