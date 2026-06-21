# Chats

## useAutoOpenSupport
Opens the configured support chat automatically when the URL contains `?showSupport=true`, then removes the parameter (using history replace). Works with your current chat provider via `useOpenChat`.

Requirements:
- `react-router` (for `useSearchParams`)
- Call on the client side (not during SSR)

Usage:
```tsx
import { useAutoOpenSupport } from '@namespace/chats';

const ContentForAll = () => {
  useAutoOpenSupport();
  return null;
};
```


