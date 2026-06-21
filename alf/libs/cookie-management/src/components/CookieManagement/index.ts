import { lazyComponent } from '@namespace/common';

export const CookieManagement = lazyComponent(
  () => import('./CookieManagement')
);
