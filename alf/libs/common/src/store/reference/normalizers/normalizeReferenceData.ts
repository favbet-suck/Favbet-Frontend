import type { RawReferenceResponse, ReferenceState } from '../types/types';

export function normalizeReferenceData(
  raw: RawReferenceResponse
): Partial<ReferenceState> {
  return {
    phoneCodes: Array.isArray(raw.phoneCodes) ? raw.phoneCodes : [],
    countries: Array.isArray(raw.fullCountry) ? raw.fullCountry : [],
    registrationCountries: Array.isArray(raw.regCountry) ? raw.regCountry : [],
    secretQuestions:
      raw.questions && typeof raw.questions === 'object' ? raw.questions : {}
  };
}
