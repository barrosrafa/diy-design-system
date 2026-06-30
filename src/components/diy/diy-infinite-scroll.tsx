import React, { useEffect, useRef } from 'react';
import { cn } from '../../lib/utils';

export interface DiyInfiniteScrollProps extends React.HTMLAttributes<HTMLDivElement> {
  onLoadMore: () => void;
  hasMore: boolean;
  isLoading: boolean;
  loader?: React.ReactNode;
}

export const DiyInfiniteScroll = React.forwardRef<HTMLDivElement, DiyInfiniteScrollProps>(
  ({ className, onLoadMore, hasMore, isLoading, loader = <div>Carregando...</div>, children, ...props }, ref) => {
    const observerRef = useRef<IntersectionObserver | null>(null);
    const loadMoreRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
      if (isLoading || !hasMore) return;

      if (observerRef.current) observerRef.current.disconnect();

      observerRef.current = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && hasMore) {
          onLoadMore();
        }
      });

      if (loadMoreRef.current) {
        observerRef.current.observe(loadMoreRef.current);
      }

      return () => {
        if (observerRef.current) observerRef.current.disconnect();
      };
    }, [isLoading, hasMore, onLoadMore]);

    return (
      <div ref={ref} className={cn("", className)} {...props}>
        {children}
        <div ref={loadMoreRef} className="w-full flex justify-center py-4">
          {isLoading && loader}
        </div>
      </div>
    );
  }
);
DiyInfiniteScroll.displayName = "DiyInfiniteScroll";
