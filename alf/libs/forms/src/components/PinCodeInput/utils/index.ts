import { checkPersonalCode, createAsyncValidator } from '@alf/validators';

export const PIN_CODE_COUNTRY_CODES = ['RO', 'HR'];

export * from './parseCnp';

type PinValidationResult = {
  error: boolean;
  errorCode?: string;
};

const pins: Record<
  string,
  { type: string; request: (value: string) => Promise<PinValidationResult> }
> = {
  RO: {
    type: 'cnp',
    request: (value) =>
      checkPersonalCode({
        pin: value,
        nationality: 'RO',
        pinType: 'cnp'
      })
  },
  HR: {
    type: 'oib',
    request: (value) =>
      checkPersonalCode({
        pin: value,
        nationality: '',
        pinType: 'oib'
      })
  }
};

export const isPinCode = (
  selectedCountry: string,
  countriesList = PIN_CODE_COUNTRY_CODES
) => countriesList.includes(selectedCountry);

const checkRegex = (value: string): PinValidationResult => {
  const regex = /^\d+$/;
  return regex.test(value)
    ? { error: false }
    : { error: true, errorCode: '180' };
};

const checkPinCode = (
  value: string,
  country: string
): Promise<PinValidationResult> =>
  pins[country]?.request(value) || checkRegex(value);

export const complexValidatorFn = async (
  value: string,
  {
    externalValidator,
    country,
    parser
  }: {
    externalValidator?: (
      value: string,
      parser: unknown
    ) => Promise<{ error: boolean }>;
    country: string;
    parser?: unknown;
  }
) => {
  const pinValidation = await checkPinCode(value, country);
  if (externalValidator && !pinValidation?.error) {
    const externalValidatorResponse = await externalValidator(value, parser);

    if (externalValidatorResponse.error) {
      return externalValidatorResponse;
    }
  }

  return pinValidation;
};

export const complexValidator = createAsyncValidator(
  complexValidatorFn
) as unknown as (params: {
  externalValidator?: (
    value: string,
    parser: unknown
  ) => Promise<{ error: boolean }>;
  country: string;
  parser?: unknown;
}) => { validate: (value: unknown) => Promise<string | boolean> };

export const getPinType = (country: string) => pins[country]?.type || '';
