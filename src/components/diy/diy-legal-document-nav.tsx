import React from 'react';
import { cn } from '../../lib/utils';

export const DiyLegalDocumentNav = ({ documents, activeDoc, onSelect, className }: any) => (
  <nav className={cn("w-full md:w-64 shrink-0 flex flex-col space-y-1", className)}>
    {documents.map((doc: any, i: number) => (
      <button 
        key={i}
        onClick={() => onSelect?.(doc.id)}
        className={cn("w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-colors outline-none",
          activeDoc === doc.id ? "bg-[#1d1d1f] text-white shadow-sm" : "text-[#86868b] hover:bg-[#f5f5f7] hover:text-[#1d1d1f]"
        )}
      >
        {doc.title}
      </button>
    ))}
  </nav>
);
