import { PREDEFINED_COUNTRY_CODES } from '../../constants';

type IsoCode = keyof typeof PREDEFINED_COUNTRY_CODES;

const getMaskByIsoCode = (value: string): string | undefined =>
  PREDEFINED_COUNTRY_CODES[value as IsoCode];

export default getMaskByIsoCode;
