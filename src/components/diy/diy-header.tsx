import React from 'react';
import { cn } from '../../lib/utils';
import { DiyContainer } from './diy-container';

export function DiyHeader({ className }: React.HTMLAttributes<HTMLElement>) {
  return (
    <header className={cn("sticky top-0 z-50 w-full border-b border-white/10 bg-white/70 backdrop-blur-md transition-colors", className)}>
      <DiyContainer>
        <div className="flex h-12 items-center justify-between text-xs font-medium">
          <a href="#" className="text-[#1d1d1f] hover:opacity-70 transition-opacity font-bold tracking-tight text-lg">
            DIY
          </a>
          <nav className="hidden md:flex gap-8">
            {['Store', 'Mac', 'iPad', 'iPhone', 'Compare', 'Accessories', 'Support'].map((item) => (
              <a key={item} href="#" className="text-[#1d1d1f]/80 hover:text-[#1d1d1f] transition-colors">
                {item}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-4">
             <a href="#" className="text-[#1d1d1f] hover:opacity-70 transition-opacity">
                <svg viewBox="0 0 15 15" className="h-4 w-4 fill-current" xmlns="http://www.w3.org/2000/svg"><path d="M14.5 13.5l-3.8-3.8c.8-1.1 1.3-2.4 1.3-3.7 0-3.3-2.7-6-6-6S0 2.7 0 6s2.7 6 6 6c1.3 0 2.6-.5 3.7-1.3l3.8 3.8 1-1zM6 10.5c-2.5 0-4.5-2-4.5-4.5S3.5 1.5 6 1.5 10.5 3.5 10.5 6 8.5 10.5 6 10.5z"/></svg>
             </a>
             <a href="#" className="text-[#1d1d1f] hover:opacity-70 transition-opacity">
                <svg viewBox="0 0 14 16" className="h-4 w-4 fill-current" xmlns="http://www.w3.org/2000/svg"><path d="M12.5 4h-2V3c0-1.7-1.3-3-3-3s-3 1.3-3 3v1h-2C1.7 4 1 4.7 1 5.5v9C1 15.3 1.7 16 2.5 16h10c.8 0 1.5-.7 1.5-1.5v-9c0-.8-.7-1.5-1.5-1.5zM5.5 3c0-1.1.9-2 2-2s2 .9 2 2v1h-4V3zM13 14.5c0 .3-.2.5-.5.5h-10c-.3 0-.5-.2-.5-.5v-9c0-.3.2-.5.5-.5h10c.3 0 .5.2.5.5v9z"/></svg>
             </a>
          </div>
        </div>
      </DiyContainer>
    </header>
  );
}
