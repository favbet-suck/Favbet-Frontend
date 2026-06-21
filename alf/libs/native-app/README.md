# native-app

This package contains hooks that help to interact with the native application.

### Native App Bridge

To use this func, you need to pass the following data from the native application:
cookieKey: "native-app"
cookieValue: `"{ "header": true, "footer": true, "popup": true }"`

```javascript
import { useNativeApp } from '@namespace/native-app';

useNativeApp();
```

To get data from this hook you need:

```javascript
import { useNativeAppStore } from '@namespace/native-app';

const {
  isNativeApp,
  nativeAppConfig: { headerVisibility, footerVisibility, popupVisibility }
} = useNativeAppStore();
```

### useNativeAppsLinks

```javascript
import { useNativeAppsLinks } from '@namespace/native-app';

useNativeAppsLinks();
```

To get data from this hook you need:

```javascript
import { useNativeAppStore } from '@namespace/native-app';

const { androidLink, iosLink } = useNativeAppStore();
```
