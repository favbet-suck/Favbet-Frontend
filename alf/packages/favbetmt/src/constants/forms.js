export const getPasswordRulesList = (getEmail = () => {}) => [
  {
    label: ['validation.lessMore', ['6', '14']],
    rules: /^.{6,14}$/
  },
  {
    label: 'validation.charAndNumber',
    rules: 'charAndNumberNoCyrillic'
  },
  {
    label: 'validation.specialChars',
    rules: 'specialChars'
  },
  {
    label: 'validation.allChars',
    rules: 'allChars'
  },
  {
    label: 'validation.partialEmailPasswordMatch',
    rules: 'partialEmailPasswordMatch',
    params: [getEmail]
  }
];
