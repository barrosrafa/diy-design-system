import React, { createContext, useContext, useState } from 'react';
import { cn } from '../../lib/utils';

interface TabsCtx { active: string; setActive: (v: string) => void; }
const TabsContext = createContext<TabsCtx>({ active: '', setActive: () => {} });

export interface DiyTabsProps extends React.HTMLAttributes<HTMLDivElement> {
  defaultValue?: string;
  value?: string;
  onValueChange?: (value: string) => void;
}

export const DiyTabs = React.forwardRef<HTMLDivElement, DiyTabsProps>(
  ({ className, defaultValue = '', value, onValueChange, children, ...props }, ref) => {
    const [internal, setInternal] = useState(defaultValue);
    const active = value ?? internal;
    const setActive = (v: string) => { setInternal(v); onValueChange?.(v); };
    return (
      <TabsContext.Provider value={{ active, setActive }}>
        <div ref={ref} className={cn('flex flex-col', className)} {...props}>{children}</div>
      </TabsContext.Provider>
    );
  }
);
DiyTabs.displayName = 'DiyTabs';

export const useDiyTabs = () => useContext(TabsContext);

export interface DiyTabPanelProps extends React.HTMLAttributes<HTMLDivElement> { value: string; }

export const DiyTabPanel = React.forwardRef<HTMLDivElement, DiyTabPanelProps>(
  ({ value, className, children, ...props }, ref) => {
    const { active } = useDiyTabs();
    if (active !== value) return null;
    return <div ref={ref} role="tabpanel" className={cn('mt-4 outline-none', className)} {...props}>{children}</div>;
  }
);
DiyTabPanel.displayName = 'DiyTabPanel';
