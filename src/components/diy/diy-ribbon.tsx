import React from 'react';
import { cn } from '../../lib/utils';

export const DiyRibbon = ({ text }: { text: string }) => <div className="absolute top-4 -right-8 bg-[#ff3b30] text-white text-xs font-bold tracking-widest uppercase px-10 py-1 rotate-45 shadow-sm">{text}</div>;