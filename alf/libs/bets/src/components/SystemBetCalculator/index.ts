import { lazyComponent } from '@namespace/common';

export const SystemBetCalculator = lazyComponent(
  () => import('./SystemBetCalculator')
);
