import { createContext } from 'react';

// TODO: legacy. Will be removed once its usages are moved to zustand hooks
/**
 * @deprecated use useSettingsStore and selectors instead
 */
export const SiteSettingsContext = createContext();
