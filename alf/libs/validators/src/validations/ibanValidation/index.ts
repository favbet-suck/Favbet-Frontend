import { stubTrue } from 'lodash-es';
import { checkIban } from '../../api/checkIban';
import createAsync from '../../core/createAsync';
import { AsyncValidatorArgFn } from '../../validators/types';

type ShouldValidate = (arg: unknown) => boolean;

const makeCheckIban = (shouldValidate: ShouldValidate) => (value: unknown) => {
  if (shouldValidate(value) && typeof value === 'string') {
    return checkIban(value);
  }

  return {};
};

const ibanValidation = (shouldValidate = stubTrue) => {
  const checkIbanValidation = makeCheckIban(shouldValidate);

  return createAsync(checkIbanValidation as AsyncValidatorArgFn)();
};

export default ibanValidation;
