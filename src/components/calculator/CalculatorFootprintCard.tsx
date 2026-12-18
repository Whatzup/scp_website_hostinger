import React from 'react';
import { Calculator } from 'lucide-react';
import type { BuildingType, CeilingHeight, HvacMetrics, SunExposure } from '../../utils/hvacCalculations';

interface CalculatorFootprintCardProps {
  area: number;
  buildingType: BuildingType;
  occupancy: number;
  ceilingHeight: CeilingHeight;
  sunExposure: SunExposure;
  metrics: HvacMetrics;
  onAreaChange: (value: number) => void;
  onAreaInputChange: (raw: string) => void;
  onBuildingTypeChange: (value: BuildingType) => void;
  onCeilingHeightChange: (value: CeilingHeight) => void;
  onSunExposureChange: (value: SunExposure) => void;
  onOccupancyChange: (raw: string) => void;
}

export default function CalculatorFootprintCard({
  area,
  buildingType,
  occupancy,
  ceilingHeight,
  sunExposure,
  metrics,
  onAreaChange,
  onAreaInputChange,
  onBuildingTypeChange,
  onCeilingHeightChange,
  onSunExposureChange,
  onOccupancyChange,
}: CalculatorFootprintCardProps) {
  return (
    <div className="lg:col-span-4 bg-[#f7fafc] border border-slate-200 hover:border-sky-300 transition-all duration-300 hover:shadow-2xl p-6 sm:p-8 rounded-2xl flex flex-col justify-between space-y-6">
      <div>
        <div className="flex items-center gap-2 text-[#002045] font-extrabold text-lg mb-6 border-b pb-3 border-slate-200">
          <Calculator className="w-6 h-6 text-[#1960a3]" />
          <h3 className="font-sans">1. Thermal Footprint</h3>
        </div>

        <div className="space-y-4">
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
              onChange={(e) => onAreaChange(Number(e.target.value))}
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
                  onChange={(e) => onAreaInputChange(e.target.value)}
                  aria-label="Floor area in square feet"
                  className="w-24 text-right font-extrabold text-slate-800 bg-slate-50 border border-slate-200 rounded px-2 py-0.5 text-sm outline-none focus:border-[#1960a3]"
                />
                <span className="text-slate-600 font-bold text-xs">Sq Ft</span>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              Facility / Building Type
            </label>
            <select
              value={buildingType}
              onChange={(e) => onBuildingTypeChange(e.target.value as BuildingType)}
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

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Ceiling Height
              </label>
              <select
                value={ceilingHeight}
                onChange={(e) => onCeilingHeightChange(e.target.value as CeilingHeight)}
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
                onChange={(e) => onSunExposureChange(e.target.value as SunExposure)}
                className="w-full bg-white border border-slate-300 rounded-lg px-2.5 py-2 text-xs sm:text-sm outline-none text-slate-800"
              >
                <option value="low">Low (Shaded / North)</option>
                <option value="medium">Normal</option>
                <option value="high">High (Direct Sun / Glass)</option>
              </select>
            </div>
          </div>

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
                onChange={(e) => onOccupancyChange(e.target.value)}
                className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-sm outline-none text-slate-800 font-mono font-bold"
              />
              <span className="text-xs text-slate-400 shrink-0">People</span>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white/80 p-4 border border-slate-200/60 rounded-xl text-xs text-slate-500 leading-relaxed font-sans">
        <span className="font-bold text-slate-700 block mb-1">💡 Sizing Baseline Factors:</span>
        <span>
          Using <strong>{metrics.sqFtPerTR} Sq Ft/TR</strong> for {buildingType} (ceiling ×
          {metrics.ceilingMultiplier.toFixed(2)}, sun ×{metrics.sunMultiplier.toFixed(2)}), plus extra heat load beyond{' '}
          {metrics.baselineOccupancy} standard occupants.
        </span>
      </div>
    </div>
  );
}
