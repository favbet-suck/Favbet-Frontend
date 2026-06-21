import icons from './icons/index.js';
import iconsImageSrcToName from './icons-image-src-to-name/index.js';
import lodashImport from './lodash-import/index.js';
import loopDeps from './loop-deps/index.js';
import camelCaseToKebabCaseDataRole from './replace-dataRole-with-data-role/index.js';
import asyncAttempt from './require-wait-for-async-attempt/index.js';

export default {
  rules: {
    'lodash-import': lodashImport,
    'loop-deps': loopDeps,
    icons,
    'icons-image-src-to-name': iconsImageSrcToName,
    'require-wait-for-async-attempt': asyncAttempt,
    'replace-dataRole-with-data-role': camelCaseToKebabCaseDataRole
  }
};
