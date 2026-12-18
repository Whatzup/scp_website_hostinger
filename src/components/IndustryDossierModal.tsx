import React from 'react';
import { ChevronRight, ShieldCheck, Zap } from 'lucide-react';
import type { IndustryItem } from '../data/industries';
import ModalShell from './ModalShell';

interface IndustryDossierModalProps {
  industry: IndustryItem | null;
  onClose: () => void;
  onRequestScope: (title: string) => void;
}

export default function IndustryDossierModal({
  industry,
  onClose,
  onRequestScope,
}: IndustryDossierModalProps) {
  return (
    <ModalShell
      isOpen={Boolean(industry)}
      onClose={onClose}
      maxWidthClass="max-w-2xl"
      backdropClassName="bg-[#001026]/85 backdrop-blur-md cursor-zoom-out"
      panelClassName="bg-[#00132c] text-white rounded-3xl border border-[#002b54] shadow-2xl"
      closeButtonClassName="border border-[#002b54] bg-[#000a18] text-slate-400 hover:text-white hover:bg-slate-800"
      closeAriaLabel="Close dossier"
      animated
    >
      {industry && (
        <>
          <div
            className={`absolute -top-32 -right-32 w-80 h-80 bg-gradient-to-br ${industry.color} opacity-20 blur-3xl pointer-events-none`}
          />
          <div className="absolute -bottom-32 -left-32 w-80 h-80 bg-gradient-to-tr from-[#1960a3]/10 to-transparent opacity-5 blur-3xl pointer-events-none" />

          <div className="relative z-10 px-6 sm:px-8 pt-6 sm:pt-8 pb-4 pr-16 border-b border-[#001c3d] shrink-0">
            <div className="flex items-center gap-4">
              <span className="text-3xl bg-[#000a18] p-2.5 rounded-xl border border-[#001c3d] shadow-lg select-none">
                {industry.emoji}
              </span>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-[10px] uppercase tracking-widest font-mono text-emerald-400 font-extrabold">
                    Engineering Dossier
                  </span>
                </div>
                <h3 className="text-lg sm:text-xl font-sans font-black text-white">
                  {industry.title} Specifications
                </h3>
              </div>
            </div>
          </div>

          <div className="relative z-10 px-6 sm:px-8 py-6 space-y-6 overflow-y-auto flex-1">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-3.5 bg-[#000a18]/70 border border-[#001c3d] rounded-xl space-y-1">
                <span className="text-[9px] text-slate-400 block font-mono font-bold">
                  RECOMMENDED COOLING PLANT
                </span>
                <span className="text-xs font-black text-sky-400 block">{industry.system}</span>
              </div>

              <div className="p-3.5 bg-[#000a18]/70 border border-[#001c3d] rounded-xl space-y-1">
                <span className="text-[9px] text-amber-400 block font-mono font-bold">
                  TYPICAL DISPLACEMENT LOAD
                </span>
                <span className="text-xs font-black text-amber-400 block font-sans">
                  {industry.typicalCapacity}
                </span>
              </div>

              <div className="p-3.5 bg-[#000a18]/70 border border-[#001c3d] rounded-xl space-y-1 sm:col-span-2">
                <span className="text-[9px] text-slate-400 block font-mono font-bold">
                  AIR PURIFICATION &amp; QUALITY COMPLIANCE
                </span>
                <span className="text-xs font-semibold text-slate-200 block">
                  {industry.airQuality}
                </span>
              </div>

              <div className="p-3.5 bg-[#000a18]/70 border border-[#001c3d] rounded-xl space-y-1 sm:col-span-2">
                <span className="text-[9px] text-teal-400 block font-mono font-bold">
                  VERIFIED DELHI NCR COMPLETED CONTRACTS
                </span>
                <span className="text-xs font-bold text-teal-300 block">
                  📍 {industry.ncrDeployments}
                </span>
              </div>
            </div>

            <div className="p-4 bg-[#001e3d]/40 rounded-xl border border-[#002b54] space-y-1.5">
              <div className="flex items-center gap-1.5 text-xs font-bold text-amber-400">
                <Zap className="w-4 h-4 text-amber-400 shrink-0" />
                <span className="font-sans uppercase text-[10px] tracking-wide">
                  Key Tech &amp; Energy Performance Metrics
                </span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed font-sans font-medium">
                {industry.keyMetric}
              </p>
            </div>

            <div className="p-4 bg-emerald-950/20 rounded-xl border border-emerald-900/40 space-y-1.5">
              <span className="text-[9px] text-emerald-400 font-mono uppercase tracking-widest font-black block">
                PREVIOUS SUCCESSFUL BENCHMARK BUILD
              </span>
              <span className="text-xs font-black block text-slate-100">
                🏆 {industry.highlightProject}
              </span>
              <p className="text-[11px] text-slate-400 leading-relaxed font-medium">
                {industry.challengesSolved}
              </p>
            </div>
          </div>

          <div className="relative z-10 px-6 sm:px-8 py-5 border-t border-[#001c3d] bg-[#000d1f] flex flex-col sm:flex-row items-center justify-between gap-4 shrink-0">
            <div className="flex items-center gap-2 text-[10px] font-mono text-slate-400 text-center sm:text-left">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>3D thermal load sizing included.</span>
            </div>
            <button
              onClick={() => {
                onRequestScope(industry.title);
                onClose();
              }}
              className="bg-[#1960a3] hover:bg-sky-500 active:scale-95 text-white font-extrabold text-xs px-6 py-3 rounded-xl transition-all w-full sm:w-auto text-center cursor-pointer shadow-lg hover:shadow-sky-500/10 flex items-center justify-center gap-1.5 uppercase tracking-wider"
            >
              <span>Request {industry.emoji} Scope</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </>
      )}
    </ModalShell>
  );
}
