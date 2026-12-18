export interface LeadPayload {
  fullName: string;
  mobileNumber: string;
  email?: string;
  companyName?: string;
  projectType: string;
  requirementType: string;
  cityLocation: string;
  approximateArea?: string;
  briefRequirement?: string;
  preferredContactMethod?: string;
  ctaUsed?: string;
}

export interface LeadRecord {
  id: number;
  fullName: string;
  mobileNumber: string;
  email: string | null;
  companyName: string | null;
  projectType: string;
  requirementType: string;
  cityLocation: string;
  approximateArea: string | null;
  briefRequirement: string | null;
  preferredContactMethod: string | null;
  ctaUsed: string | null;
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

export function getErrorMessage(error: unknown, fallback: string): string {
  if (error instanceof Error && error.message) {
    return error.message;
  }
  return fallback;
}
