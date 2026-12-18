import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { INDUSTRIES_DATA } from '../data/industries';
import { useSwipeIndex } from '../hooks/useSwipeIndex';
import SectionHeader from './SectionHeader';
import SwipeHint from './SwipeHint';
import SwipeIndicator from './SwipeIndicator';
import IndustryDossierModal from './IndustryDossierModal';

interface IndustriesServedProps {
  onTriggerSurveyWithIndustry: (industry: string) => void;
}

export default function IndustriesServed({ onTriggerSurveyWithIndustry }: IndustriesServedProps) {
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const { scrollIdx, handleScroll } = useSwipeIndex(INDUSTRIES_DATA.length);
  const current = selectedIdx !== null ? INDUSTRIES_DATA[selectedIdx] : null;

  return (
    <section className="py-20 bg-[#f8fafc] border-b border-slate-200" id="industries">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader
          eyebrow="Facilities Engineered"
          title="Industries We Serve"
          description="Large clients need to know whether an engineering contractor has real experience in their specific sector. Select an industry to review our dedicated engineering dossier."
          eyebrowClassName="bg-amber-100 text-[#002045] border border-amber-200"
          titleClassName="font-black text-[#002045]"
        />

        <SwipeHint label="Swipe to explore industries" />
        <div
          onScroll={handleScroll}
          className="flex overflow-x-auto pb-4 gap-6 snap-x snap-mandatory -mx-6 px-6 md:mx-0 md:px-0 md:grid md:grid-cols-2 md:gap-6"
        >
          {INDUSTRIES_DATA.map((ind, idx) => {
            const IconComp = ind.icon;

            return (
              <button
                key={ind.id}
                onClick={() => setSelectedIdx(idx)}
                className="p-6 rounded-2xl border border-slate-200 bg-white text-left transition-all duration-300 relative overflow-hidden flex flex-col justify-between group cursor-pointer hover:border-sky-300 hover:shadow-2xl hover:-translate-y-1.5 min-w-[240px] w-[82vw] md:w-auto shrink-0 snap-center md:shrink"
              >
                <div
                  className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${ind.color} opacity-[0.02] group-hover:opacity-[0.06] blur-2xl transition-opacity pointer-events-none`}
                />

                <div className="space-y-4 w-full">
                  <div className="flex justify-between items-center">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-[#1960a3]/10 text-[#1960a3] group-hover:bg-[#1960a3] group-hover:text-white transition-all duration-300">
                      <IconComp className="w-5 h-5" />
                    </div>
                    <span className="text-2xl select-none bg-slate-50 p-1.5 rounded-lg border border-slate-100 group-hover:scale-110 transition-transform">
                      {ind.emoji}
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    <h3 className="font-sans font-black text-base text-[#002045] tracking-tight group-hover:text-[#1960a3] transition-colors">
                      {ind.title}
                    </h3>
                    <p className="text-xs text-slate-500 leading-relaxed line-clamp-3">
                      {ind.challengesSolved}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 pt-4 border-t border-dashed border-slate-100 text-[11px] font-extrabold mt-6 w-full text-[#1960a3]">
                  <span>Analyze Case Studies &amp; Specs</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </div>
              </button>
            );
          })}
        </div>

        <SwipeIndicator
          count={INDUSTRIES_DATA.length}
          activeIndex={scrollIdx}
          label="to explore industries"
        />

        <IndustryDossierModal
          industry={current}
          onClose={() => setSelectedIdx(null)}
          onRequestScope={onTriggerSurveyWithIndustry}
        />
      </div>
    </section>
  );
}
