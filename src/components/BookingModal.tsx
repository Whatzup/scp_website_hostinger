import React, { useState, useEffect } from 'react';
import { X, Calendar, User, Phone, CheckCircle2, Loader2, Landmark, Mail } from 'lucide-react';
import { Booking } from '../types';
import {
  BUILDING_INDUSTRY_TYPES,
  getErrorMessage,
  getTomorrowDateStr,
  resolveBuildingType,
  submitLead,
} from '../utils/leadsApi';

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
  const [step, setStep] = useState<1 | 2>(1);
  const [contactName, setContactName] = useState('');
  const [emailId, setEmailId] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [buildingIndustryType, setBuildingIndustryType] = useState<string>(BUILDING_INDUSTRY_TYPES[0]);
  const [surveyDate, setSurveyDate] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successBooking, setSuccessBooking] = useState<Booking | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    if (prefill?.buildingType) {
      setBuildingIndustryType(resolveBuildingType(prefill.buildingType));
      return;
    }
    if (selectedCategory) {
      setBuildingIndustryType(resolveBuildingType(selectedCategory));
    }
  }, [selectedCategory, prefill, isOpen]);

  if (!isOpen) return null;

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
      setErrorMsg('Please enter a valid 10-digit Mobile Number.');
      return;
    }
    if (!buildingIndustryType) {
      setErrorMsg('Building/Industry Type is required.');
      return;
    }
    if (!surveyDate) {
      setErrorMsg('Please select a Survey Date.');
      return;
    }

    setLoading(true);

    const resolvedLeadFor = (leadFor || selectedCategory || 'General Site Survey').trim();

    try {
      const lead = await submitLead(
        {
          contactName: contactName.trim(),
          emailId: emailId.trim(),
          mobileNumber: mobileNumber.trim(),
          buildingIndustryType,
          surveyDate,
          leadFor: resolvedLeadFor,
        },
        'booking'
      );

      const newBooking: Booking = {
        id: 'B-' + lead.id,
        contactName: lead.contactName,
        emailId: lead.emailId,
        mobileNumber: lead.mobileNumber.startsWith('+91') ? lead.mobileNumber : `+91 ${lead.mobileNumber}`,
        buildingIndustryType: lead.buildingIndustryType,
        surveyDate: lead.surveyDate,
        leadFor: lead.leadFor || resolvedLeadFor,
        status: lead.status,
        createdAt: lead.createdAt,
      };

      try {
        const existingBookings = JSON.parse(localStorage.getItem('super_cool_bookings') || '[]');
        localStorage.setItem('super_cool_bookings', JSON.stringify([newBooking, ...existingBookings]));
        window.dispatchEvent(new Event('storage_updated'));
      } catch {
        // Ignore browser storage quota/privacy restrictions
      }

      setSuccessBooking(newBooking);
      setStep(2);
    } catch (error: unknown) {
      setErrorMsg(getErrorMessage(error, 'Unable to submit site survey request. Please try again.'));
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setStep(1);
    setContactName('');
    setEmailId('');
    setMobileNumber('');
    setBuildingIndustryType(BUILDING_INDUSTRY_TYPES[0]);
    setSurveyDate('');
    setErrorMsg('');
    setSuccessBooking(null);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-[#0F172A]/80 backdrop-blur-sm flex items-center justify-center p-4 z-50 overflow-y-auto">
      <div className="bg-white w-full max-w-xl rounded-2xl overflow-hidden high-depth relative border border-[#BEE3F8] my-8">
        {/* Header */}
        <div className="bg-[#002045] text-white p-6 flex justify-between items-center sm:px-8">
          <div>
            <div className="flex items-center gap-2">
              <span className="bg-amber-400 text-[#002045] text-[10px] font-bold px-2 py-0.5 rounded">SITE SURVEY</span>
              <span className="text-xs text-amber-300 font-semibold">PAN India Coverage</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold font-sans tracking-tight mt-1">Book Free Site Survey</h3>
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

        {/* Form Body */}
        {step === 1 ? (
          <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-5 max-h-[75vh] overflow-y-auto">
            <div className="bg-blue-50 border border-blue-100 rounded-lg p-3 text-xs text-[#1960a3] flex items-start gap-2">
              <span className="font-bold">✨ Genuine Guarantees:</span>
              <span>We assign an ASHRAE/ISHRAE Certified Lead HVAC Design Engineer for your site survey.</span>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 tracking-wider mb-2">
                  CONTACT NAME *
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-3.5 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    required
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    placeholder="E.g. Rajesh Kumar"
                    className="w-full pl-9 pr-4 py-3 rounded-lg bg-slate-50 border border-slate-200 focus:border-[#1960a3] focus:bg-white transition-all outline-none text-sm text-slate-800"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 tracking-wider mb-2">
                  EMAIL ID *
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3.5 w-4 h-4 text-slate-400" />
                  <input
                    type="email"
                    required
                    value={emailId}
                    onChange={(e) => setEmailId(e.target.value)}
                    placeholder="E.g. rajesh@abccorporate.com"
                    className="w-full pl-9 pr-4 py-3 rounded-lg bg-slate-50 border border-slate-200 focus:border-[#1960a3] focus:bg-white transition-all outline-none text-sm text-slate-800"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 tracking-wider mb-2">
                  MOBILE NUMBER *
                </label>
                <div className="flex">
                  <span className="inline-flex items-center px-3 bg-slate-100 border border-r-0 border-slate-200 rounded-l-lg text-xs text-slate-600 font-semibold font-mono">
                    +91
                  </span>
                  <div className="relative flex-1">
                    <Phone className="absolute left-3 top-3.5 w-4 h-4 text-slate-400" />
                    <input
                      type="tel"
                      required
                      pattern="[0-9]{10}"
                      value={mobileNumber}
                      onChange={(e) => setMobileNumber(e.target.value.replace(/\D/g, '').slice(0, 10))}
                      placeholder="10-digit mobile number"
                      className="w-full pl-9 pr-4 py-3 rounded-r-lg bg-slate-50 border border-slate-200 focus:border-[#1960a3] focus:bg-white transition-all outline-none text-sm text-slate-800"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 tracking-wider mb-2">
                    BUILDING/INDUSTRY TYPE *
                  </label>
                  <div className="relative">
                    <Landmark className="absolute left-3 top-3.5 w-4 h-4 text-slate-400" />
                    <select
                      required
                      value={buildingIndustryType}
                      onChange={(e) => setBuildingIndustryType(e.target.value)}
                      className="w-full pl-9 pr-4 py-3 rounded-lg bg-slate-50 border border-slate-200 focus:border-[#1960a3] focus:bg-white transition-all outline-none text-sm text-slate-800 appearance-none cursor-pointer font-sans"
                    >
                      {BUILDING_INDUSTRY_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 tracking-wider mb-2">
                    SURVEY DATE *
                  </label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-3.5 w-4 h-4 text-slate-400" />
                    <input
                      type="date"
                      required
                      min={getTomorrowDateStr()}
                      value={surveyDate}
                      onChange={(e) => setSurveyDate(e.target.value)}
                      className="w-full pl-9 pr-4 py-3 rounded-lg bg-slate-50 border border-slate-200 focus:border-[#1960a3] focus:bg-white transition-all outline-none text-sm text-slate-800"
                    />
                  </div>
                </div>
              </div>
            </div>

            {errorMsg && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-700 font-medium">
                ⚠️ {errorMsg}
              </div>
            )}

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
          <div className="p-8 text-center space-y-6 sm:px-12">
            <div className="mx-auto w-16 h-16 rounded-full bg-teal-100 flex items-center justify-center text-teal-600">
              <CheckCircle2 className="w-10 h-10 animate-bounce" />
            </div>

            <div className="space-y-2">
              <h4 className="text-2xl font-extrabold text-[#002045]">Site Survey Locked!</h4>
              <p className="text-sm text-slate-600 max-w-md mx-auto">
                Your site survey request has been scheduled. Here is your confirmation receipt:
              </p>
            </div>

            {successBooking && (
              <div className="bg-[#BEE3F8]/20 border border-[#BEE3F8] rounded-xl p-5 text-left text-sm space-y-3 font-sans max-w-md mx-auto soft-depth">
                <div className="flex justify-between border-b border-dashed border-sky-200 pb-2">
                  <span className="font-semibold text-slate-500">REQUEST ID:</span>
                  <span className="font-extrabold font-mono text-[#002045]">{successBooking.id}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Contact Name:</span>
                  <span className="font-bold text-slate-800">{successBooking.contactName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Email Id:</span>
                  <span className="font-medium text-slate-800">{successBooking.emailId}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Mobile Number:</span>
                  <span className="font-mono text-slate-800 font-bold">{successBooking.mobileNumber}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Inquiry For:</span>
                  <span className="font-semibold text-[#1960a3] text-right">{successBooking.leadFor || 'General Site Survey'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Building/Industry:</span>
                  <span className="font-medium text-slate-800">{successBooking.buildingIndustryType}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Survey Date:</span>
                  <span className="font-medium text-teal-700">{successBooking.surveyDate}</span>
                </div>
              </div>
            )}

            <p className="text-xs text-slate-500">
              A certified engineer will call you at <span className="font-bold text-[#002045]">{successBooking?.mobileNumber}</span> to confirm the visit.
            </p>

            <button
              onClick={handleReset}
              className="px-8 py-3 bg-[#002045] text-white rounded-lg font-bold text-sm hover:bg-[#1960a3] active:scale-95 transition-all outline-none cursor-pointer"
              id="confirm-booking-completed"
            >
              Done
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
