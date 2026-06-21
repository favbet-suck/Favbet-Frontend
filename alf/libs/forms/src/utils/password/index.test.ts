import { passwordRules, rulesPassConverter, ValidationRule } from './index';

describe('rulesPassConverter', () => {
  const joinAll = (message: string, params?: string[]) =>
    [message, params].join('');

  it('should return default rules list', () => {
    const expected = [
      { label: 'validation.lessMore8,14', rules: /^.{8,14}$/ },
      {
        label: 'validation.charAndNumber',
        rules: [
          /\d+/g,
          /[a-zA-Z]+/g,
          /^[^\p{sc=Cyrillic}\s'"!@№#$;:,.%?&*\(\)\+=<>\{\}\[\]\\|\/`~\^-]+$/gu
        ]
      },
      { label: 'validation.allChars', rules: [/[a-z]+/g, /[A-Z]+/g] }
    ];
    const result = rulesPassConverter(joinAll);
    expect(result).toEqual(expected);
  });

  it('should return custom rules list', () => {
    const expected = [
      { label: 'validation.allChars', rules: [/[a-z]+/g, /[A-Z]+/g] }
    ];
    const rulesList: ValidationRule[] = [
      {
        label: 'validation.allChars',
        rules: 'allChars'
      }
    ];
    const result = rulesPassConverter(joinAll, rulesList);
    expect(result).toEqual(expected);
  });
});

describe('passwordRules', () => {
  const t = (message: string, params?: string[]) => [message, params].join('');

  it('should return default rules list', () => {
    const expected = [
      { label: 'validation.lessMore8,14', rules: /^.{8,14}$/ },
      {
        label: 'validation.charAndNumber',
        rules: [
          /\d+/g,
          /[a-zA-Z]+/g,
          /^[^\p{sc=Cyrillic}\s'"!@№#$;:,.%?&*\(\)\+=<>\{\}\[\]\\|\/`~\^-]+$/gu
        ]
      },
      { label: 'validation.allChars', rules: [/[a-z]+/g, /[A-Z]+/g] }
    ];
    const result = passwordRules(t);
    expect(result).toEqual(expected);
  });

  it('should return custom rules list', () => {
    const expected = [
      { label: 'validation.allChars', rules: [/[a-z]+/g, /[A-Z]+/g] }
    ];
    const rulesList: ValidationRule[] = [
      {
        label: 'validation.allChars',
        rules: 'allChars'
      }
    ];
    const result = passwordRules(t, rulesList);
    expect(result).toEqual(expected);
  });

  it('should return custom rules list with extended rules', () => {
    const expected = [
      { label: 'validation.allChars', rules: [/[a-z]+/g, /[A-Z]+/g] },
      { label: 'validation.notNumber', rules: /\D/ }
    ];
    const rulesList: ValidationRule[] = [
      {
        label: 'validation.allChars',
        rules: 'allChars'
      }
    ];
    const ext = [{ label: 'validation.notNumber', rules: /\D/ }];
    const result = passwordRules(t, rulesList, ext);
    expect(result).toEqual(expected);
  });
});
