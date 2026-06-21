import { useMemo } from 'react';
import { useReferenceStore } from '../../store/reference';
import {
  CountryCodeItem,
  getCodeByISOCode
} from '../../utils/getCodeByISOCode';

export const usePhoneCode = (isoCode: string): string | undefined => {
  const phoneCodes = useReferenceStore('phoneCodes') as CountryCodeItem[];

  return useMemo(
    () => getCodeByISOCode(phoneCodes, isoCode),
    [phoneCodes, isoCode]
  );
};
