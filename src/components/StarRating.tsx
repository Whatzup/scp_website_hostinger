import React from 'react';
import { Star } from 'lucide-react';

interface StarRatingProps {
  value: number;
  max?: number;
  sizeClassName?: string;
  emptyClassName?: string;
  onChange?: (rating: number) => void;
}

export default function StarRating({
  value,
  max = 5,
  sizeClassName = 'w-4 h-4',
  emptyClassName = 'text-slate-300',
  onChange,
}: StarRatingProps) {
  return (
    <div className={`flex ${onChange ? 'gap-1.5' : ''}`}>
      {Array.from({ length: max }).map((_, idx) => {
        const starValue = idx + 1;
        const filled = starValue <= value;
        const icon = (
          <Star
            className={`${sizeClassName} ${filled ? 'fill-amber-500 text-amber-500' : emptyClassName}`}
          />
        );

        if (!onChange) {
          return <React.Fragment key={starValue}>{icon}</React.Fragment>;
        }

        return (
          <button
            key={starValue}
            type="button"
            onClick={() => onChange(starValue)}
            aria-label={`Rate ${starValue} out of ${max}`}
            className="p-1 hover:scale-110 transition-transform cursor-pointer"
          >
            {icon}
          </button>
        );
      })}
    </div>
  );
}
