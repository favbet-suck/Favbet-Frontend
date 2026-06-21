module.exports = (api) => {
  api.cache.using(() => process.env.NODE_ENV + process.env.FAST_REFRESH);
  const isSsrEnabled = process.env.SSR_ENABLED === 'true';

  return {
    presets: [
      [
        '@babel/preset-react',
        {
          runtime: 'automatic',
          development: api.env('development')
        }
      ],
      api.env('test')
        ? '@babel/preset-env'
        : [
            '@babel/preset-env',
            {
              bugfixes: true,
              useBuiltIns: 'usage',
              corejs: {
                // specifying "3" means "3.0", so always include minor version
                // This versions MUST match the version from package.json!
                version: '3.34',
                proposals: true
              }
            }
          ]
      // possible replacement for ts-loader
      // ["@babel/preset-typescript", {
      //   isTSX: true,
      //   allExtensions: true
      // }]
    ],
    plugins: [
      '@babel/plugin-transform-runtime',
      '@babel/plugin-syntax-import-meta',
      'babel-plugin-transform-import-meta',
      isSsrEnabled && ['@loadable/babel-plugin', { lazy: false }],
      api.env('test') && './config/babel/transform-import-meta-env.cjs',
      api.env('development') &&
        process.env.FAST_REFRESH &&
        'react-refresh/babel'
    ].filter(Boolean),
    sourceType: 'unambiguous'
  };
};
