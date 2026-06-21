# Translation ternary

ESLint rule to simplify [search of used i18n keys](../translation-keys), like:

```js
t(isAddictedUser ?
  'casino.unavailableGame.addictedUser.title':
  'casino.unavailableGame.title')
```

Or

```js
isAddictedUser ?
  t('casino.unavailableGame.addictedUser.title'):
  t('casino.unavailableGame.title');
```

To run use npm script:

```sh
yarn fix:lint:i18n
```
