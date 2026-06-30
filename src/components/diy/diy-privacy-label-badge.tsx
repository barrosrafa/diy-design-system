import React from 'react';
import { cn } from '../../lib/utils';

export const DiyPrivacyLabelBadge = ({ type, description, icon, className }: any) => (
  <div className={cn("flex items-start gap-4 p-5 border border-[#d2d2d7] rounded-2xl bg-white", className)}>
    <div className="text-3xl text-[#0066cc] shrink-0">{icon}</div>
    <div>
      <h4 className="font-semibold text-[#1d1d1f] text-sm mb-1">{type}</h4>
      <p className="text-xs text-[#86868b] leading-relaxed">{description}</p>
    </div>
  </div>
);
