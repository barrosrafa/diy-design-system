import React from 'react';
import { cn } from '../../lib/utils';
import { DiyButton } from './diy-button';

export const DiyCartItem = () => <div className="flex gap-6 py-8 border-b border-[#d2d2d7]"><div className="w-32 aspect-square bg-[#f5f5f7] rounded-2xl"></div><div className="flex-1"><h3 className="text-xl font-semibold">DIY Pro 14"</h3><p className="text-[#86868b] mt-1">Space Black</p></div><div className="text-right"><p className="text-xl font-semibold">$1,999.00</p><DiyButton variant="link" className="mt-2 text-sm text-[#0066cc]">Remove</DiyButton></div></div>;