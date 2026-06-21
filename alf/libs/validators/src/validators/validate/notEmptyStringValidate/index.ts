import { ValidateFunction } from '../../../core';
import { NotEmptyStringValidateArgs } from './type';

export const notEmptyStringValidate: ValidateFunction<
  NotEmptyStringValidateArgs
> = (value, message = 'validators.requiredValidator') =>
  String(value).trim().length ? true : message;
