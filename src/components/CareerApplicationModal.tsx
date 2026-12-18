import React from 'react';
import { Briefcase, Loader2, Send, X } from 'lucide-react';
import type { CareerOpportunity } from '../data';
import { useLeadForm } from '../hooks/useLeadForm';
import FormErrorBanner from './FormErrorBanner';
import LeadFormFields from './LeadFormFields';
import LeadSuccessCard from './LeadSuccessCard';
import ModalShell from './ModalShell';

interface CareerApplicationModalProps {
  role: CareerOpportunity | null;
  onClose: () => void;
}

export default function CareerApplicationModal({ role, onClose }: CareerApplicationModalProps) {
  const [successApply, setSuccessApply] = React.useState(false);
  const [applicationId, setApplicationId] = React.useState('');

  const { values, setField, loading, errorMsg, resetForm, handleSubmit } = useLeadForm({
    fallbackLabel: 'application',
    errorFallback: 'Could not submit application. Please verify your details and try again.',
    getLeadFor: () => `Career Application — ${role?.title || 'Open Role'}`,
    onSuccess: (lead) => {
      setApplicationId(`HR-${lead.id}`);
      setSuccessApply(true);
    },
  });

  const handleClose = () => {
    setSuccessApply(false);
    setApplicationId('');
    resetForm();
    onClose();
  };

  return (
    <ModalShell
      isOpen={Boolean(role)}
      onClose={handleClose}
      maxWidthClass="max-w-lg"
      backdropClassName="bg-[#0F172A]/80 backdrop-blur-sm"
      panelClassName="bg-white text-slate-800 rounded-2xl shadow-2xl border border-emerald-100"
      animated={false}
      showCloseButton={false}
    >
      {role && (
        <>
          <div className="bg-[#002045] text-white p-6 flex justify-between items-center sm:px-8 shrink-0">
            <div className="space-y-1">
              <div className="flex items-center gap-1.5">
                <Briefcase className="w-4.5 h-4.5 text-emerald-400" />
                <span className="text-[10px] font-bold font-mono text-emerald-300 uppercase tracking-widest leading-none">
                  ACTIVE VACANCY RECRUITMENT
                </span>
              </div>
              <h4 className="text-lg font-black">{role.title}</h4>
              <p className="text-xs text-slate-300 font-mono">
                {role.type} | {role.location}
              </p>
            </div>
            <button
              onClick={handleClose}
              className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-white/10 text-white transition-colors cursor-pointer"
              id="close-careers-modal"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {!successApply ? (
            <form
              onSubmit={handleSubmit}
              className="p-6 sm:p-8 space-y-5 overflow-y-auto flex-1"
            >
              <div className="space-y-2 bg-slate-50 p-4 rounded-xl border border-slate-200">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block font-mono">
                  CRITICAL QUALIFICATION CRITERIA:
                </span>
                <ul className="space-y-1.5 text-xs text-slate-600 leading-normal">
                  {role.requirements.map((reqStr: string, idx: number) => (
                    <li key={idx} className="flex gap-2 items-start pl-1">
                      <span className="text-emerald-500 font-bold">•</span>
                      <span>{reqStr}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <FormErrorBanner message={errorMsg} />

              <h5 className="text-xs font-bold text-primary border-b pb-1">Candidate Details</h5>

              <LeadFormFields values={values} onChange={setField} variant="compact" />

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleClose}
                  className="flex-1 py-3 text-center border rounded-xl font-bold text-xs text-slate-600 hover:bg-slate-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 py-3 bg-emerald-500 text-slate-950 hover:bg-emerald-400 font-extrabold text-xs rounded-xl transition-all shadow-md flex items-center justify-center gap-1 cursor-pointer"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    <>
                      <Send className="w-3.5 h-3.5" />
                      Submit Application
                    </>
                  )}
                </button>
              </div>
            </form>
          ) : (
            <div className="overflow-y-auto flex-1 bg-emerald-50/20">
              <LeadSuccessCard
                accent="emerald"
                title="Application Registered!"
                subtitle={
                  <>
                    Thanks <strong className="text-slate-900">{values.contactName}</strong>! Your
                    details have been recorded for{' '}
                    <strong className="text-slate-900">{role.title}</strong>.
                  </>
                }
                refLabel="INDEX ID:"
                refId={applicationId}
                statusBadge="REGISTERED"
                rows={[
                  { label: 'Contact Name:', value: values.contactName },
                  { label: 'Email Id:', value: values.emailId },
                  {
                    label: 'Mobile Number:',
                    value: `+91 ${values.mobileNumber}`,
                    valueClassName: 'font-mono text-slate-700',
                  },
                  {
                    label: 'Applied For:',
                    value: `Career Application — ${role.title}`,
                    valueClassName: 'text-[#1960a3] font-semibold',
                  },
                  { label: 'Building/Industry:', value: values.buildingIndustryType },
                  {
                    label: 'Survey Date:',
                    value: values.surveyDate,
                    valueClassName: 'text-teal-700 font-bold',
                  },
                ]}
                actionLabel="Done"
                actionVariant="primary"
                onAction={handleClose}
              />
            </div>
          )}
        </>
      )}
    </ModalShell>
  );
}
