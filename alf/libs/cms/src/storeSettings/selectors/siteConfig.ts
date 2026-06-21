import { useSettingsStore } from '../store';
import type { SiteConfig } from '../types';

const def = {} as SiteConfig;

export const useSiteConfig = () => useSettingsStore().siteConfig ?? def;
