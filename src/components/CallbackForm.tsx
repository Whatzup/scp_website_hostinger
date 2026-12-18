import React, { useState } from 'react';
import { Loader2, MessageSquare, Phone, Send, Sparkles } from 'lucide-react';
import { COMPANY } from '../config/company';
import { LeadRecord } from '../utils/leadsApi';
import { useLeadForm } from '../hooks/useLeadForm';
import FormErrorBanner from './FormErrorBanner';
import LeadFormFields from './LeadFormFields';
import LeadSuccessCard from './LeadSuccessCard';

export default function CallbackForm() {
  const [submittedLead, setSubmittedLead] = useState<LeadRecord | null>(null);

  const { values, setField, loading, errorMsg, resetForm, handleSubmit } = useLeadForm({
    fallbackLabel: 'inquiry',
    errorFallback: `Unable to submit inquiry right now. Please call us directly at ${COMPANY.phoneDisplay}.`,
    getLeadFor: () => 'Engineering Callback (Home Page)',
    onSuccess: (lead) => setSubmittedLead(lead),
  });

  const handleReset = () => {
    resetForm();
    setSubmittedLead(null);
  };

  return (
    <section className="pb-16 pt-6 bg-slate-50" id="contact">
      <div className="max-w-7xl mx-auto px-6">
        <div className="bg-gradient-to-br from-blue-50/60 to-white rounded-[32px] sm:rounded-[40px] p-6 sm:p-10 md:p-12 border border-blue-100/80 overflow-hidden relative shadow-sm">
          <div className="absolute -top-24 -right-24 w-80 h-80 bg-[#1960a3]/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-amber-400/5 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
            <div className="lg:col-span-5 space-y-6 sm:space-y-8">
              <span className="bg-[#1960a3]/10 text-[#1960a3] font-mono font-black uppercase text-xs px-3.5 py-1.5 rounded-full border border-[#1960a3]/15 tracking-wider inline-block">
                DIRECT PROJECT DESK
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#002045] font-sans leading-tight">
                Request an Engineering Callback
              </h2>

              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Share your contact details and preferred survey date to connect directly with our
                authorized Daikin and Voltas project coordinators.
              </p>

              <div className="space-y-4 pt-2">
                <a
                  href={COMPANY.phoneHref}
                  className="flex items-center gap-4 p-3 rounded-2xl border border-dashed border-sky-200/60 bg-white/50 hover:bg-white transition-colors group"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#002045] flex items-center justify-center text-white shrink-0 group-hover:scale-105 transition-transform">
                    <Phone className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider font-sans">
                      CALL DIRECT HELPLINE
                    </p>
                    <p className="font-sans font-extrabold text-base text-primary leading-none mt-1">
                      {COMPANY.phoneDisplay}
                    </p>
                  </div>
                </a>

                <a
                  href={COMPANY.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-3 rounded-2xl border border-dashed border-emerald-300/40 bg-white/50 hover:bg-white transition-colors group"
                >
                  <div className="w-11 h-11 rounded-xl bg-emerald-600 flex items-center justify-center text-white shrink-0 group-hover:scale-105 transition-transform">
                    <MessageSquare className="w-4 h-4 text-white fill-white" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-emerald-500 uppercase tracking-wider font-sans">
                      WHATSAPP SECURE DIRECT
                    </p>
                    <p className="font-sans font-extrabold text-base text-primary leading-none mt-1 flex items-center gap-1.5">
                      Chat Now{' '}
                      <span className="text-[10px] font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-100">
                        Online
                      </span>
                    </p>
                  </div>
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-3xl shadow-sm border border-slate-200">
              {!submittedLead ? (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="border-b border-slate-100 pb-3">
                    <h3 className="text-base font-extrabold text-primary font-sans flex items-center gap-2">
                      <Sparkles className="w-4.5 h-4.5 text-amber-500" />
                      Schedule Site Survey &amp; Inquiry
                    </h3>
                    <p className="text-xs text-slate-500 mt-1">
                      All fields below are required so our engineer can confirm your survey slot.
                    </p>
                  </div>

                  <FormErrorBanner message={errorMsg} />

                  <LeadFormFields values={values} onChange={setField} variant="callback" />

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-[#0F172A] hover:bg-primary text-white py-4 rounded-xl font-bold text-sm sm:text-base transition-all active:scale-95 shadow-md flex items-center justify-center gap-2 cursor-pointer mt-1"
                    id="submit-callback-btn"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin text-white" />
                        Submitting your inquiry...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4 text-emerald-400" />
                        Schedule Free Site Survey
                      </>
                    )}
                  </button>

                  <p className="text-center text-[10px] text-slate-400 leading-relaxed font-sans">
                    Guaranteed spam-free. Your inquiry details are kept strictly confidential for
                    engineering follow-up.
                  </p>
                </form>
              ) : (
                <LeadSuccessCard
                  accent="blue"
                  title="Inquiry Registered Successfully!"
                  subtitle={
                    <>
                      Thank you{' '}
                      <span className="font-bold text-slate-800">{submittedLead.contactName}</span>,
                      your survey request has been logged.
                    </>
                  }
                  refLabel="INQUIRY REFERENCE ID:"
                  refId={`#${submittedLead.id}`}
                  statusBadge={submittedLead.status || 'PENDING'}
                  rows={[
                    { label: 'Contact Name:', value: submittedLead.contactName },
                    { label: 'Email Id:', value: submittedLead.emailId },
                    {
                      label: 'Mobile Number:',
                      value: `+91 ${submittedLead.mobileNumber}`,
                      valueClassName: 'font-mono text-slate-800 font-semibold',
                    },
                    {
                      label: 'Lead For:',
                      value: submittedLead.leadFor || 'Engineering Callback (Home Page)',
                      valueClassName: 'font-semibold text-[#1960a3]',
                    },
                    { label: 'Building/Industry:', value: submittedLead.buildingIndustryType },
                    {
                      label: 'Survey Date:',
                      value: submittedLead.surveyDate,
                      valueClassName: 'font-mono text-slate-800 font-semibold',
                    },
                  ]}
                  actionLabel="Submit Another Inquiry"
                  actionVariant="link"
                  onAction={handleReset}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
