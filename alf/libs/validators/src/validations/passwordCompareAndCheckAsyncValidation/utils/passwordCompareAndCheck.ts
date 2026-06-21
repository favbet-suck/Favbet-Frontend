import { isEqual } from 'lodash-es';
import { checkPassword } from '../../../api';
import { CompareFn } from '../types';

type Options = {
  email?: string;
  compareFn: CompareFn;
};

type PasswordCompareAndCheck = (value: unknown) => Promise<unknown>;
type MakePasswordCompareAndCheck = (arg: Options) => PasswordCompareAndCheck;

class DisplayError extends Error {
  displayMessage: string;

  constructor(message: string) {
    super(message);
    this.displayMessage = message;
    this.name = 'DisplayError';
  }
}

export const passwordCompareAndCheck: MakePasswordCompareAndCheck =
  ({ email, compareFn }) =>
  async (value) => {
    const isSame = isEqual(value, compareFn());

    if (isSame) {
      const message =
        'personalOffice.profile.changePassword.newCantBeAsCurrent';
      const error = new DisplayError(message);

      error.displayMessage = message;

      throw error;
    }

    const result = await checkPassword({ email, password: value });

    return result;
  };
