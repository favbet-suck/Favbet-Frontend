import postcssGlobalData from '@csstools/postcss-global-data';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import postcssCustomMedia from 'postcss-custom-media';
import postcssNormalize from 'postcss-normalize';
import postcssPresetEnv from 'postcss-preset-env';
import { defineConfig } from 'vite';
import checker from 'vite-plugin-checker';
import { createHtmlPlugin } from 'vite-plugin-html';
import svgr from 'vite-plugin-svgr';
import { viteRequire } from 'vite-require';
import tsconfigPaths from 'vite-tsconfig-paths';
import { getProcessEnv } from './utils/getProcessEnv';
import { treatJsFilesAsJsxPlugin } from './treat-js-as-jsx.js';

const { processEnv, importMetaEnvDefine } = getProcessEnv({
  mode: process.env.NODE_ENV,
  envDir: process.cwd()
});

const isMockBackend = process.env.IS_MOCK_BACKEND_ENABLED === 'true';
const TARGET = isMockBackend
  ? process.env.MOCK_PROXY_TARGET
  : process.env.PROXY_TARGET;
const SOCKET_TARGET = process.env.PROXY_TARGET_SOCKET;
const PORT = process.env.PORT || 3000;
const OVERLAY = process.env.OVERLAY !== 'false' && process.env.OVERLAY !== '0';
const OPEN =
  process.env.OPEN === undefined ? true : Boolean(Number(process.env.OPEN));
const ALT_ENDPOINTS = process.env.IS_USE_ALT_ENDPOINTS === 'true';
const endpointsPath = ALT_ENDPOINTS
  ? path.resolve(process.cwd(), 'src/constants/altEndpoints.js')
  : path.resolve(__dirname, '../../libs/helpers/src/constants/endpoints.ts');

const DEFAULT_STATIC_FOLDER_NAME = 'alfFrontStatic';
const STATIC_FOLDER_NAME =
  process.env.STATIC_FOLDER_NAME || DEFAULT_STATIC_FOLDER_NAME;
const POSTCSS_MEDIA_RULES_PATH = path.resolve(
  __dirname,
  '../../libs/layout/src/components/App/css/mediaRules.css'
);

function proxyConfig(target) {
  return {
    target,
    secure: false,
    changeOrigin: true
  };
}

const packageConfig = JSON.parse(
  fs.readFileSync(path.resolve('./htmlConfig.json'), 'utf-8')
);

const injectDataFallback = {
  themeColor: '',
  hasPWA: false,
  headHtmlSnippet: '',
  bodyHtmlSnippet: '',
  loaderHtmlSnippet: '',
  scripts: [],
  meta: [],
  googleTag: {},
  colorSchemes: {},
  defaultThemeScheme: '#191a23',
  lightThemeBackground: '#ffffff',
  darkThemeBackground: '#191a23',
  fontLink: '',
  isRobotoIncluded: false,
  links: [],
  enableCookieManagement: false,
  turnAnalyticLibsOn:
    process.env.NODE_ENV === 'development' ||
    process.env.VITE_TURN_ANALYTIC_LIBS_ON === 'true',
  hotjar: '',
  enableTelegramWebApp: false,
  hasServiceWorker: false,
  optiMove: null,
  loaderImage: '',
  loaderImageStyle: '',
  TAG_VERSION: `"${process.env.TAG_VERSION}"`,
  PROJECT_NAME: `"${process.env.PROJECT_NAME}"`,
  BUILD_TIME: `"${new Date().toISOString()}"`
};

let cookie;
const devProxy = {
  // need validate PHPSESSID
  '/service/lineout/live/count': {
    target: TARGET,
    changeOrigin: true,
    secure: false,
    configure: (proxy) => {
      proxy.on('proxyRes', (proxyRes) => {
        const cookies = proxyRes.headers['set-cookie'] || [];
        const PHPSESSID = cookies.find((i) => i.includes('PHPSESSID')) || '';

        if (PHPSESSID) {
          // eslint-disable-next-line no-param-reassign
          proxyRes.headers['set-cookie'] = [
            ...cookies.filter((i) => !i.includes('PHPSESSID')),
            PHPSESSID.split(' ')
              .filter(
                (item) =>
                  !['Secure', 'Path', 'Domain'].find((i) => item.includes(i))
              )
              .join(' ')
              .concat(' Path=/;')
          ];
        }
        cookie = proxyRes.headers['set-cookie'];
      });
    }
  },

  '/bets/timezone/set/': {
    target: TARGET,
    changeOrigin: true,
    secure: false,
    configure: (proxy) => {
      proxy.on('proxyRes', (proxyRes) => {
        const cookies = proxyRes.headers['set-cookie'] || [];
        const TZ = cookies.find((i) => i.includes('TZ')) || '';

        // eslint-disable-next-line no-param-reassign
        proxyRes.headers['set-cookie'] = [
          ...cookies.filter((i) => !i.includes('TZ')),
          TZ.split(' ')
            .filter(
              (item) =>
                !['Secure', 'Path', 'Domain'].find((i) => item.includes(i))
            )
            .join(' ')
            .concat(' Path=/;')
        ];
        cookie = proxyRes.headers['set-cookie'];
      });
    }
  },

  '/bullet': {
    target: 'https://ua11.prod.bid',
    changeOrigin: true,
    secure: false,
    ws: true,
    configure: (proxy) => {
      proxy.on('proxyReqWs', (proxyReq, req, socket) => {
        socket.on('error', console.error);
        if (cookie) {
          proxyReq.setHeader('set-cookie', cookie);
        }
      });
    }
  },

  '/socket': {
    target: SOCKET_TARGET,
    changeOrigin: true,
    secure: false,
    ws: true,
    configure: (proxy) => {
      proxy.on('proxyReqWs', (proxyReq, req, socket) => {
        socket.on('error', console.error);
        if (cookie) {
          proxyReq.setHeader('set-cookie', cookie);
        }
      });
    }
  },

  // defaults
  '/user': proxyConfig(TARGET),
  '/frontend_api': proxyConfig(TARGET),
  '/^\/\w{2}\/frontend_api/': proxyConfig(TARGET),
  '/service/lineout/frontend_api2': proxyConfig(TARGET),
  '/head_groups': proxyConfig(TARGET),
  '/accounting': proxyConfig(TARGET),
  '/eaccounting': proxyConfig(TARGET),
  '/bets': proxyConfig(TARGET),
  '/service/lineout/live/calendar/events': proxyConfig(TARGET),
  '/ihub': proxyConfig(TARGET),
  '/game': proxyConfig(TARGET),
  '/sitePages': proxyConfig(TARGET),
  '/adm-gw01': proxyConfig(TARGET),
  '/bet-limits': proxyConfig(TARGET),
  '/favtv': proxyConfig(TARGET),
  '/announcements': proxyConfig(TARGET),
  '/pankeeper': proxyConfig(TARGET),
  '/isw': proxyConfig(TARGET),
  '/static/media': proxyConfig(TARGET),
  '/static/games/picture': proxyConfig(TARGET),
  '/static/teaser': proxyConfig(TARGET),
  '/minio': proxyConfig(TARGET),
  '/static/shop': proxyConfig(TARGET),
  '/crm_proxy': proxyConfig(TARGET),
  '/ihub-sw': proxyConfig(TARGET),
  '/service': proxyConfig(TARGET),
  '/plex': proxyConfig(TARGET)
};

export default defineConfig(() => ({
  server: {
    port: PORT,
    strictPort: true,
    open: OPEN,
    proxy: devProxy,
    cors: true,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': '*',
      'Access-Control-Allow-Headers': '*'
    },
    hmr: {
      overlay: OVERLAY
    }
  },
  resolve: {
    alias: {
      '@namespace/endpoints': endpointsPath,
      '~@namespace': path.resolve(__dirname, '../../libs'),
      '@namespace': path.resolve(__dirname, '../../libs'),
      '@alf': path.resolve(__dirname, '../../libs')
    }
  },
  plugins: [
    treatJsFilesAsJsxPlugin(),
    viteRequire(),
    react({
      include: ['**/*.tsx', '**/*.js', '**/*.ts']
    }),
    tsconfigPaths(),
    checker({
      typescript: true,
      overlay: {
        initialIsOpen: false
      }
    }),
    svgr({
      include: /\.svg(\?react)?$/,
      svgrOptions: {
        exportType: 'default',
        ref: true,
        titleProp: true,
        svgoConfig: {
          plugins: [
            {
              name: 'preset-default',
              params: {
                overrides: {
                  removeViewBox: false,
                  cleanupIds: false,
                  convertShapeToPath: false,
                  convertColors: false
                }
              }
            }
          ]
        }
      }
    }),
    createHtmlPlugin({
      entry: 'src/index.jsx',
      minify: true,
      inject: {
        data: {
          ...injectDataFallback,
          ...packageConfig,
          gTagConfig: packageConfig.googleTag || ''
        }
      }
    })
  ],
  define: {
    'process.env': processEnv,
    ...importMetaEnvDefine
  },
  // PostCSS same as webpack getStyleLoaders + CSS output as with MiniCssExtractPlugin
  css: {
    postcss: {
      plugins: [
        postcssGlobalData({
          files: [POSTCSS_MEDIA_RULES_PATH]
        }),
        postcssCustomMedia(),
        postcssPresetEnv({
          stage: 3,
          features: {
            'nesting-rules': true
          }
        }),
        postcssNormalize()
      ]
    },
    modules: {
      // same as webpack in dev: [folder]_[local]--[hash:base64:3]
      localIdentName: '[folder]_[local]--[hash:base64:3]'
    }
  },
  build: {
    outDir: path.resolve('./build'),
    assetsInlineLimit: 0,
    // Same as Webpack MiniCssExtractPlugin: extract CSS to separate files under css/ with contenthash
    rollupOptions: {
      output: {
        assetFileNames: (assetInfo) => {
          const name = assetInfo.name || '';
          if (/\.css(\.map)?$/.test(name)) {
            return `${STATIC_FOLDER_NAME}/css/[name]-[hash][extname]`;
          }
          return `${STATIC_FOLDER_NAME}/media/[name]-[hash][extname]`;
        },
        chunkFileNames: () => `${STATIC_FOLDER_NAME}/js/[name]-[hash].js`,
        entryFileNames: () => `${STATIC_FOLDER_NAME}/js/[name]-[hash].js`
      }
    }
  }
}));
