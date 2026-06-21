import path from 'node:path';
import { rules } from './rules.js';

// Temporary solution for not refactoring modules
const excludedKeywords = [
  'context',
  'endpoints',
  'constants',
  'api',
  'store',
  'actions',
  'useOtherSettings',
  'useGeneralRoutes',
  'useCookieManagementEnabled',
  'useDepositBonusCardContent',
  'useLimits',
  'useSelfExclusionPeriod',
  'useGetCountryId',
  'Amount',
  'useNotifications',
  'useSupport',
  'useGetNativeAppPath',
  'useOutcomeCalculation',
  'convertOutcome',
  'storeSettings',
  'useAmplitudeSettings',
  'storeCoefType'
];

const libsToSkip = [
  'auth',
  'bets',
  'bonuses',
  'games',
  'layout',
  'payments',
  'payments-sw',
  'promos',
  'promotions',
  'responsible-gambling',
  'results',
  'sports',
  'ssr',
  'virtual-sports'
];

export default {
  meta: {
    type: 'error',
    hasSuggestions: false
  },
  create: (context) => {
    const filePath = context.filename;
    const projectParts = filePath.split(path.sep);

    const libsIndex = projectParts.indexOf('libs');
    const packagesIndex = projectParts.indexOf('packages');
    let libsName;

    if (libsIndex !== -1) {
      libsName = projectParts[libsIndex + 1];
    }

    if (packagesIndex !== -1) {
      libsName = projectParts[packagesIndex + 1];
    }

    return {
      ImportDeclaration(node) {
        const sourceValue = node.source.value;
        const pathParts = sourceValue.split('/').filter(Boolean);
        if (pathParts.length > 1 && pathParts.includes('@namespace')) {
          const importedPackage = sourceValue
            .replace('@namespace/', '')
            .split('/');

          if (libsName && importedPackage[0] === libsName) {
            context.report({
              node,
              message: `Importing the @namespace/${importedPackage[0]} itself using @namespace import is not allowed.`
            });
          }

          const moduleRule = rules?.find((rule) =>
            rule.module.includes(libsName)
          );

          if (
            moduleRule &&
            !moduleRule.enableImports?.includes(importedPackage[0]) &&
            !libsToSkip.includes(libsName) &&
            excludedKeywords.every((keyword) => !pathParts.includes(keyword))
          ) {
            context.report({
              node,
              message: `Importing the @namespace/${importedPackage[0]} is not allowed in the ${libsName}. P.S. If it's a new module check rules for this module!`
            });
          }
        }
      }
    };
  }
};
