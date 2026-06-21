import { rePatterns } from '@alf/validators';
import { FlagCountryISO, FlagCountryName } from '@namespace/flags-icons/types';

export type Rule = {
  label: string;
  rules: keyof typeof rePatterns | RegExp;
  params?: unknown[];
};

export type DateOffset = {
  years?: number;
  months?: number;
  days?: number;
};

export type PhoneCode = {
  iso1Code: FlagCountryISO;
  phoneCode: string;
  countryName: FlagCountryName;
};

export type PhoneValue = {
  number: string;
  isoCode?: string;
  code?: string;
};
