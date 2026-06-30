import React from 'react';
import { cn } from '../../lib/utils';
import { DiyFileIcon } from './diy-file-icon';

export const DiyFileListItem = ({ name, size }: { name: string, size: string }) => <div className="flex items-center gap-4 p-3 bg-white border border-[#d2d2d7] rounded-2xl"><DiyFileIcon type="PDF" /><div className="flex-1"><p className="font-medium text-sm">{name}</p><p className="text-xs text-[#86868b]">{size}</p></div><button className="p-2 text-[#0066cc]">↓</button></div>;