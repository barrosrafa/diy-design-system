import React from 'react';
import { cn } from '../../lib/utils';

export const DiyCardImage = React.forwardRef<HTMLImageElement, React.ImgHTMLAttributes<HTMLImageElement>>(({ className, ...props }, ref) => <img ref={ref} className={cn("w-full h-auto object-cover rounded-t-[2.5rem]", className)} {...props} alt={props.alt || ""} />);