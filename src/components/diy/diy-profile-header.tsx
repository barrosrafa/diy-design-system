import React from 'react';
import { cn } from '../../lib/utils';
import { DiyButton } from './diy-button';

export const DiyProfileHeader = () => <div className="flex flex-col md:flex-row gap-8 items-center md:items-start text-center md:text-left"><div className="w-32 h-32 rounded-full bg-[#f5f5f7] border-4 border-white shadow-lg shrink-0"></div><div className="pt-2"><h1 className="text-4xl font-semibold tracking-tight">Jane Doe</h1><p className="text-xl text-[#86868b] mt-1">Senior Designer at DIY</p><div className="flex gap-3 mt-4 justify-center md:justify-start"><DiyButton>Follow</DiyButton><DiyButton variant="secondary">Message</DiyButton></div></div></div>;