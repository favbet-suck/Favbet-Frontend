import numberWithoutCode from './index';

describe('libs/auth/Register/StepForm/Single/numberWithoutCode', () => {
  it('should return valida data', () => {
    const result = numberWithoutCode({
      number: '380123456789',
      code: '380'
    });
    const expected = '123456789';

    expect(result).toBe(expected);
  });
});
