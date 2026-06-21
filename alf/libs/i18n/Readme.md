# i18n

## Internalization library

Primary exports are `useI18n`, `Localized links`, `date and currency formats`
for a full list of available exports check current i18n api in the index.js

`useI18n` exposes `t, f, c, language, timezone` check example below

language, timezone and translations are set through the action and is available to `t, f, c` internally

```
const { t, language, f, c } = useI18n()
```

### t is used for translations directly

`t` knows current language and the related key:value json of translations

`t(‘key’, [replacers], ‘defaultValue’)`
`t(‘key’, [replacers])`
`t(‘key’, 'defaultValue')`

```
const currentLanguageMessage = t(message)
```

`replacers` is an array of values

for the translation json like below

```
{ 'random key': 'does {0} make {1} sense {2}{3}' }
```

check out the following example

```
const replacers = ['this', 'any', 'at all', '?']
expect(t('random key', replacers)).toEqual(
  'does this make any sense at all?'
)
```

### f is used for timezone specific date conversions for full reference check i18n api itself

```
const luxonDateTime = f.getDateTime({ date,
      format = '',
      customTimezone = timezone,
      withTZ = true,
      fromUTC = false
      })
```
`date` could be in formats:
- not set - that's mean you need current time like Date now(),
- string - could be use in ISO format or use together with format props,
- timestamp - probably needs to use together with fromUTC = true props,
- Date - set Date in calendar components, for example;
`format` - by default = empty string. Set it like "yyyy-MM-dd hh:mm:ss" if need unparse as specific format. If format is not set - you should not use date or date sets in ISO or timestamp format;
`customTimezone` - By default - site-system timezone. Set specific timezone, if you need convert dateTime to timezone, different from the site-system;
`withTZ` - by default - true. If you no need use timezone factor - set this props to false;
`fromUTC` - by default - false. Set this prop to true when you got date from the backend, for example, in UTC zone.

### c is used for currency internalization

```
const formats = {
  en: [',', '.']
};
const c = currencyFormatters('en', formats);
expect(c.formatCurrency(100000)).toBe('100,000.00')
```

There's currenly global translations fallback `en.json` with all the available keys and values. Any new keys should be added here and to the cms

Each Partner has it's own set of configurable options check example below

```
const App = ({
  children,
  ...
  DATE_FORMATS,
  CURRENCY_FORMAT,
}) => {
  return (
    <I18nProvider
      DATE_FORMATS={DATE_FORMATS}
      CURRENCY_FORMATS={CURRENCY_FORMATS}
    >
      {children}
    </I18nProvider>
}
```
