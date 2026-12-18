import React, { useState } from 'react';
import { ArrowRight, Check, ShieldCheck, ClipboardCheck } from 'lucide-react';
import Logo from './Logo';
import { COMPANY } from '../config/company';
import AccreditationModal, { type AccreditationKind } from './AccreditationModal';

interface HeroProps {
  onOpenBooking: () => void;
}

const ACCREDITATION_BADGES: Array<{
  kind: AccreditationKind;
  id: string;
  title: string;
  subtitle: string;
  icon: typeof ShieldCheck;
}> = [
  {
    kind: 'gst',
    id: 'badge-gst-btn',
    title: 'GST Registered',
    subtitle: '100% Tax Compliant (Click for details)',
    icon: ShieldCheck,
  },
  {
    kind: 'msme',
    id: 'badge-msme-btn',
    title: 'MSME Registered',
    subtitle: 'Govt Accredited (Click for details)',
    icon: ClipboardCheck,
  },
];

const HERO_CHECKMARKS = [
  'Authorized Platinum Partner',
  'Certified ASHRAE Engineers',
  'PAN India Service Network',
];

export default function Hero({ onOpenBooking }: HeroProps) {
  const handleScrollToCalculator = (e: React.MouseEvent) => {
    e.preventDefault();
    const target = document.getElementById('calculator-section');
    if (target) {
      window.scrollTo({
        top: target.offsetTop - 100,
        behavior: 'smooth',
      });
    }
  };

  const [accreditationDetail, setAccreditationDetail] = useState<AccreditationKind | null>(null);

  return (
    <header
      className="relative pt-24 pb-16 md:pt-40 md:pb-28 overflow-hidden bg-[#002045] text-white"
      id="about"
    >
      <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_-10%,#1960a3,transparent_60%)] pointer-events-none opacity-40" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#002522_1px,transparent_1px),linear-gradient(to_bottom,#002522_1px,transparent_1px)] bg-[size:5rem_5rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="space-y-6 lg:col-span-7">
            <div className="flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-4 mb-2 pb-2 border-b border-white/5">
              <div className="space-y-2 flex-1">
                <p className="text-[10px] sm:text-xs font-bold text-sky-300 tracking-widest uppercase text-center sm:text-left">
                  ⚙️ OFFICIAL ACCREDITATIONS &amp; BRAND AUTHORIZATIONS
                </p>
                <div className="flex flex-wrap gap-2.5 justify-center sm:justify-start">
                  {ACCREDITATION_BADGES.map(({ kind, id, title, subtitle, icon: Icon }) => (
                    <button
                      key={kind}
                      onClick={() => setAccreditationDetail(kind)}
                      className="bg-slate-900/65 border border-slate-700/50 rounded-xl px-3 py-2 flex items-center gap-2.5 hover:bg-slate-900 hover:border-sky-400/40 transition-all text-left group cursor-pointer"
                      id={id}
                    >
                      <div className="w-6 h-6 rounded-lg bg-sky-500/10 flex items-center justify-center text-sky-400 border border-sky-400/20 shrink-0">
                        <Icon className="w-3.5 h-3.5 group-hover:scale-110 transition-transform" />
                      </div>
                      <div>
                        <span className="text-[11px] font-black text-slate-100 block leading-tight">
                          {title}
                        </span>
                        <span className="text-[9px] text-slate-400 font-medium">{subtitle}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
              <div className="shrink-0 flex items-center justify-center sm:justify-end py-2">
                <Logo
                  size={100}
                  className="hover:rotate-12 transition-transform duration-300 drop-shadow-[0_0_15px_rgba(56,189,248,0.2)]"
                />
              </div>
            </div>

            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-200/10 text-sky-300 border border-sky-400/20">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span className="font-extrabold tracking-widest uppercase text-[10px] font-mono">
                COMMERCIAL • INDUSTRIAL • RESIDENTIAL HVAC Solutions Across India
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black leading-tight tracking-tight font-sans text-white">
              {COMPANY.name}
            </h1>
            <h2
              className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-black text-amber-400 tracking-tight leading-normal"
              id="main-sub-headline"
            >
              {COMPANY.subHeadline}
            </h2>

            <div className="text-[9px] sm:text-xs md:text-sm lg:text-base text-[#BEE3F8] font-bold font-mono py-1.5 px-3 bg-slate-900/60 rounded-lg inline-block border border-slate-800/80 sm:whitespace-nowrap">
              Design | Supply | Installation | Testing | Commissioning | AMC Services
            </div>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl">
              <strong className="text-white block mb-1">
                Where Engineering Excellence Meets Climate Control.
              </strong>
              Delivering world-class HVAC, VRV/VRF, ventilation, and cleanroom solutions with
              precision, efficiency, and uncompromising quality across India.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <button
                onClick={onOpenBooking}
                className="bg-amber-400 text-[#002045] px-8 py-4 rounded-xl font-black text-sm sm:text-base hover:bg-amber-500 active:scale-95 transition-all cursor-pointer shadow-lg shadow-amber-400/15"
                id="hero-book-now-btn"
              >
                Get Free Site Survey
              </button>

              <a
                href="#calculator-section"
                onClick={handleScrollToCalculator}
                className="flex items-center gap-2 px-8 py-4 rounded-xl border border-sky-400/30 text-sky-300 font-extrabold text-sm sm:text-base hover:bg-white/5 active:scale-95 transition-all cursor-pointer font-mono"
                id="hero-request-quote-btn"
              >
                Request Quotation
                <ArrowRight className="w-4.5 h-4.5" />
              </a>
            </div>

            <div className="flex flex-wrap gap-x-6 gap-y-3 text-slate-400 text-xs font-semibold pt-4 border-t border-slate-800/60">
              {HERO_CHECKMARKS.map((label) => (
                <div key={label} className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 stroke-[3px]" />
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 relative mt-6 lg:mt-0">
            <div className="rounded-3xl overflow-hidden shadow-2xl shadow-sky-500/10 border border-slate-700/60 relative group">
              <img
                alt="HVAC heavy industrial cooling tower chillers on rooftop"
                className="w-full h-[320px] sm:h-[400px] md:h-[450px] object-cover hover:scale-105 transition-transform duration-700"
                src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=800"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 to-transparent opacity-60" />

              <div className="absolute left-4 bottom-4 bg-[#0F172A]/90 p-4 rounded-xl border border-sky-400/20 text-xs flex items-center gap-3">
                <div className="w-8 h-8 rounded bg-red-500 flex items-center justify-center text-white font-black shrink-0 relative">
                  <span className="absolute -inset-1 rounded bg-red-400 animate-ping opacity-35" />
                  🚨
                </div>
                <div>
                  <h5 className="font-bold text-white uppercase tracking-wider text-[10px]">
                    EMERGENCY BANNER
                  </h5>
                  <p className="text-slate-400 text-[10px]">
                    24×7 Diagnostic ICU &amp; Data Center Hotline
                  </p>
                </div>
              </div>
            </div>

            <div className="absolute -top-6 -right-6 bg-amber-400 text-[#002045] px-5 py-4 rounded-2xl shadow-xl font-sans text-center hidden sm:block">
              <span className="text-3xl font-black block tracking-tight">
                {COMPANY.stats.installedTR.toLocaleString()}+
              </span>
              <span className="text-[9px] font-extrabold uppercase tracking-widest text-[#002045]/80 block mt-1">
                TR INSTALLED
              </span>
            </div>

            <div className="absolute -bottom-6 -right-4 bg-sky-500 text-slate-950 px-5 py-4 rounded-2xl shadow-xl font-sans text-center hidden sm:block">
              <span className="text-2xl font-black block tracking-tight">
                {COMPANY.stats.completedProjects}+
              </span>
              <span className="text-[9px] font-extrabold uppercase tracking-widest text-slate-950/80 block mt-1">
                PROJECTS COMPLETED
              </span>
            </div>
          </div>
        </div>
      </div>

      <AccreditationModal
        kind={accreditationDetail}
        onClose={() => setAccreditationDetail(null)}
      />
    </header>
  );
}
