import React from 'react';
import { useSwipeIndex } from '../hooks/useSwipeIndex';
import SwipeHint from './SwipeHint';
import SwipeIndicator from './SwipeIndicator';

interface HomeSpecsStripProps {
  onBrowseServices: () => void;
  onReviewSpecs: () => void;
  onExploreProjects: () => void;
}

export default function HomeSpecsStrip({
  onBrowseServices,
  onReviewSpecs,
  onExploreProjects,
}: HomeSpecsStripProps) {
  const cards = [
    {
      eyebrow: '01 / SOLUTIONS CATALOG',
      title: 'Compare HVAC systems & chillers specs',
      desc: 'Explore 9 separate high-capacity climate models direct from Daikin & Voltas channels.',
      cta: 'Browse Services Catalog →',
      onClick: onBrowseServices,
    },
    {
      eyebrow: '02 / TECHNICAL BLUEPRINTS',
      title: 'Inspect sheet metal and pipeline thicknesses',
      desc: 'Deep-dive into CAD specs, CFM sizing and statutory pressure validation hold levels.',
      cta: 'Review Technical Specs →',
      onClick: onReviewSpecs,
    },
    {
      eyebrow: '03 / LIVE PROJECT MAPS',
      title: 'Check live regional site coordinates and client status',
      desc: 'Evaluate previous deployments inside Gurugram Tech zones and south Delhi luxury nodes.',
      cta: 'Explore Project Map →',
      onClick: onExploreProjects,
    },
  ];

  const { scrollIdx, handleScroll } = useSwipeIndex(cards.length);

  return (
    <div className="bg-[#f8fafc] py-10 border-b border-slate-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <SwipeHint label="Swipe to explore specs" />
        <div
          onScroll={handleScroll}
          className="flex overflow-x-auto pb-4 gap-6 snap-x snap-mandatory -mx-6 px-6 md:mx-0 md:px-0 md:grid md:grid-cols-3 md:pb-0"
        >
          {cards.map((card) => (
            <div
              key={card.eyebrow}
              className="bg-white p-6 rounded-2xl border border-slate-200 flex flex-col justify-between hover:shadow-2xl hover:border-sky-300 transition-all duration-300 hover:-translate-y-1.5 min-w-[240px] w-[82vw] md:w-auto shrink-0 snap-center md:shrink"
            >
              <div className="space-y-2">
                <span className="text-xs font-mono font-bold text-[#1960a3]">{card.eyebrow}</span>
                <h4 className="text-sm font-black text-[#002045] font-sans">{card.title}</h4>
                <p className="text-xs text-slate-500 leading-normal">{card.desc}</p>
              </div>
              <button
                onClick={card.onClick}
                className="text-xs text-[#1960a3] font-extrabold hover:underline pt-4 flex items-center gap-1 cursor-pointer text-left"
              >
                {card.cta}
              </button>
            </div>
          ))}
        </div>
        <SwipeIndicator count={cards.length} activeIndex={scrollIdx} label="to browse specs" />
      </div>
    </div>
  );
}
