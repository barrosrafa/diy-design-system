import React from 'react';
import { cn } from '../../lib/utils';

export const DiyEnvironmentMetric = ({ label, value, description, icon, className }: any) => (
  <div className={cn("flex flex-col items-center text-center p-8 bg-[#e8f5e9] rounded-3xl", className)}>
    <div className="text-4xl mb-4 text-[#34c759]">{icon}</div>
    <div className="text-4xl font-bold tracking-tight text-[#1d1d1f] mb-2">{value}</div>
    <div className="font-semibold text-[#1d1d1f] mb-2">{label}</div>
    <div className="text-sm text-[#555]">{description}</div>
  </div>
);
