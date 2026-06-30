import React from 'react';
import { cn } from '../../lib/utils';

export const DiyNotificationItem = ({ title, message, time, unread = false }: any) => (
  <div className={cn("p-4 hover:bg-[#f5f5f7] transition-colors cursor-pointer relative", unread && "bg-[#0066cc]/5")}>
    {unread && <div className="absolute top-4 left-2 w-2 h-2 bg-[#0066cc] rounded-full shadow-sm"></div>}
    <h5 className="font-medium text-sm text-[#1d1d1f] mb-1 pl-3">{title}</h5>
    <p className="text-xs text-[#86868b] line-clamp-2 pl-3 leading-relaxed">{message}</p>
    <p className="text-[10px] text-[#86868b] mt-2 pl-3 font-semibold uppercase tracking-widest">{time}</p>
  </div>
);
