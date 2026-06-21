import { lazyComponent } from '@namespace/common';

export const MultipleOfTheDay = lazyComponent(
  () => import('./MultipleOfTheDay')
);
