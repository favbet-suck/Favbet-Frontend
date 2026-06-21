export const getPasswordRulesList = (
  minMaxUserPasswordLength = ['8', '14']
) => [
  {
    label: ['validation.lessMore', minMaxUserPasswordLength || ['8', '14']],
    rules: new RegExp(
      `^.{${minMaxUserPasswordLength?.[0] || 8},${minMaxUserPasswordLength?.[1] || 14}}$`
    )
  },
  {
    label: 'validation.charAndNumber',
    rules: 'withCharsAndNumber'
  },
  {
    label: 'validation.allChars',
    rules: 'allChars'
  }
];
