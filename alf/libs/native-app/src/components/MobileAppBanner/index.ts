import { lazyComponent } from '@namespace/common';

export default lazyComponent(async () => ({
  default: (await import('./MobileAppBanner')).MobileAppBanner
}));
