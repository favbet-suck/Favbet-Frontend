import { ValidatorValidate } from '../../types';
import { compositeValidator } from '../../validators';
import { getValidator } from '../getValidator';
import {
  CreateValidationRulesArgTypes,
  CreateValidationRulesReturn,
  CreateValidationRulesType,
  FormValidationMap,
  FormValidationMapValue
} from './types';

const createValidationRules = (
  types: CreateValidationRulesArgTypes = [],
  formValidationMap: FormValidationMap = {}
): CreateValidationRulesReturn => {
  return types.reduce<CreateValidationRulesReturn>(
    (acc: CreateValidationRulesReturn, type: CreateValidationRulesType) => {
      if (Array.isArray(type)) {
        type ValidatorsAcc = ReturnType<FormValidationMapValue>[];

        const validators = type.reduce<ValidatorsAcc>((memo, validator) => {
          const [validatorType, params] = getValidator(validator);
          const fn = formValidationMap[validatorType];

          return fn ? [...memo, fn(...params)] : memo;
        }, []);

        return {
          ...acc,
          ...compositeValidator(validators as ValidatorValidate[])
        };
      }

      const [validatorType, params] = getValidator(type);

      // TS linter fix: it's checking if validatorType is a right one
      const fn = Object.hasOwn(formValidationMap, validatorType)
        ? formValidationMap[validatorType]
        : undefined;

      return fn
        ? { ...acc, ...fn(...(Array.isArray(params) ? params : [])) }
        : acc;
    },
    {}
  );
};

export default createValidationRules;
