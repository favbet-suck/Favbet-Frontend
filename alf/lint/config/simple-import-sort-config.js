export const simpleImportSortConfig = {
  groups: [
    // Side effect imports.
    ['^\\u0000'],

    // All other imports.
    [
      // Node.js builtins prefixed with `node:`.
      '^node:',
      // `react` related packages come first.
      '^react',

      // External packages.
      '^@?\\w', // matches '@t' from '@testing-library/react' or 'r' from 'react'

      // Internal packages.
      '^@alf/', // matches exactly '@alf/'
      '^@namespace/', // matches exactly '@namespace/'

      // Same package (all relative) imports.
      // Parent imports. Put ".." last.
      '^\\.\\.(?!/?$)', // matches line starting with '..' but not exactly '..' or '../'. Match length = 2 always
      '^\\.\\./?$', // matches exactly '..' or '../' imports

      // Put same-folder imports and `.` last.
      '^\\./(?=.*/)(?!/?$)', // matches line starting with './' and has at least one more '/' and letter after. Example: './store/actions'. Match length = 2 always
      '^\\.(?!/?$)', // matches line starting with '.' but not exactly '.' or './'. Match length = 1 always
      '^\\./?$' // matches exactly '.' or './' imports
    ],

    // Style imports.
    ['^.*\\.css$'] // matches line from start to end that ends with '.css'
  ]
};
