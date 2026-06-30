import React from 'react';
import { cn } from '../../lib/utils';

export const DiyFileIcon = ({ type }: { type: string }) => <div className="w-10 h-12 bg-white border-2 border-[#d2d2d7] rounded-lg relative before:absolute before:top-0 before:right-0 before:border-l-8 before:border-b-8 before:border-l-transparent before:border-b-[#d2d2d7] flex items-center justify-center text-xs font-bold text-[#86868b]">{type}</div>;