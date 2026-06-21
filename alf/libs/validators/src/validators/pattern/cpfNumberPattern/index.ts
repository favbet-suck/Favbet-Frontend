import { PatternFunction } from '../../../core';
import { rePatterns } from '../../../patterns';

export const cpfNumberPattern: PatternFunction = (
  message = 'balance.deposit.form.cpfn.error'
) => ({
  value: rePatterns.cpfNumber,
  message
});
