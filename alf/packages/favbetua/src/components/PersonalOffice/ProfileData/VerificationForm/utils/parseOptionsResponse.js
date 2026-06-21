import { VERIFICATION_METHODS } from '../constants';

export const parseOptionsResponse = (options) => {
  if (!options.length) {
    return [];
  }

  const methods = VERIFICATION_METHODS.filter(
    (method) => options[0][method] === true
  );

  if (options[0].verification_methods.includes('kycaid')) {
    methods.push('make_photo');
  }

  return methods;
};
