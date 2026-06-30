import React, { useState } from 'react';
import { cn } from '../../lib/utils';


export const DiySegmentedControl = ({ options, defaultValue, onChange, className }: any) => {
  const [active, setActive] = useState(defaultValue || options[0]);
  return (
    <div className={cn("inline-flex bg-[#e8e8ed] p-1 rounded-xl", className)}>
      {options.map((opt: string) => (
        <button
          key={opt}
          onClick={() => { setActive(opt); onChange?.(opt); }}
          className={cn("px-4 py-1.5 text-sm font-medium rounded-lg transition-all", active === opt ? "bg-white text-[#1d1d1f] shadow-sm" : "text-[#86868b] hover:text-[#1d1d1f]")}
        >
          {opt}
        </button>
      ))}
    </div>
  );
};
