export default {
  rootDir: '../../',

  // Only lint rule tests
  testMatch: ['**/lint/alf/**/?(*.)+(test).js?(x)'],

  testEnvironment: 'node',

  // do not load jsdom setup that touches window
  globalSetup: undefined,
  setupFiles: [],
  setupFilesAfterEnv: [],

  transform: {
    '^.+\\.jsx?$': 'babel-jest',
    '^.+\\.mjs$': 'babel-jest'
  },

  verbose: true
};
