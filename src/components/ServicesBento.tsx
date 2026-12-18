import React, { useState } from 'react';
import { SERVICES_CATALOG, type ServiceCatalogItem } from '../data/servicesCatalog';
import { useSwipeIndex } from '../hooks/useSwipeIndex';
import SectionHeader from './SectionHeader';
import ServiceCatalogModal from './ServiceCatalogModal';
import SwipeHint from './SwipeHint';
import SwipeIndicator from './SwipeIndicator';

interface ServicesBentoProps {
  onOpenBookingWithCategory: (category: string) => void;
}

export default function ServicesBento({ onOpenBookingWithCategory }: ServicesBentoProps) {
  const [selectedService, setSelectedService] = useState<ServiceCatalogItem | null>(null);
  const { scrollIdx, handleScroll } = useSwipeIndex(SERVICES_CATALOG.length);

  return (
    <section className="py-20 bg-slate-50 border-b border-gray-100" id="services">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader
          align="left"
          eyebrow="INDUSTRIAL & COMMERCIAL CATALOGUE"
          title="Comprehensive HVAC Solutions"
          description="We deliver highly robust, compliant thermal execution. Every service layout is drafted by ISHRAE certified engineers utilizing high-integrity parts from TATA Voltas and Daikin networks."
          eyebrowClassName="text-[#1960a3]"
        />

        <SwipeHint label="Swipe to explore services catalog" />
        <div
          onScroll={handleScroll}
          className="flex overflow-x-auto pb-4 gap-6 snap-x snap-mandatory -mx-6 px-6 md:mx-0 md:px-0 md:grid md:grid-cols-2 md:gap-8"
        >
          {SERVICES_CATALOG.map((srv) => (
            <div
              key={srv.id}
              className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-2xl hover:border-sky-300 transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between group min-w-[240px] w-[82vw] md:w-auto shrink-0 snap-center md:shrink"
            >
              <div className="relative h-48 overflow-hidden bg-slate-100 border-b border-slate-100 shrink-0">
                <img
                  src={srv.image}
                  alt={srv.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 pointer-events-none"
                />
                <span className="absolute top-3 left-3 bg-[#002045]/90 text-[9px] font-mono font-bold tracking-wider text-sky-300 py-1 px-2.5 rounded border border-sky-400/20 uppercase z-10">
                  {srv.cfmRate}
                </span>
              </div>

              <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <h3 className="text-lg font-black text-[#002045] tracking-tight group-hover:text-[#1960a3] transition-colors">
                    {srv.title}
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed min-h-[48px]">{srv.desc}</p>
                </div>

                <div className="space-y-1.5 pt-2 border-t border-slate-100">
                  {srv.benefits.map((b, bIdx) => (
                    <div
                      key={bIdx}
                      className="flex gap-2 items-start text-[10.5px] text-slate-600 leading-snug"
                    >
                      <span className="text-emerald-500 font-bold shrink-0">✓</span>
                      <span>{b}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-4 flex gap-2">
                  <button
                    onClick={() => setSelectedService(srv)}
                    className="flex-1 py-3 text-center border border-slate-300 rounded-xl hover:bg-slate-50 text-slate-600 font-bold text-[11px] transition-all cursor-pointer"
                    id={`learn-more-${srv.id}`}
                  >
                    Learn Specs
                  </button>
                  <button
                    onClick={() => onOpenBookingWithCategory(srv.title)}
                    className="flex-1 py-3 text-center bg-[#002045] text-white rounded-xl hover:bg-slate-800 font-extrabold text-[11px] transition-all cursor-pointer shadow-md shadow-[#002045]/15 uppercase tracking-wide border-2 border-transparent"
                    id={`inquire-${srv.id}`}
                  >
                    Request Quote
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <SwipeIndicator
          count={SERVICES_CATALOG.length}
          activeIndex={scrollIdx}
          label="to browse systems"
        />
      </div>

      <ServiceCatalogModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
        onRequestSurvey={onOpenBookingWithCategory}
      />
    </section>
  );
}
