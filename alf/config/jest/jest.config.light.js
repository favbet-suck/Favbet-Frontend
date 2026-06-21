export default {
  rootDir: '../../',
  testEnvironment: 'jsdom',
  setupFilesAfterEnv: ['<rootDir>/config/jest/jest.after.env.setup.js'],

  // Transform everything through Babel (fastest)
  transform: {
    '^.+\\.[jt]sx?$': ['babel-jest', { configFile: './babel.config.light.cjs' }]
  },

  moduleNameMapper: {
    '\\.(jpg|jpeg|png|gif|eot|otf|webp|ttf|woff|woff2|mp4|webm|wav|mp3|m4a|aac|oga)$':
      '<rootDir>/config/jest/mappers/fileMapper.js',
    '\\.(css|scss)$': 'identity-obj-proxy',
    '^.+\\.svg': '<rootDir>/config/jest/mappers/svgMapper.js'
  },

  // Extensions Jest should handle
  moduleFileExtensions: ['js', 'jsx', 'ts', 'tsx'],

  // Allow testing a *single file* via CLI path
  testMatch: ['**/?(*.)+(spec|test).[jt]s?(x)'],

  // Performance optimizations
  cache: true,
  maxWorkers: 1, // optimal for single-file runs

  // Ignore things that slow Jest down
  testPathIgnorePatterns: ['/node_modules/', '/dist/', '/build/']
};
