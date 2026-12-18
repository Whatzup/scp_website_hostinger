import React from 'react';
import { Award } from 'lucide-react';
import ModalShell from './ModalShell';
import type { ServiceCatalogItem } from '../data/servicesCatalog';

interface ServiceCatalogModalProps {
  service: ServiceCatalogItem | null;
  onClose: () => void;
  onRequestSurvey: (serviceTitle: string) => void;
}

const CHECKLIST_ITEMS = [
  'ASHRAE Standard',
  'WGS84 Coordinates',
  '450 PSI Pressure',
  '0% Leak Verified',
];

export default function ServiceCatalogModal({
  service,
  onClose,
  onRequestSurvey,
}: ServiceCatalogModalProps) {
  return (
    <ModalShell
      isOpen={Boolean(service)}
      onClose={onClose}
      maxWidthClass="max-w-md"
      backdropClassName="bg-[#0F172A]/70 backdrop-blur-sm"
      panelClassName="bg-white rounded-2xl shadow-2xl border border-sky-200"
      closeButtonClassName="text-slate-400 hover:text-slate-700 bg-slate-50 hover:bg-slate-200"
      closeButtonId="close-srv-modal-btn"
      closeAriaLabel="Close service specs"
      animated={false}
    >
      {service && (
        <>
          <div className="p-6 bg-[#002045] text-white space-y-1 pr-14 shrink-0">
            <div className="flex items-center gap-1.5">
              <Award className="w-5 h-5 text-amber-400" />
              <span className="text-[10px] font-bold font-mono tracking-widest text-[#BEE3F8] uppercase">
                DAIKIN &amp; VOLTAS SPECIFICATION
              </span>
            </div>
            <h4 className="text-xl font-bold font-sans">{service.title}</h4>
            <p className="text-xs text-sky-300 font-mono">
              Commissioning velocity index: {service.cfmRate}
            </p>
          </div>

          <div className="p-6 space-y-4 overflow-y-auto flex-1">
            <p className="text-xs text-slate-600 leading-relaxed">{service.specs}</p>

            <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 space-y-2 text-xs">
              <span className="font-bold text-slate-700 block text-xs">
                🛠️ Engineering Gateway Checklists:
              </span>
              <div className="grid grid-cols-2 gap-2 text-[11px] text-slate-500">
                {CHECKLIST_ITEMS.map((item) => (
                  <div key={item} className="flex items-center gap-1.5">
                    <span className="text-emerald-500">✓</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-slate-50 p-4 border-t border-slate-200 flex justify-end gap-2 px-6 shrink-0">
            <button
              onClick={onClose}
              className="px-4 py-2 border border-slate-300 rounded-lg text-slate-700 text-xs font-bold hover:bg-slate-100 cursor-pointer"
            >
              Go Back
            </button>
            <button
              onClick={() => {
                const srvTitle = service.title;
                onClose();
                onRequestSurvey(srvTitle);
              }}
              className="px-5 py-2 bg-amber-400 text-[#002045] rounded-lg text-xs font-bold hover:bg-amber-500 active:scale-95 transition-all cursor-pointer"
            >
              Request Free Survey
            </button>
          </div>
        </>
      )}
    </ModalShell>
  );
}
