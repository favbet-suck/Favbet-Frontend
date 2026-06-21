import type {
  FlagCountryISO,
  FlagCountryName
} from '@namespace/flags-icons/types';

type Country = {
  iso1Code?: string;
  countryName?: string;
};

export interface ReferenceState {
  phoneCodes: Array<unknown>;
  countries: Array<Country>;
  secretQuestions: Record<string, string>;
  registrationCountries: Array<{
    countryName: FlagCountryName;
    iso1Code: FlagCountryISO;
  }>;
}

export interface RawReferenceResponse {
  phoneCodes?: Array<unknown>;
  fullCountry?: Array<Country>;
  regCountry?: Record<string, unknown>;
  questions?: Record<string, string>;
  [key: string]: unknown;
}
