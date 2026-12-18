import React from 'react';
import { CheckCircle2, Mail, Phone, ShieldCheck } from 'lucide-react';
import { COMPANY } from '../../config/company';
import { DECK_INDUSTRIES, DECK_PROJECT_REFS } from '../../data/deckContent';
import type { DeckSlide } from './deckSlideTypes';

export const DECK_SLIDES_CLOSING: DeckSlide[] = [
  {
    id: 10,
    title: 'Targeted High-Efficiency Solutions',
    theme: 'light',
    category: 'Industries Served',
    content: (
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-5xl mx-auto">
        {DECK_INDUSTRIES.map((ind) => (
          <div
            key={ind.name}
            className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-sm flex items-start gap-2.5"
          >
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 font-bold text-xs ${ind.badgeClass}`}
            >
              {ind.letter}
            </div>
            <div>
              <strong className="text-xs text-[#002045] block">{ind.name}</strong>
              <p className="text-[10px] text-slate-500 mt-0.5">{ind.use}</p>
            </div>
          </div>
        ))}
      </div>
    ),
  },
  {
    id: 11,
    title: 'On-Site Commissioning List',
    theme: 'light',
    category: 'Selected Work References',
    content: (
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 max-w-5xl mx-auto">
        {DECK_PROJECT_REFS.map((proj) => (
          <div key={proj.name} className="bg-white p-3 rounded-xl border border-slate-200">
            <strong className="text-xs text-[#002045] block font-extrabold">{proj.name}</strong>
            <span className="text-[9px] text-slate-400 block font-mono">{proj.loc}</span>
            <span className="inline-block text-[9px] bg-sky-50 text-[#1960a3] px-2 py-0.5 rounded font-black mt-2">
              {proj.spec}
            </span>
          </div>
        ))}
      </div>
    ),
  },
  {
    id: 12,
    title: 'Contact Us',
    theme: 'dark',
    category: 'SLA Support Desk',
    content: (
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-5xl mx-auto">
        <div className="space-y-4">
          <h4 className="text-xl sm:text-3xl font-extrabold text-white">
            Let us support your next HVAC project.
          </h4>
          <p className="text-slate-300 text-xs sm:text-sm">
            Reach out directly for customized thermal blueprints, CFM Sizing reviews, and certified channel quotations.
          </p>

          <div className="space-y-2.5 text-xs sm:text-sm">
            <div className="flex gap-2.5">
              <Phone className="w-4 h-4 text-[#ff7c1a] shrink-0 mt-0.5" />
              <span>
                <strong>Mob / Hotline:</strong> {COMPANY.phoneDisplay}
              </span>
            </div>
            <div className="flex gap-2.5">
              <Mail className="w-4 h-4 text-[#ff7c1a] shrink-0 mt-0.5" />
              <span>
                <strong>Email:</strong> {COMPANY.email}
              </span>
            </div>
            <div className="flex gap-2.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span>
                <strong>GST Reg No:</strong> {COMPANY.gstin}
              </span>
            </div>
          </div>
        </div>

        <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800 text-xs space-y-4">
          <div>
            <strong className="text-white block mb-1">HEAD OFFICE:</strong>
            <p className="text-slate-400 leading-normal">
              {COMPANY.deckOffices.headOfficeLine1}
              <br />
              {COMPANY.deckOffices.headOfficeLine2}
            </p>
          </div>

          <div className="border-t border-slate-800 pt-3">
            <strong className="text-white block mb-1">2ND OFFICE / CORRESPONDENCE:</strong>
            <p className="text-slate-400 leading-normal">
              {COMPANY.deckOffices.branchOfficeLine1}
              <br />
              {COMPANY.deckOffices.branchOfficeLine2}
            </p>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 13,
    title: 'Slide Deck Complete',
    theme: 'light',
    category: 'Summary',
    content: (
      <div className="text-center space-y-4 max-w-4xl mx-auto">
        <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-md">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-[#002045]">Thank You</h2>
        <p className="text-slate-600 text-xs sm:text-base max-w-lg mx-auto">
          We look forward to partnering on your commercial buildings comfort, HVAC energy balance, and air filtration.
        </p>
        <span className="inline-block bg-blue-50 text-[#1960a3] border border-blue-100 px-4 py-1 rounded-full text-xs font-mono font-bold">
          {COMPANY.shortName}  •  Authorized Daikin &amp; Voltas Channels
        </span>
      </div>
    ),
  },
];
