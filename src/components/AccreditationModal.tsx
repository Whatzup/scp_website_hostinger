import React from 'react';
import { ShieldCheck, ClipboardCheck } from 'lucide-react';
import { COMPANY } from '../config/company';
import ModalShell from './ModalShell';

export type AccreditationKind = 'gst' | 'msme';

interface AccreditationModalProps {
  kind: AccreditationKind | null;
  onClose: () => void;
}

const ACCREDITATION_CONFIG = {
  gst: {
    icon: ShieldCheck,
    iconBoxClass: 'bg-amber-400/10 border-amber-400/20 text-amber-400',
    title: 'GST Registration',
    subtitle: 'TAX COMPLIANT ENTITY',
    rows: [
      { label: 'Legal Name:', value: COMPANY.name },
      {
        label: 'GSTIN:',
        value: COMPANY.gstin,
        badgeClass:
          'text-emerald-400 font-mono bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20 inline-block w-max ml-auto tracking-wide',
      },
      { label: 'State Jurisdict.:', value: COMPANY.gstStateJurisdiction },
      {
        label: 'Status:',
        value: '● ACTIVE & VERIFIED',
        badgeClass:
          'font-extrabold text-[#002045] bg-emerald-400 px-2.5 py-0.5 rounded-full text-[10px] ml-auto w-max tracking-wide',
      },
      { label: 'Key HSN Code:', value: COMPANY.gstHsnCode, mono: true },
    ],
    footnote:
      '⚠️ This GSTIN credential is officially registered under the Goods and Services Tax Network (GSTN), Ministry of Finance, Government of India. It validates 100% tax integration for corporate accounting and input tax credit (ITC) claims on SLA contracts.',
  },
  msme: {
    icon: ClipboardCheck,
    iconBoxClass: 'bg-sky-500/10 border-sky-400/20 text-sky-400',
    title: 'MSME Accreditation',
    subtitle: 'UDYAM REGISTRATION',
    rows: [
      { label: 'Enterprise Name:', value: COMPANY.name },
      {
        label: 'Udyam No:',
        value: COMPANY.msmeUdyamNumber,
        badgeClass:
          'text-sky-400 font-mono bg-sky-400/10 px-2 py-0.5 rounded border border-sky-400/20 inline-block w-max ml-auto tracking-wide',
      },
      { label: 'Classification:', value: COMPANY.msmeClassification },
      {
        label: 'Major Activities:',
        value: 'Industrial Heating, Ventilation & AC (HVAC)',
      },
      { label: 'Key NIC Codes:', value: COMPANY.msmeNicCodes, mono: true },
    ],
    footnote:
      '🛡️ Registered with the Ministry of Micro, Small and Medium Enterprises, Government of India. This certification authorizes statutory benefit entitlements and underscores high-fidelity mechanical procurement compliance.',
  },
} as const;

export default function AccreditationModal({ kind, onClose }: AccreditationModalProps) {
  const cfg = kind ? ACCREDITATION_CONFIG[kind] : null;
  const Icon = cfg?.icon;

  return (
    <ModalShell
      isOpen={Boolean(cfg)}
      onClose={onClose}
      maxWidthClass="max-w-md"
      backdropClassName="bg-slate-950/80 backdrop-blur-md"
      panelClassName="bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl"
      closeButtonClassName="text-slate-400 hover:text-white hover:bg-slate-800 bg-transparent"
      closeButtonId="close-accreditation-modal"
      closeAriaLabel="Close"
      animated={false}
      zIndexClass="z-[1000]"
    >
      {cfg && Icon && (
        <>
          <div className="p-6 sm:p-8 space-y-6 overflow-y-auto flex-1">
            <div className="flex items-center gap-4 border-b border-slate-800 pb-4 pr-10">
              <div
                className={`w-12 h-12 rounded-2xl border flex items-center justify-center shrink-0 ${cfg.iconBoxClass}`}
              >
                <Icon className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-black text-white font-sans leading-tight">
                  {cfg.title}
                </h3>
                <p className="text-[10px] font-mono text-slate-400 tracking-wider">
                  {cfg.subtitle}
                </p>
              </div>
            </div>

            <div className="space-y-4 text-xs font-sans">
              {cfg.rows.map((row) => (
                <div
                  key={row.label}
                  className="grid grid-cols-3 py-2 border-b border-slate-800/50 gap-2 items-center"
                >
                  <span className="text-slate-400 font-medium">{row.label}</span>
                  {'badgeClass' in row ? (
                    <span className={`font-bold col-span-2 text-right ${row.badgeClass}`}>
                      {row.value}
                    </span>
                  ) : (
                    <span
                      className={`col-span-2 text-right ${
                        'mono' in row && row.mono
                          ? 'text-slate-300 font-mono'
                          : 'text-white font-bold'
                      }`}
                    >
                      {row.value}
                    </span>
                  )}
                </div>
              ))}
            </div>

            <div className="bg-slate-950/50 rounded-2xl p-4 text-[10px] text-slate-400 leading-relaxed border border-slate-800">
              {cfg.footnote}
            </div>
          </div>

          <div className="bg-slate-950/80 px-6 py-4 flex justify-end border-t border-slate-800 shrink-0">
            <button
              onClick={onClose}
              className="bg-sky-500 hover:bg-sky-600 text-slate-950 font-sans font-bold text-xs px-5 py-2.5 rounded-xl transition-all cursor-pointer"
            >
              Close Verification
            </button>
          </div>
        </>
      )}
    </ModalShell>
  );
}
