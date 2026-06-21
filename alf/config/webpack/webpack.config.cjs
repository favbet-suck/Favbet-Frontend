const path = require('path');
const webpack = require('webpack');
const { GenerateSW } = require('workbox-webpack-plugin');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const TerserPlugin = require('terser-webpack-plugin');
const CssMinimizerPlugin = require('css-minimizer-webpack-plugin');
const CopyPlugin = require('copy-webpack-plugin');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const {
  HwpInlineRuntimeChunkPlugin
} = require('hwp-inline-runtime-chunk-plugin');
const ReactRefreshWebpackPlugin = require('@pmmmwh/react-refresh-webpack-plugin');
const { BundleAnalyzerPlugin } = require('webpack-bundle-analyzer');
const ForkTsCheckerWebpackPlugin = require('fork-ts-checker-webpack-plugin');
const { CircularDepsPlugin } = require('./circularDepsPlugin.cjs');
const LoadablePlugin = require('@loadable/webpack-plugin');
const ImportMetaEnvPlugin = require('@import-meta-env/unplugin');

const setupProxy = require('./setupProxy.cjs');
const {
  initNodeEnvironment,
  getClientEnvironment,
  createEnvironmentHash
} = require('./env.cjs');
const getStyleLoaders = require('./getStyleLoaders.cjs');
// const { BundleAnalyzerPlugin } = require('webpack-bundle-analyzer');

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

// eslint-disable-next-line import/no-dynamic-require
const packageConfig = require(path.resolve('./htmlConfig.json')); // relative to package
const HtmlTemplate = require('../../template/index.cjs');

module.exports = (env, argv) => {
  const isProduction = env.prod || env.production;

  const { OPEN, OVERLAY, PORT, THEMES, IS_SMALL_CSS_HASH_ENABLED } =
    initNodeEnvironment(isProduction, argv);

  const isAnalyze = env.analyze;
  const isTypeChecking = env.tscheck;
  const enableCircularDepsCheck = env.circular;

  const clientEnv = getClientEnvironment();

  const ALT_ENDPOINTS = clientEnv.IS_USE_ALT_ENDPOINTS === 'true';
  const staticFolderName = clientEnv.STATIC_FOLDER_NAME || 'alfFrontStatic';
  const staticFolderNameJs = clientEnv.STATIC_FOLDER_NAME_JS || 'js';
  const staticFolderNameCss = clientEnv.STATIC_FOLDER_NAME_CSS || 'css';
  const staticFolderNameMedia = clientEnv.STATIC_FOLDER_NAME_MEDIA || 'media';
  const partnerHashSalt = clientEnv.PARTNER_HASH_SALT;

  const endpointsPath = ALT_ENDPOINTS
    ? path.resolve('./src/constants/altEndpoints.js')
    : path.resolve(__dirname, '../../libs/helpers/src/constants/endpoints.ts');

  const mediaOutputPathTmpl = `${staticFolderName}/${staticFolderNameMedia}/[hash].[ext]`;
  const isSsrEnabled = clientEnv.SSR_ENABLED === 'true';
  const plugins = [
    isProduction
      ? new GenerateSW({
          swDest: 'service-worker-auto.js'
        })
      : null,
    isProduction
      ? new MiniCssExtractPlugin({
          filename: `${staticFolderName}/${staticFolderNameCss}/[contenthash].css`,
          chunkFilename: `${staticFolderName}/${staticFolderNameCss}/[contenthash].chunk.css`,
          ignoreOrder: true
        })
      : new MiniCssExtractPlugin({
          filename: 'static/css/[contenthash].css',
          chunkFilename: 'static/css/[id].css',
          ignoreOrder: true
        }),
    new HtmlWebpackPlugin({
      filename: 'index.html',
      templateContent: HtmlTemplate,
      ...packageConfig,
      inject: 'body'
    }),
    new HwpInlineRuntimeChunkPlugin(),
    new webpack.IgnorePlugin({
      resourceRegExp: /^\.\/locale$/,
      contextRegExp: /moment$/
    }),
    new webpack.ProvidePlugin({ process: 'process/browser' }), // work when we try to get process variable which we have not.
    new webpack.NormalModuleReplacementPlugin(
      /process\/browser$/,
      require.resolve('process/browser.js')
    ),
    new webpack.EnvironmentPlugin(Object.keys(clientEnv)),
    !isProduction && isTypeChecking
      ? new ForkTsCheckerWebpackPlugin({
          typescript: {
            memoryLimit: 4096,
            configFile: path.resolve(__dirname, '../../tsconfig.json'),
            diagnosticOptions: {
              semantic: true,
              syntactic: true
            }
          }
        })
      : null,
    new CopyPlugin({
      patterns: [
        {
          from: '../../libs/widget/src/utils/sdk/index.js',
          to: 'sdk.js',
          transform(content) {
            if (packageConfig.sdkStyles) {
              return content
                .toString()
                .replace(
                  'var SDK_STYLES = {};',
                  `var SDK_STYLES = ${JSON.stringify(packageConfig.sdkStyles)};`
                );
            }
            return content;
          }
        },
        { from: path.resolve('./public'), to: './' },
        ...(THEMES
          ? THEMES.split(',').map((themeName) => {
              const theme = themeName.split('_')[1];
              return {
                from: `../../libs/themes/src/themes/${themeName}.css`,
                to: `themes/theme_${theme}.css`,
                transform(content) {
                  return content.toString().replace(/^[^{]*/, ':root ');
                }
              };
            })
          : [])
      ]
    }),
    !isProduction &&
      argv.hot !== false &&
      new ReactRefreshWebpackPlugin({
        overlay: false
      }),
    isAnalyze &&
      new BundleAnalyzerPlugin({
        analyzerMode: 'static',
        openAnalyzer: true
      }),
    enableCircularDepsCheck && CircularDepsPlugin(),
    new LoadablePlugin(),
    ImportMetaEnvPlugin.webpack({
      env: '.env',
      example: '.env.example',
      transformMode: 'compile-time',
      templateContent: `<script>globalThis.import_meta_env=JSON.parse('"import_meta_env_placeholder"')</script>`
    }),
    isSsrEnabled
      ? new HtmlWebpackPlugin({
          filename: 'ssr.html',
          templateContent: HtmlTemplate,
          ...packageConfig,
          inject: false
        })
      : null
  ].filter(Boolean);

  return {
    mode: isProduction ? 'production' : 'development',
    bail: isProduction,
    // For prod use '--devtool source-map' arg when needed
    devtool: isProduction ? false : 'eval-source-map',
    entry: [
      path.resolve(__dirname, '../../polyfill/index.js'),
      path.resolve('./src/index.jsx')
    ],
    output: {
      path: path.resolve('./build'),
      pathinfo: !isProduction,
      filename: isProduction
        ? `${staticFolderName}/${staticFolderNameJs}/[contenthash].js`
        : 'static/js/[name].bundle.js',
      chunkFilename: isProduction
        ? `${staticFolderName}/${staticFolderNameJs}/[contenthash].chunk.js`
        : 'static/js/[name].chunk.js',
      assetModuleFilename: mediaOutputPathTmpl,
      publicPath: '/',
      hashSalt: partnerHashSalt, // partner builds produce different hashes even with identical content
      clean: true
    },
    optimization: {
      minimize: isProduction,
      minimizer: [
        new TerserPlugin({
          terserOptions: {
            format: {
              // Terser plugin (and uglify-js also) is making good job destroying non-ASCII unicode characters by
              // default. This is an obvious bug, but it seems authors of those packages cannot comprehend this simple
              // truth, systematically rejecting issues in GitHub.
              //  Example: `console.log('Київ');`
              //  OFF (default) -> `console.log("РљРёС—РІ")`
              //  ON (current) -> `console.log("\u041a\u0438\u0457\u0432")`
              //  More info:
              //  https://github.com/terser/terser/issues/410
              //  https://github.com/facebook/create-react-app/issues/2488
              //  The downside of turning this on is increased bundle size (in our case - it's 100kb difference).
              //  We should at least try to find an alternative to terser if it exists.
              //  Or - fork Terser and fix the bug ourselves.
              ascii_only: true,
              comments: false
            },
            safari10: true
          }
        }),
        new CssMinimizerPlugin()
      ],
      runtimeChunk: 'single',
      splitChunks: {
        chunks: 'all'
      }
    },
    devServer: {
      port: PORT,
      allowedHosts: 'all',
      compress: true,
      hot: true,
      open: OPEN,
      static: {
        directory: path.resolve('./public')
      },
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': '*',
        'Access-Control-Allow-Headers': '*'
      },
      client: {
        logging: 'verbose',
        overlay: OVERLAY,
        progress: false,
        reconnect: true
      },
      historyApiFallback: true,
      setupMiddlewares: setupProxy
    },
    resolve: {
      modules: ['node_modules', path.resolve('./src')],
      extensions: ['.ts', '.tsx', '.jsx', '...'],
      alias: {
        '@namespace/endpoints': endpointsPath
      },
      fallback: {
        process: require.resolve('process/browser'),
        module: false
      }
    },
    cache: !isProduction && {
      type: 'filesystem',
      version: createEnvironmentHash(clientEnv),
      buildDependencies: {
        config: [__filename]
      }
    },
    infrastructureLogging: {
      colors: true,
      level: 'info'
    },
    watchOptions: {
      ignored: /node_modules/
    },
    module: {
      rules: [
        {
          oneOf: [
            {
              test: /\.(js|jsx)$/i,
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
                    happyPackMode: !isProduction && isTypeChecking,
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
                    localIdentName:
                      isProduction && Boolean(IS_SMALL_CSS_HASH_ENABLED)
                        ? '[hash:base64:5]'
                        : '[folder]_[local]--[hash:base64:3]'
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
            },
            {
              test: /\.(mp4|webm|ogg|mp3|wav|flac|aac)$/,
              use: 'file-loader'
            },
            {
              test: /\.m?js/,
              resolve: {
                fullySpecified: false
              }
            }
          ]
        }
      ]
    },
    plugins
  };
};
