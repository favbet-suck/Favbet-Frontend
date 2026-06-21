import { RuleTester } from 'eslint';
import translationTernary from './index.js';

const ruleTester = new RuleTester({
  languageOptions: {
    ecmaVersion: 2023
  }
});
ruleTester.run('translationTernary', translationTernary, {
  valid: ['t(`some string`)'],
  invalid: [
    {
      code: `
      \`i18n:
        - personalOffice.profile.data.male
        - personalOffice.profile.data.female
      \`;
      `,
      errors: [
        {
          message: `i18n keys list found`
        }
      ]
    }
  ]
});
