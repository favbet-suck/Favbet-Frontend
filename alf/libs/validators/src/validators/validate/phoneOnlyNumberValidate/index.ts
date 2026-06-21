import { rePatterns } from '../../../patterns';
import { CustomValidateFunction } from './type';

export const phoneOnlyNumberValidate: CustomValidateFunction = (
  { number },
  message = 'validators.phoneOnlyNumberFormatValidator'
) => (number.match(rePatterns.onlyNumbers) ? true : message);
