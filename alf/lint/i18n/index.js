import translationKeys from './translation-keys/index.js';
import translationLiteral from './translation-literal/index.js';
import translationLogical from './translation-logical/index.js';
import translationTernary from './translation-ternary/index.js';

export default {
  rules: {
    'translation-keys': translationKeys,
    'translation-ternary': translationTernary,
    'translation-logical': translationLogical,
    'translation-literal': translationLiteral
  }
};
