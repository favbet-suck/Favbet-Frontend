import { isEmpty } from 'ramda';

const ALLOWED_SYMBOLS = `!@#$%^&*()-_=+[]{}|;:'",.<>?\/~`;
const ESCAPED_ALLOWED_SYMBOLS = ALLOWED_SYMBOLS.replace(
  /[.*+?^${}()|[\]\\]/g,
  '\\$&'
);

export const password = {
  passwordLength: /^.{8,30}$/,
  passwordDigitRequired: /(?=.*\d)/,
  passwordMixedCaseLetters: /(?=.*[a-z])(?=.*[A-Z])/,
  passwordAllowedSymbols: new RegExp(
    `^[\\p{L}\\p{N}${ESCAPED_ALLOWED_SYMBOLS}]+$`,
    'u'
  ),
  latinLetters: (str: string) => {
    const onlyLetters = str.replace(/[^\p{L}]/gu, '');

    return !isEmpty(onlyLetters) && /^[A-Za-z]+$/.test(onlyLetters);
  }
} as const;
