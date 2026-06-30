import React from 'react';
import { cn } from '../../lib/utils';

export const DiyDashboardHeader = ({ title }: { title: string }) => <header className="h-16 bg-white border-b border-[#d2d2d7] flex items-center px-8 justify-between shrink-0"><h1 className="text-xl font-semibold">{title}</h1><div className="w-8 h-8 bg-[#1d1d1f] rounded-full"></div></header>;