import React from 'react';
import { Calendar, Landmark, Mail, Phone, User } from 'lucide-react';
import { BUILDING_INDUSTRY_TYPES, getTomorrowDateStr } from '../utils/leadsApi';
import type { LeadFormValues } from '../hooks/useLeadForm';
import { LEAD_FORM_VARIANT_STYLES, type LeadFormVariant } from './leadFormStyles';

interface LeadFormFieldsProps {
  values: LeadFormValues;
  onChange: <K extends keyof LeadFormValues>(field: K, value: LeadFormValues[K]) => void;
  variant?: LeadFormVariant;
}

export default function LeadFormFields({
  values,
  onChange,
  variant = 'callback',
}: LeadFormFieldsProps) {
  const s = LEAD_FORM_VARIANT_STYLES[variant];
  const minDate = getTomorrowDateStr();
  const isModal = variant === 'modal';
  const isCompact = variant === 'compact';

  const labelText = (text: string) => (s.uppercaseLabels ? `${text.toUpperCase()} *` : `${text} *`);

  const nameField = (
    <div>
      <label className={s.label}>{labelText('Contact Name')}</label>
      <div className="relative">
        {s.showIcons && <User className={s.icon} />}
        <input
          type="text"
          required
          value={values.contactName}
          onChange={(e) => onChange('contactName', e.target.value)}
          placeholder={s.placeholders.name}
          className={s.input}
        />
      </div>
    </div>
  );

  const emailField = (
    <div>
      <label className={s.label}>{labelText('Email Id')}</label>
      <div className="relative">
        {s.showIcons && <Mail className={s.icon} />}
        <input
          type="email"
          required
          value={values.emailId}
          onChange={(e) => onChange('emailId', e.target.value)}
          placeholder={s.placeholders.email}
          className={s.input}
        />
      </div>
    </div>
  );

  const handleMobileChange = (raw: string) =>
    onChange('mobileNumber', raw.replace(/\D/g, '').slice(0, 10));

  const mobileField = (
    <div>
      <label className={s.label}>{labelText('Mobile Number')}</label>
      {isCompact ? (
        <input
          type="tel"
          required
          pattern="[0-9]{10}"
          value={values.mobileNumber}
          onChange={(e) => handleMobileChange(e.target.value)}
          placeholder="10-digit mobile number"
          className={`${s.input} font-mono`}
        />
      ) : (
        <div
          className={`flex overflow-hidden border border-slate-200 focus-within:border-[#1960a3] transition-all ${
            isModal ? 'rounded-lg' : 'rounded-xl'
          } ${variant === 'contact' ? 'focus-within:ring-2 focus-within:ring-[#1960a3]/10' : ''}`}
        >
          <span className={s.mobilePrefixBox}>+91</span>
          <div className="relative flex-1">
            {isModal && <Phone className={s.icon} />}
            <input
              type="tel"
              required
              pattern="[0-9]{10}"
              value={values.mobileNumber}
              onChange={(e) => handleMobileChange(e.target.value)}
              placeholder="10-digit mobile number"
              className={s.mobileInput}
            />
          </div>
        </div>
      )}
    </div>
  );

  const buildingField = (
    <div>
      <label className={s.label}>{labelText('Building/Industry Type')}</label>
      <div className="relative">
        {s.showIcons && <Landmark className={s.icon} />}
        <select
          required
          value={values.buildingIndustryType}
          onChange={(e) => onChange('buildingIndustryType', e.target.value)}
          className={`${s.input} ${isCompact ? 'font-sans' : 'cursor-pointer'} ${isModal ? 'appearance-none font-sans' : ''}`}
        >
          {BUILDING_INDUSTRY_TYPES.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </div>
    </div>
  );

  const dateField = (
    <div>
      <label className={s.label}>{labelText('Survey Date')}</label>
      <div className="relative">
        {s.showIcons && <Calendar className={s.icon} />}
        <input
          type="date"
          required
          min={minDate}
          value={values.surveyDate}
          onChange={(e) => onChange('surveyDate', e.target.value)}
          className={`${s.input} ${isCompact ? 'font-sans' : ''}`}
        />
      </div>
    </div>
  );

  if (isModal) {
    return (
      <div className="space-y-4">
        {nameField}
        {emailField}
        {mobileField}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {buildingField}
          {dateField}
        </div>
      </div>
    );
  }

  return (
    <>
      <div className={`grid grid-cols-1 sm:grid-cols-2 ${s.gridGap}`}>
        {nameField}
        {emailField}
      </div>
      <div className={`grid grid-cols-1 sm:grid-cols-2 ${s.gridGap}`}>
        {mobileField}
        {buildingField}
      </div>
      {dateField}
    </>
  );
}
