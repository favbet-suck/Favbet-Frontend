const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const postcssPresetEnv = require('postcss-preset-env');
const postcssCustomMedia = require('postcss-custom-media');
const postcssGlobalData = require('@csstools/postcss-global-data');
const wrapLibsIntoLayers = require('./postcss-layer-wrap.cjs');

// common function to get style loaders
module.exports = (cssOptions, isProduction, isSsrEnabled) =>
  [
    isProduction || isSsrEnabled
      ? {
          loader: MiniCssExtractPlugin.loader,
          // css is located in `static/css`, use '../../' to locate index.html folder
          // in production `paths.publicUrlOrPath` can be a relative path
          options: {}
        }
      : 'style-loader',
    {
      loader: 'css-loader',
      options: cssOptions
    },
    {
      // Options for PostCSS as we reference these options twice
      // Adds vendor prefixing based on your specified browser support in
      // package.json
      loader: 'postcss-loader',
      options: {
        postcssOptions: {
          // Necessary for external CSS imports to work
          // https://github.com/facebook/create-react-app/issues/2677
          ident: 'postcss',
          config: false,
          plugins: [
            postcssGlobalData({
              files: ['../../libs/layout/src/components/App/css/mediaRules.css']
            }),
            wrapLibsIntoLayers(),
            postcssCustomMedia(),
            postcssPresetEnv({
              /* use stage 3 features + css nesting rules */
              stage: 3,
              features: {
                'nesting-rules': true
              }
            }),
            // Adds PostCSS Normalize as the reset css with default options,
            // so that it honors browserslist config in package.json
            // which in turn let users customize the target behavior as per their needs.
            'postcss-normalize'
          ]
        },
        sourceMap: !isProduction || !!process.env.IS_SMALL_CSS_HASH_ENABLED
      }
    }
  ].filter(Boolean);
