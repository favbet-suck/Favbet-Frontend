import { RuleTester } from 'eslint';
import translationLogical from './index.js';

const ruleTester = new RuleTester({
  languageOptions: {
    ecmaVersion: 2023
  }
});
ruleTester.run('translationLogcail', translationLogical, {
  valid: [
    'a()',
    't()',
    `t(seoDescription || pageConfigDescription, replacers, '');`
  ],
  invalid: [
    {
      code: `
        t(e.message || 'accountingMessages.accounting_error_6')
      `,
      output: `
        e.message ? t(e.message) : t('accountingMessages.accounting_error_6')
      `,
      errors: [
        {
          message: `Use key1 ? t(key1) : t('key') instead of t(key1 || 'key2')`
        }
      ]
    }
  ]
});
