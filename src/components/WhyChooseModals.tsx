import React from 'react';
import { Bolt, Check } from 'lucide-react';
import ModalShell from './ModalShell';
import { SMART_TIPS, type WhyChooseItem } from '../data/whyChooseUs';

interface SmartTipsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SmartTipsModal({ isOpen, onClose }: SmartTipsModalProps) {
  return (
    <ModalShell
      isOpen={isOpen}
      onClose={onClose}
      maxWidthClass="max-w-lg"
      backdropClassName="bg-[#002045]/60 backdrop-blur-sm"
      panelClassName="bg-white rounded-2xl shadow-2xl border border-sky-100"
      closeButtonClassName="text-slate-400 hover:text-slate-700 bg-slate-100 hover:bg-slate-200"
      closeButtonId="close-tips-modal-btn"
      closeAriaLabel="Close"
      animated={false}
    >
      <div className="p-6 bg-[#002045] text-white shrink-0">
        <div className="flex items-center gap-2 pr-8">
          <Bolt className="w-6 h-6 text-[#F6AD55] fill-[#F6AD55]" />
          <h4 className="text-base font-bold font-sans">Commercial Energy Efficiency Guide</h4>
        </div>
        <p className="text-xs text-sky-300 mt-1">
          Direct practices to reduce heavy tonnage electricity bills
        </p>
      </div>

      <div className="p-6 space-y-4 overflow-y-auto flex-1">
        {SMART_TIPS.map((tip) => {
          const IconComp = tip.icon;
          return (
            <div
              key={tip.title}
              className="flex gap-4 p-3.5 border border-slate-100 bg-slate-50/50 rounded-xl hover:bg-slate-50"
            >
              <div className="text-[#1960a3] shrink-0 pt-0.5">
                <IconComp className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <p className="font-extrabold text-xs text-[#002045] font-sans uppercase tracking-tight">
                  {tip.title}
                </p>
                <p className="text-xs text-slate-600 leading-relaxed">{tip.desc}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="bg-slate-50 p-4 border-t border-slate-200 flex justify-end px-6 shrink-0">
        <button
          onClick={onClose}
          className="px-5 py-2 bg-[#002045] text-white rounded-xl font-bold text-xs hover:bg-[#1960a3] active:scale-95 transition-all text-center cursor-pointer"
        >
          Understood!
        </button>
      </div>
    </ModalShell>
  );
}

interface CredentialDetailModalProps {
  item: WhyChooseItem | null;
  onClose: () => void;
}

export function CredentialDetailModal({ item, onClose }: CredentialDetailModalProps) {
  return (
    <ModalShell
      isOpen={Boolean(item)}
      onClose={onClose}
      maxWidthClass="max-w-lg"
      backdropClassName="bg-[#00132c]/80 backdrop-blur-sm"
      panelClassName="bg-white rounded-3xl shadow-2xl border border-sky-100"
      closeButtonClassName="text-slate-400 hover:text-slate-700 bg-slate-100 hover:bg-slate-200"
      closeAriaLabel="Close"
      animated={false}
    >
      {item && (
        <>
          <div className="p-6 bg-slate-50 border-b border-slate-100 space-y-2 shrink-0 pr-14">
            <span className="text-[10px] font-mono font-black tracking-widest uppercase bg-emerald-50 text-emerald-700 border border-emerald-100 px-2.5 py-1 rounded inline-block">
              SECURED SYSTEM STANDARD: {item.badge}
            </span>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#002045] text-white flex items-center justify-center shrink-0">
                {React.createElement(item.icon, { className: 'w-5 h-5' })}
              </div>
              <h4 className="text-lg font-black text-[#002045] font-sans">{item.title}</h4>
            </div>
          </div>

          <div className="p-6 space-y-4 overflow-y-auto flex-1">
            <p className="text-xs text-slate-500 leading-relaxed font-sans italic">
              &ldquo;{item.desc}&rdquo;
            </p>

            <div className="space-y-3.5 pt-2">
              <h5 className="text-[10px] font-mono font-bold tracking-wider text-slate-400 uppercase">
                Technical Credentials &amp; Audited Specs:
              </h5>
              <ul className="space-y-3">
                {item.bullets.map((bullet, idx) => (
                  <li
                    key={idx}
                    className="flex gap-2.5 items-start text-xs text-slate-700 leading-relaxed font-sans"
                  >
                    <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5 bg-emerald-50 rounded-full p-0.5 border border-emerald-100" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="bg-slate-50 p-4 border-t border-slate-200 flex justify-end px-6 shrink-0">
            <button
              onClick={onClose}
              className="px-5 py-2 bg-[#002045] text-white rounded-xl font-bold text-xs hover:bg-[#1960a3] active:scale-95 transition-all text-center cursor-pointer"
            >
              Close Specifics
            </button>
          </div>
        </>
      )}
    </ModalShell>
  );
}
