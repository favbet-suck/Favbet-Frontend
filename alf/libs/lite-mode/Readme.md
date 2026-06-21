# lite-mode

## Store

- Store: `useLiteModeStore` from `src/store/store.ts`
- Actions: `liteModeActions` from `src/store/actions.ts`
- Persistence: localStorage key `LITE_MODE_STORE`
- Hook: `useLiteMode` — returns the current lite mode value (boolean)

### Example
```ts
import { useLiteMode } from '@namespace/lite-mode';
import { liteModeActions } from '@namespace/lite-mode';

const liteMode = useLiteMode();
liteModeActions.SET_LITE_MODE(true); // enable
liteModeActions.SET_LITE_MODE(false); // disable
```

## Components

- `CachedImage` — Optimized image component for lite mode

### Example
```tsx
import { CachedImage, LiteModeSwitcher } from '@namespace/lite-mode';

<CachedImage src="/path/to/image.png" alt="desc" />
```

## Lite Mode Config

Lite mode behavior can be controlled via the `liteModeConfig` object, which is typically provided from CMS or site settings and accessed via `useOtherSettings()`.

**Available options:**

- `liteModeEnabled` (boolean): Enables or disables the lite mode feature. If `true`, the popup may be shown to users with slow connections or data-saving preferences.
- `liteModePopupHideHours` (number): Number of hours to hide the lite mode popup after the user closes it. Default is `24` hours.
