import { RuleTester } from 'eslint';
import importRule from '../index.js';

const ruleTester = new RuleTester({
  languageOptions: {
    ecmaVersion: 2023,
    sourceType: 'module'
  }
});

ruleTester.run('loop-deps-helpers', importRule, {
  valid: [
    `import { helpersModule } from '@namespace/helpers'`,
    `import { helpersstoreModule } from '@namespace/helpers-store'`,
    `import { flagsiconsModule } from '@namespace/flags-icons'`,
    `import { analyticsModule } from '@namespace/analytics'`,
    `import { themesModule } from '@namespace/themes'`,
    `import { deviceModule } from '@namespace/device'`
  ],
  invalid: [
    {
      code: `import { promotions } from '@namespace/promotions'`,
      errors: [
        {
          message: `Importing the @namespace/promotions is not allowed in the uikit. P.S. If it's a new module check rules for this module!`
        }
      ],
      filename: '/libs/uikit'
    },
    {
      code: `import { responsiblegambling } from '@namespace/responsible-gambling'`,
      errors: [
        {
          message: `Importing the @namespace/responsible-gambling is not allowed in the uikit. P.S. If it's a new module check rules for this module!`
        }
      ],
      filename: '/libs/uikit'
    },
    {
      code: `import { results } from '@namespace/results'`,
      errors: [
        {
          message: `Importing the @namespace/results is not allowed in the uikit. P.S. If it's a new module check rules for this module!`
        }
      ],
      filename: '/libs/uikit'
    },
    {
      code: `import { router } from '@namespace/router'`,
      errors: [
        {
          message: `Importing the @namespace/router is not allowed in the uikit. P.S. If it's a new module check rules for this module!`
        }
      ],
      filename: '/libs/uikit'
    },
    {
      code: `import { segments } from '@namespace/segments'`,
      errors: [
        {
          message: `Importing the @namespace/segments is not allowed in the uikit. P.S. If it's a new module check rules for this module!`
        }
      ],
      filename: '/libs/uikit'
    },
    {
      code: `import { snippets } from '@namespace/snippets'`,
      errors: [
        {
          message: `Importing the @namespace/snippets is not allowed in the uikit. P.S. If it's a new module check rules for this module!`
        }
      ],
      filename: '/libs/uikit'
    },
    {
      code: `import { sports } from '@namespace/sports'`,
      errors: [
        {
          message: `Importing the @namespace/sports is not allowed in the uikit. P.S. If it's a new module check rules for this module!`
        }
      ],
      filename: '/libs/uikit'
    },
    {
      code: `import { ssr } from '@namespace/ssr'`,
      errors: [
        {
          message: `Importing the @namespace/ssr is not allowed in the uikit. P.S. If it's a new module check rules for this module!`
        }
      ],
      filename: '/libs/uikit'
    },
    {
      code: `import { user } from '@namespace/user'`,
      errors: [
        {
          message: `Importing the @namespace/user is not allowed in the uikit. P.S. If it's a new module check rules for this module!`
        }
      ],
      filename: '/libs/uikit'
    },
    {
      code: `import { virtualsports } from '@namespace/virtual-sports'`,
      errors: [
        {
          message: `Importing the @namespace/virtual-sports is not allowed in the uikit. P.S. If it's a new module check rules for this module!`
        }
      ],
      filename: '/libs/uikit'
    },
    {
      code: `import { widget } from '@namespace/widget'`,
      errors: [
        {
          message: `Importing the @namespace/widget is not allowed in the uikit. P.S. If it's a new module check rules for this module!`
        }
      ],
      filename: '/libs/uikit'
    }
  ]
});
