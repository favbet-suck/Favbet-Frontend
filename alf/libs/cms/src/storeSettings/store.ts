import { createHookStore, STORE_NAMES } from '@namespace/helpers-store';
import type { SiteSettings } from './types';

export const initialState: SiteSettings = {
  isSiteSettingsLoaded: false
} as SiteSettings; // TODO valid initial state

export const useSettingsStore = createHookStore(
  STORE_NAMES.SETTINGS,
  initialState
);
