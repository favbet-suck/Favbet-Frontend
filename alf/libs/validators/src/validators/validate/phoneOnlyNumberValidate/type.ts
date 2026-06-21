import { Validate } from '../../../core';

type Params = {
  number: string;
};

export type CustomValidateFunction = (
  params: Params,
  message: string | undefined
) => Validate;
