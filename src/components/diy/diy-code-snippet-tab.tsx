import React, { useState } from 'react';
import { cn } from '../../lib/utils';


export const DiyCodeSnippetTab = ({ code, language = 'swift', className }: any) => {
  const [copied, setCopied] = useState(false);
  const handleCopy = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <div className={cn("w-full bg-[#1d1d1f] rounded-2xl overflow-hidden border border-white/10", className)}>
      <div className="flex justify-between items-center px-4 py-2 bg-[#2c2c2e] border-b border-white/10">
        <span className="text-xs font-mono font-medium text-[#86868b] uppercase tracking-widest">{language}</span>
        <button onClick={handleCopy} className="text-xs text-white/70 hover:text-white font-medium">
          {copied ? 'Copied!' : 'Copy'}
        </button>
      </div>
      <div className="p-4 overflow-x-auto">
        <pre className="font-mono text-sm text-white/90 leading-relaxed"><code>{code}</code></pre>
      </div>
    </div>
  );
};
