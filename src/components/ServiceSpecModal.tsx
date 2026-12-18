import React from 'react';
import { Calculator, ShieldCheck } from 'lucide-react';
import type { ServiceDetailSpec } from '../data/serviceSpecs';
import ModalShell from './ModalShell';

interface ServiceSpecModalProps {
  spec: ServiceDetailSpec | null;
  onClose: () => void;
  onRequestBooking: (title: string) => void;
}

export default function ServiceSpecModal({
  spec,
  onClose,
  onRequestBooking,
}: ServiceSpecModalProps) {
  return (
    <ModalShell
      isOpen={Boolean(spec)}
      onClose={onClose}
      maxWidthClass="max-w-3xl"
      backdropClassName="bg-[#001026]/85 backdrop-blur-md cursor-zoom-out"
      panelClassName="bg-[#00132c] text-white rounded-3xl border border-[#002b54] shadow-2xl"
      closeButtonClassName="border border-[#002b54] bg-[#000a18] text-slate-400 hover:text-white hover:bg-slate-800"
      closeAriaLabel="Close specs dossier"
      animated
    >
      {spec && (
        <>
          <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-br from-[#1960a3]/20 to-transparent opacity-10 blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-tr from-emerald-500/10 to-transparent opacity-10 blur-3xl pointer-events-none" />

          <div className="relative px-6 sm:px-8 pt-6 sm:pt-8 pb-4 pr-16 border-b border-[#001c3d] z-10 shrink-0">
            <div className="space-y-1.5">
              <span className="text-[10px] font-mono font-bold tracking-widest bg-emerald-950 text-emerald-400 border border-emerald-900/40 px-3 py-1 rounded-full uppercase inline-block">
                {spec.badge}
              </span>
              <h3 className="text-lg sm:text-xl font-black text-white font-sans tracking-tight pt-1">
                {spec.title} Specs
              </h3>
            </div>
          </div>

          <div className="relative px-6 sm:px-8 py-6 space-y-6 overflow-y-auto flex-1 z-10">
            <p className="text-xs sm:text-sm font-sans font-medium text-slate-300 leading-relaxed bg-[#000a18]/60 border border-[#001c3d] p-4 rounded-xl border-l-4 border-l-[#1960a3]">
              &ldquo;{spec.brief}&rdquo;
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 bg-[#000a18]/40 border border-[#001c3d] rounded-xl space-y-1.5">
                <span className="text-[9px] text-slate-400 font-mono font-bold block uppercase tracking-wider">
                  ⚙️ ACTIVES MACHINERY &amp; UNITS
                </span>
                <p className="text-xs text-slate-200 leading-relaxed font-sans font-semibold">
                  {spec.machinery}
                </p>
              </div>

              <div className="p-4 bg-[#000a18]/40 border border-[#001c3d] rounded-xl space-y-1.5">
                <span className="text-[9px] text-slate-400 font-mono font-bold block uppercase tracking-wider">
                  🧊 ENGINEERING MATERIALS GAUGE
                </span>
                <p className="text-xs text-slate-200 leading-relaxed font-sans font-semibold">
                  {spec.materials}
                </p>
              </div>

              <div className="p-4 bg-[#000a18]/40 border border-[#001c3d] rounded-xl space-y-1.5">
                <span className="text-[9px] text-slate-400 font-mono font-bold block uppercase tracking-wider">
                  📏 SIZING COMPLIANCE &amp; VOLTAGE/PRESSURE CODES
                </span>
                <p className="text-xs text-sky-400 font-mono leading-relaxed font-bold">
                  {spec.standards}
                </p>
              </div>

              <div className="p-4 bg-[#000a18]/40 border border-[#001c3d] rounded-xl space-y-1.5">
                <span className="text-[9px] text-slate-400 font-mono font-bold block uppercase tracking-wider">
                  ⏱️ COMMISSIONING EXPECTED TIMELINE
                </span>
                <p className="text-xs text-slate-200 font-sans leading-relaxed font-extrabold">
                  🚀 {spec.timeline}
                </p>
              </div>

              <div className="p-4 bg-[#000a18]/40 border border-[#001c3d] rounded-xl space-y-1.5">
                <span className="text-[9px] text-slate-400 font-mono font-bold block uppercase tracking-wider">
                  🧮 THERMAL LOAD SIZING FORMULA
                </span>
                <code className="text-[10px] text-pink-400 font-bold block font-mono bg-pink-950/20 p-2 rounded border border-pink-900/30">
                  {spec.heatLoadFormula}
                </code>
              </div>

              <div className="p-4 bg-[#000a18]/40 border border-[#001c3d] rounded-xl space-y-1.5">
                <span className="text-[9px] text-slate-400 font-mono font-bold block uppercase tracking-wider">
                  📋 COMPRESSOR &amp; OEM SERVICE WARRANTY
                </span>
                <p className="text-xs text-slate-200 leading-relaxed font-sans font-semibold">
                  {spec.warranty}
                </p>
              </div>

              {spec.copperPipeThickness !== 'Non-applicable' && (
                <div className="p-4 bg-[#000a18]/40 border border-[#001c3d] rounded-xl space-y-1.5">
                  <span className="text-[9px] text-slate-400 font-mono font-bold block uppercase tracking-wider">
                    🔋 SEAMLESS COPPER WIRE THICKNESS GAUGE
                  </span>
                  <p className="text-xs text-slate-200 leading-relaxed font-sans font-semibold">
                    {spec.copperPipeThickness}
                  </p>
                </div>
              )}

              {spec.ductSteelGauge !== 'Non-applicable' && (
                <div className="p-4 bg-[#000a18]/40 border border-[#001c3d] rounded-xl space-y-1.5">
                  <span className="text-[9px] text-slate-400 font-mono font-bold block uppercase tracking-wider">
                    💨 GALVANIZED STEEL SHEET GAUGE RATING
                  </span>
                  <p className="text-xs text-slate-200 leading-relaxed font-sans font-semibold">
                    {spec.ductSteelGauge}
                  </p>
                </div>
              )}
            </div>

            <div className="bg-[#000a18]/60 p-5 rounded-2xl border border-[#001c3d] space-y-4">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#1960a3] animate-ping" />
                <h4 className="text-[10px] font-bold text-slate-300 uppercase tracking-wider font-mono">
                  Active NCR Regional Core Deployments
                </h4>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {spec.ncrDeployments.map((dep, dIdx) => (
                  <div
                    key={dIdx}
                    className="bg-[#00132c] border border-[#002b54] p-3 rounded-xl text-xs font-sans font-medium text-slate-200"
                  >
                    📍 {dep}
                  </div>
                ))}
              </div>

              <div className="pt-2 border-t border-[#001c3d]">
                <span className="text-[9px] text-[#F6AD55] font-mono font-bold block uppercase tracking-wider">
                  ⚠️ Heavy Challenges Overcome
                </span>
                <p className="text-xs text-slate-300 leading-relaxed font-sans mt-0.5">
                  {spec.challengesSolved}
                </p>
              </div>

              <div className="bg-emerald-950/20 border border-emerald-900/40 p-4 rounded-xl flex flex-col sm:flex-row justify-between items-center gap-4 mt-2">
                <div className="flex items-center gap-3">
                  <span className="text-xl">🏆</span>
                  <div>
                    <h5 className="text-[10px] font-black text-emerald-400 font-sans uppercase tracking-tight">
                      Highlight Project Build
                    </h5>
                    <p className="text-xs text-slate-200 font-semibold font-sans mt-0.5">
                      {spec.highlightProject}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => {
                    onRequestBooking(spec.title);
                    onClose();
                  }}
                  className="w-full sm:w-auto px-4 py-2 bg-[#1960a3] hover:bg-sky-500 text-white font-extrabold text-[10px] rounded-lg uppercase tracking-wider transition-all shadow-sm shrink-0 cursor-pointer text-center"
                >
                  Inspect Site
                </button>
              </div>
            </div>
          </div>

          <div className="relative px-6 sm:px-8 py-5 border-t border-[#001c3d] bg-[#000d1f] flex flex-col sm:flex-row items-center justify-between gap-4 z-10 shrink-0">
            <div className="flex items-center gap-1.5 text-[10px] font-mono text-slate-400">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Authorized Carrier Direct supply is verified valid.</span>
            </div>

            <button
              onClick={() => {
                onRequestBooking(spec.title);
                onClose();
              }}
              className="bg-[#1960a3] hover:bg-sky-500 text-white font-extrabold text-xs px-6 py-3 rounded-xl transition-all w-full sm:w-auto text-center cursor-pointer shadow-lg hover:shadow-sky-500/10 flex items-center justify-center gap-1.5 uppercase tracking-wider"
            >
              <Calculator className="w-4 h-4" />
              <span>Request Thermal Audit</span>
            </button>
          </div>
        </>
      )}
    </ModalShell>
  );
}
