import React from 'react';
import { cn } from '../../lib/utils';

export const DiyKpiGrid = ({ children }: { children: React.ReactNode }) => <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">{children}</div>;