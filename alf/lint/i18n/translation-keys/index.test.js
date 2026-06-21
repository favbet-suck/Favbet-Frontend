import { RuleTester } from 'eslint';
import translationKeys from './index.js';

const ruleTester = new RuleTester({
  languageOptions: {
    ecmaVersion: 2023
  }
});
ruleTester.run('translationKeys', translationKeys, {
  valid: ['a()', 't()'],
  invalid: [
    {
      code: `t('login.helpers.register')`,
      errors: [
        {
          messageId: 'translationKey'
        }
      ]
    },
    {
      code: 't(`login.helpers.register`)',
      errors: [
        {
          messageId: 'translationKey'
        }
      ]
    }
  ]
});
