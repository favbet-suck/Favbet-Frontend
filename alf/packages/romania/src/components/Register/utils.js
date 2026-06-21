import {
  asyncValidator,
  checkPersonalCode,
  getAccountingError
} from '@alf/validators';

export const MIDDLE_NAME_COUNTRY_CODES = ['UA', 'RU', 'BY', 'AM'];

export const PIN_CODE_COUNTRY_CODES = ['RO'];

export const isMiddleName = (
  selectedCountry,
  countriesList = MIDDLE_NAME_COUNTRY_CODES
) => countriesList.includes(selectedCountry?.value);

export const isPinCode = (
  selectedCountry,
  countriesList = PIN_CODE_COUNTRY_CODES
) => countriesList.includes(selectedCountry?.value);

export const pinCodeValidator = (value, country) => {
  const regex = /^\d+$/;
  switch (country?.value) {
    case 'RO':
      return checkPersonalCode({
        pin: value,
        nationality: 'RO',
        pinType: 'cnp'
      });
    default:
      return regex.test(value)
        ? { error: false }
        : { error: true, errorCode: 180 };
  }
};

export const getPinType = (country) => {
  if (country?.value === 'RO') {
    return 'cnp';
  }
  return '';
};

export const createAsyncValidator = (promise) =>
  asyncValidator(
    promise,
    ({ error }) => !error,
    ({ errorCode }) => getAccountingError(errorCode)
  );
