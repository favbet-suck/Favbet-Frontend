import { rePatterns } from '../../../patterns';

type TypeValidationResult = {
  value: RegExp;
  message: string;
};

const phoneSpecificFormatValidate = (
  _value: string,
  message: string = 'web.balance.validator.phonenumber'
): TypeValidationResult => ({
  value: rePatterns.phoneSpecificFormat,
  message
});

export default phoneSpecificFormatValidate;
