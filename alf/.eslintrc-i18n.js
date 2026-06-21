module.exports = {
  rules: {
    '@alf/i18n/translation-keys': 'warn',
    '@alf/i18n/translation-ternary': 'error',
    '@alf/i18n/translation-logical': 'error',
    '@alf/i18n/translation-literal': 'error'
  },
  plugins: ['@alf/i18n'],
  extends: ['@alf']
};
