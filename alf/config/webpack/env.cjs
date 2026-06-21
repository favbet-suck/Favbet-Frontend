const fs = require('fs');
const path = require('path');
const { createHash } = require('crypto');

const appDirectory = fs.realpathSync(process.cwd());
const resolveApp = (relativePath) => path.resolve(appDirectory, relativePath);

const dotenvDefault = path.resolve(__dirname, '.env.default');
const dotenv = resolveApp('./.env');

/**
 * Sets 'NODE_ENV' and all environment variables from '.env' files to the node process that is building the bundle.
 * These are NOT yet injected into the bundle.
 * @param {Boolean} isProduction
 * @param {Object} argv
 */
const setNodeEnvironment = (isProduction, argv) => {
  process.env.NODE_ENV = isProduction ? 'production' : 'development';
  process.env.FAST_REFRESH = argv.hot !== false ? 'true' : '';
  const { NODE_ENV } = process.env;

  // https://github.com/bkeepers/dotenv#what-other-env-files-can-i-use
  const dotenvFiles = [
    `${dotenv}.${NODE_ENV}.local`,
    // Don't include `.env.local` for `test` environment
    // since normally you expect tests to produce the same
    // results for everyone
    NODE_ENV !== 'test' && `${dotenv}.local`,
    `${dotenv}.${NODE_ENV}`,
    dotenv,
    dotenvDefault
  ].filter(Boolean);

  /* eslint global-require: "off" */

  // Load environment variables from .env* files. dotenv will never modify any environment variables
  // that have already been set. Variable expansion is supported in .env files.
  // https://github.com/motdotla/dotenv
  // https://github.com/motdotla/dotenv-expand
  dotenvFiles.forEach((dotenvFile) => {
    if (fs.existsSync(dotenvFile)) {
      require('dotenv-expand').expand(
        require('dotenv').config({
          path: dotenvFile
        })
      );
    }
  });
};

/**
 * Sets 'NODE_ENV' and all environment variables from '.env' files to the node process that is building the bundle. Returns env object parsed with defaults.
 * These are NOT yet injected into the bundle.
 * @param {Boolean} isProduction
 * @param {Object} argv
 */
const initNodeEnvironment = (isProduction, argv) => {
  setNodeEnvironment(isProduction, argv);

  const PORT = process.env.PORT || 3000;
  const OVERLAY = Boolean(process.env.OVERLAY);
  const OPEN =
    process.env.OPEN === undefined ? true : Boolean(Number(process.env.OPEN));

  return {
    ...process.env,
    PORT,
    OVERLAY,
    OPEN
  };
};

// Extract REACT_APP_* environment variables from current node process and prepare them to be
// injected into the bundle via EnvironmentPlugin in webpack configuration.
// const REACT_APP = /^REACT_APP_/i;

/**
 * Get variables to be injected into the bundle
 */
const getClientEnvironment = () =>
  Object.keys(process.env)
    // .filter((key) => REACT_APP.test(key)) // broke a lot of current variables, like TURN_ANALYTIC_LIBS_ON
    .reduce((env, key) => {
      // eslint-disable-next-line no-param-reassign
      env[key] = process.env[key];
      return env;
    }, {});

const createEnvironmentHash = (env) => {
  const hash = createHash('md5');
  hash.update(JSON.stringify(env));

  return hash.digest('hex');
};

module.exports = {
  initNodeEnvironment,
  getClientEnvironment,
  createEnvironmentHash
};
