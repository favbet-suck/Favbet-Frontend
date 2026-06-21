import { checkPersonalCode } from '@alf/validators';
import { complexValidatorFn, getPinType, isPinCode } from './index';

jest.mock('@alf/validators', () => ({
  checkPersonalCode: jest.fn(),
  createAsyncValidator: jest.fn((v: unknown) => v)
}));

describe('isPinCode', () => {
  it('should return true', () => {
    const selectedCountry = 'HR';
    const result = isPinCode(selectedCountry);
    expect(result).toEqual(true);
  });

  it('should return false', () => {
    const selectedCountry = 'FAKE';
    const result = isPinCode(selectedCountry);
    expect(result).toEqual(false);
  });
});

describe('complexValidatorFn', () => {
  it('should return error with false', async () => {
    const apiResult = { error: false };
    (checkPersonalCode as jest.Mock).mockReturnValue(apiResult);
    const value = '';
    const country = 'HR';
    const result = await complexValidatorFn(value, { country });
    expect(result).toEqual(apiResult);
  });

  it('should call checkPersonalCode', async () => {
    const apiResult = { error: false };
    (checkPersonalCode as jest.Mock).mockReturnValue(apiResult);
    const value = '';
    const country = 'RO';
    const result = await complexValidatorFn(value, { country });
    expect(result).toEqual(apiResult);
    expect(checkPersonalCode).toHaveBeenCalledTimes(1);
  });

  it('should call checkRegex with error = false result', async () => {
    const apiResult = { error: false };
    const value = '123';
    const country = 'FAKE';
    const result = await complexValidatorFn(value, { country });
    expect(result).toEqual(apiResult);
  });

  it('should call checkRegex with error = true result', async () => {
    const apiResult = { error: true, errorCode: '180' };
    const value = 'fake value';
    const country = 'FAKE';
    const result = await complexValidatorFn(value, { country });
    expect(result).toEqual(apiResult);
  });
});

describe('getPinType', () => {
  it('should return oib type', () => {
    const country = 'HR';
    const result = getPinType(country);
    expect(result).toEqual('oib');
  });

  it('should return empty type', () => {
    const country = 'FAKE';
    const result = getPinType(country);
    expect(result).toEqual('');
  });
});
