import React from 'react';
import { cn } from '../../lib/utils';

export const DiyFilterBar = () => <div className="flex gap-2 overflow-x-auto pb-4 hide-scrollbar"><button className="px-5 py-2 rounded-full bg-[#1d1d1f] text-white text-sm font-medium whitespace-nowrap">All Items</button><button className="px-5 py-2 rounded-full bg-[#f5f5f7] hover:bg-[#e8e8ed] text-sm font-medium whitespace-nowrap transition-colors">Electronics</button><button className="px-5 py-2 rounded-full bg-[#f5f5f7] hover:bg-[#e8e8ed] text-sm font-medium whitespace-nowrap transition-colors">Accessories</button></div>;