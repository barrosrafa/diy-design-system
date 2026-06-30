import React, { useState, useRef } from 'react';
import { cn } from '../../lib/utils';
import { UploadCloud } from 'lucide-react';

export interface DiyDropzoneProps extends React.HTMLAttributes<HTMLDivElement> {
  onFilesAdded?: (files: FileList) => void;
  accept?: string;
  multiple?: boolean;
}

export const DiyDropzone = React.forwardRef<HTMLDivElement, DiyDropzoneProps>(
  ({ className, onFilesAdded, accept, multiple = true, ...props }, ref) => {
    const [isDragActive, setIsDragActive] = useState(false);
    const inputRef = useRef<HTMLInputElement>(null);

    const handleDrag = (e: React.DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      if (e.type === 'dragenter' || e.type === 'dragover') {
        setIsDragActive(true);
      } else if (e.type === 'dragleave') {
        setIsDragActive(false);
      }
    };

    const handleDrop = (e: React.DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      setIsDragActive(false);
      if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
        onFilesAdded?.(e.dataTransfer.files);
      }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      if (e.target.files && e.target.files.length > 0) {
        onFilesAdded?.(e.target.files);
      }
    };

    return (
      <div
        ref={ref}
        className={cn(
          "relative flex flex-col items-center justify-center w-full h-48 border-2 border-dashed rounded-xl transition-colors cursor-pointer",
          isDragActive ? "border-blue-500 bg-blue-50" : "border-gray-300 bg-gray-50 hover:bg-gray-100",
          className
        )}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        onClick={() => inputRef.current?.click()}
        {...props}
      >
        <input
          ref={inputRef}
          type="file"
          className="hidden"
          accept={accept}
          multiple={multiple}
          onChange={handleChange}
        />
        <UploadCloud className={cn("w-10 h-10 mb-3", isDragActive ? "text-blue-500" : "text-gray-400")} />
        <p className="mb-1 text-sm font-medium text-gray-700">
          <span className="font-semibold text-blue-600">Clique para upload</span> ou arraste e solte
        </p>
        <p className="text-xs text-gray-500">SVG, PNG, JPG ou GIF (max. 800x400px)</p>
      </div>
    );
  }
);
DiyDropzone.displayName = "DiyDropzone";
