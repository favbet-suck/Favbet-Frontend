# Translation literal

ESLint rule to parse `i18n` keys from template literal:

```js
`i18n:
  - personalOffice.profile.data.male
  - personalOffice.profile.data.female
`;
```

For cases when loop used to iterate over fields passed in other place.
In production build it will be removed since this expression not affect any logic.

To run use npm script:

```sh
yarn fix:lint:i18n
```
