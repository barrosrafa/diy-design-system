import React from 'react';
import { cn } from '../../lib/utils';
import { DiyButton } from './diy-button';

export const DiyContactSupportOptions = ({ className }: any) => (
  <div className={cn("grid grid-cols-1 md:grid-cols-3 gap-6", className)}>
    <div className="bg-white p-8 border border-[#d2d2d7] rounded-3xl text-center flex flex-col items-center gap-4">
      <div className="text-4xl">💬</div>
      <h4 className="font-semibold text-lg">Message</h4>
      <p className="text-sm text-[#86868b]">Chat with an Expert.</p>
      <DiyButton variant="secondary" className="w-full mt-auto">Start chat</DiyButton>
    </div>
    <div className="bg-white p-8 border border-[#d2d2d7] rounded-3xl text-center flex flex-col items-center gap-4">
      <div className="text-4xl">📞</div>
      <h4 className="font-semibold text-lg">Call</h4>
      <p className="text-sm text-[#86868b]">Schedule a call and we'll reach out.</p>
      <DiyButton variant="secondary" className="w-full mt-auto">Schedule a call</DiyButton>
    </div>
    <div className="bg-white p-8 border border-[#d2d2d7] rounded-3xl text-center flex flex-col items-center gap-4">
      <div className="text-4xl">🏪</div>
      <h4 className="font-semibold text-lg">Bring in for Repair</h4>
      <p className="text-sm text-[#86868b]">Find an Authorized Service Provider.</p>
      <DiyButton variant="secondary" className="w-full mt-auto">Find a location</DiyButton>
    </div>
  </div>
);
