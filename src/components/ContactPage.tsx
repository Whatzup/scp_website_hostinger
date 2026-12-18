import React, { useState } from 'react';
import { Briefcase, Loader2, Lock, Send } from 'lucide-react';
import { COMPANY } from '../config/company';
import { useLeadForm } from '../hooks/useLeadForm';
import FormErrorBanner from './FormErrorBanner';
import LeadFormFields from './LeadFormFields';
import LeadSuccessCard from './LeadSuccessCard';
import SectionHeader from './SectionHeader';
import ContactSidebar from './ContactSidebar';

const ENGINEERS_LIST = [
  'Er. Abhinav Sharma (VRV Specialist)',
  'Er. Rachel Geller (Chiller Systems Expert)',
  'Er. Mohammad Yusuf (SLA Operations Head)',
  'Er. Sandeep Mittal (Static Pressure & Ducts)',
];

export default function ContactPage() {
  const [success, setSuccess] = useState(false);
  const [ticketId, setTicketId] = useState('');
  const [assignedEngineer, setAssignedEngineer] = useState('');

  const { values, setField, loading, errorMsg, resetForm, handleSubmit } = useLeadForm({
    fallbackLabel: 'consultation',
    errorFallback: `Unable to submit consultation query. Please call ${COMPANY.phoneDisplay}.`,
    getLeadFor: () => 'Contact Page — Engineering Survey',
    onSuccess: (lead) => {
      setTicketId('SCP-TKT-' + lead.id);
      setAssignedEngineer(ENGINEERS_LIST[lead.id % ENGINEERS_LIST.length]);
      setSuccess(true);
    },
  });

  const handleReset = () => {
    resetForm();
    setSuccess(false);
    setTicketId('');
  };

  return (
    <div className="py-16 bg-[#f8fafc] sm:py-24">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader
          eyebrow="NCR MECHANICAL HUB"
          title="Connect With Our Engineering Desk"
          description="Have a requirement for multi-zone VRV layouts, chillers, or preventive AMC SLAs? Schedule your site survey with our engineering team."
          eyebrowClassName="bg-[#1960a3]/10 text-[#1960a3] border border-[#1960a3]/20"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 bg-white p-6 sm:p-10 rounded-3xl border border-slate-200 shadow-md">
            {!success ? (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="border-b border-slate-100 pb-5 space-y-1">
                  <h3 className="text-lg font-black text-[#002045] font-sans flex items-center gap-2">
                    <Briefcase className="w-5 h-5 text-[#1960a3] shrink-0" />
                    Schedule HVAC Engineering Survey
                  </h3>
                  <p className="text-xs text-slate-500">
                    All fields marked with * are required to schedule your engineer callback.
                  </p>
                </div>

                <LeadFormFields values={values} onChange={setField} variant="contact" />

                <FormErrorBanner message={errorMsg} />

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-[#002045] text-white py-4 rounded-xl font-bold text-xs sm:text-sm hover:bg-[#1960a3] active:scale-[0.98] transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer font-sans"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin text-white" />
                      <span>Submitting Request...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4 text-white" />
                      <span>Request Free Site Survey</span>
                    </>
                  )}
                </button>

                <div className="flex gap-2.5 items-center p-3 bg-emerald-50 rounded-xl border border-emerald-100 text-[10px] text-emerald-800 font-mono">
                  <Lock className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>
                    SECURE GATEWAY: 100% spam-free. Your details are used only for your HVAC
                    consultation.
                  </span>
                </div>
              </form>
            ) : (
              <LeadSuccessCard
                accent="blue"
                title="Mechanical Consultation Authorized!"
                subtitle={
                  <>
                    Hello <strong className="text-slate-800 font-bold">{values.contactName}</strong>
                    , your request for{' '}
                    <span className="font-semibold text-slate-800">
                      {values.buildingIndustryType}
                    </span>{' '}
                    has been routed to our NCR engineering team.
                  </>
                }
                refLabel="TRACKING NO:"
                refId={ticketId}
                statusBadge="QUEUED & ACTIVE"
                assignedEngineer={assignedEngineer}
                rows={[
                  { label: 'EMAIL ID:', value: values.emailId },
                  {
                    label: 'LEAD FOR:',
                    value: 'Contact Page — Engineering Survey',
                    valueClassName: 'font-bold text-[#1960a3]',
                  },
                  { label: 'BUILDING/INDUSTRY:', value: values.buildingIndustryType },
                  {
                    label: 'SURVEY DATE:',
                    value: values.surveyDate,
                    valueClassName: 'font-bold text-amber-600',
                  },
                ]}
                footnote={
                  <>
                    Confirmation callback scheduled for{' '}
                    <strong>+91 {values.mobileNumber}</strong>.
                  </>
                }
                actionLabel="Submit another inquiry"
                actionVariant="subtle"
                onAction={handleReset}
              />
            )}
          </div>

          <ContactSidebar />
        </div>
      </div>
    </div>
  );
}
