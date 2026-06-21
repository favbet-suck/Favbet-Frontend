# Translation ternary

ESLint rule to simplify [search of used i18n keys](../translation-keys), like:

```js
t(e.message || 'accountingMessages.accounting_error_6')
```

Or

```js
e.message ? t(e.message) : t('accountingMessages.accounting_error_6')
```

To run use npm script:

```sh
yarn fix:lint:i18n
```
