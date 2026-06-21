import React from 'react';
import { Express } from 'express';
import type { SiteSettingsRaw } from '@namespace/cms/src/storeSettings';
import {
  COLOR_SCHEME_AUTO,
  COLOR_SCHEME_DARK,
  COLOR_SCHEME_LIGHT
} from '@namespace/helpers';
import { StoreName } from '@namespace/helpers-store';
import { SnippetsResponse } from '@namespace/snippets/src/store/types';
import { InitialDeviceOptions } from './initialDeviceOptions';

type StringMap = Record<string, string>;

export type Translations = StringMap;

export type PathsAliases = StringMap;

interface PageConfig {
  pageConfig: Record<string, unknown>; // Об'єкт з налаштуваннями сторінки
}

interface DeviceConfig extends PageConfig {
  layout: Record<string, unknown>;
  components: Record<string, unknown>;
}

interface BatchItem {
  path: string;
  general: PageConfig;
  desktop: DeviceConfig;
  mobile: DeviceConfig;
}

export type BatchConfig = Record<string, BatchItem>;

export type Markup = string;

export type Theme = string;

export type Url = string;
export type Language = string;

export type StatusCode = number;
export type SnippetsIds = string[];

type CssTheme = string;

export type ColorMode = typeof COLOR_SCHEME_LIGHT | typeof COLOR_SCHEME_DARK;
export type ColorScheme = ColorMode | typeof COLOR_SCHEME_AUTO;
type FallbackPages = StringMap;
type App = React.ComponentType<{
  initialPageConfig: StringMap;
  // Here we use the "string" type because instead of the correct values of "activeTheme", "activeColorScheme", "selectedColorMode", stubs are used during hydration, which are then replaced with the correct values relative to the user's theme.
  colorScheme: {
    activeTheme: Theme;
    activeColorScheme: string;
    selectedColorMode: string;
  };
}>;
type DateFormats = StringMap;
type CurrencyFormats = StringMap;
type CountryId = string;
type CachedUrl = string;

interface BaseServerProps {
  FALLBACK_SITE_SETTINGS: SiteSettingsRaw;
  FALLBACK_PAGES: FallbackPages;
  FALLBACK_SNIPPETS: SnippetsResponse;
  App: App;
  DATE_FORMATS: DateFormats;
  CURRENCY_FORMATS: CurrencyFormats;
}

export interface ServerProps extends BaseServerProps {
  CSS_THEME: CssTheme;
  AVAILABLE_COLOR_SCHEMES: ColorScheme[];
  DEFAULT_COLOR_SCHEME: ColorMode;
}

export interface HandleRequestProps extends BaseServerProps {
  app: Express;
  markup: Markup;
  ssrMarkup: Markup;
  CSS_THEME: CssTheme;
  AVAILABLE_COLOR_SCHEMES: ColorScheme[];
  DEFAULT_COLOR_SCHEME: ColorMode;
}

export interface HydrateAndSendMarkupProps extends BaseServerProps {
  ssrMarkup: Markup;
  initialDeviceOptions: InitialDeviceOptions;
  countryId?: CountryId;
  cachedUrl: CachedUrl;
  userBtag: string;
}

export type InitialStores = {
  [key in StoreName]: unknown;
};
