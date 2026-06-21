import parser from '@babel/eslint-parser';
import { RuleTester } from 'eslint';
import lodashImport from './index.js';

const ruleTester = new RuleTester({
  languageOptions: {
    ecmaVersion: 'latest',
    sourceType: 'module',
    parser,
    parserOptions: {
      requireConfigFile: false,
      babelOptions: {
        presets: ['@babel/preset-react']
      }
    }
  }
});

ruleTester.run('lodash-import', lodashImport, {
  valid: [`import {isString} from 'lodash-es'`],
  invalid: [
    {
      code: `import isString from 'lodash/isString'`,
      output: `import {isString} from 'lodash-es'`,
      errors: [
        {
          message: `Use 'import {method} from 'lodash-es' instead of 'import method from 'lodash/method'`
        }
      ]
    },
    {
      code: `import arrayFilter from 'lodash/filter'`,
      output: `import {filter as arrayFilter} from 'lodash-es'`,
      errors: [
        {
          message: `Use 'import {method} from 'lodash-es' instead of 'import method from 'lodash/method'`
        }
      ]
    }
  ]
});
