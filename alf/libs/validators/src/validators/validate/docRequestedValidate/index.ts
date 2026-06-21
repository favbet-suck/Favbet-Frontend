import { ValidateFunction } from '../../../core';
import { DocRequestedValidateArgs } from './type';

export const docRequestedValidate: ValidateFunction<
  DocRequestedValidateArgs
> = (value, options = [], message = 'validators.docRequestedValidator') => {
  const option = options.find((i) => i.value === value);

  return !option?.hasNtf || message;
};
