import React from 'react';
import { TrendingDown, Zap } from 'lucide-react';
import type { HvacMetrics } from '../../utils/hvacCalculations';

interface CalculatorRoiCardProps {
  operatingHours: number;
  powerCost: number;
  metrics: HvacMetrics;
  onOperatingHoursChange: (value: number) => void;
  onPowerCostChange: (value: number) => void;
}

export default function CalculatorRoiCard({
  operatingHours,
  powerCost,
  metrics,
  onOperatingHoursChange,
  onPowerCostChange,
}: CalculatorRoiCardProps) {
  return (
    <div className="lg:col-span-4 bg-[#000a18] text-white p-6 sm:p-8 rounded-2xl flex flex-col justify-between border border-[#001c3d]">
      <div className="space-y-6">
        <div className="flex items-center gap-2 text-teal-400 font-extrabold text-lg border-b pb-3 border-[#001c3d]">
          <TrendingDown className="w-6 h-6 text-emerald-400" />
          <h3 className="font-sans">3. Savings &amp; EMI Lease financing</h3>
        </div>

        <div className="grid grid-cols-2 gap-4 pb-2 border-b border-[#001c3d]">
          <div>
            <label className="text-[10px] text-slate-400 block font-bold mb-1 uppercase">
              USAGE HRS/DAY
            </label>
            <select
              value={operatingHours}
              onChange={(e) => onOperatingHoursChange(Number(e.target.value))}
              className="w-full bg-[#00132c] text-slate-200 py-1.5 border border-[#001c3d] rounded text-xs px-2 outline-none"
            >
              <option value="8">8 Hours</option>
              <option value="12">12 Hours (Commercial standard)</option>
              <option value="18">18 Hours (Double shift)</option>
              <option value="24">24 Hours (Server/Hospital)</option>
            </select>
          </div>
          <div>
            <label className="text-[10px] text-slate-400 block font-bold mb-1 uppercase">
              GRID TARIFF (₹/KWH)
            </label>
            <select
              value={powerCost}
              onChange={(e) => onPowerCostChange(Number(e.target.value))}
              className="w-full bg-[#00132c] text-slate-200 py-1.5 border border-[#001c3d] rounded text-xs px-2 outline-none"
            >
              <option value="7">₹7.00 / kWh</option>
              <option value="9">₹9.00 / Commercial</option>
              <option value="12">₹12.00 / Peak Season</option>
            </select>
          </div>
        </div>

        <div className="space-y-2">
          <span className="text-[11px] text-slate-400 block font-bold uppercase tracking-wider">
            ANNUAL ELECTRICITY SAVINGS (CLASSIC VS VRV)
          </span>
          <div className="flex items-center justify-between bg-emerald-950/20 p-3 rounded-lg border border-emerald-900/60">
            <div className="flex items-center gap-2 text-emerald-400">
              <Zap className="w-5 h-5 animate-bounce" />
              <span className="text-base sm:text-lg font-black text-emerald-400 font-mono">
                ₹{Math.round(metrics.annualSavings).toLocaleString()}/yr
              </span>
            </div>
            <span className="text-[10px] bg-emerald-500/10 text-emerald-300 font-extrabold px-2 py-0.5 rounded border border-emerald-500/20 font-sans">
              {metrics.powerSavingsPercent}% Power Cut
            </span>
          </div>
        </div>

        <div className="space-y-2 bg-[#00132c]/80 p-4 rounded-xl border border-[#001c3d]">
          <div className="flex justify-between items-center">
            <span className="text-[10px] text-[#F6AD55] font-extrabold tracking-wider font-mono">
              HVAC LEASE FINANCE OPTION
            </span>
            <span className="text-[9px] bg-[#F6AD55]/10 text-[#F6AD55] font-extrabold px-1.5 py-0.5 rounded border border-[#F6AD55]/20 font-sans">
              9.5% FLAT IRR
            </span>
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

      <p className="text-[10.5px] text-slate-500 italic leading-snug border-t border-[#001c3d] pt-3 text-center">
        * Savings carbon mitigation metrics equivalent to planting approximately{' '}
        {metrics.treesPlanted.toLocaleString()} broad-leaf trees annually according to standard Bureau of Energy Efficiency (BEE) data.
      </p>
    </div>
  );
}
