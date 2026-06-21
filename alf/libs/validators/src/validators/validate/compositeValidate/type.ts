import { Validator, ValidatorValidate } from '../../../types';

type ValidateFunctionReturn = { [key: string]: Validator };

export type ValidateFunction = (
  validators: ValidatorValidate[]
) => ValidateFunctionReturn;
