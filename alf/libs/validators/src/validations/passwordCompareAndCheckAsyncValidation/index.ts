import createAsync from '../../core/createAsync';
import { checkPasswordError } from '../passwordAsyncValidation/utils/checkPasswordError';
import { passwordCompareAndCheck } from './utils/passwordCompareAndCheck';
import { CompareFn } from './types';

type PasswordCompareAndCheckAsync = {
  email: string;
  compareFn: CompareFn;
};

const passwordCompareAndCheckAsync = ({
  compareFn,
  email
}: PasswordCompareAndCheckAsync) =>
  createAsync(
    passwordCompareAndCheck({
      compareFn,
      email
    }),
    { errorParser: checkPasswordError }
  )();

export default passwordCompareAndCheckAsync;
