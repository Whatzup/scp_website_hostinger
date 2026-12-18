import React, { useState } from 'react';
import {
  ArrowRight,
  Compass,
  Layers,
  Settings2,
  ShieldCheck,
  Thermometer,
  Wrench,
} from 'lucide-react';
import { SERVICE_SPECS } from '../data/serviceSpecs';
import ServiceSpecModal from './ServiceSpecModal';

interface ServiceDetailPageProps {
  onOpenBookingWithCategory: (category: string) => void;
}

const SERVICE_TABS = [
  { id: 'vrv-installation', name: 'VRV/VRF Systems', icon: Settings2 },
  { id: 'ducting-services', name: 'Galvanized Ducting', icon: Compass },
  { id: 'chiller-installation', name: 'Heavy Chillers', icon: Layers },
  { id: 'amc-services', name: 'SLA AMC Support', icon: ShieldCheck },
  { id: 'commercial-hvac', name: 'Commercial Systems', icon: Thermometer },
  { id: 'industrial-hvac', name: 'Industrial HVAC', icon: Wrench },
] as const;

export default function ServiceDetailPage({
  onOpenBookingWithCategory,
}: ServiceDetailPageProps) {
  const [activeServiceId, setActiveServiceId] = useState<string | null>(null);
  const currentSpec = activeServiceId ? SERVICE_SPECS[activeServiceId] || null : null;

  return (
    <div className="bg-[#f8fafc] py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12 space-y-4">
          <span className="bg-blue-100 text-[#002045] font-black tracking-widest uppercase text-xs px-3 py-1 rounded-full border border-blue-200 font-mono inline-block">
            Engineering Specifications Portfolio
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#002045] font-sans tracking-tight">
            Detailed Service Specifications
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto text-xs sm:text-sm">
            Select a specialized core service below to audit computerized CAD schematics, installation compliance, nitrogen pressure thresholds, and regional NCR projects data.
          </p>
          <div className="w-16 h-1 bg-[#1960a3] mx-auto rounded"></div>
        </div>

        <div className="flex flex-col gap-4 max-w-4xl mx-auto">
          {SERVICE_TABS.map((tab) => {
            const TabIcon = tab.icon;
            const tabSpec = SERVICE_SPECS[tab.id];

            return (
              <button
                key={tab.id}
                onClick={() => setActiveServiceId(tab.id)}
                className="p-5 sm:p-6 rounded-2xl border border-slate-200 bg-white text-left transition-all duration-300 relative overflow-hidden flex flex-col md:flex-row items-start md:items-center justify-between gap-4 group cursor-pointer hover:border-sky-300 hover:shadow-2xl hover:-translate-y-1.5"
              >
                <div className="absolute top-0 right-0 w-44 h-44 bg-gradient-to-br from-[#1960a3]/5 to-transparent opacity-[0.02] group-hover:opacity-[0.06] blur-2xl pointer-events-none" />

                <div className="flex items-start gap-4 flex-1 w-full">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-[#1960a3]/10 text-[#1960a3] group-hover:bg-[#1960a3] group-hover:text-white transition-all duration-300 shrink-0">
                    <TabIcon className="w-5 h-5" />
                  </div>

                  <div className="space-y-1 w-full">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-sans font-black text-sm sm:text-base text-[#002045] tracking-tight group-hover:text-[#1960a3] transition-colors">
                        {tab.name}
                      </h3>
                      <span className="text-[9px] font-mono font-extrabold bg-emerald-50 text-emerald-800 border border-emerald-100 px-2.5 py-0.5 rounded-full uppercase">
                        {tabSpec.badge}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 leading-relaxed max-w-2xl line-clamp-2 md:line-clamp-none">
                      {tabSpec.brief}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 shrink-0 text-xs font-black text-[#1960a3] md:border-l md:border-dashed md:border-slate-200 md:pl-6 pt-3 md:pt-0 w-full md:w-auto mt-2 md:mt-0">
                  <span className="group-hover:underline">Analyze Specs</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </div>
              </button>
            );
          })}
        </div>

        <ServiceSpecModal
          spec={currentSpec}
          onClose={() => setActiveServiceId(null)}
          onRequestBooking={onOpenBookingWithCategory}
        />
      </div>
    </div>
  );
}
