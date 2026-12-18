import React from 'react';
import { ArrowRight, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { COMPANY } from '../config/company';

export default function ContactSidebar() {
  return (
    <div className="lg:col-span-5 space-y-6">
      <div className="bg-[#002045] text-white rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl relative overflow-hidden border border-[#00142a]">
        <div className="absolute inset-0 bg-gradient-to-tr from-[#1960a3]/20 via-transparent to-transparent pointer-events-none" />

        <div className="flex justify-between items-center z-10 relative">
          <span className="text-[9px] bg-amber-400 text-[#002045] font-mono font-black px-2.5 py-1 rounded uppercase tracking-wider block">
            🚨 24x7 EMERGENCY WORK DESK
          </span>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 bg-emerald-400 rounded-full animate-pulse shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
            <span className="text-[10px] text-emerald-300 font-mono font-bold">ONLINE</span>
          </div>
        </div>

        <div className="space-y-2 z-10 relative">
          <h4 className="font-extrabold font-sans text-xl text-white">Direct SLA Breakdown Hotline</h4>
          <p className="text-xs text-sky-200 leading-relaxed">
            Enterprise server room cold-chain fails or commercial VRV multi-breakdowns are dispatched on a high-velocity priority grid.
          </p>
        </div>

        <div className="space-y-3 z-10 relative">
          <a
            href={COMPANY.phoneHref}
            className="flex items-center gap-3 p-3 bg-white/10 hover:bg-white/15 border border-white/20 rounded-xl transition-all group group-hover:scale-[1.01]"
          >
            <Phone className="w-5 h-5 text-amber-400 shrink-0" />
            <div className="text-left font-sans">
              <p className="text-[9px] text-slate-300 uppercase tracking-widest font-mono">CALL DIRECT HELPLINE</p>
              <p className="text-sm font-black text-white group-hover:text-amber-400 transition-colors mt-0.5">
                {COMPANY.phoneDisplay}
              </p>
            </div>
            <ArrowRight className="w-4 h-4 text-white ml-auto transition-transform group-hover:translate-x-1" />
          </a>

          <a
            href={COMPANY.emailHref}
            className="flex items-center gap-3 p-3 bg-white/10 hover:bg-white/15 border border-white/20 rounded-xl transition-all group group-hover:scale-[1.01]"
          >
            <Mail className="w-5 h-5 text-sky-400 shrink-0" />
            <div className="text-left font-sans">
              <p className="text-[9px] text-slate-300 uppercase tracking-widest font-mono">SECURE DISPATCH MAIL</p>
              <p className="text-sm font-black text-white group-hover:text-sky-300 transition-colors mt-0.5">
                {COMPANY.email}
              </p>
            </div>
            <ArrowRight className="w-4 h-4 text-white ml-auto transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      </div>

      <div className="border border-slate-200 bg-white p-6 sm:p-8 rounded-3xl space-y-6">
        <div className="border-b border-slate-100 pb-3 flex justify-between items-center">
          <h4 className="font-sans font-black text-[#002045] text-base">NCR Physical Stations</h4>
          <span className="text-[9px] font-mono bg-sky-50 text-sky-600 border border-sky-100 px-2 py-0.5 rounded uppercase font-bold">
            {COMPANY.stations.length} ACTIVE STATIONS
          </span>
        </div>

        <div className="space-y-6 text-xs text-slate-700 leading-relaxed">
          {COMPANY.stations.map((station, idx) => (
            <div
              key={station.id}
              className={`space-y-2 group ${idx > 0 ? 'border-t border-slate-100 pt-5' : ''}`}
            >
              <div className="flex items-center justify-between">
                <p className="font-black text-slate-900 font-sans text-sm flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 bg-[#1960a3] rounded-full" />
                  {station.label}
                </p>
                <span className="text-[9px] font-mono text-slate-400 uppercase">{station.tag}</span>
              </div>
              <p className="text-slate-500 pl-3 flex gap-2 items-start">
                <MapPin className="w-4 h-4 text-[#1960a3] shrink-0 mt-0.5" />
                <span>{`${station.addressLine1} ${station.addressLine2}`}</span>
              </p>
              <div className="pl-3 flex flex-wrap gap-x-4 gap-y-1 text-[10px] text-slate-400 font-mono">
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3 text-slate-400" /> {station.hours}
                </span>
                {station.ext && <span className="text-[#1960a3]">{station.ext}</span>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
