import { MinFunction } from './type';

export const minLengthVarious: MinFunction = (
  value,
  message = 'validators.minLengthValidator'
) => ({
  minLength: {
    value,
    message: [message, value]
  }
});
