import { Validate } from '../../../core';

type ValidationFunctionParams = {
  value?: string;
  title?: string;
};

export type CustomValidationFunction = (
  params: ValidationFunctionParams | undefined,
  message: string
) => Validate;
