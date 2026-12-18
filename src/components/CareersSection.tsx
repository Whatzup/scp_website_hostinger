import React, { useState } from 'react';
import { CAREER_OPPORTUNITIES, type CareerOpportunity } from '../data';
import { useSwipeIndex } from '../hooks/useSwipeIndex';
import CareerApplicationModal from './CareerApplicationModal';
import SectionHeader from './SectionHeader';
import SwipeHint from './SwipeHint';
import SwipeIndicator from './SwipeIndicator';

export default function CareersSection() {
  const [selectedRole, setSelectedRole] = useState<CareerOpportunity | null>(null);
  const { scrollIdx, handleScroll } = useSwipeIndex(CAREER_OPPORTUNITIES.length);

  return (
    <section
      className="py-20 bg-[#00132c] border-b border-[#000a18] text-white relative"
      id="careers-section"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_-10%,#002522,transparent_60%)] pointer-events-none opacity-30" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <SectionHeader
          eyebrow="ACCREDITED HR OPERATIONS"
          title="Careers in Thermal Infrastructure"
          description="Join Northern India's specialized mechanical design, VRV commissioning, and chiller maintenance engineering teams."
          eyebrowClassName="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
          titleClassName="text-white"
          descriptionClassName="text-slate-400"
          barClassName="bg-emerald-400"
        />

        <SwipeHint label="Swipe to check open vacancies" align="center" />
        <div
          onScroll={handleScroll}
          className="flex overflow-x-auto pb-4 gap-6 snap-x snap-mandatory -mx-6 px-6 md:mx-0 md:px-0 md:grid md:grid-cols-2 lg:grid-cols-4 md:gap-6"
        >
          {CAREER_OPPORTUNITIES.map((job) => (
            <div
              key={job.id}
              className="bg-[#000a18] border border-[#001c3d] p-6 rounded-2xl flex flex-col justify-between hover:border-emerald-500/20 transition-all group shadow-sm hover:shadow-xl min-w-[240px] w-[82vw] md:w-auto shrink-0 snap-center md:shrink"
            >
              <div className="space-y-4">
                <div className="flex justify-between items-center bg-[#00132c]/65 p-2.5 rounded-xl border border-[#001c3d]/40">
                  <span className="text-[10px] font-bold font-mono tracking-wider text-emerald-400 uppercase block">
                    {job.type}
                  </span>
                  <span className="text-[9px] bg-[#001c3d] text-slate-400 px-2 py-0.5 rounded font-mono font-bold">
                    {job.location.split(',')[0]}
                  </span>
                </div>

                <div className="space-y-1">
                  <h3 className="text-lg font-extrabold tracking-tight text-white group-hover:text-emerald-400 transition-colors leading-tight">
                    {job.title}
                  </h3>
                  <span className="text-[10.5px] text-slate-400 font-mono block">
                    Required Exp: <strong className="text-slate-200">{job.experience}</strong>
                  </span>
                </div>

                <p className="text-xs text-slate-500 leading-relaxed">{job.description}</p>
              </div>

              <div className="pt-6 border-t border-[#00132c] mt-6">
                <button
                  onClick={() => setSelectedRole(job)}
                  className="w-full py-2.5 text-center bg-[#00132c] hover:bg-[#001c3d] text-slate-200 hover:text-emerald-300 border border-[#001c3d] hover:border-emerald-500/20 rounded-xl font-bold text-xs transition-all cursor-pointer"
                  id={`apply-btn-${job.id}`}
                >
                  View Requirements &amp; Apply
                </button>
              </div>
            </div>
          ))}
        </div>

        <SwipeIndicator
          count={CAREER_OPPORTUNITIES.length}
          activeIndex={scrollIdx}
          label="to browse vacancies"
          tone="dark"
        />
      </div>

      <CareerApplicationModal role={selectedRole} onClose={() => setSelectedRole(null)} />
    </section>
  );
}
