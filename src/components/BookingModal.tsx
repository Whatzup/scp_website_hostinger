import React, { useEffect, useState } from 'react';
import { Loader2, X } from 'lucide-react';
import { LeadRecord, resolveBuildingType } from '../utils/leadsApi';
import { useLeadForm } from '../hooks/useLeadForm';
import FormErrorBanner from './FormErrorBanner';
import LeadFormFields from './LeadFormFields';
import LeadSuccessCard from './LeadSuccessCard';
import ModalShell from './ModalShell';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedCategory?: string;
  leadFor?: string;
  prefill?: {
    buildingType?: string;
    estimatedTR?: number;
    areaSqFt?: number;
  } | null;
}

export default function BookingModal({
  isOpen,
  onClose,
  selectedCategory,
  leadFor,
  prefill,
}: BookingModalProps) {
  const [successLead, setSuccessLead] = useState<LeadRecord | null>(null);

  const resolvedLeadFor = (leadFor || selectedCategory || 'General Site Survey').trim();

  const { values, setField, loading, errorMsg, resetForm, handleSubmit } = useLeadForm({
    fallbackLabel: 'booking',
    errorFallback: 'Unable to submit site survey request. Please try again.',
    getLeadFor: () => resolvedLeadFor,
    onSuccess: (lead) => {
      setSuccessLead({
        ...lead,
        mobileNumber: lead.mobileNumber.startsWith('+91')
          ? lead.mobileNumber
          : `+91 ${lead.mobileNumber}`,
        leadFor: lead.leadFor || resolvedLeadFor,
      });
    },
  });

  useEffect(() => {
    if (!isOpen) return;
    if (prefill?.buildingType) {
      setField('buildingIndustryType', resolveBuildingType(prefill.buildingType));
      return;
    }
    if (selectedCategory) {
      setField('buildingIndustryType', resolveBuildingType(selectedCategory));
    }
  }, [selectedCategory, prefill, isOpen, setField]);

  const handleReset = () => {
    resetForm();
    setSuccessLead(null);
    onClose();
  };

  return (
    <ModalShell
      isOpen={isOpen}
      onClose={onClose}
      maxWidthClass="max-w-xl"
      backdropClassName="bg-[#0F172A]/80 backdrop-blur-sm"
      panelClassName="bg-white rounded-2xl high-depth border border-[#BEE3F8]"
      animated={false}
      showCloseButton={false}
    >
      <div className="bg-[#002045] text-white p-6 flex justify-between items-center sm:px-8 shrink-0">
        <div>
          <div className="flex items-center gap-2">
            <span className="bg-amber-400 text-[#002045] text-[10px] font-bold px-2 py-0.5 rounded">
              SITE SURVEY
            </span>
            <span className="text-xs text-amber-300 font-semibold">PAN India Coverage</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-bold font-sans tracking-tight mt-1">
            Book Free Site Survey
          </h3>
          <p className="text-xs sm:text-sm text-[#BEE3F8] opacity-90 mt-0.5">
            {leadFor && leadFor !== 'General Site Survey'
              ? `Inquiry For: ${leadFor}`
              : 'Commercial • Industrial • Residential HVAC Engineering'}
          </p>
        </div>
        <button
          onClick={onClose}
          className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-white/10 text-white transition-colors cursor-pointer"
          id="close-booking-modal-btn"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {!successLead ? (
        <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-5 overflow-y-auto flex-1">
          <div className="bg-blue-50 border border-blue-100 rounded-lg p-3 text-xs text-[#1960a3] flex items-start gap-2">
            <span className="font-bold">✨ Genuine Guarantees:</span>
            <span>
              We assign an ASHRAE/ISHRAE Certified Lead HVAC Design Engineer for your site survey.
            </span>
          </div>

          <LeadFormFields values={values} onChange={setField} variant="modal" />

          <FormErrorBanner message={errorMsg} />

          <div className="pt-2 flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-3.5 border border-slate-300 rounded-lg font-bold text-sm text-slate-700 hover:bg-slate-50 active:scale-95 transition-all text-center cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 py-3.5 bg-amber-400 text-[#002045] rounded-lg font-extrabold text-sm hover:bg-amber-500 active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md"
              id="submit-booking-btn"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Submitting...
                </>
              ) : (
                'Book Free Site Survey'
              )}
            </button>
          </div>
          <p className="text-center text-[11px] text-slate-500">
            * Zero survey fees. Priority engineering review included.
          </p>
        </form>
      ) : (
        <div className="overflow-y-auto flex-1">
          <LeadSuccessCard
            accent="teal"
            title="Site Survey Locked!"
            subtitle="Your site survey request has been scheduled. Here is your confirmation receipt:"
            refLabel="REQUEST ID:"
            refId={`B-${successLead.id}`}
            rows={[
              {
                label: 'Contact Name:',
                value: successLead.contactName,
                valueClassName: 'font-bold text-slate-800',
              },
              { label: 'Email Id:', value: successLead.emailId },
              {
                label: 'Mobile Number:',
                value: successLead.mobileNumber,
                valueClassName: 'font-mono text-slate-800 font-bold',
              },
              {
                label: 'Inquiry For:',
                value: successLead.leadFor || 'General Site Survey',
                valueClassName: 'font-semibold text-[#1960a3]',
              },
              { label: 'Building/Industry:', value: successLead.buildingIndustryType },
              {
                label: 'Survey Date:',
                value: successLead.surveyDate,
                valueClassName: 'font-medium text-teal-700',
              },
            ]}
            footnote={
              <>
                A certified engineer will call you at{' '}
                <span className="font-bold text-[#002045]">{successLead.mobileNumber}</span> to
                confirm the visit.
              </>
            }
            actionLabel="Done"
            actionId="confirm-booking-completed"
            actionVariant="primary"
            onAction={handleReset}
          />
        </div>
      )}
    </ModalShell>
  );
}
