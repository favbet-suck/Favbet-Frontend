import { MaxLengthFunction } from './type';

export const maxLengthVarious: MaxLengthFunction = (
  value,
  message = 'validators.maxLengthValidator'
) => ({
  maxLength: {
    value,
    message: [message, value]
  }
});
