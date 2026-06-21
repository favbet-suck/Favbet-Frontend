import { loadDotEnvFiles } from '../loadDotEnvFiles';

const ALLOWED_ENV_PREFIXES = ['REACT_APP_', 'VITE_'];
const CLIENT_ENV_ALLOWLIST = [
  'ALT_BULLET_ENDPOINT',
  'ALT_ENDPOINT_PREFIX',
  'ALT_SOCKET_ENDPOINT',
  'ANONYMOUS_MODE_ENABLED',
  'BET_SLIP_SIGN_SECRET_KEY',
  'BONUSES_COUNT_TO_LOAD',
  'IS_PLEX2',
  'IS_SSR_PROXY_ENABLED',
  'IS_SMALL_CSS_HASH_ENABLED',
  'IS_SKIP_FALLBACK_TRANSLATIONS',
  'IS_USE_ALT_ENDPOINTS',
  'IS_USE_CASINO_PLEX_CMS_API',
  'IS_USE_PLEX_API_GENERAL',
  'LOG_LEVEL',
  'MAX_CACHE_DIFF_MINUTES',
  'NODE_ENV',
  'PRERENDER_STATUS_CODE_HANDLING_ENABLED',
  'PROXY_DOMAIN',
  'PROXY_TARGET',
  'PROXY_TARGET_SOCKET',
  'REACT_APP_CMS_PRIORITY_FALLBACKS',
  'REACT_APP_ENABLE_COOKIE_MANAGEMENT',
  'REACT_APP_ENV',
  'REACT_APP_IS_CMS_DISABLED',
  'REACT_APP_MAX_SOCKET_RECONNECTION_ATTEMPTS',
  'REACT_APP_SOCKET_PING_DELAY',
  'REACT_APP_STRICT_ROUTING',
  'REACT_APP_TWO_COLUMN_CUSTOM_FOOTER',
  'REACT_APP_WIDGET',
  'SESSION_ID',
  'SKIP_PREFLIGHT_CHECK',
  'SSR_ENABLED',
  'SSR_PROXY_TARGET',
  'SSR_REDIS_HOST',
  'SSR_REDIS_PORT',
  'STATIC_FOLDER_NAME',
  'THEMES',
  'TURN_ANALYTIC_LIBS_ON',
  'USE_OLD_LOGIN_API_ENDPOINT',
  'VALID_CACHE_DIFF_MINUTES'
];

export const getProcessEnv = ({ mode, envDir }) => {
  const nodeEnv = mode || 'development';
  loadDotEnvFiles(nodeEnv, envDir);

  // Keep full process.env for legacy process.env access.
  const processEnv = {
    ...process.env,
    NODE_ENV: nodeEnv
  };

  // Filtered list for import.meta.env.* define.
  const importMetaEnvKeys = [
    ...Object.keys(process.env).filter((key) =>
      ALLOWED_ENV_PREFIXES.some((prefix) => key.startsWith(prefix))
    ),
    ...CLIENT_ENV_ALLOWLIST
  ];
  const importMetaEnvUniqueKeys = [...new Set(importMetaEnvKeys)].filter(
    (key) => process.env[key] !== undefined || key === 'NODE_ENV'
  );

  // Build define mappings for import.meta.env.* access.
  const importMetaEnvDefine = Object.fromEntries(
    importMetaEnvUniqueKeys.map((key) => [
      `import.meta.env.${key}`,
      JSON.stringify(key === 'NODE_ENV' ? nodeEnv : process.env[key])
    ])
  );

  return { processEnv, importMetaEnvDefine };
};
