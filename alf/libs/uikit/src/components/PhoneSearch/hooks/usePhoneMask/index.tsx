import { useCallback, useEffect, useState } from 'react';
import { PREDEFINED_COUNTRY_CODES } from '../../constants';

type CountryCode = keyof typeof PREDEFINED_COUNTRY_CODES | null;
type UsePhoneMaskReturn = [string | null, (newIsoCode: string) => void];

export const usePhoneMask = (
  defaultCountryCode: CountryCode
): UsePhoneMaskReturn => {
  const [mask, setMask] = useState<string | null>(null);
  const [countryCode, setCountryCode] =
    useState<CountryCode>(defaultCountryCode);

  const onSetCountryCode = useCallback(
    (newIsoCode: string) => {
      if (newIsoCode in PREDEFINED_COUNTRY_CODES) {
        setCountryCode(newIsoCode as CountryCode);
      } else {
        setCountryCode(null);
        setMask(null);
      }
    },
    [setCountryCode]
  );

  useEffect(() => {
    if (countryCode) {
      if (PREDEFINED_COUNTRY_CODES[countryCode]) {
        setMask(PREDEFINED_COUNTRY_CODES[countryCode]);
      } else {
        setMask(null);
      }
    }
  }, [countryCode]);

  return [mask, onSetCountryCode];
};
