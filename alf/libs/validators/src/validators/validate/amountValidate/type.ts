import { Validate } from '../../../core';

export type AmountValidateFunction = (
  value: string,
  isIntegers?: boolean,
  minAmount?: number,
  minAmountMessage?: string,
  maxAmount?: number,
  maxAmountMessage?: string
) => Validate;
