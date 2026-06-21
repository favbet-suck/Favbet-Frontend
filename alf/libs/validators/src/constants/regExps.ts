export const passValidationRules: RegExp =
  /^(?=[A-Za-z0-9]*?[A-Z])(?=[A-Za-z0-9]*?[0-9])[A-Za-z0-9]{6,14}$/;

type ValidationLabel = string | [key: string, params: string[]];

type ValidationRule = RegExp | 'charAndNumber' | 'allChars';

export type PasswordValidationItem = {
  label: ValidationLabel;
  rules: ValidationRule;
};

export const passValidationRulesList: PasswordValidationItem[] = [
  {
    label: ['validation.lessMore', ['8', '14']],
    rules: /^.{8,14}$/
  },
  {
    label: 'validation.charAndNumber',
    rules: 'charAndNumber'
  },
  {
    label: 'validation.allChars',
    rules: 'allChars'
  }
];
