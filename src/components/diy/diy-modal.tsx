import React, { useEffect } from 'react';
import { cn } from '../../lib/utils';
import { X } from 'lucide-react';

export interface DiyModalProps extends React.HTMLAttributes<HTMLDivElement> {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
}

export const DiyModal = React.forwardRef<HTMLDivElement, DiyModalProps>(
  ({ className, isOpen, onClose, title, children, ...props }, ref) => {
    useEffect(() => {
      if (isOpen) {
        document.body.style.overflow = 'hidden';
      } else {
        document.body.style.overflow = '';
      }
      return () => {
        document.body.style.overflow = '';
      };
    }, [isOpen]);

    if (!isOpen) return null;

    return (
      <div className="fixed inset-0 z-[100] flex items-center justify-center">
        <div 
          className="fixed inset-0 bg-black/50 transition-opacity" 
          onClick={onClose} 
          aria-hidden="true" 
        />
        <div
          ref={ref}
          role="dialog"
          aria-modal="true"
          className={cn(
            "relative z-[110] w-full max-w-lg rounded-xl bg-white p-6 shadow-xl animate-in fade-in zoom-in-95",
            className
          )}
          {...props}
        >
          <div className="flex items-center justify-between mb-4">
            {title && <h2 className="text-lg font-semibold text-gray-900">{title}</h2>}
            <button
              onClick={onClose}
              className="rounded-full p-1 text-gray-500 hover:bg-gray-100 hover:text-gray-900 transition-colors"
            >
              <X size={20} />
            </button>
          </div>
          <div>{children}</div>
        </div>
      </div>
    );
  }
);
DiyModal.displayName = "DiyModal";
