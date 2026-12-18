import React from 'react';
import FaqSection from './FaqSection';
import ReviewsPanel from './ReviewsPanel';

export default function FAQReviews() {
  return (
    <section className="py-20 bg-slate-50 border-b border-slate-100" id="faq">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-16">
        <FaqSection />
        <ReviewsPanel />
      </div>
    </section>
  );
}
