import React from 'react';
import { cn } from '../../lib/utils';

export const DiyComparisonTable = () => (
  <div className="w-full overflow-x-auto pb-4">
    <table className="w-full min-w-[600px] text-left border-collapse border border-[#d2d2d7] rounded-3xl overflow-hidden bg-white shadow-sm">
      <thead>
        <tr>
          <th className="py-6 px-6 w-1/3 border-b border-[#d2d2d7]"></th>
          <th className="py-6 px-6 font-semibold text-center text-xl bg-[#f5f5f7] border-b-4 border-[#0066cc]">Pro</th>
          <th className="py-6 px-6 font-semibold text-center text-xl border-b border-[#d2d2d7]">Max</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-[#d2d2d7]">
        <tr>
          <td className="py-5 px-6 font-medium text-[#86868b]">Processor</td>
          <td className="py-5 px-6 text-center bg-[#f5f5f7]/50 font-semibold">M4 Pro</td>
          <td className="py-5 px-6 text-center font-semibold">M4 Max</td>
        </tr>
        <tr>
          <td className="py-5 px-6 font-medium text-[#86868b]">Memory Bandwidth</td>
          <td className="py-5 px-6 text-center bg-[#f5f5f7]/50">200GB/s</td>
          <td className="py-5 px-6 text-center font-semibold text-[#0066cc]">400GB/s</td>
        </tr>
        <tr>
          <td className="py-5 px-6 font-medium text-[#86868b]">Hardware-accelerated ray tracing</td>
          <td className="py-5 px-6 text-center bg-[#f5f5f7]/50">Yes</td>
          <td className="py-5 px-6 text-center">Yes</td>
        </tr>
      </tbody>
    </table>
  </div>
);
