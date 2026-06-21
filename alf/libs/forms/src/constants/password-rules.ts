import { Rule } from '../types';

export const PASSWORD_RULES: Rule[] = [
  {
    label: 'web.passwordvalidation.hint1',
    rules: 'passwordLength'
  },
  {
    label: 'web.passwordvalidation.hint2',
    rules: 'latinLetters'
  },
  {
    label: 'web.passwordvalidation.hint3',
    rules: 'passwordMixedCaseLetters'
  },
  { label: 'web.passwordvalidation.hint4', rules: 'passwordDigitRequired' },
  {
    label: 'web.passwordvalidation.hint5',
    rules: 'passwordAllowedSymbols'
  }
] as const;
