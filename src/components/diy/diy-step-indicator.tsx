import React, { createContext, useContext } from 'react';
import { cn } from '../../lib/utils';

interface StepCtx { activeStep: number; totalSteps: number; }
const StepContext = createContext<StepCtx>({ activeStep: 0, totalSteps: 0 });
export const useStepContext = () => useContext(StepContext);

export interface DiyStepIndicatorProps extends React.HTMLAttributes<HTMLDivElement> {
  activeStep?: number;
  count?: number;
}

export const DiyStepIndicator = React.forwardRef<HTMLDivElement, DiyStepIndicatorProps>(
  ({ className, activeStep = 0, count = 3, children, ...props }, ref) => (
    <StepContext.Provider value={{ activeStep, totalSteps: count }}>
      <div ref={ref} role="list" className={cn('flex items-center gap-0', className)} {...props}>
        {children}
      </div>
    </StepContext.Provider>
  )
);
DiyStepIndicator.displayName = 'DiyStepIndicator';
