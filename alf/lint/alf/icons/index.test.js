import parser from '@babel/eslint-parser';
import { RuleTester } from 'eslint';
import imageSrc from './index.js';

const ruleTester = new RuleTester({
  languageOptions: {
    ecmaVersion: 'latest',
    sourceType: 'module',
    parser,
    parserOptions: {
      requireConfigFile: false,
      ecmaFeatures: { jsx: true },
      babelOptions: {
        presets: ['@babel/preset-react']
      }
    }
  }
});

ruleTester.run('icons: Image', imageSrc, {
  valid: [
    `
    <Image
        name={Abc}
        height="30px"
        alt="diia"
        right="5px"
    />
`,
    `
    <Image
        name="general/pb-diia-logo"
        height="30px"
        alt="diia"
        right="5px"
    />
`,
    `
    <Image
        height="30px"
        alt="diia"
        right="5px"
    />
`
  ],
  invalid: [
    {
      code: `
        <Image
            name="general/pb-diia-logo.svg"
            height="30px"
            alt="diia"
            right="5px"
        />`,
      output: `
        <Image
            name="general/pb-diia-logo"
            height="30px"
            alt="diia"
            right="5px"
        />`,
      errors: [
        {
          message: `Do not use file extension in '<Image name="general/pb-diia-logo.svg"'>`
        }
      ]
    }
  ]
});

ruleTester.run('icons: Icon', imageSrc, {
  valid: [
    `
    <Icon
        name={Abc}
        height="30px"
        alt="diia"
        right="5px"
    />
`,
    `
    <Icon
        name="icons/user_menu/support"
        color="txt_color_6"
        size="l"
    />
`,
    `
    <Icon
        name={customSupportIconPath || 'icons/user_menu/support'}
        color="txt_color_6"
        size="l"
    />
`
  ],
  invalid: [
    {
      code: `
        <Icon
            name="icons/user_menu/support.svg"
            color="txt_color_6"
            size="l"
        />
      `,
      output: `
        <Icon
            name="icons/user_menu/support"
            color="txt_color_6"
            size="l"
        />
      `,
      errors: [
        {
          message: `Do not use file extension in '<Icon name="icons/user_menu/support.svg"'>`
        }
      ]
    }
  ]
});
