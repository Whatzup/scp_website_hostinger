import { useState, useCallback, type FormEvent } from 'react';
import {
  BUILDING_INDUSTRY_TYPES,
  getErrorMessage,
  LeadRecord,
  submitLead,
  validateLeadInput,
} from '../utils/leadsApi';

export interface LeadFormValues {
  contactName: string;
  emailId: string;
  mobileNumber: string;
  buildingIndustryType: string;
  surveyDate: string;
}

const INITIAL_VALUES: LeadFormValues = {
  contactName: '',
  emailId: '',
  mobileNumber: '',
  buildingIndustryType: BUILDING_INDUSTRY_TYPES[0],
  surveyDate: '',
};

interface UseLeadFormOptions {
  fallbackLabel: string;
  errorFallback: string;
  getLeadFor: () => string;
  onSuccess?: (lead: LeadRecord, values: LeadFormValues) => void;
}

export function useLeadForm({
  fallbackLabel,
  errorFallback,
  getLeadFor,
  onSuccess,
}: UseLeadFormOptions) {
  const [values, setValues] = useState<LeadFormValues>(INITIAL_VALUES);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const setField = useCallback(
    <K extends keyof LeadFormValues>(field: K, value: LeadFormValues[K]) => {
      setValues((prev) => ({ ...prev, [field]: value }));
    },
    []
  );

  const resetForm = useCallback(() => {
    setValues(INITIAL_VALUES);
    setErrorMsg('');
  }, []);

  const handleSubmit = useCallback(
    async (e: FormEvent) => {
      e.preventDefault();
      setErrorMsg('');

      const { error, normalized } = validateLeadInput(values);
      if (error) {
        setErrorMsg(error);
        return null;
      }

      setLoading(true);
      try {
        const lead = await submitLead(
          {
            ...normalized,
            leadFor: getLeadFor(),
          },
          fallbackLabel
        );
        onSuccess?.(lead, normalized);
        return lead;
      } catch (err: unknown) {
        setErrorMsg(getErrorMessage(err, errorFallback));
        return null;
      } finally {
        setLoading(false);
      }
    },
    [values, fallbackLabel, errorFallback, getLeadFor, onSuccess]
  );

  return {
    values,
    setField,
    loading,
    errorMsg,
    setErrorMsg,
    resetForm,
    handleSubmit,
  };
}
