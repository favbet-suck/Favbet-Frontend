type CountryPhoneCode = {
  phoneCode: string;
};

export const getCountryByPhoneNumber = (
  countries: CountryPhoneCode[] = [],
  value = ''
): CountryPhoneCode | undefined =>
  countries
    .sort((a, b) => (a.phoneCode.length < b.phoneCode.length ? 1 : -1))
    .find((i) => value?.replace('+', '').startsWith(i.phoneCode));
