import { FlatCompat } from '@eslint/eslintrc';
import js from '@eslint/js';
import ts from '@typescript-eslint/eslint-plugin';
import tsParser from '@typescript-eslint/parser';
import eslintComments from 'eslint-plugin-eslint-comments';
import importPlugin from 'eslint-plugin-import';
import jestPlugin from 'eslint-plugin-jest';
import jsonPlugin from 'eslint-plugin-json';
import prettier from 'eslint-plugin-prettier/recommended';
import react from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';
import simpleImportSort from 'eslint-plugin-simple-import-sort';
import tsEnumPlugin from 'eslint-plugin-typescript-enum';
import globals from 'globals';
import { simpleImportSortConfig } from './simple-import-sort-config.js';

const compat = new FlatCompat();

export default [
  js.configs.recommended,
  ...compat.extends('airbnb'),
  {
    files: ['**/*.js', '**/*.jsx', '**/*.ts', '**/*.tsx', '**/*.cjs'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      // instead of env in flat config
      globals: {
        ...globals.browser,
        ...globals.commonjs,
        ...globals.node,
        ...globals.es2025,
        ...globals.jest,
        ENV: 'readonly'
      }
    },
    plugins: {
      react,
      'react-hooks': reactHooks,
      jest: jestPlugin,
      'eslint-comments': eslintComments,
      json: jsonPlugin,
      'simple-import-sort': simpleImportSort,
      import: importPlugin,
      'typescript-enum': tsEnumPlugin
    },
    settings: {
      'import/resolver': {
        // this one is faster so it goes first and handles everything
        node: {
          extensions: ['.ts', '.cts', '.mts', '.tsx', '.js', '.jsx', '.json']
        },
        // this one is only needed to resolve '.svg?url'. Also, it has bug with duplicate imports (in DatePickerProvider)
        typescript: true
      }
    },
    rules: {
      'prefer-object-has-own': 'error',
      'no-use-before-define': [
        'error',
        { functions: false, classes: false, variables: false }
      ],
      quotes: ['error', 'single', { allowTemplateLiterals: true }],
      'no-restricted-exports': 'off',
      'default-param-last': 'off',
      'no-unsafe-optional-chaining': 'off',
      'no-promise-executor-return': 'off',
      'no-continue': 'off',
      'prefer-regex-literals': 'off',
      'no-return-await': 'off',
      'no-plusplus': 'off',
      'no-sequences': ['error', { allowInParentheses: false }],

      'no-restricted-syntax': [
        'error',
        {
          selector: 'ForInStatement',
          message:
            'for..in loops iterate over the entire prototype chain, which is virtually never what you want. Use Object.{keys,values,entries}, and iterate over the resulting array.'
        },
        {
          selector: 'LabeledStatement',
          message:
            'Labels are a form of GOTO; using them makes code confusing and hard to maintain and understand.'
        },
        {
          selector: 'WithStatement',
          message:
            '`with` is disallowed in strict mode because it makes code impossible to predict and optimize.'
        }
      ],

      'react/react-in-jsx-scope': 'off',
      'react/jsx-uses-react': 'off',
      'react/jsx-filename-extension': [
        1,
        { extensions: ['.js', '.jsx', '.ts', '.tsx'] }
      ],
      'import/no-cycle': [2],
      'react/prop-types': 'off',
      'react/jsx-props-no-spreading': 'off',
      'react/jsx-boolean-value': ['error', 'always'],
      'react/button-has-type': 'off', // prettier not 0
      'react/forbid-prop-types': 'off', // prettier not 0
      'react/require-default-props': 'off', // prettier not 0
      'react/function-component-definition': 'off',
      'react/jsx-indent': 'off', // prettier conflicts with eslint, 10 places in project can be fixed by 0 or in code
      'react/jsx-wrap-multilines': [
        'error',
        { declaration: false, assignment: false }
      ],
      'react/jsx-curly-newline': 'off',
      'react/jsx-key': [
        'error',
        {
          checkFragmentShorthand: true,
          warnOnDuplicates: true,
          checkKeyMustBeforeSpread: true
        }
      ],

      'react/no-danger': 'off',
      'react/no-unstable-nested-components': 'off',
      'react/no-unknown-property': 'off',
      'react/jsx-no-constructed-context-values': 'off',
      'react/jsx-no-useless-fragment': 'off',

      'react-hooks/rules-of-hooks': 'error', // tests files
      'react-hooks/exhaustive-deps': 'warn',

      'import/no-import-module-exports': 'error',
      'import/no-extraneous-dependencies': [
        'error',
        {
          packageDir: ['./', './lint/config/']
        }
      ],
      'import/no-unresolved': 'error',
      'import/default': 'error',
      'import/prefer-default-export': 'off', // prettier not 0
      'import/extensions': 'off', // prettier not 0
      'import/no-named-as-default': 'off',
      'import/no-named-as-default-member': 'off',
      'import/no-relative-packages': 'off',
      'import/named': ['error'], // override 'plugin:import/typescript'
      'import/order': 'off',

      'sort-imports': 'off', // it's already off but because of all the nonsense we inherit we just have to make sure it never turns on

      'jsx-a11y/click-events-have-key-events': 'off', // prettier not 0
      'jsx-a11y/no-static-element-interactions': 'off', // prettier not 0

      'no-useless-escape': 'off',
      'no-unused-expressions': 'off', // will be fixed in react-scripts@4.0.0

      'eslint-comments/no-unused-disable': 'error',
      'jest/no-alias-methods': 'error',
      'json/*': ['error', 'allowComments'],

      'simple-import-sort/imports': ['error', simpleImportSortConfig],
      'simple-import-sort/exports': 'error',

      // temporary off
      'jsx-a11y/control-has-associated-label': 'off',

      'eol-last': ['error', 'always'],

      // TypeScript-specific rules for `import`
      ...importPlugin.configs.typescript.rules
    }
  },
  {
    // .eslintignore file is not supported since eslint 9
    ignores: [
      'node_modules/**/*.*',
      'packages/**/node_modules',
      'mock-backend',
      'packages/**/build',
      'packages/**/server-build',
      'packages/**/public',
      'libs/**/node_modules',
      'libs/**/build',
      'libs/uikit/storybook-static',
      'coverage',
      '.jestcache',
      'storybook-static',
      '.yarn/**',
      '**/*.mjs'
    ]
  },
  // overrides was here
  {
    files: ['**/*.ts', '**/*.tsx'],
    languageOptions: {
      parser: tsParser,
      parserOptions: {
        project: './tsconfig.json',
        ecmaVersion: 'latest',
        sourceType: 'module',
        warnOnUnsupportedTypeScriptVersion: false
      }
    },
    plugins: {
      '@typescript-eslint': ts,
      'typescript-enum': tsEnumPlugin
    },
    rules: {
      ...ts.configs.recommended.rules,
      'no-undef': 'off',
      'no-shadow': 'off',
      '@typescript-eslint/no-shadow': 'error',
      'typescript-enum/no-enum': 'error',
      '@typescript-eslint/consistent-type-assertions': [
        'warn',
        {
          assertionStyle: 'as',
          objectLiteralTypeAssertions: 'never'
        }
      ],
      'import/named': 'off' // TypeScript compilation already ensures that named imports exist in the referenced module
    }
  },
  {
    files: ['**/*.d.ts'],
    rules: {
      '@typescript-eslint/no-var-requires': 'off',
      'no-var': 'off'
    }
  },
  // overrides was here
  {
    files: ['lint/**'],
    rules: {
      'no-empty': 'off',
      'import/prefer-default-export': 'off',
      'no-return-await': 'off',
      'no-await-in-loop': 'off'
    }
  },
  {
    files: ['**/*.test.js', '**/*.test.ts', '**/*.test.tsx', '**/*.test.jsx'],
    rules: {
      'react-hooks/rules-of-hooks': 'off',
      'react/no-unknown-property': 'off',
      'global-require': 'off',
      'import/no-extraneous-dependencies': 'off',
      '@typescript-eslint/consistent-type-assertions': 'off'
    }
  },
  prettier,
  {
    rules: {
      curly: ['error', 'all'] // here to override "prettier/recommended"
    }
  }
];
