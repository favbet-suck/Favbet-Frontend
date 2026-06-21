import { getCountryByPhoneNumber } from '@namespace/common';

export const withPlusPrefix = (value: string): string =>
  /^\+\d+$/.test(value) ? value : `+${value}`;

type Country = {
  phoneCode?: string;
  iso1Code?: string;
};

type PhoneFormFieldResult = {
  code: string;
  isoCode: string;
  number: string;
};

export const phoneFormField = (
  countries: Country[],
  phoneNumber?: string | null
): PhoneFormFieldResult | undefined => {
  if (!countries?.length || !phoneNumber) {
    return undefined;
  }

  const matchedCountry = getCountryByPhoneNumber(countries, phoneNumber);
  const code = matchedCountry?.phoneCode ?? '';

  return {
    code,
    isoCode: matchedCountry?.iso1Code ?? '',
    number: phoneNumber?.replace('+', '')
  };
};
