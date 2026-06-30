import React from 'react';
import { cn } from '../../lib/utils';
import { DiyAvatar } from './diy-avatar';

export const DiyAvatarGroup = ({ max = 4, size = 'md', className }: any) => (
  <div className={cn("flex -space-x-3", className)}>
    <DiyAvatar src="https://i.pravatar.cc/150?img=1" className="border-2 border-white ring-2 ring-transparent hover:z-10 hover:ring-[#0066cc] transition-all cursor-pointer" />
    <DiyAvatar src="https://i.pravatar.cc/150?img=2" className="border-2 border-white ring-2 ring-transparent hover:z-10 hover:ring-[#0066cc] transition-all cursor-pointer" />
    <DiyAvatar src="https://i.pravatar.cc/150?img=3" className="border-2 border-white ring-2 ring-transparent hover:z-10 hover:ring-[#0066cc] transition-all cursor-pointer" />
    <div className="w-10 h-10 rounded-full bg-[#f5f5f7] border-2 border-white flex items-center justify-center text-xs font-semibold text-[#86868b] hover:z-10 hover:bg-[#e8e8ed] transition-all cursor-pointer shadow-sm">+{max}</div>
  </div>
);
