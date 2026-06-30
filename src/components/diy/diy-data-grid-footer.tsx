import React from 'react';
import { cn } from '../../lib/utils';

export const DiyDataGridFooter = ({ children, className }: any) => <tfoot className={cn("bg-[#f5f5f7] border-t border-[#d2d2d7]", className)}>{children}</tfoot>;
