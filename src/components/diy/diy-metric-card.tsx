import React from 'react';
import { cn } from '../../lib/utils';

export const DiyMetricCard = () => (
  <div className="bg-white p-6 rounded-3xl border border-[#d2d2d7]">
    <h4 className="text-[#86868b] text-sm font-medium mb-2">Total Revenue</h4>
    <p className="text-4xl font-semibold tracking-tight">$1.2M</p>
    <p className="text-sm text-[#34c759] font-medium mt-2">↑ 12% from last month</p>
  </div>
);