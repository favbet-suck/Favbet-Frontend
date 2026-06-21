import { CustomValidationFunction } from './type';

export const requiredInputSelectValidate: CustomValidationFunction = (
  { value = '', title = '' } = {},
  message = 'validators.requiredValidator'
) => (!title && !value ? message : true);
