import React from 'react';
import { cn } from '../../lib/utils';

export const DiyApiReferenceTable = ({ data, className }: any) => (
  <div className={cn("w-full overflow-x-auto border border-[#d2d2d7] rounded-2xl bg-white", className)}>
    <table className="w-full text-left border-collapse text-sm">
      <thead className="bg-[#f5f5f7]">
        <tr>
          <th className="py-3 px-4 font-semibold text-[#1d1d1f]">Property</th>
          <th className="py-3 px-4 font-semibold text-[#1d1d1f]">Type</th>
          <th className="py-3 px-4 font-semibold text-[#1d1d1f]">Description</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-[#d2d2d7]">
        {data.map((row: any, i: number) => (
          <tr key={i}>
            <td className="py-3 px-4 font-mono font-semibold text-[#0066cc]">{row.property}</td>
            <td className="py-3 px-4 font-mono text-[#86868b]">{row.type}</td>
            <td className="py-3 px-4 text-[#1d1d1f]">{row.description}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);
