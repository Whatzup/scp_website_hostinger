import React, { useState, useEffect } from 'react';
import { Check, Plus } from 'lucide-react';
import { DEFAULT_REVIEWS } from '../data';
import type { Review } from '../types';
import { readStorageJson, writeStorageJson } from '../utils/safeStorage';
import ReviewCard from './ReviewCard';
import ReviewForm from './ReviewForm';
import StarRating from './StarRating';

const REVIEWS_STORAGE_KEY = 'super_cool_reviews';

export default function ReviewsPanel() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [formOpen, setFormOpen] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    const saved = readStorageJson<Review[] | null>(REVIEWS_STORAGE_KEY, null);
    if (Array.isArray(saved)) {
      setReviews(saved);
    } else {
      setReviews(DEFAULT_REVIEWS);
      writeStorageJson(REVIEWS_STORAGE_KEY, DEFAULT_REVIEWS);
    }
  }, []);

  const handleAddReview = (newReview: Review) => {
    const updated = [newReview, ...reviews];
    setReviews(updated);
    writeStorageJson(REVIEWS_STORAGE_KEY, updated);
    setFormOpen(false);
    setSuccess(true);
    setTimeout(() => setSuccess(false), 3000);
  };

  const totalReviewsCount = reviews.length;
  const averageRatingStr = (
    reviews.reduce((acc, curr) => acc + curr.rating, 0) / (totalReviewsCount || 1)
  ).toFixed(1);

  return (
    <div className="lg:col-span-5 space-y-6">
      <div className="space-y-2">
        <span className="text-secondary font-bold tracking-widest text-[#1960a3] uppercase text-xs sm:text-sm font-sans block">
          CLIENT WORDS
        </span>
        <div className="flex items-center gap-3">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-primary font-sans leading-tight">
            Kind Reviews
          </h2>
          <div className="bg-cta-accent text-primary text-xs font-extrabold px-2.5 py-0.5 rounded-full flex items-center gap-0.5 font-mono">
            ★ {averageRatingStr}
          </div>
        </div>
        <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
          Read real-world diagnostic reviews and feedback left by home and shop owners.
        </p>
      </div>

      <div className="bg-white/70 backdrop-blur border border-ice-blue rounded-2xl p-5 flex justify-between items-center shadow-sm">
        <div className="space-y-1">
          <p className="text-xs text-slate-500 font-bold uppercase tracking-wide">
            AVERAGE AUDIT RATING
          </p>
          <div className="flex items-center gap-1.5 pt-0.5">
            <span className="text-primary text-3xl font-extrabold font-mono">
              {averageRatingStr}
            </span>
            <StarRating value={Math.round(Number(averageRatingStr))} />
          </div>
          <p className="text-[11px] text-slate-400">
            Derived from {totalReviewsCount} cumulative feedbacks
          </p>
        </div>

        <button
          onClick={() => setFormOpen(!formOpen)}
          className="px-4 py-2.5 bg-primary hover:bg-slate-800 text-white font-bold text-xs rounded-lg transition-all shadow-md cursor-pointer flex items-center gap-1"
          id="add-review-toggle-btn"
        >
          <Plus className="w-4 h-4" />
          Write Review
        </button>
      </div>

      {success && (
        <div className="bg-success-teal/15 border border-[#38B2AC] text-[#38B2AC] p-3 rounded-lg text-xs font-semibold flex items-center gap-2">
          <Check className="w-4 h-4 stroke-[3px]" />
          Review added successfully! Thank you for the service feedback.
        </div>
      )}

      {formOpen && (
        <ReviewForm onSubmit={handleAddReview} onCancel={() => setFormOpen(false)} />
      )}

      <div className="space-y-4 max-h-[380px] overflow-y-auto pr-1">
        {reviews.map((review) => (
          <div key={review.id}>
            <ReviewCard review={review} />
          </div>
        ))}
      </div>
    </div>
  );
}
