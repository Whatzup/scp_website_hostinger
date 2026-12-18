import React, { useMemo, useState } from 'react';
import { Calculator, Sparkles, TrendingDown, ArrowRight, Zap } from 'lucide-react';
import {
  BuildingType,
  CeilingHeight,
  SunExposure,
  calculateHvacMetrics,
} from '../utils/hvacCalculations';

export interface SurveyPrefill {
  buildingType: string;
  estimatedTR: number;
  areaSqFt: number;
}

interface CapacityCalculatorProps {
  onTriggerSurvey: (prefill?: SurveyPrefill) => void;
}

export default function CapacityCalculator({ onTriggerSurvey }: CapacityCalculatorProps) {
  // Capacity inputs
  const [area, setArea] = useState<number>(1000);
  const [buildingType, setBuildingType] = useState<BuildingType>('Corporate Office');
  const [occupancy, setOccupancy] = useState<number>(15);
  const [ceilingHeight, setCeilingHeight] = useState<CeilingHeight>('standard');
  const [sunExposure, setSunExposure] = useState<SunExposure>('medium');

  // Energy ROI inputs
  const [operatingHours, setOperatingHours] = useState<number>(12); // hours per day
  const [powerCost, setPowerCost] = useState<number>(9); // ₹ per kWh

  const metrics = useMemo(
    () =>
      calculateHvacMetrics({
        areaSqFt: area,
        buildingType,
        occupancy,
        ceilingHeight,
        sunExposure,
        operatingHours,
        powerCost,
      }),
    [area, buildingType, occupancy, ceilingHeight, sunExposure, operatingHours, powerCost]
  );

  const handleAreaInputChange = (raw: string) => {
    if (raw.trim() === '') {
      setArea(0);
      return;
    }
    const parsed = Number(raw);
    if (Number.isFinite(parsed)) {
      setArea(Math.max(0, Math.min(50000, Math.round(parsed))));
    }
  };

  const handleOccupancyChange = (raw: string) => {
    if (raw.trim() === '') {
      setOccupancy(0);
      return;
    }
    const parsed = Number(raw);
    if (Number.isFinite(parsed)) {
      setOccupancy(Math.max(0, Math.min(2000, Math.round(parsed))));
    }
  };

  return (
    <section className="py-20 bg-white" id="calculator-section">
      <div className="max-w-7xl mx-auto px-6">

        {/* Title */}
        <div className="text-center mb-16 space-y-4">
          <span className="bg-emerald-50 text-success-teal font-bold tracking-widest uppercase text-xs px-3 py-1 rounded-full border border-teal-100">
            ENGINEERING METRICS
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#002045] font-sans tracking-tight">
            HVAC Load &amp; Energy Savings Sandbox
          </h2>
          <p className="text-slate-600 max-w-xl mx-auto text-sm">
            Model your building footprint, ceiling height, sun exposure, and tariff metrics in real time to estimate thermal capacity requirements and EMI lease financing parameters.
          </p>
          <div className="w-16 h-1 bg-[#1960a3] mx-auto rounded"></div>
        </div>

        {/* Content Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">

          {/* Card 1: Capacity Calculator Inputs */}
          <div className="lg:col-span-4 bg-[#f7fafc] border border-slate-200 hover:border-sky-300 transition-all duration-300 hover:shadow-2xl p-6 sm:p-8 rounded-2xl flex flex-col justify-between space-y-6">
            <div>
              <div className="flex items-center gap-2 text-[#002045] font-extrabold text-lg mb-6 border-b pb-3 border-slate-200">
                <Calculator className="w-6 h-6 text-[#1960a3]" />
                <h3 className="font-sans">1. Thermal Footprint</h3>
              </div>

              <div className="space-y-4">
                {/* Area input */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                    Floor Area (Square Feet)
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="50000"
                    step="250"
                    value={area}
                    onChange={(e) => setArea(Number(e.target.value))}
                    className="w-full accent-secondary mb-2"
                  />
                  <div className="flex justify-between items-center bg-white border border-slate-200 px-3 py-1.5 rounded-lg text-sm gap-2">
                    <span className="font-mono text-slate-500 text-xs">Selected:</span>
                    <div className="flex items-center gap-1.5">
                      <input
                        type="number"
                        min={0}
                        max={50000}
                        value={area}
                        onChange={(e) => handleAreaInputChange(e.target.value)}
                        aria-label="Floor area in square feet"
                        className="w-24 text-right font-extrabold text-slate-800 bg-slate-50 border border-slate-200 rounded px-2 py-0.5 text-sm outline-none focus:border-[#1960a3]"
                      />
                      <span className="text-slate-600 font-bold text-xs">Sq Ft</span>
                    </div>
                  </div>
                </div>

                {/* Building type */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                    Facility / Building Type
                  </label>
                  <select
                    value={buildingType}
                    onChange={(e) => setBuildingType(e.target.value as BuildingType)}
                    className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-sm outline-none text-slate-800"
                  >
                    <option value="Luxury Residence">Luxury Residence</option>
                    <option value="Corporate Office">Corporate Office</option>
                    <option value="Hotel / Resort">Hotel / Resort</option>
                    <option value="Hospital / Clinic">Hospital / Clinic</option>
                    <option value="Restaurant / Kitchen">Restaurant / Kitchen</option>
                    <option value="Data Center">Data Center (High Critical Density)</option>
                    <option value="Warehouse / Factory">Warehouse / Factory</option>
                  </select>
                </div>

                {/* Optional Ceiling Height & Sun Exposure */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Ceiling Height
                    </label>
                    <select
                      value={ceilingHeight}
                      onChange={(e) => setCeilingHeight(e.target.value as CeilingHeight)}
                      className="w-full bg-white border border-slate-300 rounded-lg px-2.5 py-2 text-xs sm:text-sm outline-none text-slate-800"
                    >
                      <option value="standard">Standard (9–10 ft)</option>
                      <option value="medium">Medium (11–13 ft)</option>
                      <option value="high">High (14 ft+)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Sun / Glass Exposure
                    </label>
                    <select
                      value={sunExposure}
                      onChange={(e) => setSunExposure(e.target.value as SunExposure)}
                      className="w-full bg-white border border-slate-300 rounded-lg px-2.5 py-2 text-xs sm:text-sm outline-none text-slate-800"
                    >
                      <option value="low">Low (Shaded / North)</option>
                      <option value="medium">Normal</option>
                      <option value="high">High (Direct Sun / Glass)</option>
                    </select>
                  </div>
                </div>

                {/* Occupancy */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                    Peak Occupancy (Persons)
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      min="0"
                      max="2000"
                      value={occupancy}
                      onChange={(e) => handleOccupancyChange(e.target.value)}
                      className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-sm outline-none text-slate-800 font-mono font-bold"
                    />
                    <span className="text-xs text-slate-400 shrink-0">People</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Micro details panel */}
            <div className="bg-white/80 p-4 border border-slate-200/60 rounded-xl text-xs text-slate-500 leading-relaxed font-sans">
              <span className="font-bold text-slate-700 block mb-1">💡 Sizing Baseline Factors:</span>
              <span>
                Using <strong>{metrics.sqFtPerTR} Sq Ft/TR</strong> for {buildingType} (ceiling ×{metrics.ceilingMultiplier.toFixed(2)}, sun ×{metrics.sunMultiplier.toFixed(2)}), plus extra heat load beyond {metrics.baselineOccupancy} standard occupants.
              </span>
            </div>
          </div>

          {/* Card 2: Technical Outputs & Suggested Equipment */}
          <div className="lg:col-span-4 bg-[#002045] text-white p-6 sm:p-8 rounded-2xl flex flex-col justify-between border border-transparent hover:border-[#1960a3] transition-all">

            <div className="space-y-5">
              <div className="flex items-center gap-2 text-sky-400 font-extrabold text-lg border-b pb-3 border-sky-950">
                <Sparkles className="w-6 h-6 text-amber-400 animate-pulse-slow" />
                <h3 className="font-sans">2. Estimated TR Loading</h3>
              </div>

              {/* Big Tonnage Counter display */}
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

              {/* Sizing Recommendations details */}
              <div className="space-y-3 text-sm">
                <h4 className="font-bold text-sky-300 uppercase text-xs tracking-wider">SUGGESTED EQUIPMENT PLAN</h4>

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
                    <span className="font-bold text-teal-400 text-right">
                      {metrics.recommendedSystem}
                    </span>
                  </div>
                </div>
              </div>

              <p className="text-[11px] text-slate-300/80 leading-relaxed border-t border-sky-950 pt-3">
                Estimated using ~1 TR per 100 sq ft baseline (adjusted for space type, ceiling height, and sun exposure). Exact sizing requires an on-site heat load survey.
              </p>
            </div>

            <button
              onClick={() =>
                onTriggerSurvey({
                  buildingType,
                  estimatedTR: metrics.recommendedTR,
                  areaSqFt: area,
                })
              }
              className="mt-6 w-full py-3.5 bg-amber-400 text-[#002045] font-extrabold text-sm rounded-xl hover:bg-amber-300 transition-all cursor-pointer flex items-center justify-center gap-1 shadow-lg shadow-amber-400/10"
              id="calculator-request-blue-btn"
            >
              Book Free Site Survey
              <ArrowRight className="w-4 h-4 ml-0.5" />
            </button>
          </div>

          {/* Card 3: Energy Savings & ROI Sandbox (Plus EMI Lease financing) */}
          <div className="lg:col-span-4 bg-[#000a18] text-white p-6 sm:p-8 rounded-2xl flex flex-col justify-between border border-[#001c3d]">

            <div className="space-y-6">
              <div className="flex items-center gap-2 text-teal-400 font-extrabold text-lg border-b pb-3 border-[#001c3d]">
                <TrendingDown className="w-6 h-6 text-emerald-400" />
                <h3 className="font-sans">3. Savings &amp; EMI Lease financing</h3>
              </div>

              {/* Energy inputs mini controllers */}
              <div className="grid grid-cols-2 gap-4 pb-2 border-b border-[#001c3d]">
                <div>
                  <label className="text-[10px] text-slate-400 block font-bold mb-1 uppercase">USAGE HRS/DAY</label>
                  <select
                    value={operatingHours}
                    onChange={(e) => setOperatingHours(Number(e.target.value))}
                    className="w-full bg-[#00132c] text-slate-200 py-1.5 border border-[#001c3d] rounded text-xs px-2 outline-none"
                  >
                    <option value="8">8 Hours</option>
                    <option value="12">12 Hours (Commercial standard)</option>
                    <option value="18">18 Hours (Double shift)</option>
                    <option value="24">24 Hours (Server/Hospital)</option>
                  </select>
                </div>
                <div>
                  <label className="text-[10px] text-slate-400 block font-bold mb-1 uppercase">GRID TARIFF (₹/KWH)</label>
                  <select
                    value={powerCost}
                    onChange={(e) => setPowerCost(Number(e.target.value))}
                    className="w-full bg-[#00132c] text-slate-200 py-1.5 border border-[#001c3d] rounded text-xs px-2 outline-none"
                  >
                    <option value="7">₹7.00 / kWh</option>
                    <option value="9">₹9.00 / Commercial</option>
                    <option value="12">₹12.00 / Peak Season</option>
                  </select>
                </div>
              </div>

              {/* Annual Savings block */}
              <div className="space-y-2">
                <span className="text-[11px] text-slate-400 block font-bold uppercase tracking-wider">ANNUAL ELECTRICITY SAVINGS (CLASSIC VS VRV)</span>
                <div className="flex items-center justify-between bg-emerald-950/20 p-3 rounded-lg border border-emerald-900/60">
                  <div className="flex items-center gap-2 text-emerald-400">
                    <Zap className="w-5 h-5 animate-bounce" />
                    <span className="text-md sm:text-lg font-black text-emerald-400 font-mono">
                      ₹{Math.round(metrics.annualSavings).toLocaleString()}/yr
                    </span>
                  </div>
                  <span className="text-[10px] bg-emerald-500/10 text-emerald-300 font-extrabold px-2 py-0.5 rounded border border-emerald-500/20 font-sans">
                    {metrics.powerSavingsPercent}% Power Cut
                  </span>
                </div>
              </div>

              {/* Rent EMI Finance Tool block */}
              <div className="space-y-2 bg-[#00132c]/80 p-4 rounded-xl border border-[#001c3d]">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] text-[#F6AD55] font-extrabold tracking-wider font-mono font-sans">HVAC LEASE FINANCE OPTION</span>
                  <span className="text-[9px] bg-[#F6AD55]/10 text-[#F6AD55] font-extrabold px-1.5 py-0.5 rounded border border-[#F6AD55]/20 font-sans">9.5% FLAT IRR</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-[#001c3d]">
                  <span className="text-slate-400 text-xs">Estimated System Capital:</span>
                  <span className="font-bold text-slate-200 font-mono text-xs">
                    ₹{Math.round(metrics.estimatedSystemCost).toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-[#001c3d]">
                  <span className="text-slate-400 text-xs">Downpayment (20%):</span>
                  <span className="font-bold text-slate-200 font-mono text-xs">
                    ₹{Math.round(metrics.downPayment).toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-[#001c3d]">
                  <span className="text-slate-400 text-xs">Estimated ROI Payback:</span>
                  <span className="font-bold text-emerald-300 font-mono text-xs">
                    {metrics.paybackYears > 0 ? `${metrics.paybackYears} yrs` : '—'}
                  </span>
                </div>
                <div className="flex justify-between items-center pt-2">
                  <span className="text-[#BEE3F8] font-bold text-xs">Estimated Monthly EMI (24 Mo):</span>
                  <span className="text-[#BEE3F8] font-extrabold font-mono text-sm">
                    ₹{metrics.monthlyEmi.toLocaleString()} / mo
                  </span>
                </div>
              </div>
            </div>

            {/* Quick Note about ESG carbon index reduction */}
            <p className="text-[10.5px] text-slate-500 italic leading-snug border-t border-[#00132c] pt-3 text-center">
              * Savings carbon mitigation metrics equivalent to planting approximately {metrics.treesPlanted.toLocaleString()} broad-leaf trees annually according to standard Bureau of Energy Efficiency (BEE) data.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
