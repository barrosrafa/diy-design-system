import React from 'react';
import { cn } from '../../lib/utils';
import { DiyButton } from './diy-button';
import { DiyTextInput } from './diy-text-input';

export const DiyJobSearchFilter = ({ className }: any) => (
  <div className={cn("bg-[#f5f5f7] p-8 rounded-3xl flex flex-col md:flex-row gap-4 items-end", className)}>
    <div className="w-full md:w-2/5">
      <label className="block text-sm font-semibold mb-2">Keyword or Title</label>
      <DiyTextInput placeholder="e.g. Software Engineer" className="w-full bg-white" />
    </div>
    <div className="w-full md:w-2/5">
      <label className="block text-sm font-semibold mb-2">Location</label>
      <DiyTextInput placeholder="e.g. Cupertino, CA" className="w-full bg-white" />
    </div>
    <DiyButton className="w-full md:w-1/5 h-[42px] bg-[#1d1d1f]">Search</DiyButton>
  </div>
);
