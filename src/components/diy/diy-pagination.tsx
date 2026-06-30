import React from 'react';
import { cn } from '../../lib/utils';

export const DiyPagination = ({ currentPage = 1, totalPages = 10, className }: any) => (
  <div className={cn("flex items-center justify-between px-4 py-3 bg-white border-t border-[#d2d2d7] sm:px-6", className)}>
    <div className="flex flex-1 justify-between sm:hidden">
      <button className="relative inline-flex items-center rounded-md border border-[#d2d2d7] bg-white px-4 py-2 text-sm font-medium text-[#1d1d1f] hover:bg-[#f5f5f7]">Previous</button>
      <button className="relative ml-3 inline-flex items-center rounded-md border border-[#d2d2d7] bg-white px-4 py-2 text-sm font-medium text-[#1d1d1f] hover:bg-[#f5f5f7]">Next</button>
    </div>
    <div className="hidden sm:flex sm:flex-1 sm:items-center sm:justify-between">
      <div>
        <p className="text-sm text-[#86868b]">
          Showing <span className="font-medium text-[#1d1d1f]">1</span> to <span className="font-medium text-[#1d1d1f]">10</span> of <span className="font-medium text-[#1d1d1f]">97</span> results
        </p>
      </div>
      <div>
        <nav className="isolate inline-flex -space-x-px rounded-md shadow-sm" aria-label="DiyPagination">
          <button className="relative inline-flex items-center rounded-l-md px-2 py-2 text-[#86868b] ring-1 ring-inset ring-[#d2d2d7] hover:bg-[#f5f5f7] focus:z-20 focus:outline-offset-0">
            <span className="sr-only">Previous</span>
            &larr;
          </button>
          <button aria-current="page" className="relative z-10 inline-flex items-center bg-[#0066cc] px-4 py-2 text-sm font-semibold text-white focus:z-20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0066cc]">1</button>
          <button className="relative inline-flex items-center px-4 py-2 text-sm font-semibold text-[#1d1d1f] ring-1 ring-inset ring-[#d2d2d7] hover:bg-[#f5f5f7] focus:z-20 focus:outline-offset-0">2</button>
          <button className="relative hidden items-center px-4 py-2 text-sm font-semibold text-[#1d1d1f] ring-1 ring-inset ring-[#d2d2d7] hover:bg-[#f5f5f7] focus:z-20 focus:outline-offset-0 md:inline-flex">3</button>
          <span className="relative inline-flex items-center px-4 py-2 text-sm font-semibold text-[#86868b] ring-1 ring-inset ring-[#d2d2d7]">...</span>
          <button className="relative hidden items-center px-4 py-2 text-sm font-semibold text-[#1d1d1f] ring-1 ring-inset ring-[#d2d2d7] hover:bg-[#f5f5f7] focus:z-20 focus:outline-offset-0 md:inline-flex">{totalPages}</button>
          <button className="relative inline-flex items-center rounded-r-md px-2 py-2 text-[#86868b] ring-1 ring-inset ring-[#d2d2d7] hover:bg-[#f5f5f7] focus:z-20 focus:outline-offset-0">
            <span className="sr-only">Next</span>
            &rarr;
          </button>
        </nav>
      </div>
    </div>
  </div>
);
