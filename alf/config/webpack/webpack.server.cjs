const path = require('path');
const webpack = require('webpack');
const nodeExternals = require('webpack-node-externals');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const getStyleLoaders = require('./getStyleLoaders.cjs');
const { getClientEnvironment } = require('./env.cjs');

const mediaOutputPathTmpl = `alfFrontStatic/media/[hash].[ext]`;
const babelLoaderConfig = {
  loader: 'babel-loader',
  options: {
    // make babel look for config in parent directories
    rootMode: 'upward'
  }
};

const basicSvgrConfig = {
  prettier: false,
  titleProp: true,
  ref: true,
  babel: false
};

module.exports = (env) => {
  const isProduction = env.prod || env.production;
  const isSsrEnabled = true;
  const isTypeCheking = env.tscheck;

  const clientEnv = getClientEnvironment();
  const ALT_ENDPOINTS = clientEnv.IS_USE_ALT_ENDPOINTS === 'true';
  const endpointsPath = ALT_ENDPOINTS
    ? path.resolve('./src/constants/altEndpoints.js')
    : path.resolve(__dirname, '../../libs/helpers/src/constants/endpoints.ts');

  return {
    entry: './src/server.js',

    mode: isProduction ? 'production' : 'development',
    devtool: isProduction ? false : 'eval-source-map',

    target: 'node',
    externals: [nodeExternals()],

    output: {
      path: path.resolve('server-build'),
      filename: 'index.js',
      clean: true,
      publicPath: '/'
    },

    plugins: [
      new webpack.DefinePlugin({
        window: `(typeof window !== "undefined" ? window : {
        IS_SSR: true,
        location: {
          origin: '',
          reload: () => {},
          href: '',
          replace: () => {},
          hostname: '',
          host: '',
          protocol: '',
          search: ''
        },
        navigator: { userAgent: '', language: '' },
        parent: { location: '', postMessage: () => {} },
        open: () => {},
        addEventListener: () => {},
        removeEventListener: () => {},
        history: {}
      })`,
        document: `(typeof document !== "undefined" ? document : {
           getElementById: () => {},
           getElementsByTagName: () => {},
           head: {style: []},
           addEventListener: () => {},
           removeEventListener: () => {},
           createElement: ()=>{}
         })`
      }),
      new webpack.EnvironmentPlugin({
        REACT_APP_ENV: 'node'
      }),
      isProduction
        ? new MiniCssExtractPlugin({
            filename: `alfFrontStatic/css/[contenthash].css`,
            chunkFilename: `alfFrontStatic/css/[contenthash].chunk.css`
          })
        : new MiniCssExtractPlugin({
            filename: 'static/css/[name][contenthash].css',
            chunkFilename: 'static/css/[id].css',
            ignoreOrder: false
          })
    ],

    module: {
      rules: [
        {
          test: /\.js$/i,
          exclude: /node_modules/,
          use: [babelLoaderConfig]
        },
        {
          test: /\.(ts|tsx)$/i,
          exclude: /node_modules/,
          use: [
            babelLoaderConfig,
            {
              loader: 'ts-loader',
              options: {
                transpileOnly: true,
                happyPackMode: !isProduction && isTypeCheking,
                configFile: path.resolve(__dirname, '../../tsconfig.json')
              }
            }
          ]
        },
        {
          test: /\.css$/,
          exclude: /\.module\.css$/,
          use: getStyleLoaders(
            {
              modules: false,
              url: true,
              import: true
            },
            isProduction,
            isSsrEnabled
          )
        },
        {
          test: /\.module\.css$/,
          use: getStyleLoaders(
            {
              modules: {
                localIdentName: '[folder]_[local]--[hash:base64:3]'
              },
              url: true,
              import: true
            },
            isProduction,
            isSsrEnabled
          )
        },
        {
          test: /\.svg$/,
          issuer: /\.(ts|tsx|js|jsx)$/,
          resourceQuery: { not: [/url/] }, // exclude react component if *.svg?url
          oneOf: [
            {
              include: /flags-icons/,
              use: [
                babelLoaderConfig,
                {
                  loader: '@svgr/webpack',
                  options: {
                    ...basicSvgrConfig,
                    // enabling this option is needed in order not to break potential existing usage of flag-icons
                    // because it was enabled for flag-icons build before: https://gitlab.betinvest.work/frontend/alf/-/merge_requests/10758/diffs#a2f0acdc5e1e47010c694a466ddfad4df36196ad_6_4
                    icon: true
                  }
                }
              ]
            },
            {
              use: [
                babelLoaderConfig,
                {
                  loader: '@svgr/webpack',
                  options: {
                    ...basicSvgrConfig,
                    svgoConfig: {
                      plugins: [
                        {
                          name: 'preset-default',
                          params: {
                            overrides: {
                              removeViewBox: false,
                              cleanupIDs: false,
                              convertShapeToPath: false,
                              convertColors: false // currently we have that implemented through styles
                            }
                          }
                        }
                      ]
                    }
                  }
                }
              ]
            }
          ]
        },
        {
          test: /\.(bmp|gif|jpe?g|png)$/,
          type: 'asset/resource'
        },
        {
          test: /\.svg$/,
          type: 'asset/resource',
          resourceQuery: /url/, // *.svg?url,
          generator: {
            filename: mediaOutputPathTmpl
          }
        }
      ]
    },

    resolve: {
      modules: ['node_modules', path.resolve('./src')],
      extensions: ['.ts', '.tsx', '.jsx', '...'],
      alias: {
        '@namespace/endpoints': endpointsPath
      }
    }
  };
};
