import { allowedCodesValidation } from './index';

describe('libs/validators/src/validations/phoneWithCodeValidation/utils/allowedCodesValidation', () => {
  it('should throw an error', async () => {
    const VALUE = '380';
    const ALLOWED_CODES = ['080'];
    const MESSAGE = 'web.forgotpassword.phone.errorwrongcountry';

    let thrownError: { displayMessage?: string } | undefined;

    try {
      allowedCodesValidation(ALLOWED_CODES, VALUE);
    } catch (e: unknown) {
      thrownError = e as { displayMessage?: string };
    }

    expect(thrownError?.displayMessage).toBe(MESSAGE);
  });

  it('should not throw an error', async () => {
    const VALUE = '380';
    const ALLOWED_CODES = ['380'];
    const MESSAGE = undefined;

    let thrownError: unknown;

    try {
      allowedCodesValidation(ALLOWED_CODES, VALUE);
    } catch (e: unknown) {
      thrownError = e;
    }

    expect(thrownError).toBe(MESSAGE);
  });
});
