import React from 'react';
import { Award } from 'lucide-react';
import type { Review } from '../types';
import StarRating from './StarRating';

interface ReviewCardProps {
  review: Review;
}

export default function ReviewCard({ review }: ReviewCardProps) {
  return (
    <div className="p-4 bg-white border border-ice-blue rounded-xl space-y-3 shadow-xs hover:border-secondary transition-colors">
      <div className="flex justify-between items-start font-sans">
        <div>
          <p className="font-bold text-primary text-sm leading-none flex items-center gap-1">
            {review.name}
            {review.isCustom && (
              <span className="text-[9px] bg-indigo-50 text-[#1960a3] font-semibold px-2 py-0.5 rounded-full uppercase tracking-wider">
                User Posted
              </span>
            )}
          </p>
          <p className="text-[10px] text-slate-400 mt-1">
            Service: <span className="font-medium text-slate-500">{review.serviceType}</span>
          </p>
        </div>
        <StarRating
          value={review.rating}
          sizeClassName="w-3.5 h-3.5"
          emptyClassName="text-slate-200"
        />
      </div>

      <p className="text-slate-600 text-xs leading-relaxed font-sans italic">
        &ldquo;{review.comment}&rdquo;
      </p>

      <div className="flex justify-between items-center text-[9px] text-slate-400 font-sans pt-1 border-t border-slate-50">
        <span className="flex items-center gap-1 uppercase">
          <Award className="w-3 h-3 text-[#38B2AC] shrink-0" />
          Verified Customer
        </span>
        <span>{review.date}</span>
      </div>
    </div>
  );
}
