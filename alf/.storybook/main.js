import { dirname, join } from 'path';
import webpack from 'webpack';

export default {
  stories: ['../libs/uikit/**/*.stories.@(js|tsx)'],

  addons: [
    getAbsolutePath('@storybook/addon-links'),
    getAbsolutePath('@storybook/addon-webpack5-compiler-babel'),
    getAbsolutePath('@chromatic-com/storybook'),
    getAbsolutePath('@storybook/addon-docs'),
    getAbsolutePath('@storybook/addon-themes')
  ],

  webpackFinal: async (config) => {
    const newConfig = {
      ...config,
      resolve: {
        ...config.resolve,
        fallback: {
          ...config.resolve.fallback,
          process: require.resolve('process/browser')
        }
      }
    };

    newConfig.plugins.push(
      new webpack.ProvidePlugin({
        process: 'process/browser'
      })
    );

    const imageRule = newConfig.module?.rules?.find((rule) => {
      const { test } = rule;

      if (!test) {
        return false;
      }

      return test.test('.svg');
    });

    imageRule.exclude = /\.svg$/;

    newConfig.module?.rules?.push({
      test: /\.svg$/,
      resourceQuery: { not: [/url/] }, // exclude react component if *.svg?url
      use: [
        {
          loader: '@svgr/webpack',
          options: {
            icon: true
          }
        }
      ]
    });

    newConfig.module?.rules?.push({
      test: /\.svg$/,
      type: 'asset/resource',
      resourceQuery: /url/, // *.svg?url,
      generator: {
        filename: `static/media/[name].[hash:8].[ext]`
      }
    });

    newConfig.module.rules.push({
      test: /\.(ts|tsx)$/,
      use: [
        {
          loader: require.resolve('ts-loader'),
          options: {
            transpileOnly: true,
            compilerOptions: {
              module: 'esnext'
            }
          }
        }
      ],
      exclude: /node_modules/
    });

    return newConfig;
  },

  framework: {
    name: getAbsolutePath('@storybook/react-webpack5'),
    options: {
      builder: {
        fsCache: true,
        lazyCompilation: true
      }
    }
  },

  docs: {},

  typescript: {
    reactDocgen: 'react-docgen-typescript'
  }
};

function getAbsolutePath(value) {
  return dirname(require.resolve(join(value, 'package.json')));
}
