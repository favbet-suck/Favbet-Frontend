import { RuleTester } from 'eslint';
import requireAwaitForAsyncAttempt from './index.js';

const ruleTester = new RuleTester({
  languageOptions: { ecmaVersion: 2023, sourceType: 'module' }
});

ruleTester.run('require-wait-for-async-attempt', requireAwaitForAsyncAttempt, {
  valid: [
    {
      code: 'await asyncAttempt(fetchData);'
    },
    {
      code: 'asyncAttempt(fetchData).then(res => {});'
    },
    {
      code: 'const result = await asyncAttempt(fetchData);'
    },
    {
      code: 'const x = asyncAttempt(fetchData).then(() => {});'
    }
  ],

  invalid: [
    {
      code: 'asyncAttempt(fetchData);',
      errors: [
        { message: 'Do not use asyncAttempt without any promise resolver' }
      ],
      output: 'await asyncAttempt(fetchData);'
    },
    {
      code: 'const x = asyncAttempt(fetchData);',
      errors: [
        { message: 'Do not use asyncAttempt without any promise resolver' }
      ],
      output: 'const x = await asyncAttempt(fetchData);'
    }
  ]
});
