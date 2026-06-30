import React from 'react';
import { cn } from '../../lib/utils';

export const DiyCommandPaletteItem = ({ children }: { children: React.ReactNode }) => <div className="px-3 py-3 rounded-xl hover:bg-[#0066cc] hover:text-white cursor-pointer transition-colors text-sm font-medium">{children}</div>;