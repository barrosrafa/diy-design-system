import React from 'react';
import { cn } from '../../lib/utils';

export const DiyAspectRatio = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement> & { ratio?: number }>(({ className, ratio = 1, style, ...props }, ref) => (
  <div ref={ref} className={cn("relative w-full", className)} style={{ paddingBottom: `${100 / ratio}%`, ...style }} {...props}>
    <div className="absolute inset-0 w-full h-full [&>*]:w-full [&>*]:h-full [&>*]:object-cover">
      {props.children}
    </div>
  </div>
));