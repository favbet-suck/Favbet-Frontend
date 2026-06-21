import { indexBy, lensProp, over, prop, when } from 'ramda';
import type { SiteSettings } from '../types';

export const normalizeSettings = over(
  lensProp<SiteSettings>('menuTags'),
  when(Array.isArray, indexBy(prop('tagId')))
);
