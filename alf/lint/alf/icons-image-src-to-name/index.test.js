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
            src="general/pb-diia-logo"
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
          message: `Use 'name' instead of 'src' attribute in <Image src=... /> => <Image name=... />`
        }
      ]
    }
  ]
});
