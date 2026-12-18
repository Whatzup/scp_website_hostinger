import React from 'react';
import { Award, CheckCircle2 } from 'lucide-react';
import { COMPANY } from '../config/company';
import type { BRANDS_SHOWCASE } from '../data';
import ModalShell from './ModalShell';

type BrandItem = (typeof BRANDS_SHOWCASE)[number];

export const DaikinLogo = () => (
  <svg viewBox="0 0 140 45" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
    <g transform="translate(2, 8)">
      <path d="M0 25 L16 2 L28 25 Z" fill="#00A3E0" />
      <path d="M8 25 L18 10 L22 25 Z" fill="#E6F7FF" opacity="0.45" />
    </g>
    <text
      x="36"
      y="30"
      fontFamily="'Inter', 'Helvetica Neue', sans-serif"
      fontWeight="900"
      fontSize="23"
      fill="#0054A6"
      letterSpacing="-0.5"
    >
      DAIKIN
    </text>
  </svg>
);

export const VoltasLogo = () => (
  <svg viewBox="0 0 140 45" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
    <text
      x="4"
      y="24"
      fontFamily="'Inter', 'Helvetica Neue', sans-serif"
      fontWeight="900"
      fontSize="22"
      fill="#043265"
      letterSpacing="0.2"
    >
      VOLTAS
    </text>
    <path d="M3 29 Q 60 36 125 29 Q 60 30 3 29 Z" fill="url(#voltas-swoosh)" />
    <text
      x="5"
      y="37"
      fontFamily="system-ui, monospace"
      fontWeight="bold"
      fontSize="6.5"
      fill="#145293"
      letterSpacing="1.2"
    >
      A TATA ENTERPRISE
    </text>
    <defs>
      <linearGradient id="voltas-swoosh" x1="3" y1="29" x2="125" y2="29" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#0EA5E9" />
        <stop offset="100%" stopColor="#10B981" />
      </linearGradient>
    </defs>
  </svg>
);

interface DealerCertificateModalProps {
  brand: BrandItem | null;
  onClose: () => void;
}

export function DealerCertificateModal({ brand, onClose }: DealerCertificateModalProps) {
  return (
    <ModalShell
      isOpen={Boolean(brand)}
      onClose={onClose}
      maxWidthClass="max-w-lg"
      backdropClassName="bg-[#0F172A]/85 backdrop-blur-md"
      panelClassName="bg-[#00132c] rounded-2xl shadow-2xl border-2 border-amber-400 text-white"
      closeButtonClassName="text-slate-400 hover:text-white bg-[#000d1f] border border-[#002b54]"
      closeAriaLabel="Close certificate"
    >
      {brand && (
        <div className="p-4 sm:p-8 overflow-y-auto flex-1 font-sans">
          <div className="border-4 double border-[#002b54] rounded-xl p-5 sm:p-6 space-y-6 text-center relative overflow-hidden bg-[radial-gradient(ellipse_60%_50%_at_50%_50%,#001c3d,transparent_100%)]">
            <div className="absolute top-2 left-2 text-[8px] font-mono text-slate-400">
              CERTIFICATE NO: {brand.certificateNo}
            </div>

            <Award className="w-14 h-14 text-amber-400 mx-auto shrink-0" />

            <div className="space-y-1">
              <h3 className="text-lg font-black text-white uppercase tracking-tight">
                CERTIFICATE OF PARTNERSHIP
              </h3>
              <p className="text-[9px] text-slate-400 uppercase tracking-widest font-mono">
                AUTHORIZED DISTRIBUTION ENGINE CONTRACT
              </p>
            </div>

            <div className="w-12 h-0.5 bg-[#002b54] mx-auto" />

            <div className="space-y-2 text-slate-300">
              <p className="text-xs">
                This hereby certifies that our direct enterprise channel partner,
              </p>
              <h4 className="text-base font-black text-white">{COMPANY.legalEntityName}</h4>
              <p className="text-xs px-2 leading-relaxed">
                is fully registered, audited, and approved for sales, design calculations, piping
                layout, testing, commissioning, and warranty support of{' '}
                <strong className="text-white">{brand.name}</strong> cooling plants in India.
              </p>
            </div>

            <div className="bg-[#000a18]/40 p-4 rounded-xl border border-[#002b54]/40 text-xs text-slate-200 font-medium text-center space-y-1">
              <span className="font-bold text-amber-400 font-mono text-[9px] block uppercase tracking-wider">
                SECURED USER INTEREST ENTITLEMENT:
              </span>
              <div className="flex items-center justify-center gap-2 text-xs">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{brand.warrantyText}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 border-t pt-4 border-[#001c3d] text-left text-[9px] text-slate-400 font-mono">
              <div>
                <span className="block font-bold text-slate-400">WARRANTY BACKING:</span>
                <span>100% Genuine Direct Backed</span>
              </div>
              <div>
                <span className="block font-bold text-sky-400">GOLD STATUS SECURED:</span>
                <span>Active Registration Contract 2026</span>
              </div>
            </div>

            <div className="flex justify-between items-end pt-4 font-mono text-[8px] text-slate-500">
              <span>NEW DELHI HEAD OFFICES</span>
              <span className="text-[#38B2AC] font-bold">✓ STAMPED VALID</span>
            </div>
          </div>

          <div className="mt-5 flex justify-center">
            <button
              onClick={onClose}
              className="px-6 py-2 bg-slate-900 border border-[#002b54] hover:bg-slate-800 text-white rounded-lg text-xs font-bold transition-all font-sans cursor-pointer"
            >
              Close Certificate Verification
            </button>
          </div>
        </div>
      )}
    </ModalShell>
  );
}
