import React, { useState } from 'react';
import { cn } from '../../lib/utils';
import { X } from 'lucide-react';

export interface TourStep {
  targetId: string;
  title: string;
  content: string;
}

export interface DiyTourGuideProps {
  steps: TourStep[];
  isOpen: boolean;
  onClose: () => void;
  className?: string;
}

export const DiyTourGuide: React.FC<DiyTourGuideProps> = ({ steps, isOpen, onClose, className }) => {
  const [currentStep, setCurrentStep] = useState(0);

  if (!isOpen || steps.length === 0) return null;

  const step = steps[currentStep];
  const targetElement = document.getElementById(step.targetId);
  
  let top = 0;
  let left = 0;

  if (targetElement) {
    const rect = targetElement.getBoundingClientRect();
    top = rect.bottom + window.scrollY + 10;
    left = rect.left + window.scrollX;
  }

  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-[100] pointer-events-none">
      <div 
        className={cn("absolute pointer-events-auto bg-white rounded-lg shadow-xl border border-gray-200 p-4 w-72 transition-all duration-300", className)}
        style={{ top, left: left > 0 ? left : '50%', transform: left > 0 ? 'none' : 'translateX(-50%)' }}
      >
        <div className="flex items-start justify-between mb-2">
          <h3 className="font-semibold text-gray-900">{step.title}</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X size={16} />
          </button>
        </div>
        <p className="text-sm text-gray-600 mb-4">{step.content}</p>
        <div className="flex items-center justify-between">
          <span className="text-xs text-gray-500 font-medium">{currentStep + 1} de {steps.length}</span>
          <button
            onClick={nextStep}
            className="px-3 py-1.5 text-xs font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700"
          >
            {currentStep === steps.length - 1 ? 'Concluir' : 'Próximo'}
          </button>
        </div>
      </div>
    </div>
  );
};
DiyTourGuide.displayName = "DiyTourGuide";
