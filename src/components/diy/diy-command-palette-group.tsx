import React from 'react';
import { cn } from '../../lib/utils';

export const DiyCommandPaletteGroup = ({ title, children }: { title: string, children: React.ReactNode }) => <div className="mb-2"><div className="px-3 py-2 text-xs font-semibold text-[#86868b] uppercase tracking-widest">{title}</div>{children}</div>;