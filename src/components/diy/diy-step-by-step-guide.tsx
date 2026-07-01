import React from 'react';
import { cn } from '../../lib/utils';

export interface DiyStep {
  title: string;
  description?: string;
  content?: React.ReactNode;
}

export interface DiyStepByStepGuideProps extends React.HTMLAttributes<HTMLOListElement> {
  steps?: DiyStep[];
  variant?: 'numbered' | 'dots';
}

export const DiyStepByStepGuide = React.forwardRef<HTMLOListElement, DiyStepByStepGuideProps>(
  ({ className, steps = [], variant = 'numbered', ...props }, ref) => (
    <ol ref={ref} className={cn('flex flex-col gap-6', className)} {...props}>
      {steps.map((step, i) => (
        <li key={i} className="flex gap-4">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-600 text-sm font-semibold text-white">
            {variant === 'numbered' ? i + 1 : '•'}
          </div>
          <div className="flex flex-col gap-1 pt-1">
            <h3 className="text-sm font-semibold text-gray-900">{step.title}</h3>
            {step.description && <p className="text-sm text-gray-500">{step.description}</p>}
            {step.content && <div className="mt-2">{step.content}</div>}
          </div>
        </li>
      ))}
    </ol>
  )
);
DiyStepByStepGuide.displayName = 'DiyStepByStepGuide';
