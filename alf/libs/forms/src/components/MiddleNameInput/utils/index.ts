export const MIDDLE_NAME_COUNTRY_CODES = ['UA', 'RU', 'BY', 'AM'] as const;

type CountryCode = string;

export const isMiddleName = (
  selectedCountry?: CountryCode,
  countriesList: readonly string[] = MIDDLE_NAME_COUNTRY_CODES
) => !!selectedCountry && countriesList.includes(selectedCountry);
