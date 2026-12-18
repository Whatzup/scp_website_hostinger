import React, { useState } from 'react';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import { BRANDS_SHOWCASE } from '../data';
import { useSwipeIndex } from '../hooks/useSwipeIndex';
import { DaikinLogo, DealerCertificateModal, VoltasLogo } from './DealerCertificateModal';
import SectionHeader from './SectionHeader';
import SwipeHint from './SwipeHint';
import SwipeIndicator from './SwipeIndicator';

type BrandItem = (typeof BRANDS_SHOWCASE)[number];

export default function DealerShowcase() {
  const [selectedBrand, setSelectedBrand] = useState<BrandItem | null>(null);
  const { scrollIdx, handleScroll } = useSwipeIndex(BRANDS_SHOWCASE.length);

  return (
    <section className="py-20 bg-slate-100 border-b border-gray-200" id="brands-showcase">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader
          eyebrow="AUTHORIZED DISTRIBUTION"
          title="Straight From the Source"
          description="Direct manufacturer partnerships enable us to deliver authentic HVAC systems with factory-backed warranties, better value, and complete peace of mind."
          eyebrowClassName="bg-[#1960a3]/10 text-[#1960a3] border border-[#1960a3]/20"
        />

        <SwipeHint label="Swipe to view brand certificates" align="center" />
        <div
          onScroll={handleScroll}
          className="flex overflow-x-auto pb-4 gap-6 snap-x snap-mandatory -mx-6 px-6 md:mx-0 md:px-0 md:grid md:grid-cols-2 md:gap-8 max-w-4xl mx-auto"
        >
          {BRANDS_SHOWCASE.map((brand) => (
            <button
              key={brand.id}
              onClick={() => setSelectedBrand(brand)}
              className="relative min-w-[240px] w-[82vw] md:w-auto shrink-0 snap-center md:shrink min-h-[300px] rounded-3xl overflow-hidden p-6 sm:p-8 text-left transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 group flex flex-col justify-between border border-[#001c3d]/25 cursor-pointer shadow-lg"
            >
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-105 pointer-events-none"
                style={{ backgroundImage: `url(${brand.logo})` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#000d1d] via-[#000d1d]/85 to-[#000d1d]/40 group-hover:via-[#000d1d]/90 transition-colors duration-300 pointer-events-none" />
              <div
                className={`absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500 pointer-events-none mix-blend-color ${
                  brand.id === 'daikin'
                    ? 'bg-gradient-to-tr from-sky-400 to-blue-600'
                    : 'bg-gradient-to-tr from-emerald-400 to-sky-600'
                }`}
              />

              <div className="relative flex justify-between items-start gap-4 z-10 w-full">
                <span
                  className={`text-[10px] font-mono font-black tracking-wider uppercase px-3 py-1 rounded-full shadow-sm text-white ${
                    brand.id === 'daikin'
                      ? 'bg-sky-600/90 border border-sky-500/40'
                      : 'bg-amber-600/90 border border-amber-500/40'
                  }`}
                >
                  {brand.id === 'daikin' ? 'Platinum Channel Partner' : 'TATA Enterprise Certified'}
                </span>

                <div className="flex items-center gap-1 bg-[#001227]/90 border border-slate-700 px-2.5 py-1 rounded-md text-[9px] font-mono text-slate-300">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>VERIFIED</span>
                </div>
              </div>

              <div className="relative z-10 w-full space-y-4 pt-12">
                <div className="flex items-center gap-4">
                  <div className="w-28 h-14 rounded-2xl bg-white p-2 flex items-center justify-center shadow-2xl border border-white shrink-0 transition-all duration-300 group-hover:scale-105">
                    {brand.id === 'daikin' ? <DaikinLogo /> : <VoltasLogo />}
                  </div>

                  <div className="min-w-0">
                    <h4 className="text-xl font-black text-white group-hover:text-sky-300 transition-colors tracking-tight">
                      {brand.name} Authorized
                    </h4>
                    <p className="text-[10px] text-slate-300 uppercase tracking-widest font-mono">
                      {brand.certificateNo}
                    </p>
                  </div>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed font-sans font-medium line-clamp-2 md:line-clamp-none">
                  {brand.description}
                </p>

                <div className="flex items-center justify-between gap-2 pt-2 border-t border-dashed border-slate-700/60 text-xs font-black">
                  <span className="text-slate-400 font-medium text-[10px]">
                    DIRECT COMPRESSOR WARRANTY APPLIES
                  </span>
                  <div className="flex items-center gap-1.5 text-sky-400 font-extrabold group-hover:underline">
                    <span>Inspect Credentials</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>

        <SwipeIndicator
          count={BRANDS_SHOWCASE.length}
          activeIndex={scrollIdx}
          label="to view brand info"
        />
      </div>

      <DealerCertificateModal brand={selectedBrand} onClose={() => setSelectedBrand(null)} />
    </section>
  );
}
