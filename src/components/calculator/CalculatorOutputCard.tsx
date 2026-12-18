import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import type { HvacMetrics } from '../../utils/hvacCalculations';

interface CalculatorOutputCardProps {
  metrics: HvacMetrics;
  onBookSurvey: () => void;
}

export default function CalculatorOutputCard({ metrics, onBookSurvey }: CalculatorOutputCardProps) {
  return (
    <div className="lg:col-span-4 bg-[#002045] text-white p-6 sm:p-8 rounded-2xl flex flex-col justify-between border border-transparent hover:border-[#1960a3] transition-all">
      <div className="space-y-5">
        <div className="flex items-center gap-2 text-sky-400 font-extrabold text-lg border-b pb-3 border-sky-950">
          <Sparkles className="w-6 h-6 text-amber-400 animate-pulse-slow" />
          <h3 className="font-sans">2. Estimated TR Loading</h3>
        </div>

        <div className="space-y-1.5 text-center py-4 px-3 bg-[#000a18]/45 rounded-xl border border-sky-950">
          <span className="text-xs text-sky-300 font-mono tracking-widest block uppercase">
            ESTIMATED COOLING CAPACITY
          </span>
          <span className="text-4xl sm:text-5xl font-black text-amber-400 font-sans tracking-tight block">
            {metrics.recommendedTR.toFixed(1)} <span className="text-lg">TR</span>
          </span>
          <span className="text-xs text-teal-300 font-semibold block">
            Est. {metrics.lowTR.toFixed(1)}–{metrics.highTR.toFixed(1)} TR
          </span>
          <span className="text-[10px] text-slate-400 block font-mono">
            ({metrics.nominalBTU.toLocaleString()} BTU/hour nominal cooling)
          </span>
        </div>

        <div className="space-y-3 text-sm">
          <h4 className="font-bold text-sky-300 uppercase text-xs tracking-wider">
            SUGGESTED EQUIPMENT PLAN
          </h4>

          <div className="space-y-2 text-xs">
            <div className="flex justify-between text-slate-300 bg-[#00132c]/60 p-2 rounded">
              <span>Base load ({metrics.sqFtPerTR} sq ft/TR):</span>
              <span className="font-mono">{metrics.baseTR.toFixed(2)} TR</span>
            </div>
            <div className="flex justify-between text-slate-300 bg-[#00132c]/60 p-2 rounded">
              <span>Ceiling &amp; sun adjustment:</span>
              <span className="font-mono">
                ×{(metrics.ceilingMultiplier * metrics.sunMultiplier).toFixed(2)}
              </span>
            </div>
            <div className="flex justify-between text-slate-300 bg-[#00132c]/60 p-2 rounded">
              <span>Extra occupancy load:</span>
              <span className="font-mono">+{metrics.extraOccupancyTR.toFixed(2)} TR</span>
            </div>
            <div className="flex justify-between text-slate-300 bg-[#00132c]/60 p-2 rounded gap-2">
              <span>Optimal setup:</span>
              <span className="font-bold text-teal-400 text-right">{metrics.recommendedSystem}</span>
            </div>
          </div>
        </div>

        <p className="text-[11px] text-slate-300/80 leading-relaxed border-t border-sky-950 pt-3">
          Estimated using ~1 TR per 100 sq ft baseline (adjusted for space type, ceiling height, and sun exposure). Exact sizing requires an on-site heat load survey.
        </p>
      </div>

      <button
        onClick={onBookSurvey}
        className="mt-6 w-full py-3.5 bg-amber-400 text-[#002045] font-extrabold text-sm rounded-xl hover:bg-amber-300 transition-all cursor-pointer flex items-center justify-center gap-1 shadow-lg shadow-amber-400/10"
        id="calculator-request-blue-btn"
      >
        Book Free Site Survey
        <ArrowRight className="w-4 h-4 ml-0.5" />
      </button>
    </div>
  );
}
