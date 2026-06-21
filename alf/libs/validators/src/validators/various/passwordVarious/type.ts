import { RuleGroup } from '../../../patterns';

type Rule = {
  validate: (value: unknown) => boolean;
};

type PasswordReturn = {
  [key: string]: (a: unknown) => boolean;
};

export type PasswordFunction = (
  textRules: RuleGroup[],
  errorMessage: string,
  rules: Rule,
  typeValidation: string
) => PasswordReturn;
