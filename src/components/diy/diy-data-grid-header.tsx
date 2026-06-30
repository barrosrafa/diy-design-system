import React from 'react';
import { cn } from '../../lib/utils';

export const DiyDataGridHeader = ({ children, className }: any) => <thead className={cn("bg-[#f5f5f7] border-b border-[#d2d2d7]", className)}>{children}</thead>;