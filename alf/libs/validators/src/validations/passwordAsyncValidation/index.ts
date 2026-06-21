import { checkPassword } from '../../api';
import createAsync from '../../core/createAsync';
import { checkPasswordError } from './utils/checkPasswordError';

const passwordAsyncValidation = (email: string) =>
  createAsync((value) => checkPassword({ email, password: value }), {
    errorParser: checkPasswordError
  })();

export default passwordAsyncValidation;
