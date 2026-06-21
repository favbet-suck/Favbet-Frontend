# SiteSettings Linter

Checks that `siteSettings.json` is valid.

```sh
yarn lint:site-settings
```

![image](/uploads/ef07abd161e535a0f8b2f4fcc027d54b/image.png)

To add custom schema create file `siteSettings.zod.mjs` near `siteSettings.json`:

```js
import { z } from 'zod';

export const siteSettings = z.object({
  otherSettings: z.object({
    payments: z.object({})
  }),
  siteConfig: z.object({})
});
```
