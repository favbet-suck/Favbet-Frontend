// const { simpleImportSortConfig } = require('./simple-import-sort-config');

// module.exports = {
//   root: true,
//   extends: ['airbnb', 'prettier', 'plugin:import/typescript'],
//   env: {
//     browser: true,
//     commonjs: true,
//     node: true,
//     es6: true,
//     'jest/globals': true
//   },
//   parser: '@babel/eslint-parser',
//   parserOptions: {
//     sourceType: 'module',
//     requireConfigFile: false,
//     babelOptions: {
//       babelrc: false,

//       configFile: false,
//       presets: ['@babel/preset-react']
//     }
//   },
//   plugins: [
//     'prettier',
//     'react-hooks',
//     'jest',
//     'eslint-comments',
//     'json',
//     'simple-import-sort'
//   ],
//   settings: {
//     'import/resolver': {
//       // this one is faster so it goes first and handles everything
//       node: {
//         extensions: ['.ts', '.cts', '.mts', '.tsx', '.js', '.jsx', '.json']
//       },
//       // this one is only needed to resolve '.svg?url'. Also, it has bug with duplicate imports (in DatePickerProvider)
//       typescript: true
//     }
//   },
//   rules: {
//     'prefer-object-has-own': 'error',
//     'no-use-before-define': [
//       'error',
//       { functions: false, classes: false, variables: false }
//     ],
//     'linebreak-style': ['off', 'unix'],
//     quotes: [
//       'error',
//       'single',
//       {
//         allowTemplateLiterals: true
//       }
//     ],
//     'prettier/prettier': [
//       'error',
//       {
//         singleQuote: true,
//         quoteProps: 'consistent'
//       }
//     ],
//     'no-restricted-exports': 'off',
//     'default-param-last': 'off',
//     'no-unsafe-optional-chaining': 'off',
//     'no-promise-executor-return': 'off',
//     'no-continue': 'off',
//     'prefer-regex-literals': 'off',
//     'no-return-await': 'off',
//     'no-plusplus': 'off',
//     'no-console': 'off',

//     'no-restricted-syntax': [
//       'error',
//       {
//         selector: 'ForInStatement',
//         message:
//           'for..in loops iterate over the entire prototype chain, which is virtually never what you want. Use Object.{keys,values,entries}, and iterate over the resulting array.'
//       },
//       {
//         selector: 'LabeledStatement',
//         message:
//           'Labels are a form of GOTO; using them makes code confusing and hard to maintain and understand.'
//       },
//       {
//         selector: 'WithStatement',
//         message:
//           '`with` is disallowed in strict mode because it makes code impossible to predict and optimize.'
//       }
//     ],

//     'react/react-in-jsx-scope': 'off',
//     'react/jsx-uses-react': 'off',
//     'react/jsx-filename-extension': [
//       1,
//       { extensions: ['.js', '.jsx', '.ts', '.tsx'] }
//     ],
//     'import/no-cycle': [2],
//     'react/prop-types': 'off',
//     'react/jsx-props-no-spreading': 'off',
//     'react/jsx-boolean-value': ['error', 'always'],
//     'react/button-has-type': 'off', // prettier not 0
//     'react/forbid-prop-types': 'off', // prettier not 0
//     'react/require-default-props': 'off', // prettier not 0
//     'react/function-component-definition': 'off',
//     'react/jsx-indent': 'off', // prettier conflicts with eslint, 10 places in project can be fixed by 0 or in code
//     'react/jsx-wrap-multilines': [
//       'error',
//       { declaration: false, assignment: false }
//     ],
//     'react/jsx-curly-newline': 'off',
//     'react/jsx-key': ['error', { checkFragmentShorthand: true }], // todo update eslint and plugins and add { warnOnDuplicates: true, checkKeyMustBeforeSpread: true }
//     'react/no-array-index-key': 'warn',
//     'react/no-danger': 'off',
//     'react/no-unstable-nested-components': 'off',
//     'react/no-unknown-property': 'off',
//     'react/jsx-no-constructed-context-values': 'off',
//     'react/jsx-no-useless-fragment': 'off',

//     'react-hooks/rules-of-hooks': 'error', // tests files
//     'react-hooks/exhaustive-deps': 'warn',

//     'import/no-import-module-exports': 'error',
//     'import/no-extraneous-dependencies': ['error', { packageDir: ['./'] }],
//     'import/no-unresolved': [
//       'error',
//       {
//         ignore: ['components']
//       }
//     ],
//     'import/default': 'error',
//     'import/prefer-default-export': 'off', // prettier not 0
//     'import/extensions': 'off', // prettier not 0
//     'import/no-named-as-default': 'off',
//     'import/no-named-as-default-member': 'off',
//     'import/no-relative-packages': 'off',
//     'import/named': ['error'], // override 'plugin:import/typescript'
//     'import/order': 'off',

//     'sort-imports': 'off', // it's already off but because of all the nonsense we inherit we just have to make sure it never turns on

//     'jsx-a11y/click-events-have-key-events': 'off', // prettier not 0
//     'jsx-a11y/no-static-element-interactions': 'off', // prettier not 0

//     'no-useless-escape': 'off',
//     'no-unused-expressions': 'off', // will be fixed in react-scripts@4.0.0

//     'eslint-comments/no-unused-disable': 'off',
//     'jest/no-alias-methods': 'error',
//     'json/*': ['error', 'allowComments'],

//     'simple-import-sort/imports': ['error', simpleImportSortConfig],
//     'simple-import-sort/exports': 'error'
//   },
//   overrides: [
//     {
//       files: ['*.test.js', '*.test.ts', '*.test.tsx'],
//       rules: {
//         'react-hooks/rules-of-hooks': 'off',
//         'react/no-unknown-property': 'off'
//       }
//     },
//     {
//       files: ['*.ts', '*.tsx'],
//       parser: '@typescript-eslint/parser',
//       extends: ['plugin:@typescript-eslint/recommended'],
//       rules: {
//         'no-shadow': 'off',
//         '@typescript-eslint/no-shadow': 'error',
//         'import/named': ['off'] // TypeScript compilation already ensures that named imports exist in the referenced module
//       }
//     }
//   ],
//   globals: {
//     ENV: 'readonly',
//     globalThis: 'readonly'
//   }
// };
