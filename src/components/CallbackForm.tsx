import React, { useState } from 'react';
import { Phone, MessageSquare, Loader2, CheckCircle2, RefreshCw, Calendar, Mail, Landmark, User, Sparkles, Send } from 'lucide-react';
import { COMPANY } from '../config/company';
import {
  BUILDING_INDUSTRY_TYPES,
  getErrorMessage,
  getTomorrowDateStr,
  LeadRecord,
  submitLead,
} from '../utils/leadsApi';

export default function CallbackForm() {
  const [contactName, setContactName] = useState('');
  const [emailId, setEmailId] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [buildingIndustryType, setBuildingIndustryType] = useState<string>(BUILDING_INDUSTRY_TYPES[0]);
  const [surveyDate, setSurveyDate] = useState('');

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [submittedLead, setSubmittedLead] = useState<LeadRecord | null>(null);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (contactName.trim().length < 2) {
      setErrorMsg('Contact Name is required (at least 2 characters).');
      return;
    }
    if (!emailId.trim()) {
      setErrorMsg('Email Id is required.');
      return;
    }
    if (mobileNumber.replace(/\D/g, '').length !== 10) {
      setErrorMsg('A valid 10-digit Mobile Number is required.');
      return;
    }
    if (!buildingIndustryType) {
      setErrorMsg('Building/Industry Type is required.');
      return;
    }
    if (!surveyDate) {
      setErrorMsg('Survey Date is required.');
      return;
    }

    setLoading(true);

    try {
      const lead = await submitLead(
        {
          contactName: contactName.trim(),
          emailId: emailId.trim(),
          mobileNumber: mobileNumber.trim(),
          buildingIndustryType,
          surveyDate,
          leadFor: 'Engineering Callback (Home Page)',
        },
        'inquiry'
      );

      setSubmittedLead(lead);
      setSuccess(true);
    } catch (err: unknown) {
      setErrorMsg(
        getErrorMessage(
          err,
          `Unable to submit inquiry right now. Please call us directly at ${COMPANY.phoneDisplay}.`
        )
      );
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setContactName('');
    setEmailId('');
    setMobileNumber('');
    setBuildingIndustryType(BUILDING_INDUSTRY_TYPES[0]);
    setSurveyDate('');
    setSuccess(false);
    setSubmittedLead(null);
    setErrorMsg('');
  };

  return (
    <section className="pb-16 pt-6 bg-slate-50" id="contact">
      <div className="max-w-7xl mx-auto px-6">
        <div className="bg-gradient-to-br from-blue-50/60 to-white rounded-[32px] sm:rounded-[40px] p-6 sm:p-10 md:p-12 border border-blue-100/80 overflow-hidden relative shadow-sm">
          {/* Backdrop ambient decorations */}
          <div className="absolute -top-24 -right-24 w-80 h-80 bg-[#1960a3]/10 rounded-full blur-3xl pointer-events-none"></div>
          <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-amber-400/5 rounded-full blur-3xl pointer-events-none"></div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
            {/* Left Column: Contextual explanation */}
            <div className="lg:col-span-5 space-y-6 sm:space-y-8">
              <span className="bg-[#1960a3]/10 text-[#1960a3] font-mono font-black uppercase text-xs px-3.5 py-1.5 rounded-full border border-[#1960a3]/15 tracking-wider inline-block">
                DIRECT PROJECT DESK
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#002045] font-sans leading-tight">
                Request an Engineering Callback
              </h2>

              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Share your contact details and preferred survey date to connect directly with our authorized Daikin and Voltas project coordinators.
              </p>

              {/* Direct call action widgets */}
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

            {/* Right Column: Standardized 5-Field Lead Form Card */}
            <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-3xl shadow-sm border border-slate-200">
              {!success ? (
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

                  {errorMsg && (
                    <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-700 font-medium">
                      ⚠️ {errorMsg}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-extrabold text-[#002045] tracking-widest uppercase mb-1.5 font-sans">
                        Contact Name *
                      </label>
                      <div className="relative">
                        <User className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                        <input
                          type="text"
                          required
                          value={contactName}
                          onChange={(e) => setContactName(e.target.value)}
                          placeholder="Enter contact name"
                          className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-[#1960a3] outline-none text-sm text-slate-800 font-sans"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-extrabold text-[#002045] tracking-widest uppercase mb-1.5 font-sans">
                        Email Id *
                      </label>
                      <div className="relative">
                        <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                        <input
                          type="email"
                          required
                          value={emailId}
                          onChange={(e) => setEmailId(e.target.value)}
                          placeholder="e.g. name@domain.com"
                          className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-[#1960a3] outline-none text-sm text-slate-800 font-sans"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-extrabold text-[#002045] tracking-widest uppercase mb-1.5 font-sans">
                        Mobile Number *
                      </label>
                      <div className="flex rounded-xl overflow-hidden border border-slate-200 focus-within:border-[#1960a3] transition-all">
                        <span className="inline-flex items-center px-3 bg-slate-100 border-r border-slate-200 text-[#002045] text-xs font-bold font-sans">
                          +91
                        </span>
                        <input
                          type="tel"
                          required
                          pattern="[0-9]{10}"
                          value={mobileNumber}
                          onChange={(e) => setMobileNumber(e.target.value.replace(/\D/g, '').slice(0, 10))}
                          placeholder="10-digit mobile number"
                          className="w-full px-4 py-2.5 bg-slate-50 focus:bg-white outline-none text-sm text-slate-800 font-sans"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-extrabold text-[#002045] tracking-widest uppercase mb-1.5 font-sans">
                        Building/Industry Type *
                      </label>
                      <div className="relative">
                        <Landmark className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                        <select
                          required
                          value={buildingIndustryType}
                          onChange={(e) => setBuildingIndustryType(e.target.value)}
                          className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-[#1960a3] outline-none text-sm text-slate-800 cursor-pointer"
                        >
                          {BUILDING_INDUSTRY_TYPES.map((type) => (
                            <option key={type} value={type}>
                              {type}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-extrabold text-[#002045] tracking-widest uppercase mb-1.5 font-sans">
                      Survey Date *
                    </label>
                    <div className="relative">
                      <Calendar className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                      <input
                        type="date"
                        required
                        min={getTomorrowDateStr()}
                        value={surveyDate}
                        onChange={(e) => setSurveyDate(e.target.value)}
                        className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-[#1960a3] outline-none text-sm text-slate-800 font-sans"
                      />
                    </div>
                  </div>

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
                    Guaranteed spam-free. Your inquiry details are kept strictly confidential for engineering follow-up.
                  </p>
                </form>
              ) : (
                <div className="p-4 sm:p-6 text-center space-y-6">
                  <div className="mx-auto w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 border border-emerald-200">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>

                  <div className="space-y-2">
                    <h4 className="text-lg font-extrabold text-[#002045] font-sans leading-none">
                      Inquiry Registered Successfully!
                    </h4>
                    <p className="text-xs text-slate-500 leading-relaxed font-sans max-w-sm mx-auto">
                      Thank you <span className="font-bold text-slate-800">{submittedLead?.contactName}</span>, your survey request has been logged.
                    </p>
                  </div>

                  <div className="bg-slate-50 border border-slate-200 p-4 rounded-2xl text-left text-xs font-sans max-w-sm mx-auto space-y-2.5 shadow-inner">
                    <div className="flex justify-between border-b pb-1.5 border-slate-200 text-slate-400 font-mono text-[10px]">
                      <span>INQUIRY REFERENCE ID:</span>
                      <span className="font-bold text-slate-800">#{submittedLead?.id}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Contact Name:</span>
                      <span className="font-medium text-slate-800">{submittedLead?.contactName}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Email Id:</span>
                      <span className="text-slate-800">{submittedLead?.emailId}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Mobile Number:</span>
                      <span className="font-mono text-slate-800 font-semibold">+91 {submittedLead?.mobileNumber}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Lead For:</span>
                      <span className="font-semibold text-[#1960a3]">{submittedLead?.leadFor || 'Engineering Callback (Home Page)'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Building/Industry:</span>
                      <span className="font-medium text-slate-800">{submittedLead?.buildingIndustryType}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Survey Date:</span>
                      <span className="font-mono text-slate-800 font-semibold">{submittedLead?.surveyDate}</span>
                    </div>
                    <div className="flex justify-between border-t border-slate-200 pt-2 text-[10px] font-mono text-slate-400">
                      <span>STATUS:</span>
                      <span className="text-blue-600 font-bold uppercase">{submittedLead?.status || 'PENDING'}</span>
                    </div>
                  </div>

                  <button
                    onClick={handleReset}
                    className="mt-2 text-xs font-extrabold text-blue-600 hover:underline flex items-center gap-1 mx-auto cursor-pointer"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    Submit Another Inquiry
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
