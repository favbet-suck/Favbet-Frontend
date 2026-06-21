import { defaults } from 'lodash-es';

const createPhoneState = (opts) => {
  const validateNumber = opts.number ? /^\+\d+$/.test(opts.number) : true;

  if (!validateNumber) {
    throw new Error('Invalid number format');
  }

  return defaults(opts, {
    isoCode: '',
    number: ''
  });
};

export default createPhoneState;
