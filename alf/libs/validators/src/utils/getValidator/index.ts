type Validator = string | { type: string; parameters: unknown[] };
type GetValidatorResult = [string, unknown[]];

export const getValidator = (validator: Validator): GetValidatorResult => {
  let type: string;
  let params: unknown[] = [];

  if (typeof validator === 'object') {
    type = validator.type;
    params = [...validator.parameters];
  } else {
    type = validator;
  }

  return [type, params];
};
