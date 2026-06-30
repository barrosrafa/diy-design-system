import React, { useState } from 'react';
import { cn } from '../../lib/utils';


export const DiyRatingSelect = ({ max = 5, defaultValue = 0, className }: any) => {
  const [rating, setRating] = useState(defaultValue);
  const [hover, setHover] = useState(0);
  return (
    <div className={cn("flex gap-1", className)}>
      {Array.from({ length: max }).map((_, i) => {
        const val = i + 1;
        return (
          <button
            key={i}
            className={cn("text-3xl transition-colors outline-none", val <= (hover || rating) ? "text-[#ffcc00]" : "text-[#d2d2d7]")}
            onMouseEnter={() => setHover(val)}
            onMouseLeave={() => setHover(0)}
            onClick={() => setRating(val)}
          >
            ★
          </button>
        );
      })}
    </div>
  );
};
