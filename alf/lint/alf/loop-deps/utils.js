import path from 'node:path';
import { rules } from './rules.js';

const allLibs = [
  'ab-test',
  'account',
  'auth',
  'bets',
  'betslip',
  'bonuses',
  'chats',
  'cms',
  'common',
  'cookie-management',
  'forms',
  'games',
  'helpers-store',
  'i18n',
  'icons2',
  'layout',
  'native-app',
  'notifications',
  'pankeeper',
  'payments',
  'payments-sw',
  'promos',
  'promotions',
  'responsible-gambling',
  'results',
  'router',
  'segments',
  'snippets',
  'socket',
  'sports',
  'ssr',
  'uikit',
  'user',
  'validators',
  'virtual-sports',
  'widget'
];

function findEnableImportsByModule(moduleName) {
  const result = [];

  for (const rule of rules) {
    if (rule.module.includes(moduleName)) {
      result.push(...rule.enableImports);
    }
  }

  return result;
}

// USE ONLY FOR GENERATED TESTS !!!
export const createTest = (moduleName) => {
  const filename = path.resolve(__filename, `libs/${moduleName}`);
  const enableImports = findEnableImportsByModule(moduleName);
  const restrictImports = allLibs.filter(
    (element) => ![...enableImports, moduleName].includes(element)
  );
  const valid = enableImports.map(
    (item) =>
      `import { ${item.replace('-', '')}Module } from '@namespace/${item}'`
  );

  const invalid = restrictImports.map((item) => {
    return {
      code: `import { ${item.replace('-', '')} } from '@namespace/${item}'`,
      errors: {
        message: `Importing the @namespace/${item} is not allowed in the ${moduleName}. P.S. If it's a new module check rules for this module!`
      },
      filename
    };
  });

  return { valid, invalid };
};
