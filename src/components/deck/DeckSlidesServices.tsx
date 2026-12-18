import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { COMPANY } from '../../config/company';
import {
  DECK_ACHIEVEMENTS,
  DECK_SERVICES,
  DECK_TIMELINE_STAGES,
  DECK_WHY_PILLARS,
  DECK_WORKFLOW_STEPS,
} from '../../data/deckContent';
import type { DeckSlide } from './deckSlideTypes';

export const DECK_SLIDES_SERVICES: DeckSlide[] = [
  {
    id: 6,
    title: 'Hallmarks of Our Work',
    theme: 'dark',
    category: 'Achievements',
    content: (
      <div className="space-y-4 max-w-5xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {DECK_ACHIEVEMENTS.map((ach) => (
            <div
              key={ach.title}
              className="bg-slate-900/80 p-4 rounded-xl border border-slate-800 flex gap-3"
            >
              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <strong className="text-sm font-bold text-white block">{ach.title}</strong>
                <p className="text-xs text-slate-400 mt-1">{ach.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-[#11294a] border border-sky-500/30 p-3 rounded-xl text-center text-xs text-sky-200">
          Registered Government of India <strong>{COMPANY.enterpriseTier} (MSME)</strong>.
        </div>
      </div>
    ),
  },
  {
    id: 7,
    title: 'From Inquiry to Commissioning',
    theme: 'light',
    category: 'Working Process',
    content: (
      <div className="space-y-5 max-w-5xl mx-auto">
        <p className="text-slate-600 text-xs sm:text-sm text-center">
          Transparent, structural planning coordination at every layout stage to completely remove structural delays.
        </p>

        <div className="grid grid-cols-5 gap-3 pt-2">
          {DECK_WORKFLOW_STEPS.map((st) => (
            <div
              key={st.num}
              className="bg-white p-3 rounded-xl border border-slate-200 text-center relative"
            >
              <span className="w-7 h-7 rounded-full bg-[#1960a3] text-white flex items-center justify-center mx-auto text-xs font-black">
                {st.num}
              </span>
              <strong className="text-xs text-[#002045] block mt-2">{st.title}</strong>
              <p className="text-[9px] text-slate-400 mt-1 leading-tight">{st.desc}</p>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    id: 8,
    title: 'Commercial HVAC Solutions Catalog',
    theme: 'light',
    category: 'Our Services',
    content: (
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-5xl mx-auto">
        {DECK_SERVICES.map((srv) => (
          <div
            key={srv.num}
            className={`bg-white p-3.5 rounded-xl border border-slate-200 shadow-sm border-t-4 ${srv.borderClass}`}
          >
            <strong className="text-xs text-[#002045] block">
              {Number(srv.num)}. {srv.title}
            </strong>
            <p className="text-[10px] text-slate-500 mt-1 leading-relaxed">{srv.desc}</p>
          </div>
        ))}
      </div>
    ),
  },
  {
    id: 9,
    title: 'Clean Process. Better Outcome.',
    theme: 'light',
    category: 'Why Choose Us?',
    content: (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
        <div className="bg-white p-4 rounded-xl border border-slate-200 flex flex-col justify-between">
          <div>
            <strong className="text-[#002045] block border-b pb-2 text-sm">
              3-Stage Engineering Timeline
            </strong>
            <div className="space-y-3.5 mt-3 text-xs">
              {DECK_TIMELINE_STAGES.map((item) => (
                <p key={item.stage}>
                  <strong className={item.colorClass}>{item.stage}</strong> {item.text}
                </p>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-3 flex flex-col justify-between">
          {DECK_WHY_PILLARS.map((pillar) => (
            <div key={pillar.title} className={`p-3 rounded-xl border ${pillar.boxClass}`}>
              <strong className="text-xs text-[#002045] block">✓ {pillar.title}</strong>
              <p className="text-[10px] text-slate-600 mt-0.5">{pillar.desc}</p>
            </div>
          ))}
        </div>
      </div>
    ),
  },
];
