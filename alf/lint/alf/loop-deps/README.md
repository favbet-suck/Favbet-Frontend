## Linting Rules

This project utilizes a custom linting setup to enforce certain rules related to imports. The linting rules can be found in the provided `eslint` configuration file ([`.index.js`](./index.js)).

### Rules Overview

The linting rules focus on controlling the imports of modules, especially those using the `@namespace` import. Here are some key points:

- Importing the `@namespace/{module}` itself using `@namespace` import is not allowed.
- Specific modules have restrictions on what they can import, as defined in the rules configuration.
- Some modules are exempt from certain linting rules.

### How to create rule
Use the `rules.js` for creating a rule

```javascript
  {
    module: [`moduleName`],
    enableImports: []
  }
```

- module name of module e.g. auth, common, etc.
- enableImports array of names of `modules` which allowed to be imported into `moduleName`

PS: by default import not allowed in `moduleName`

### How to Skip a Module

If you need to skip linting rules for a particular module, add its name to the `libsToSkip` array in the `index.js` file. This array includes modules that are exempt from specific linting rules.

```javascript
const libsToSkip = [
  'module1',
  'module2',
];
```

### Generating test

For the convenience of test creation, use the `createTest` function from `utils.js`. However, I emphasize that this is only for generating test code.