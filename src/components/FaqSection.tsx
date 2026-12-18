import React, { useState } from 'react';
import { ChevronDown, ChevronRight } from 'lucide-react';
import { FAQ_ITEMS } from '../data';

type FaqCategory = 'All' | 'Services' | 'Pricing' | 'Emergency' | 'Maintenance';

const FAQ_CATEGORIES: readonly FaqCategory[] = [
  'All',
  'Services',
  'Pricing',
  'Emergency',
  'Maintenance',
];

export default function FaqSection() {
  const [openFaq, setOpenFaq] = useState<string | null>('faq-1');
  const [activeFaqCategory, setActiveFaqCategory] = useState<FaqCategory>('All');

  const filteredFaqs =
    activeFaqCategory === 'All'
      ? FAQ_ITEMS
      : FAQ_ITEMS.filter((faq) => faq.category === activeFaqCategory);

  return (
    <div className="lg:col-span-7 space-y-8">
      <div className="space-y-2">
        <span className="text-secondary font-bold tracking-widest text-[#1960a3] uppercase text-xs sm:text-sm font-sans block">
          HAVE QUESTIONS?
        </span>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-primary font-sans leading-tight">
          Frequently Asked Questions
        </h2>
        <p className="text-slate-600 text-xs sm:text-sm max-w-md leading-relaxed">
          Find answers to common questions about our cooling installation, emergency diagnostic
          calls, and MSME contracts.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {FAQ_CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveFaqCategory(cat)}
            className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
              activeFaqCategory === cat
                ? 'bg-primary text-white'
                : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {filteredFaqs.map((faq) => {
          const isOpen = openFaq === faq.id;
          return (
            <div
              key={faq.id}
              className="bg-white border border-ice-blue rounded-xl overflow-hidden shadow-sm hover:border-[#1960a3] transition-colors"
            >
              <button
                onClick={() => setOpenFaq(isOpen ? null : faq.id)}
                className="w-full text-left p-5 flex justify-between items-center gap-4 text-primary font-bold font-sans text-sm sm:text-base cursor-pointer"
              >
                <span>{faq.question}</span>
                {isOpen ? (
                  <ChevronDown className="w-5 h-5 text-slate-500 shrink-0" />
                ) : (
                  <ChevronRight className="w-5 h-5 text-slate-500 shrink-0" />
                )}
              </button>

              {isOpen && (
                <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-50 font-sans">
                  {faq.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
