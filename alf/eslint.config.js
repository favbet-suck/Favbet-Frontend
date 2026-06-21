import alfEslintConfig from '@alf/eslint-config';
import alfPlugin from '@alf/eslint-plugin';

export default [
  ...alfEslintConfig,
  {
    files: [
      '**/*.js',
      '**/*.jsx',
      '**/*.ts',
      '**/*.tsx',
      '**/*.test.js',
      '**/*.test.ts',
      '**/*.test.tsx',
      '**/*.test.jsx'
    ],
    plugins: {
      '@alf': alfPlugin
    },
    // instead of ignorePatterns in eslint 9
    ignores: ['!.*'],
    rules: {
      '@alf/lodash-import': 'error',
      '@alf/icons': 'error',
      '@alf/require-wait-for-async-attempt': 'error',
      '@alf/icons-image-src-to-name': 'error',
      'no-restricted-imports': [
        'error',
        {
          paths: [
            {
              name: '@unhead/react',
              message: 'Use useHead() from "@namespace/common"'
            }
          ],
          patterns: ['!@namespace/common/*']
        }
      ],
      '@alf/loop-deps': 'error',
      '@alf/replace-dataRole-with-data-role': 'error'
    }
  },
  {
    files: ['config/webpack/webpack.config.cjs'],
    rules: {
      'no-restricted-syntax': [
        'error',
        {
          selector:
            "MemberExpression[object.name='process'][property.name='env']",
          message:
            'Do not use process.env in webpack.config.cjs. Get your variable from initNodeEnvironment() instead.'
        }
      ]
    }
  }
];
