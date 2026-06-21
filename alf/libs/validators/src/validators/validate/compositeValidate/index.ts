import { ValidateFunction } from './type';

export const compositeValidate: ValidateFunction = (validators = []) => {
  const grouped = validators.reduce(
    (acc, current, idx) => ({
      ...acc,
      [`validator_${idx}`]: current.validate
    }),
    {}
  );

  return grouped;
};
