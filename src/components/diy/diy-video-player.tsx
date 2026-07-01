import React from 'react';
import { cn } from '../../lib/utils';

export interface DiyVideoPlayerProps extends React.VideoHTMLAttributes<HTMLVideoElement> {
  aspectRatio?: '16/9' | '4/3' | '1/1';
}

export const DiyVideoPlayer = React.forwardRef<HTMLVideoElement, DiyVideoPlayerProps>(
  ({ className, aspectRatio = '16/9', controls = true, ...props }, ref) => (
    <div className={cn('overflow-hidden rounded-lg bg-black', className)} style={{ aspectRatio }}>
      <video ref={ref} controls={controls} className="h-full w-full object-cover" {...props} />
    </div>
  )
);
DiyVideoPlayer.displayName = 'DiyVideoPlayer';
