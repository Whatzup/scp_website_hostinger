import {
  EMAIL_REGEX,
  extractErrorMessage,
  normalizeIndianMobile,
  normalizeIsoDate,
} from './leadValidationRules.ts';

export const ALLOWED_LEAD_STATUSES = ['Pending', 'Contacted', 'In Progress', 'Closed'] as const;

export interface LeadEntity {
  id: number;
  contactName: string;
  emailId: string;
  mobileNumber: string;
  buildingIndustryType: string;
  surveyDate: string;
  leadFor: string;
  status: string;
  createdAt: Date | string;
}

interface NormalizedLeadInput {
  contactName: string;
  emailId: string;
  mobileNumber: string;
  buildingIndustryType: string;
  surveyDate: string;
  leadFor: string;
}

interface ValidationError {
  error: string;
  details: string;
}

export { extractErrorMessage as getErrMsg };

function sanitizeText(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

export function parseLeadInput(
  body: unknown
): { data: NormalizedLeadInput } | { error: ValidationError } {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return {
      error: {
        error: 'Invalid request payload.',
        details: 'Request body must be a JSON object.',
      },
    };
  }

  const record = body as Record<string, unknown>;
  const contactName = sanitizeText(record.contactName, 120);
  if (contactName.length < 2) {
    return {
      error: {
        error: 'Invalid Contact Name.',
        details: 'Contact Name is required and must be at least 2 characters (max 120).',
      },
    };
  }

  const emailId = sanitizeText(record.emailId, 160).toLowerCase();
  if (!emailId || !EMAIL_REGEX.test(emailId)) {
    return {
      error: {
        error: 'Invalid Email Id.',
        details: 'Please provide a valid Email Id (e.g. name@domain.com).',
      },
    };
  }

  const mobileNumber = normalizeIndianMobile(record.mobileNumber);
  if (!mobileNumber) {
    return {
      error: {
        error: 'Invalid Mobile Number.',
        details: 'A valid 10-digit Indian mobile number starting with 6-9 is required.',
      },
    };
  }

  const buildingIndustryType = sanitizeText(record.buildingIndustryType, 120);
  if (!buildingIndustryType) {
    return {
      error: {
        error: 'Invalid Building/Industry Type.',
        details: 'Building/Industry Type is required (max 120 characters).',
      },
    };
  }

  const surveyDate = normalizeIsoDate(record.surveyDate);
  if (!surveyDate) {
    return {
      error: {
        error: 'Invalid Survey Date.',
        details: 'Survey Date is required in YYYY-MM-DD format.',
      },
    };
  }

  const leadFor = sanitizeText(record.leadFor, 160) || 'General Site Survey';

  return {
    data: {
      contactName,
      emailId,
      mobileNumber,
      buildingIndustryType,
      surveyDate,
      leadFor,
    },
  };
}

export function validateLeadStatusUpdate(
  rawIdParam: unknown,
  rawStatusValue: unknown
): { id: number; status: string } | { error: ValidationError } {
  const rawId = String(rawIdParam ?? '').trim();
  const numId = Number(rawId);
  if (!/^\d+$/.test(rawId) || !Number.isInteger(numId) || numId <= 0) {
    return {
      error: {
        error: 'Invalid lead ID.',
        details: 'Lead ID must be a positive integer.',
      },
    };
  }

  if (typeof rawStatusValue !== 'string') {
    return {
      error: {
        error: 'Invalid status.',
        details: `Allowed status values: ${ALLOWED_LEAD_STATUSES.join(', ')}.`,
      },
    };
  }

  const cleanStatus = rawStatusValue.trim();
  if (!(ALLOWED_LEAD_STATUSES as readonly string[]).includes(cleanStatus)) {
    return {
      error: {
        error: 'Invalid status value.',
        details: `Status must be one of: ${ALLOWED_LEAD_STATUSES.join(', ')}.`,
      },
    };
  }

  return { id: numId, status: cleanStatus };
}
