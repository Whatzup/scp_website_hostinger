import React, { useState } from 'react';
import { Bolt, ShieldCheck, ArrowRight } from 'lucide-react';
import { COMPANY } from '../config/company';
import { WHY_CHOOSE_ITEMS, type WhyChooseItem } from '../data/whyChooseUs';
import { useSwipeIndex } from '../hooks/useSwipeIndex';
import SectionHeader from './SectionHeader';
import SwipeHint from './SwipeHint';
import SwipeIndicator from './SwipeIndicator';
import { CredentialDetailModal, SmartTipsModal } from './WhyChooseModals';

export default function WhyChooseUs() {
  const [showTips, setShowTips] = useState(false);
  const [selectedItem, setSelectedItem] = useState<WhyChooseItem | null>(null);
  const { scrollIdx, handleScroll } = useSwipeIndex(WHY_CHOOSE_ITEMS.length);

  return (
    <section className="py-20 bg-slate-50 border-b border-slate-200" id="why-choose-us">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader
          eyebrow="UNRECONCILED CREDENTIALS"
          title={`Why ${COMPANY.name}?`}
          description="Discover why Northern India’s top architects, luxury resort developers, and cloud computing operations trust our mechanical team."
          eyebrowClassName="bg-emerald-100 text-[#002045] border border-emerald-200"
          titleClassName="font-black text-[#002045]"
        />

        <SwipeHint label="Swipe to see our credentials" />
        <div
          onScroll={handleScroll}
          className="flex overflow-x-auto pb-4 gap-6 snap-x snap-mandatory -mx-6 px-6 md:mx-0 md:px-0 md:grid md:grid-cols-2 md:pb-0"
        >
          {WHY_CHOOSE_ITEMS.map((item) => {
            const IconComp = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setSelectedItem(item)}
                className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between hover:shadow-2xl hover:border-sky-300 transition-all duration-300 cursor-pointer group hover:-translate-y-1.5 relative overflow-hidden text-left min-w-[240px] w-[82vw] md:w-auto shrink-0 snap-center md:shrink"
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-slate-100 to-transparent -mr-6 -mt-6 rounded-full group-hover:scale-125 transition-transform" />

                <div className="space-y-4 relative z-10 w-full">
                  <div className="flex justify-between items-start">
                    <div className="w-10 h-10 rounded-xl bg-[#002045]/5 text-[#1960a3] flex items-center justify-center group-hover:bg-[#002045] group-hover:text-white transition-all duration-300">
                      <IconComp className="w-5 h-5" />
                    </div>
                    <span className="text-[9px] font-mono font-bold tracking-wider bg-emerald-50 text-emerald-700 border border-emerald-100 px-2.5 py-0.5 rounded-full uppercase">
                      {item.badge}
                    </span>
                  </div>

                  <div className="space-y-1">
                    <h3 className="font-sans font-extrabold text-sm sm:text-base text-[#002045] group-hover:text-[#1960a3] transition-colors flex items-center gap-1.5">
                      <span className="text-emerald-500 shrink-0">✅</span>
                      <span>{item.title}</span>
                    </h3>
                    <p className="text-xs text-slate-500 leading-relaxed min-h-[64px]">
                      {item.desc}
                    </p>
                  </div>
                </div>

                <div className="pt-3 mt-4 border-t border-slate-100 flex items-center justify-between text-[10px] text-slate-400 font-mono relative z-10 w-full">
                  <div className="flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                    <span>Verified Partner</span>
                  </div>
                  <span className="text-[#1960a3] font-bold group-hover:underline flex items-center gap-0.5">
                    Details{' '}
                    <ArrowRight className="w-2.5 h-2.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        <SwipeIndicator
          count={WHY_CHOOSE_ITEMS.length}
          activeIndex={scrollIdx}
          label="to explore credentials"
        />

        <div className="mt-12 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 flex flex-col sm:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-4 text-center sm:text-left flex-col sm:flex-row">
            <div className="w-12 h-12 bg-amber-50 rounded-2xl border border-amber-100 flex items-center justify-center text-amber-500 shrink-0">
              <Bolt className="w-6 h-6 animate-bounce" />
            </div>
            <div>
              <h4 className="text-sm font-black text-[#002045] font-sans">
                Looking for high energy-efficiency operation tips?
              </h4>
              <p className="text-xs text-slate-500 font-sans mt-0.5">
                Explore our guidelines, designed to help you reduce corporate electricity bills by up
                to 25%.
              </p>
            </div>
          </div>
          <button
            onClick={() => setShowTips(true)}
            className="w-full sm:w-auto bg-[#002045] hover:bg-slate-800 text-white font-extrabold text-xs px-6 py-3 rounded-xl transition-all cursor-pointer uppercase tracking-wider shadow-md text-center"
            id="open-smart-tips-btn"
          >
            Open Smart Tips Guide
          </button>
        </div>
      </div>

      <SmartTipsModal isOpen={showTips} onClose={() => setShowTips(false)} />
      <CredentialDetailModal item={selectedItem} onClose={() => setSelectedItem(null)} />
    </section>
  );
}
