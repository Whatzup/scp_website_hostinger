import React, { useState } from 'react';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  CheckCircle2,
  Send,
  Briefcase,
  Loader2,
  RefreshCw,
  ArrowRight,
  Award,
  Lock,
  Calendar,
  Landmark,
  User,
} from 'lucide-react';
import { COMPANY } from '../config/company';
import {
  BUILDING_INDUSTRY_TYPES,
  getErrorMessage,
  getTomorrowDateStr,
  submitLead,
} from '../utils/leadsApi';

export default function ContactPage() {
  const [contactName, setContactName] = useState('');
  const [emailId, setEmailId] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [buildingIndustryType, setBuildingIndustryType] = useState<string>(BUILDING_INDUSTRY_TYPES[0]);
  const [surveyDate, setSurveyDate] = useState('');

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [success, setSuccess] = useState(false);
  const [ticketId, setTicketId] = useState('');
  const [assignedEngineer, setAssignedEngineer] = useState('');

  const engineersList = [
    'Er. Abhinav Sharma (VRV Specialist)',
    'Er. Rachel Geller (Chiller Systems Expert)',
    'Er. Mohammad Yusuf (SLA Operations Head)',
    'Er. Sandeep Mittal (Static Pressure & Ducts)',
  ];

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
          leadFor: 'Contact Page — Engineering Survey',
        },
        'consultation'
      );

      const generatedId = 'SCP-TKT-' + lead.id;
      const randomEngineer = engineersList[lead.id % engineersList.length];

      setTicketId(generatedId);
      setAssignedEngineer(randomEngineer);
      setSuccess(true);
    } catch (err: unknown) {
      setErrorMsg(
        getErrorMessage(
          err,
          `Unable to submit consultation query. Please call ${COMPANY.phoneDisplay}.`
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
    setErrorMsg('');
    setSuccess(false);
    setTicketId('');
  };

  return (
    <div className="py-16 bg-[#f8fafc] sm:py-24">
      <div className="max-w-7xl mx-auto px-6">
        {/* Intro */}
        <div className="text-center mb-16 space-y-4">
          <span className="bg-[#1960a3]/10 text-[#1960a3] font-black tracking-widest uppercase text-xs sm:text-sm px-4 py-1.5 rounded-full border border-[#1960a3]/20 font-mono inline-block">
            NCR MECHANICAL HUB
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#002045] font-sans tracking-tight">
            Connect With Our Engineering Desk
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto text-xs sm:text-sm leading-relaxed">
            Have a requirement for multi-zone VRV layouts, chillers, or preventive AMC SLAs? Schedule your site survey with our engineering team.
          </p>
          <div className="w-16 h-1 bg-[#1960a3] mx-auto rounded"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left panel: Standardized 5-Field Consultation Form */}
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

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-[10px] font-black text-[#002045] tracking-widest uppercase mb-2 font-mono">
                      CONTACT NAME *
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
                      <input
                        type="text"
                        required
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        placeholder="e.g. Ramesh Devadiga"
                        className="w-full pl-9 pr-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-[#1960a3] focus:ring-2 focus:ring-[#1960a3]/10 transition-all outline-none text-xs sm:text-sm text-slate-800 font-sans"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-black text-[#002045] tracking-widest uppercase mb-2 font-mono">
                      EMAIL ID *
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
                      <input
                        type="email"
                        required
                        value={emailId}
                        onChange={(e) => setEmailId(e.target.value)}
                        placeholder="e.g. facilities@corporatelink.in"
                        className="w-full pl-9 pr-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-[#1960a3] focus:ring-2 focus:ring-[#1960a3]/10 transition-all outline-none text-xs sm:text-sm text-slate-800 font-sans"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-[10px] font-black text-[#002045] tracking-widest uppercase mb-2 font-mono">
                      MOBILE NUMBER *
                    </label>
                    <div className="flex rounded-xl overflow-hidden border border-slate-200 focus-within:border-[#1960a3] focus-within:ring-2 focus-within:ring-[#1960a3]/10 transition-all">
                      <span className="inline-flex items-center px-3 bg-slate-100 border-r border-slate-200 text-[#002045] font-black text-xs sm:text-sm select-none">
                        +91
                      </span>
                      <input
                        type="tel"
                        required
                        pattern="[0-9]{10}"
                        value={mobileNumber}
                        onChange={(e) => setMobileNumber(e.target.value.replace(/\D/g, '').slice(0, 10))}
                        placeholder="10-digit mobile number"
                        className="w-full px-4 py-3 bg-slate-50 focus:bg-white outline-none text-xs sm:text-sm text-slate-800 font-sans"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-black text-[#002045] tracking-widest uppercase mb-2 font-mono">
                      BUILDING/INDUSTRY TYPE *
                    </label>
                    <div className="relative">
                      <Landmark className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
                      <select
                        required
                        value={buildingIndustryType}
                        onChange={(e) => setBuildingIndustryType(e.target.value)}
                        className="w-full pl-9 pr-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-[#1960a3] outline-none text-xs sm:text-sm text-slate-800 font-sans cursor-pointer"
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
                  <label className="block text-[10px] font-black text-[#002045] tracking-widest uppercase mb-2 font-mono">
                    SURVEY DATE *
                  </label>
                  <div className="relative">
                    <Calendar className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
                    <input
                      type="date"
                      required
                      min={getTomorrowDateStr()}
                      value={surveyDate}
                      onChange={(e) => setSurveyDate(e.target.value)}
                      className="w-full pl-9 pr-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-[#1960a3] focus:ring-2 focus:ring-[#1960a3]/10 transition-all outline-none text-xs sm:text-sm text-slate-800 font-sans"
                    />
                  </div>
                </div>

                {errorMsg && (
                  <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-700 font-medium">
                    ⚠️ {errorMsg}
                  </div>
                )}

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
                  <span>SECURE GATEWAY: 100% spam-free. Your details are used only for your HVAC consultation.</span>
                </div>
              </form>
            ) : (
              <div className="p-4 sm:p-6 text-center space-y-6">
                <div className="mx-auto w-14 h-14 bg-emerald-100 border border-emerald-200 rounded-full flex items-center justify-center text-emerald-600">
                  <CheckCircle2 className="w-8 h-8" />
                </div>

                <div className="space-y-2">
                  <h4 className="text-xl font-black text-[#002045] font-sans leading-none">
                    Mechanical Consultation Authorized!
                  </h4>
                  <p className="text-xs text-slate-500 max-w-sm mx-auto leading-relaxed">
                    Hello <strong className="text-slate-800 font-bold">{contactName}</strong>, your request for{' '}
                    <span className="font-semibold text-slate-800">{buildingIndustryType}</span> has been routed to our NCR engineering team.
                  </p>
                </div>

                <div className="bg-slate-50 border-2 border-dashed border-slate-200 p-5 rounded-2xl max-w-md mx-auto text-left font-mono text-xs space-y-3 relative overflow-hidden">
                  <div className="absolute top-0 right-0 bg-[#1960a3] text-white text-[8px] px-3 py-0.5 rounded-bl font-bold">
                    PRIORITY DISPATCHED
                  </div>

                  <div className="flex justify-between border-b pb-2 border-slate-200">
                    <span className="text-slate-400 uppercase">TICKET STATUS:</span>
                    <span className="text-emerald-600 font-bold">QUEUED &amp; ACTIVE</span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-slate-400 uppercase">TRACKING NO:</span>
                    <span className="font-bold text-[#002045]">{ticketId}</span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-slate-400 uppercase">EMAIL ID:</span>
                    <span className="font-bold text-slate-700">{emailId}</span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-slate-400 uppercase">LEAD FOR:</span>
                    <span className="font-bold text-[#1960a3]">Contact Page — Engineering Survey</span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-slate-400 uppercase">BUILDING/INDUSTRY:</span>
                    <span className="font-bold text-slate-700">{buildingIndustryType}</span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-slate-400 uppercase">SURVEY DATE:</span>
                    <span className="font-bold text-amber-600">{surveyDate}</span>
                  </div>

                  <div className="border-t pt-2 mt-2 border-slate-200 flex flex-col gap-1">
                    <span className="text-slate-400 text-[10px]">MONITORING ENGINEER ASSIGNED:</span>
                    <span className="font-black text-[#1960a3] flex items-center gap-1.5 pt-0.5">
                      <Award className="w-3.5 h-3.5 text-amber-500" />
                      {assignedEngineer}
                    </span>
                  </div>
                </div>

                <p className="text-[10px] text-slate-400 font-mono italic max-w-xs mx-auto">
                  Confirmation callback scheduled for <strong>+91 {mobileNumber}</strong>.
                </p>

                <div className="pt-4 border-t border-slate-100 flex justify-center">
                  <button
                    onClick={handleReset}
                    className="flex items-center gap-1.5 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-black rounded-lg transition-colors cursor-pointer"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Submit another inquiry</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Right panel: Active Hotline & Regional directory */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#002045] text-white rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl relative overflow-hidden border border-[#00142a]">
              <div className="absolute inset-0 bg-gradient-to-tr from-[#1960a3]/20 via-transparent to-transparent pointer-events-none" />

              <div className="flex justify-between items-center z-10 relative">
                <span className="text-[9px] bg-amber-400 text-[#002045] font-mono font-black px-2.5 py-1 rounded uppercase tracking-wider block">
                  🚨 24x7 EMERGENCY WORK DESK
                </span>
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 bg-emerald-400 rounded-full animate-pulse shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
                  <span className="text-[10px] text-emerald-300 font-mono font-bold">ONLINE</span>
                </div>
              </div>

              <div className="space-y-2 z-10 relative">
                <h4 className="font-extrabold font-sans text-xl text-white">Direct SLA Breakdown Hotline</h4>
                <p className="text-xs text-sky-200 leading-relaxed">
                  Enterprise server room cold-chain fails or commercial VRV multi-breakdowns are dispatched on a high-velocity priority grid.
                </p>
              </div>

              <div className="space-y-3 z-10 relative">
                <a
                  href={COMPANY.phoneHref}
                  className="flex items-center gap-3 p-3 bg-white/10 hover:bg-white/15 border border-white/20 rounded-xl transition-all group group-hover:scale-[1.01]"
                >
                  <Phone className="w-5 h-5 text-amber-400 shrink-0" />
                  <div className="text-left font-sans">
                    <p className="text-[9px] text-slate-300 uppercase tracking-widest font-mono">CALL DIRECT HELPLINE</p>
                    <p className="text-sm font-black text-white group-hover:text-amber-400 transition-colors mt-0.5">
                      {COMPANY.phoneDisplay}
                    </p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-white ml-auto transition-transform group-hover:translate-x-1" />
                </a>

                <a
                  href={COMPANY.emailHref}
                  className="flex items-center gap-3 p-3 bg-white/10 hover:bg-white/15 border border-white/20 rounded-xl transition-all group group-hover:scale-[1.01]"
                >
                  <Mail className="w-5 h-5 text-sky-400 shrink-0" />
                  <div className="text-left font-sans">
                    <p className="text-[9px] text-slate-300 uppercase tracking-widest font-mono">SECURE DISPATCH MAIL</p>
                    <p className="text-sm font-black text-white group-hover:text-sky-300 transition-colors mt-0.5">
                      {COMPANY.email}
                    </p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-white ml-auto transition-transform group-hover:translate-x-1" />
                </a>
              </div>
            </div>

            <div className="border border-slate-200 bg-white p-6 sm:p-8 rounded-3xl space-y-6">
              <div className="border-b border-slate-100 pb-3 flex justify-between items-center">
                <h4 className="font-sans font-black text-[#002045] text-base">NCR Physical Stations</h4>
                <span className="text-[9px] font-mono bg-sky-50 text-sky-600 border border-sky-100 px-2 py-0.5 rounded uppercase font-bold">
                  {COMPANY.stations.length} ACTIVE STATIONS
                </span>
              </div>

              <div className="space-y-6 text-xs text-slate-700 leading-relaxed">
                {COMPANY.stations.map((station, idx) => (
                  <div
                    key={station.id}
                    className={`space-y-2 group ${idx > 0 ? 'border-t border-slate-100 pt-5' : ''}`}
                  >
                    <div className="flex items-center justify-between">
                      <p className="font-black text-slate-900 font-sans text-sm flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 bg-[#1960a3] rounded-full" />
                        {station.label}
                      </p>
                      <span className="text-[9px] font-mono text-slate-400 uppercase">{station.tag}</span>
                    </div>
                    <p className="text-slate-500 pl-3 flex gap-2 items-start">
                      <MapPin className="w-4 h-4 text-[#1960a3] shrink-0 mt-0.5" />
                      <span>{station.fullAddress}</span>
                    </p>
                    <div className="pl-3 flex flex-wrap gap-x-4 gap-y-1 text-[10px] text-slate-400 font-mono">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3 text-slate-400" /> {station.hours}
                      </span>
                      {station.ext && <span className="text-[#1960a3]">{station.ext}</span>}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
