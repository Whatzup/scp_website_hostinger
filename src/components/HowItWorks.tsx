import React, { useState } from 'react';
import {
  ClipboardList,
  MapPin,
  Compass,
  Calculator,
  CheckCircle2,
  Truck,
  Wrench,
  Gauge,
  FileCheck,
  ShieldAlert,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { PROCESS_STEPS } from '../data';
import SectionHeader from './SectionHeader';

const STEP_ICONS: Record<string, LucideIcon> = {
  '01': ClipboardList,
  '02': MapPin,
  '03': Compass,
  '04': Calculator,
  '05': FileCheck,
  '06': Truck,
  '07': Wrench,
  '08': Gauge,
  '09': CheckCircle2,
  '10': ShieldAlert,
};

const STEPS = PROCESS_STEPS.map((item) => ({
  id: item.step,
  title: item.title,
  desc: item.desc,
  icon: STEP_ICONS[item.step] || CheckCircle2,
}));

export default function HowItWorks() {
  const [activeStepIdx, setActiveStepIdx] = useState<number>(0);
  const currentStep = STEPS[activeStepIdx];

  return (
    <section className="py-20 bg-white border-b border-slate-200" id="projects">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader
          eyebrow="Milestones of Excellence"
          title="Our Systematic Construction Process"
          description="Professional clients demand accountability. Here is how we execute projects from initial briefing to continuous life-time AMC."
          eyebrowClassName="bg-sky-100 text-[#002045] border border-sky-200"
          titleClassName="font-black text-[#002045]"
        />

        {/* 10-Step Split Interactive layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left panel: Compact 10 timeline buttons scroll (span 5) */}
          <div className="lg:col-span-5 space-y-2 max-h-[600px] overflow-y-auto pr-2">
            {STEPS.map((step, idx) => {
              const isSelected = activeStepIdx === idx;
              
              return (
                <button
                  key={step.id}
                  onClick={() => setActiveStepIdx(idx)}
                  className={`w-full flex items-center gap-4 p-3.5 rounded-xl border text-left transition-all duration-300 relative group cursor-pointer ${
                    isSelected 
                      ? 'border-[#1960a3] bg-[#00132c] text-white shadow-lg' 
                      : 'border-slate-100 bg-[#f8fafc] text-slate-800 hover:border-slate-300 hover:bg-slate-50'
                  }`}
                  id={`btn-step-${step.id}`}
                >
                  <div className={`w-9 h-9 rounded-lg flex items-center justify-center font-mono font-bold text-xs shrink-0 ${
                    isSelected ? 'bg-[#1960a3] text-white' : 'bg-slate-200 text-slate-600'
                  }`}>
                    {step.id}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <h4 className={`text-xs sm:text-sm font-extrabold font-sans truncate ${
                      isSelected ? 'text-white' : 'text-[#002045]'
                    }`}>
                      {step.title}
                    </h4>
                    <p className={`text-[11px] truncate leading-normal ${
                      isSelected ? 'text-sky-300' : 'text-slate-500'
                    }`}>
                      {step.desc}
                    </p>
                  </div>

                  <ArrowRight className={`w-4 h-4 shrink-0 transition-transform ${
                    isSelected ? 'text-sky-400 translate-x-1' : 'text-slate-300 opacity-0 group-hover:opacity-100'
                  }`} />
                </button>
              );
            })}
          </div>

          {/* Right panel: Active Step Dynamic Presentation Card (span 7) */}
          <div className="lg:col-span-7 bg-slate-50 rounded-2xl border border-slate-200 p-8 min-h-[480px] flex flex-col justify-between relative overflow-hidden">
            {/* Visual background aesthetics */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-indigo-50 to-transparent -mr-12 -mt-12 rounded-full pointer-events-none" />
            
            <div className="space-y-6 relative z-10">
              
              {/* Card Header metadata */}
              <div className="flex items-center justify-between">
                <span className="font-mono font-black text-[#1960a3] text-4xl sm:text-5xl select-none leading-none opacity-80">
                  STAGE {currentStep.id}
                </span>
                <div className="w-12 h-12 bg-white rounded-xl border border-slate-200 flex items-center justify-center text-[#1960a3] shadow-sm">
                  {React.createElement(currentStep.icon, { className: 'w-6 h-6' })}
                </div>
              </div>

              {/* Title and Narrative */}
              <div className="space-y-3">
                <h3 className="text-xl sm:text-2xl font-black text-[#002045] font-sans tracking-tight">
                  {currentStep.title}
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed font-sans font-medium bg-slate-100 p-4 rounded-xl border-l-4 border-[#1960a3]">
                  &ldquo;{currentStep.desc}&rdquo;
                </p>
              </div>

              {/* Symmetrical Professionalism Checklist */}
              <div className="space-y-2 pt-4 border-t border-slate-200">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block font-mono">
                  SLA Deliverables & Checks :
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700">
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0"></span>
                    <span>Direct engineering tracking log</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0"></span>
                    <span>Pre-work safety clearance</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0"></span>
                    <span>Computerized site compliance report</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0"></span>
                    <span>100% genuine spares guarantee</span>
                  </div>
                </div>
              </div>

            </div>

            {/* Dynamic Next Step Prompt Footer */}
            <div className="mt-8 pt-4 border-t border-slate-200 flex flex-col sm:flex-row justify-between items-center gap-4 relative z-10">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-500 shrink-0 animate-spin" />
                <span className="text-xs text-slate-500 font-sans">
                  Guaranteed compliance with ISHRAE & ASHRAE standards.
                </span>
              </div>
              
              {activeStepIdx < STEPS.length - 1 ? (
                <button
                  onClick={() => setActiveStepIdx(prev => prev + 1)}
                  className="w-full sm:w-auto bg-[#002045] hover:bg-[#1960a3] text-white font-extrabold text-xs px-5 py-2.5 rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer uppercase tracking-wider shadow-sm"
                  id="btn-next-step"
                >
                  <span>Stage {STEPS[activeStepIdx + 1].id} Next</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              ) : (
                <button
                  onClick={() => setActiveStepIdx(0)}
                  className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs px-5 py-2.5 rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer uppercase tracking-wider shadow-sm"
                  id="btn-restart-steps"
                >
                  <span>Restart Process Flow</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
