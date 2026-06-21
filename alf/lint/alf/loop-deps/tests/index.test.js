import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { RuleTester } from 'eslint';
import importRule from '../index.js';

const currentFile = fileURLToPath(import.meta.url);
const ruleTester = new RuleTester({
  languageOptions: {
    ecmaVersion: 2023,
    sourceType: 'module'
  }
});

ruleTester.run('loop-deps', importRule, {
  valid: [
    `import { module, Component } from '@namespace/module'`,
    `import { module2 } from '../../module2'`,
    `import { Component2 } from '../../Component2'`
  ],
  invalid: [
    {
      code: `
      import { accountModule } from '@namespace/account';
      import { promotionsModule } from '@namespace/promotions';
      import { responsibleGamblingModule } from '@namespace/responsible-gambling';
      import { resultsModule } from '@namespace/results';
      import { routerModule } from '@namespace/router';
      import { segmentsModule } from '@namespace/segments';
      import { snippetsModule } from '@namespace/snippets';
      import { socketModule } from '@namespace/socket';
      import { sportsModule } from '@namespace/sports';
      import { ssrModule } from '@namespace/ssr';
      import { uikitModule } from '@namespace/uikit';
      import { userModule } from '@namespace/user';
      import { validatorsModule } from '@namespace/validators';
      import { virtualSportsModule } from '@namespace/virtual-sports';
      import { widgetModule } from '@namespace/widget';
      `,
      errors: [
        {
          message: `Importing the @namespace/account is not allowed in the helpers. P.S. If it's a new module check rules for this module!`
        },
        {
          message: `Importing the @namespace/promotions is not allowed in the helpers. P.S. If it's a new module check rules for this module!`
        },
        {
          message: `Importing the @namespace/responsible-gambling is not allowed in the helpers. P.S. If it's a new module check rules for this module!`
        },
        {
          message: `Importing the @namespace/results is not allowed in the helpers. P.S. If it's a new module check rules for this module!`
        },
        {
          message: `Importing the @namespace/router is not allowed in the helpers. P.S. If it's a new module check rules for this module!`
        },
        {
          message: `Importing the @namespace/segments is not allowed in the helpers. P.S. If it's a new module check rules for this module!`
        },
        {
          message: `Importing the @namespace/snippets is not allowed in the helpers. P.S. If it's a new module check rules for this module!`
        },
        {
          message: `Importing the @namespace/socket is not allowed in the helpers. P.S. If it's a new module check rules for this module!`
        },
        {
          message: `Importing the @namespace/sports is not allowed in the helpers. P.S. If it's a new module check rules for this module!`
        },
        {
          message: `Importing the @namespace/ssr is not allowed in the helpers. P.S. If it's a new module check rules for this module!`
        },
        {
          message: `Importing the @namespace/uikit is not allowed in the helpers. P.S. If it's a new module check rules for this module!`
        },
        {
          message: `Importing the @namespace/user is not allowed in the helpers. P.S. If it's a new module check rules for this module!`
        },
        {
          message: `Importing the @namespace/validators is not allowed in the helpers. P.S. If it's a new module check rules for this module!`
        },
        {
          message: `Importing the @namespace/virtual-sports is not allowed in the helpers. P.S. If it's a new module check rules for this module!`
        },
        {
          message: `Importing the @namespace/widget is not allowed in the helpers. P.S. If it's a new module check rules for this module!`
        }
      ],
      filename: path.resolve(path.dirname(currentFile), 'libs/helpers')
    }
    // {
    //   code: `import { module3 } from '@namespace/module3'`,
    //   errors: [
    //     {
    //       message: `Importing the @namespace/module3 is not allowed in the module1. P.S. If it's a new module check rules for this module!`
    //     }
    //   ],
    //   filename: path.resolve(__filename, 'libs/module1')
    // },
    // {
    //   code: `import { module3 } from '@namespace/module3/components'`,
    //   errors: [
    //     {
    //       message: `Importing the @namespace/module3 is not allowed in the module1. P.S. If it's a new module check rules for this module!`
    //     }
    //   ],
    //   filename: path.resolve(__filename, 'libs/module1')
    // }
  ]
});
