import { RuleTester } from 'eslint';
import translationTernary from './index.js';

const ruleTester = new RuleTester({
  languageOptions: {
    ecmaVersion: 2023
  }
});
ruleTester.run('translationTernary', translationTernary, {
  valid: ['a()', 't()'],
  invalid: [
    {
      code: `
        t(isAddictedUser ?
          'casino.unavailableGame.addictedUser.title':
          'casino.unavailableGame.title');
      `,
      output: `
        isAddictedUser ? t('casino.unavailableGame.addictedUser.title') : t('casino.unavailableGame.title');
      `,
      errors: [
        {
          message: `Use test ? t('key1') : t('key') instead of t(test ? 'key1' : 'key2')`
        }
      ]
    }
  ]
});
