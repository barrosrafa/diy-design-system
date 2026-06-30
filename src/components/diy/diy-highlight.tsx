import React from 'react';
import { cn } from '../../lib/utils';

export const DiyHighlight = ({ children, query }: { children: React.ReactNode, query: string }) => <span className="bg-yellow-200">{children}</span>;