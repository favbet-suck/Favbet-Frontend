import { hasRulesError } from '../../../patterns';
import { PasswordFunction } from './type';

export const passwordVarious: PasswordFunction = (
  textRules = [],
  errorMessage = 'validators.validationError',
  rules,
  typeValidation
) => {
  const validationType = typeValidation || 'validate';

  return {
    ...rules,
    ...(textRules?.length && {
      [validationType]: (value: string) => {
        const isRulesError = hasRulesError(value, textRules);
        if (rules?.validate && !isRulesError) {
          return rules.validate(value);
        }

        return isRulesError ? errorMessage : true;
      }
    })
  };
};
