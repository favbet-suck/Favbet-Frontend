import { RuleTester } from 'eslint';
import importRule from '../index.js';

const ruleTester = new RuleTester({
  languageOptions: {
    ecmaVersion: 2023,
    sourceType: 'module'
  }
});

ruleTester.run('loop-deps-themes', importRule, {
  valid: [
    `import { helpersModule } from '@namespace/helpers'`,
    `import { helpersStoreModule } from '@namespace/helpers-store'`
  ],
  invalid: [
    {
      code: `import { promotions } from '@namespace/promotions'`,
      errors: [
        {
          message: `Importing the @namespace/promotions is not allowed in the themes. P.S. If it's a new module check rules for this module!`
        }
      ],
      filename: '/libs/themes'
    },
    {
      code: `import { responsiblegambling } from '@namespace/responsible-gambling'`,
      errors: [
        {
          message: `Importing the @namespace/responsible-gambling is not allowed in the themes. P.S. If it's a new module check rules for this module!`
        }
      ],
      filename: '/libs/themes'
    },
    {
      code: `import { results } from '@namespace/results'`,
      errors: [
        {
          message: `Importing the @namespace/results is not allowed in the themes. P.S. If it's a new module check rules for this module!`
        }
      ],
      filename: '/libs/themes'
    },
    {
      code: `import { router } from '@namespace/router'`,
      errors: [
        {
          message: `Importing the @namespace/router is not allowed in the themes. P.S. If it's a new module check rules for this module!`
        }
      ],
      filename: '/libs/themes'
    },
    {
      code: `import { segments } from '@namespace/segments'`,
      errors: [
        {
          message: `Importing the @namespace/segments is not allowed in the themes. P.S. If it's a new module check rules for this module!`
        }
      ],
      filename: '/libs/themes'
    },
    {
      code: `import { snippets } from '@namespace/snippets'`,
      errors: [
        {
          message: `Importing the @namespace/snippets is not allowed in the themes. P.S. If it's a new module check rules for this module!`
        }
      ],
      filename: '/libs/themes'
    },
    {
      code: `import { socket } from '@namespace/socket'`,
      errors: [
        {
          message: `Importing the @namespace/socket is not allowed in the themes. P.S. If it's a new module check rules for this module!`
        }
      ],
      filename: '/libs/themes'
    },
    {
      code: `import { sports } from '@namespace/sports'`,
      errors: [
        {
          message: `Importing the @namespace/sports is not allowed in the themes. P.S. If it's a new module check rules for this module!`
        }
      ],
      filename: '/libs/themes'
    },
    {
      code: `import { ssr } from '@namespace/ssr'`,
      errors: [
        {
          message: `Importing the @namespace/ssr is not allowed in the themes. P.S. If it's a new module check rules for this module!`
        }
      ],
      filename: '/libs/themes'
    },
    {
      code: `import { uikit } from '@namespace/uikit'`,
      errors: [
        {
          message: `Importing the @namespace/uikit is not allowed in the themes. P.S. If it's a new module check rules for this module!`
        }
      ],
      filename: '/libs/themes'
    },
    {
      code: `import { user } from '@namespace/user'`,
      errors: [
        {
          message: `Importing the @namespace/user is not allowed in the themes. P.S. If it's a new module check rules for this module!`
        }
      ],
      filename: '/libs/themes'
    },
    {
      code: `import { validators } from '@namespace/validators'`,
      errors: [
        {
          message: `Importing the @namespace/validators is not allowed in the themes. P.S. If it's a new module check rules for this module!`
        }
      ],
      filename: '/libs/themes'
    },
    {
      code: `import { virtualsports } from '@namespace/virtual-sports'`,
      errors: [
        {
          message: `Importing the @namespace/virtual-sports is not allowed in the themes. P.S. If it's a new module check rules for this module!`
        }
      ],
      filename: '/libs/themes'
    },
    {
      code: `import { widget } from '@namespace/widget'`,
      errors: [
        {
          message: `Importing the @namespace/widget is not allowed in the themes. P.S. If it's a new module check rules for this module!`
        }
      ],
      filename: '/libs/themes'
    }
  ]
});
