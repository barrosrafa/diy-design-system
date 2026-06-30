import React, { useState } from 'react';
import { cn } from '../../lib/utils';


export const DiyTreeMenuItem = ({ label, children, isOpen = false }: any) => {
  const [open, setOpen] = useState(isOpen);
  return (
    <li>
      <div 
        className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-[#f5f5f7] cursor-pointer text-sm font-medium text-[#1d1d1f] select-none"
        onClick={() => setOpen(!open)}
      >
        <span className="w-4 h-4 flex items-center justify-center text-[#86868b] transition-transform">
          {children ? (open ? '▾' : '▸') : '•'}
        </span>
        {label}
      </div>
      {open && children && <ul className="pl-6 mt-1 space-y-1 border-l ml-5 border-[#e8e8ed]">{children}</ul>}
    </li>
  );
};
