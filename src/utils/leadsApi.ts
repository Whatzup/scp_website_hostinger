import {
  EMAIL_REGEX,
  extractErrorMessage,
  normalizeIndianMobile,
  normalizeIsoDate,
} from './leadValidationRules';

export const BUILDING_INDUSTRY_TYPES = [
  'Corporate Offices',
  'IT Parks',
  'Hospitals',
  'Hotels',
  'Schools & Colleges',
  'Restaurants',
  'Retail Stores',
  'Warehouses',
  'Factories',
  'Data Centers',
  'Luxury Residences',
  'Other Commercial / Industrial',
] as const;

export function resolveBuildingType(input?: string | null): string {
  if (!input) return 'Corporate Offices';
  const normalized = input.toLowerCase();

  const directMatch = BUILDING_INDUSTRY_TYPES.find(
    (item) =>
      item.toLowerCase() === normalized ||
      item.toLowerCase().includes(normalized) ||
      normalized.includes(item.toLowerCase())
  );
  if (directMatch) return directMatch;

  if (normalized.includes('hotel') || normalized.includes('resort')) return 'Hotels';
  if (normalized.includes('hospital') || normalized.includes('clinic')) return 'Hospitals';
  if (normalized.includes('restaurant') || normalized.includes('kitchen')) return 'Restaurants';
  if (normalized.includes('warehouse')) return 'Warehouses';
  if (normalized.includes('factory') || normalized.includes('industrial')) return 'Factories';
  if (normalized.includes('residence') || normalized.includes('residential') || normalized.includes('home')) {
    return 'Luxury Residences';
  }
  if (normalized.includes('school') || normalized.includes('college')) return 'Schools & Colleges';
  if (normalized.includes('data center')) return 'Data Centers';
  if (normalized.includes('office') || normalized.includes('commercial')) return 'Corporate Offices';

  return 'Corporate Offices';
}

export function getTomorrowDateStr(): string {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const year = tomorrow.getFullYear();
  const month = String(tomorrow.getMonth() + 1).padStart(2, '0');
  const day = String(tomorrow.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export interface LeadPayload {
  contactName: string;
  emailId: string;
  mobileNumber: string;
  buildingIndustryType: string;
  surveyDate: string;
  leadFor?: string;
}

export interface LeadRecord extends LeadPayload {
  id: number;
  leadFor: string;
  status: string;
  createdAt: string;
}

interface LeadApiResponse {
  success?: boolean;
  message?: string;
  lead?: LeadRecord;
  error?: string;
  details?: string;
}

export async function submitLead(
  payload: LeadPayload,
  fallbackLabel = 'request'
): Promise<LeadRecord> {
  const response = await fetch('/api/leads', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  let data: LeadApiResponse;
  try {
    const text = await response.text();
    data = JSON.parse(text) as LeadApiResponse;
  } catch {
    throw new Error(
      `Unable to reach the ${fallbackLabel} server cleanly (HTTP ${response.status}). Please verify your connection or try again shortly.`
    );
  }

  if (!response.ok || !data.lead) {
    throw new Error(data.details || data.error || `Failed to submit ${fallbackLabel}.`);
  }

  return data.lead;
}

export function validateLeadInput(
  input: Omit<LeadPayload, 'leadFor'>
): { error: string | null; normalized: Omit<LeadPayload, 'leadFor'> } {
  const normalized: Omit<LeadPayload, 'leadFor'> = {
    contactName: input.contactName.trim(),
    emailId: input.emailId.trim(),
    mobileNumber: input.mobileNumber.replace(/\D/g, '').slice(0, 10),
    buildingIndustryType: input.buildingIndustryType,
    surveyDate: input.surveyDate.trim(),
  };

  if (normalized.contactName.length < 2) {
    return { error: 'Contact Name is required (at least 2 characters).', normalized };
  }
  if (!normalized.emailId || !EMAIL_REGEX.test(normalized.emailId)) {
    return { error: 'Please enter a valid Email Id (e.g. name@domain.com).', normalized };
  }
  const validMobile = normalizeIndianMobile(normalized.mobileNumber);
  if (!validMobile) {
    return {
      error: 'Please enter a valid 10-digit Indian Mobile Number starting with 6-9.',
      normalized,
    };
  }
  normalized.mobileNumber = validMobile;
  if (!normalized.buildingIndustryType) {
    return { error: 'Building/Industry Type is required.', normalized };
  }
  const validDate = normalizeIsoDate(normalized.surveyDate);
  if (!validDate) {
    return { error: 'Please select a valid Survey Date.', normalized };
  }
  normalized.surveyDate = validDate;

  return { error: null, normalized };
}

export { extractErrorMessage as getErrorMessage };

