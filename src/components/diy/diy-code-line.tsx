import React from 'react';
import { cn } from '../../lib/utils';

export const DiyCodeLine = ({ children }: { children: React.ReactNode }) => <div className="table-row"><span className="table-cell text-[#86868b] pr-4 select-none">1</span><span className="table-cell">{children}</span></div>;