import { PREDEFINED_COUNTRY_CODES } from './constants';

export interface PhoneCode {
  phoneCode: string;
  iso1Code: string;
  countryName: string;
}

export interface PhoneValue {
  code: string;
  number: string;
  isoCode?: string;
}

export type CountryCode = keyof typeof PREDEFINED_COUNTRY_CODES;
