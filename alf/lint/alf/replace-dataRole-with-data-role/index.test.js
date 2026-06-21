import babelParser from '@babel/eslint-parser';
import * as tsParser from '@typescript-eslint/parser';
import { RuleTester } from 'eslint';
import dataRoleRule from './index.js';

const ruleJSTester = new RuleTester({
  languageOptions: {
    ecmaVersion: 'latest',
    sourceType: 'module',
    parser: babelParser,
    parserOptions: {
      requireConfigFile: false,
      ecmaFeatures: { jsx: true },
      babelOptions: {
        presets: ['@babel/preset-react']
      }
    }
  }
});

ruleJSTester.run('components data-role', dataRoleRule, {
  valid: [
    `
        <AText
            data-role="test"
            className="testName"
        />
    `,
    `
        <AText
            data-role="general/pb-diia-logo"
            size="30px"
            className="testName"
        />
    `,
    `
        <AText
            size="30px"
            className="testName"
        />
    `,
    `export const C = () => null;`,
    `export const Component = ({ ...props }) => {}`
  ],
  invalid: [
    {
      code: `
        <AText
            size="30px"
            className="testName"
            dataRole="test"
        />`,
      output: `
        <AText
            size="30px"
            className="testName"
            data-role="test"
        />`,
      errors: [
        {
          message: `Use 'data-role' instead of 'dataRole' attribute in <Component data-role=... /> => <Component dataRole=... />`
        }
      ]
    },
    {
      code: `<AText dataRole={roleId}/>`,
      output: `<AText data-role={roleId}/>`,
      errors: [
        {
          message: `Use 'data-role' instead of 'dataRole' attribute in <Component data-role=... /> => <Component dataRole=... />`
        }
      ]
    },
    {
      code: `
        import { forwardRef } from 'react';
        const C = forwardRef(({ dataRole = 'link', ...rest }, ref) => {
          return <a {...rest} ref={ref} />;
        });
      `,
      output: `
        import { forwardRef } from 'react';
        const C = forwardRef(({ ['data-role']: dataRole = 'link', ...rest }, ref) => {
          return <a {...rest} ref={ref} />;
        });
      `,
      errors: [
        {
          message: `Use 'data-role' instead of 'dataRole' in component props`
        }
      ]
    },
    {
      code: `const fieldsConfig = {
          ...a,
          status: { dataRole: 'payments-state-filter' }
        }`,
      output: `const fieldsConfig = {
          ...a,
          status: { ['data-role']: 'payments-state-filter' }
        }`,
      errors: [
        {
          message: `Use 'data-role' instead of 'dataRole' in object property name`
        }
      ]
    },
    {
      code: `const commonComponentProps = {
          ...rest,
          intent,
          disabled,
          dataRole,
        };`,
      output: `const commonComponentProps = {
          ...rest,
          intent,
          disabled,
          ['data-role']: dataRole,
        };`,
      errors: [
        {
          message: `Use 'data-role' instead of 'dataRole' in object property name`
        }
      ]
    }
  ]
});

const ruleTSTester = new RuleTester({
  languageOptions: {
    ecmaVersion: 'latest',
    sourceType: 'module',
    parser: tsParser,
    parserOptions: {
      ecmaFeatures: { jsx: true }
    }
  }
});

ruleTSTester.run('components data-role in TS', dataRoleRule, {
  valid: [
    `export interface ICategoriesSliderProps { ['data-role']: string }`,
    `type P = { 'data-role'?: string | undefined }`
  ],
  invalid: [
    {
      code: `export interface IProps { dataRole: string; }`,
      output: `export interface IProps { 'data-role': string; }`,
      errors: [
        {
          message:
            "Use 'data-role' instead of 'dataRole' in TypeScript type/interface members."
        }
      ]
    },
    {
      code: `type P = { dataRole?: string | null }`,
      output: `type P = { 'data-role'?: string | null }`,
      errors: [
        {
          message:
            "Use 'data-role' instead of 'dataRole' in TypeScript type/interface members."
        }
      ]
    },
    {
      code: `export const Checkbox: FC<CheckboxProps> = ({ dataRole = 'checkbox' }) `,
      output: `export const Checkbox: FC<CheckboxProps> = ({ ['data-role']: dataRole }) `,
      errors: [
        {
          message: `Use 'data-role' instead of 'dataRole' in object property name`
        }
      ]
    },
    {
      code: `const fieldsConfig: Record<FilterField, FieldConfig> = {
          ...a,
          status: { dataRole: 'payments-state-filter' }
        }`,
      output: `const fieldsConfig: Record<FilterField, FieldConfig> = {
          ...a,
          status: { ['data-role']: 'payments-state-filter' }
        }`,
      errors: [
        {
          message: `Use 'data-role' instead of 'dataRole' in object property name`
        }
      ]
    },
    {
      // eslint-disable-next-line no-template-curly-in-string
      code: '<Box data-role={`option-${kebabCase(String(option.dataRole || option.value))}`}/>',
      output:
        // eslint-disable-next-line no-template-curly-in-string
        "<Box data-role={`option-${kebabCase(String(option['data-role'] || option.value))}`}/>",
      errors: [
        {
          message: `Use ['data-role'] instead of .dataRole in member expressions`
        }
      ]
    }
  ]
});
