type Validate = true | string;

export type ValidateFunction = (
  fieldValue: string,
  compareWith: () => void,
  message?: string,
  inverse?: boolean
) => Validate;
