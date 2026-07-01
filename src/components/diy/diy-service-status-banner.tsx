import React from 'react';
import { cn } from '../../lib/utils';

export const ServiceStatusBanner = ({ status = 'all_clear', className }: any) => {
  const isClear = status === 'all_clear';
  return (
    <div className={cn("flex items-center gap-3 px-6 py-4 rounded-2xl text-sm font-medium border", 
      isClear ? "bg-[#34c759]/10 text-[#1d1d1f] border-[#34c759]/20" : "bg-[#ffcc00]/10 text-[#1d1d1f] border-[#ffcc00]/20", 
      className
    )}>
      <div className={cn("w-3 h-3 rounded-full shadow-sm", isClear ? "bg-[#34c759]" : "bg-[#ffcc00]")}></div>
      {isClear ? "All services are operating normally." : "Some services are experiencing issues."}
      <button className="ml-auto text-[#0066cc] hover:underline">View System Status</button>
    </div>
  );
};

/** @alias ServiceStatusBanner */ export const DiyServiceStatusBanner = ServiceStatusBanner;
