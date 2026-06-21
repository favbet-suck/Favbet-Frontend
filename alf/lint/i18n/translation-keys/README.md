# Translation Keys

ESLint rule made to search for used i18n keys, like:

```js
t('header.submenu.needHelp');
```

Or

```js
t(`content.promotions.recentlycompleted.title`);
```

To run use npm script:

```sh
yarn lint:i18n
```

It will generate two files:

- `i18n-keys.json` - keys that is used in project;
- `i18n-issues.json` - problematic places with keys in file names;
