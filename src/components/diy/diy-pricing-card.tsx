import React from 'react';
import { cn } from '../../lib/utils';
import { DiyButton } from './diy-button';
import { DiySelect } from './diy-select';

export const DiyPricingCard = ({ title, price, features, isPopular }: { title: string, price: string, features: string[], isPopular?: boolean }) => (
  <div className={cn("p-8 rounded-3xl flex flex-col relative border", isPopular ? "bg-[#1d1d1f] text-white border-transparent" : "bg-white border-[#d2d2d7]")}>
    {isPopular && <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#0066cc] text-white text-xs font-bold uppercase tracking-widest px-4 py-1 rounded-full">Most Popular</div>}
    <h3 className="text-2xl font-semibold mb-2">{title}</h3>
    <div className="text-5xl font-bold tracking-tight mb-8">{price}<span className={cn("text-lg font-normal ml-2", isPopular ? "text-white/60" : "text-[#86868b]")}>/mo</span></div>
    <ul className="space-y-4 mb-8 flex-1">
      {features.map(f => <li key={f} className="flex items-center gap-3"><span className="text-[#34c759]">✓</span> {f}</li>)}
    </ul>
    <DiyButton variant={isPopular ? "primary" : "outline"} className={cn("w-full", isPopular ? "bg-white text-[#1d1d1f] hover:bg-white/90" : "")}>DiySelect Plan</DiyButton>
  </div>
);