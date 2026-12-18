import React from 'react';
import { Award, CheckCircle2, RefreshCw } from 'lucide-react';

export interface LeadReceiptRow {
  label: string;
  value: string;
  valueClassName?: string;
}

interface LeadSuccessCardProps {
  title: string;
  subtitle: React.ReactNode;
  refLabel: string;
  refId: string;
  rows: LeadReceiptRow[];
  statusBadge?: string;
  accent?: 'emerald' | 'teal' | 'blue';
  assignedEngineer?: string;
  footnote?: React.ReactNode;
  actionLabel: string;
  actionId?: string;
  actionVariant?: 'link' | 'primary' | 'subtle';
  onAction: () => void;
}

const ACCENT_MAP = {
  emerald: {
    iconWrap: 'bg-emerald-100 border-emerald-200 text-emerald-600',
    box: 'bg-emerald-50/40 border-dashed border-emerald-200',
    status: 'text-emerald-600',
  },
  teal: {
    iconWrap: 'bg-teal-100 border-teal-200 text-teal-600',
    box: 'bg-[#BEE3F8]/20 border-[#BEE3F8]',
    status: 'text-teal-700',
  },
  blue: {
    iconWrap: 'bg-emerald-100 border-emerald-200 text-emerald-600',
    box: 'bg-slate-50 border-slate-200',
    status: 'text-blue-600',
  },
} as const;

export default function LeadSuccessCard({
  title,
  subtitle,
  refLabel,
  refId,
  rows,
  statusBadge,
  accent = 'blue',
  assignedEngineer,
  footnote,
  actionLabel,
  actionId,
  actionVariant = 'primary',
  onAction,
}: LeadSuccessCardProps) {
  const styles = ACCENT_MAP[accent];

  return (
    <div className="p-4 sm:p-6 text-center space-y-6">
      <div
        className={`mx-auto w-14 h-14 rounded-full border flex items-center justify-center ${styles.iconWrap}`}
      >
        <CheckCircle2 className="w-8 h-8" />
      </div>

      <div className="space-y-2">
        <h4 className="text-xl font-black text-[#002045] font-sans leading-tight">{title}</h4>
        <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
          {subtitle}
        </p>
      </div>

      <div
        className={`border-2 rounded-2xl p-4 sm:p-5 text-left text-xs space-y-2.5 max-w-md mx-auto relative overflow-hidden ${styles.box}`}
      >
        <div className="flex justify-between items-center border-b pb-2 border-slate-200/80 font-mono text-[10px]">
          <span className="text-slate-400 uppercase">{refLabel}</span>
          <span className="font-bold text-[#002045]">{refId}</span>
        </div>

        {rows.map((row) => (
          <div key={row.label} className="flex justify-between gap-4">
            <span className="text-slate-400 shrink-0">{row.label}</span>
            <span
              className={`text-right break-all ${row.valueClassName || 'font-medium text-slate-800'}`}
            >
              {row.value}
            </span>
          </div>
        ))}

        {assignedEngineer && (
          <div className="border-t pt-2.5 border-slate-200/80 flex flex-col gap-1 font-mono">
            <span className="text-slate-400 text-[10px]">MONITORING ENGINEER ASSIGNED:</span>
            <span className="font-black text-[#1960a3] flex items-center gap-1.5">
              <Award className="w-3.5 h-3.5 text-amber-500 shrink-0" />
              {assignedEngineer}
            </span>
          </div>
        )}

        {statusBadge && (
          <div className="flex justify-between border-t border-slate-200/80 pt-2 text-[10px] font-mono text-slate-400">
            <span>STATUS:</span>
            <span className={`font-bold uppercase ${styles.status}`}>{statusBadge}</span>
          </div>
        )}
      </div>

      {footnote && <p className="text-[11px] text-slate-500 max-w-sm mx-auto">{footnote}</p>}

      {actionVariant === 'link' ? (
        <button
          type="button"
          onClick={onAction}
          id={actionId}
          className="text-xs font-extrabold text-blue-600 hover:underline flex items-center gap-1 mx-auto cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          {actionLabel}
        </button>
      ) : actionVariant === 'subtle' ? (
        <button
          type="button"
          onClick={onAction}
          id={actionId}
          className="inline-flex items-center gap-1.5 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-black rounded-lg transition-colors cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>{actionLabel}</span>
        </button>
      ) : (
        <button
          type="button"
          onClick={onAction}
          id={actionId}
          className="px-8 py-3 bg-[#002045] text-white rounded-xl font-bold text-xs sm:text-sm hover:bg-[#1960a3] active:scale-95 transition-all cursor-pointer"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}
