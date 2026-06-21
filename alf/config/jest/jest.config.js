export default {
  rootDir: '../../',
  globalSetup: '<rootDir>/config/jest/jest.globalSetup.js',
  setupFiles: ['<rootDir>/config/jest/jest.setup.js'],
  setupFilesAfterEnv: ['<rootDir>/config/jest/jest.after.env.setup.js'],
  testMatch: [
    '**/{lint,src,scripts}/**/?(*.)+(test).?(m)js?(x)',
    '**/{lint,src}/**/?(*.)+(test).ts?(x)'
  ],
  testEnvironment: 'jsdom',
  testPathIgnorePatterns: [
    '<rootDir>/.storybook/',
    '<rootDir>/node_modules/',
    '<rootDir>/packages/*/node_modules',
    '<rootDir>/libs/*/node_modules',
    '<rootDir>/packages/*/build',
    '<rootDir>/libs/*/build',
    '<rootDir>/lint/'
  ],
  transformIgnorePatterns: [
    'node_modules/(?!@ngrx|(?!deck.gl)|ng-dynamic|swiper)'
  ],
  cacheDirectory: '<rootDir>/.jestcache',
  moduleDirectories: ['node_modules', 'packages/favbetcom/src'],
  moduleNameMapper: {
    '^@namespace/endpoints$': '<rootDir>/libs/helpers/src/constants/endpoints',
    '\\.(jpg|jpeg|png|gif|eot|otf|webp|ttf|woff|woff2|mp4|webm|wav|mp3|m4a|aac|oga)$':
      '<rootDir>/config/jest/mappers/fileMapper.js',
    '\\.(css|scss)$': 'identity-obj-proxy',
    '^.+\\.svg': '<rootDir>/config/jest/mappers/svgMapper.js'
  },
  transform: {
    '^.+\\.jsx?$': 'babel-jest',
    '^.+\\.mjs$': 'babel-jest',
    '^.+\\.(ts|tsx)$': [
      'ts-jest',
      {
        tsconfig: 'tsconfig.jest.json',
        babelConfig: true,
        diagnostics: false
      }
    ]
  },
  moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx', 'json', 'node', 'mjs'],
  coverageDirectory: '<rootDir>/coverage',
  collectCoverage: false,
  coverageReporters: ['text-summary', 'html'],
  collectCoverageFrom: [
    'packages/*/src/**/*.{ts,tsx,js,jsx}',
    'libs/*/src/**/*.{ts,tsx,js,jsx}',
    '!libs/*/src/**/*.test.{ts,tsx,js,jsx}',
    '!packages/*/src/**/*.test.{ts,tsx,js,jsx}',
    '!libs/*/src/**/*.stories.{ts,tsx,js,jsx}',
    '!libs/uikit/src/Icon/icons/**'
  ],
  coverageThreshold: {
    global: {
      statements: 0,
      branches: 0,
      functions: 0,
      lines: 0
    }
  },
  verbose: true
};
