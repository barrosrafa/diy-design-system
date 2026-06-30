import React from 'react';
import { cn } from '../../lib/utils';
import { DiyButton } from './diy-button';

export const DiyHeroVideoHeader = ({ title, subtitle, className }: any) => (
  <div className={cn("relative w-full h-[80vh] bg-black overflow-hidden flex flex-col items-center justify-center text-center", className)}>
    <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/80 z-10"></div>
    <div className="z-20 flex flex-col items-center gap-4 px-4 text-white">
      <h1 className="text-5xl md:text-7xl font-semibold tracking-tight">{title}</h1>
      <p className="text-xl md:text-3xl font-medium text-white/80 max-w-2xl">{subtitle}</p>
      <div className="flex gap-4 mt-8">
        <DiyButton size="lg" className="bg-white text-black hover:bg-white/90">Buy</DiyButton>
        <DiyButton size="lg" variant="link" className="text-white hover:text-white hover:underline">Learn more &gt;</DiyButton>
      </div>
    </div>
    {/* Placeholder for actual video */}
    <div className="absolute inset-0 bg-[#1d1d1f] flex items-center justify-center opacity-50">
      <span className="text-[#86868b] font-mono">[ Video Background Placeholder ]</span>
    </div>
  </div>
);
