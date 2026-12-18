import React from 'react';
import { Award, Building, Factory, GraduationCap, ShieldCheck, Sparkles, Utensils } from 'lucide-react';
import { COMPANY } from '../../config/company';
import { DECK_PRODUCTS, DECK_PROJECT_REFS, DECK_SECTORS, DECK_STATS } from '../../data/deckContent';
import type { DeckSlide } from './deckSlideTypes';

const SECTOR_ICONS = {
  commercial: Building,
  hospitality: Utensils,
  industrial: Factory,
  institutional: GraduationCap,
} as const;

export const DECK_SLIDES_INTRO: DeckSlide[] = [
  {
    id: 1,
    title: COMPANY.shortName,
    theme: 'dark',
    category: 'Welcome Presentation',
    content: (
      <div className="text-center space-y-6 max-w-4xl mx-auto">
        <div className="flex justify-center items-center gap-3">
          <div className="w-16 h-16 rounded-full bg-[#1960a3] flex items-center justify-center font-bold text-2xl text-white shadow-md border-2 border-white/20">
            {COMPANY.initials}
          </div>
          <div className="text-left">
            <h1 className="text-2xl sm:text-5xl font-black tracking-tight leading-none text-white">
              {COMPANY.shortName.toUpperCase()}
            </h1>
            <span className="text-xs sm:text-sm font-mono text-sky-400 block mt-1.5">
              {COMPANY.websiteUrl}
            </span>
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-xl sm:text-4xl font-extrabold text-white leading-snug">
            Professional HVAC Solutions. <br className="hidden sm:inline" />
            <span className="text-sky-300">{COMPANY.tagline}</span>
          </h2>
          <p className="text-slate-300 font-medium text-xs sm:text-base">
            Sales &nbsp;|&nbsp; AC Installation &nbsp;|&nbsp; Custom Duct Sizing &nbsp;|&nbsp; SLA Engineering Handover
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3.5 pt-4">
          <span className="bg-blue-900/60 border border-sky-400/30 text-white px-5 py-2 rounded-xl text-xs sm:text-sm font-black flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-amber-400" />
            Daikin Authorized Dealer
          </span>
          <span className="bg-amber-900/40 border border-amber-500/30 text-white px-5 py-2 rounded-xl text-xs sm:text-sm font-black flex items-center gap-1.5">
            <Award className="w-4 h-4 text-amber-400" />
            Voltas Authorized Dealer
          </span>
        </div>

        <p className="text-slate-400 text-[11px] sm:text-xs font-mono pt-4">
          HQ: {COMPANY.cityRegion} &nbsp;•&nbsp; Engineering Desk: {COMPANY.phoneDisplay}
        </p>
      </div>
    ),
  },
  {
    id: 2,
    title: 'A Dependable HVAC Partner',
    theme: 'light',
    category: 'Company Snapshot',
    content: (
      <div className="space-y-6 max-w-5xl mx-auto">
        <div className="space-y-2">
          <h3 className="text-lg sm:text-2xl font-black text-[#002045]">
            Corporate Snapshot &amp; Capabilities
          </h3>
          <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
            {COMPANY.shortName} supports Commercial, Hospitality, Institutional and Industrial clients with factory-authorized AC Sales, bespoke on-site technical layout designing, structured duct installation, and robust maintenance SLAs.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-2">
          {DECK_STATS.map((st) => (
            <div key={st.desc} className={`${st.bgHex} p-4 rounded-2xl text-white shadow-md`}>
              <span className="block text-xl sm:text-3xl font-black">{st.label}</span>
              <span className={`block text-[10px] uppercase tracking-wider mt-1 ${st.subClass}`}>
                {st.desc}
              </span>
            </div>
          ))}
        </div>

        <div className="bg-slate-100 border border-slate-200 p-3.5 rounded-xl text-xs text-slate-700 flex gap-2">
          <ShieldCheck className="w-5 h-5 text-[#1960a3] shrink-0" />
          <div>
            <strong>Verified Corporate Portfolios:</strong> Deployed heavy-capacity multi-compressor plants across{' '}
            {DECK_PROJECT_REFS.slice(0, 3)
              .map((p) => p.name)
              .join(', ')}
            .
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 3,
    title: 'Complete HVAC Support',
    theme: 'light',
    category: 'We Support',
    content: (
      <div className="space-y-5 max-w-5xl mx-auto">
        <h4 className="text-sm sm:text-lg font-bold text-slate-800">
          Professional AC Sales &amp; Installation Solutions across 4 critical industries:
        </h4>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {DECK_SECTORS.map((sec) => {
            const Icon = SECTOR_ICONS[sec.id];
            return (
              <div
                key={sec.id}
                className="bg-white p-4 rounded-xl border border-slate-200 flex gap-3.5 shadow-sm"
              >
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${sec.iconBgClass}`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h5 className="font-extrabold text-sm text-[#002045]">{sec.title}</h5>
                  <p className="text-xs text-slate-500 mt-1 leading-normal">{sec.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    ),
  },
  {
    id: 4,
    title: 'On-Site Execution Showcase',
    theme: 'dark',
    category: 'Selected Project Gallery',
    content: (
      <div className="space-y-4 max-w-5xl mx-auto">
        <p className="text-slate-300 text-xs sm:text-sm">
          A partial photographic checklist of verified active installations. Click corresponding tabs in the app to inspect technical briefs.
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {DECK_PROJECT_REFS.map((proj) => (
            <div
              key={proj.name}
              className="bg-slate-900/90 p-3 rounded-xl border border-slate-800 flex flex-col justify-between"
            >
              <span className="text-xs font-black text-white uppercase">{proj.name}</span>
              <span className="text-[10px] text-sky-400 mt-1">{proj.loc}</span>
              <span className="inline-block bg-sky-950 text-sky-300 text-[9px] font-bold px-2 py-0.5 rounded-md mt-2 w-max">
                {proj.spec}
              </span>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    id: 5,
    title: 'Bespoke Engineering Product Line',
    theme: 'light',
    category: 'Product Portfolio',
    content: (
      <div className="space-y-4 max-w-5xl mx-auto">
        <h4 className="text-sm sm:text-base font-bold text-[#002045]">
          Heavy-duty cooling equipment supplied, designed, and fully maintained:
        </h4>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {DECK_PRODUCTS.map((item) => (
            <div key={item.title} className="bg-white p-3 rounded-xl border border-slate-200">
              <strong className="text-xs text-[#002045] block">{item.title}</strong>
              <p className="text-[10px] text-slate-500 mt-0.5">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    ),
  },
];
