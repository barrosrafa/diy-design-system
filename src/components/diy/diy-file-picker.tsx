import React from 'react';
import { cn } from '../../lib/utils';

export const DiyFilePicker = ({ className }: any) => (
  <div className={cn("w-full border-2 border-dashed border-[#d2d2d7] rounded-3xl p-10 flex flex-col items-center justify-center text-center bg-[#f5f5f7]/50 hover:bg-[#f5f5f7] transition-colors cursor-pointer group", className)}>
    <div className="w-14 h-14 bg-white rounded-full shadow-sm flex items-center justify-center mb-4 text-[#0066cc] group-hover:scale-110 transition-transform">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
    </div>
    <h4 className="font-semibold text-lg text-[#1d1d1f]">Click to upload or drag and drop</h4>
    <p className="text-sm text-[#86868b] mt-1 font-medium">SVG, PNG, JPG or GIF (max. 800x400px)</p>
  </div>
);
