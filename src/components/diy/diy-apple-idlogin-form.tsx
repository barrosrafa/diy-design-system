import React from 'react';
import { cn } from '../../lib/utils';
import { DiyButton } from './diy-button';
import { DiyTextInput } from './diy-text-input';

export const DiyAppleIDLoginForm = ({ className }: any) => (
  <div className={cn("w-full max-w-md mx-auto p-12 bg-white rounded-[40px] shadow-2xl border border-black/5 text-center flex flex-col items-center", className)}>
    <div className="text-6xl mb-6 text-[#1d1d1f]"></div>
    <h2 className="text-2xl font-semibold mb-2 tracking-tight">Sign in with your Apple ID</h2>
    <p className="text-[#86868b] text-sm mb-8 font-medium">You will be signed in to Apple Services.</p>
    
    <div className="w-full mb-6">
      <DiyTextInput placeholder="Apple ID" className="w-full h-14 text-center text-lg rounded-2xl bg-[#f5f5f7] border-transparent focus:bg-white focus:border-[#0066cc]" />
    </div>
    
    <DiyButton className="w-full h-14 rounded-2xl text-lg mb-6 flex items-center justify-center gap-2 bg-[#1d1d1f] hover:bg-[#333336]">
      Continue <span className="text-xl">&rarr;</span>
    </DiyButton>
    
    <div className="flex gap-4 text-sm font-medium text-[#0066cc]">
      <a href="#" className="hover:underline">Forgot password?</a>
      <span className="text-[#d2d2d7]">|</span>
      <a href="#" className="hover:underline">Create yours now.</a>
    </div>
  </div>
);
